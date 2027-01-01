#!/usr/bin/env python3
"""Verify refresh always hands off to eligible PR checks, without calling GitHub."""
from pathlib import Path
import os
import re
import subprocess
import tempfile
import textwrap
import unittest

WF = Path(__file__).resolve().parents[1] / "workflows" / "build-check.yml"
BODY = WF.read_text(encoding="utf-8")
START = BODY.index("          refresh_if_behind() {")
END = BODY.index("\n          refresh_if_behind\n", START)
REFRESH = textwrap.dedent(BODY[START:END])

# Stub only the GitHub CLI boundary. jq, Bash authorization checks and actual
# refresh control flow execute unchanged. No network or real repository writes.
STUB = r'''
set -euo pipefail
export GITHUB_REPOSITORY=owner/repo PR_NUMBER=42 HEAD_SHA=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa HEAD_REF=feature
RUN_ACTOR="$TEST_ACTOR"
gh() {
  printf '%s\n' "$*" >> "$CALL_LOG"
  if [[ "$*" == *'--method PUT'* ]]; then
    [[ "$*" == *'expected_head_sha=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'* ]] || return 96
    [[ "$*" == *'/pulls/42/update-branch'* ]] || return 97
    return 0
  fi
  if [[ "$*" == *'--paginate'* ]]; then
    printf '%s\n' "$TEST_PATH"
    return 0
  fi
  if [[ "$*" == *'.head.sha'* ]]; then
    printf '%s\n' bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    return 0
  fi
  [[ "$*" == 'api /repos/owner/repo/pulls/42' ]] || return 95
  jq -n --arg state "$TEST_STATE" --arg sha "$TEST_SHA" \
    '{state:"open",draft:false,base:{ref:"main"},head:{repo:{full_name:"owner/repo"},sha:$sha,ref:"feature"},user:{login:"owner"},mergeable_state:$state}'
}
'''


class BotRefreshPolicy(unittest.TestCase):
    def run_refresh(self, *, state="behind", actor="owner", path="src/a.ts", sha="a" * 40):
        with tempfile.TemporaryDirectory() as temp:
            log = Path(temp) / "calls"
            env = dict(os.environ, TEST_STATE=state, TEST_ACTOR=actor, TEST_PATH=path,
                       TEST_SHA=sha, CALL_LOG=str(log))
            result = subprocess.run(["bash", "-c", STUB + "\n" + REFRESH + "\nrefresh_if_behind\necho 'CONTINUE_MERGE'"],
                                    env=env, text=True, capture_output=True, timeout=5)
            return result, log.read_text()

    def test_only_eligible_pr_event_can_merge(self):
        merge = BODY.split("\n  merge:\n", 1)[1].split("    runs-on:", 1)[0]
        self.assertIn("github.event_name == 'pull_request'", merge)
        self.assertNotIn("workflow_dispatch", merge)
        self.assertIn("github.event.pull_request.draft == false", merge)
        self.assertIn("github.event.pull_request.head.repo.full_name == github.repository", merge)
        self.assertIn("github.event.pull_request.user.login == github.repository_owner", merge)
        self.assertIn("      - synchronize", BODY)
        self.assertNotIn("inputs.replay_", BODY)
        self.assertNotIn("REPLAY_SHA", BODY)

    def test_refresh_rechecks_exact_owner_head(self):
        for predicate in ('.head.sha==$sha', '.head.repo.full_name==$repo', '.user.login==$owner', '.base.ref=="main"'):
            self.assertIn(predicate, REFRESH)
        result, calls = self.run_refresh(sha="c" * 40)
        self.assertNotEqual(result.returncode, 0)
        self.assertNotIn("--method PUT", calls)

    def test_stale_owner_refresh_waits_for_real_pr_check(self):
        result, calls = self.run_refresh()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(calls.count("--method PUT"), 1)
        self.assertIn("expected_head_sha=" + "a" * 40, calls)
        self.assertNotIn("dispatches", calls)
        self.assertNotIn("/merge", calls)
        self.assertIn("new pull_request build", result.stdout)
        self.assertIn("Approve workflows to run", result.stdout)
        self.assertNotIn("CONTINUE_MERGE", result.stdout)

    def test_bot_refresh_and_workflow_changes_fail_closed(self):
        for params in ({"actor": "github-actions[bot]"}, {"path": ".github/workflows/build-check.yml"}):
            with self.subTest(params=params):
                result, calls = self.run_refresh(**params)
                self.assertNotEqual(result.returncode, 0)
                self.assertNotIn("--method PUT", calls)
                self.assertNotIn("dispatches", calls)
                self.assertIn("authorized identity", result.stderr)

    def test_up_to_date_pr_continues_without_branch_mutation(self):
        result, calls = self.run_refresh(state="clean")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("CONTINUE_MERGE", result.stdout)
        self.assertNotIn("--method PUT", calls)

    def test_retry_rechecks_freshness_and_merge_stays_sha_locked(self):
        self.assertGreaterEqual(len(re.findall(r"^\s+refresh_if_behind\s*$", BODY, re.M)), 2)
        self.assertIn('--raw-field sha="$HEAD_SHA"', BODY)
        self.assertIn('--raw-field merge_method=squash', BODY)
        self.assertNotIn('inputs[replay_', BODY)
        self.assertNotIn('--raw-field ref="$HEAD_REF"', BODY)

    def test_main_validation_preserved_and_dispatch_not_a_pr_gate(self):
        self.assertIn("github.event_name != 'workflow_dispatch' || github.ref == 'refs/heads/main'", BODY)
        self.assertIn('actions/workflows/build-check.yml/dispatches"', BODY)
        self.assertIn('--raw-field ref=main', BODY)
        self.assertIn("github.event_name != 'pull_request'", BODY)
        self.assertIn("steps.changes.outputs.browser_tests != ''", BODY)
        self.assertIn("Verify eligible PR refresh policy", BODY)


if __name__ == "__main__":
    unittest.main()
