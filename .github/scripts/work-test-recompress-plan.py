"""Plan R2 gzip recompression (owner 27.12.2026, vaihe 2): HEAD every registry candidate through the
authenticated machine readback route and list the ones still stored as the exact GLB (identity),
largest first. Read-only. The Worker remains the authority: it accepts the gzip member only when the
decoded bytes match the candidate's pinned size and SHA-256."""
import json
import os
import sys
import subprocess

registry_path, out_path, min_bytes, count = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
env_id = os.environ["CF_ACCESS_READBACK_CLIENT_ID"]
env_secret = os.environ["CF_ACCESS_READBACK_CLIENT_SECRET"]


def head(url):
    """HEAD through curl (same client as the publish workflow); returns (status, headers dict)."""
    out = subprocess.run(
        ["curl", "--silent", "--show-error", "--head", "--connect-timeout", "10", "--max-time", "30",
         "--header", f"CF-Access-Client-Id: {env_id}", "--header", f"CF-Access-Client-Secret: {env_secret}",
         "--header", "Accept-Encoding: gzip", url],
        check=True, capture_output=True, text=True,
    ).stdout
    blocks = [b for b in out.replace("\r", "").split("\n\n") if b.strip()]
    lines = blocks[-1].split("\n")
    status = int(lines[0].split()[1])
    fields = {}
    for line in lines[1:]:
        if ":" in line:
            k, v = line.split(":", 1)
            fields[k.strip().lower()] = v.strip()
    return status, fields


with open(registry_path, encoding="utf-8") as handle:
    candidates = sorted(json.load(handle)["candidates"])

identity, gzip_done, missing, small, errors = [], 0, 0, 0, []
for candidate_id in candidates:
    url = f"https://aapopihkala.fi/private-model/work-test/verify/{candidate_id}.glb"
    status, fields = head(url)
    if status == 404:
        missing += 1
        continue
    if status != 200:
        errors.append(f"{candidate_id}:{status}")  # transient Worker error: skip, try again next run
        continue
    encoding = fields.get("content-encoding", "").lower()
    length = int(fields.get("content-length") or "0")
    if encoding == "gzip":
        gzip_done += 1
    elif length < min_bytes:
        small += 1
    else:
        identity.append((length, candidate_id))

identity.sort(reverse=True)
batch = [candidate_id for _, candidate_id in identity[:count]]
with open(out_path, "w", encoding="utf-8") as handle:
    json.dump(batch, handle)
print(
    f"registry {len(candidates)}; gzip {gzip_done}; identity >= {min_bytes} B: {len(identity)} "
    f"({sum(size for size, _ in identity)} B); below threshold {small}; not in R2 {missing}; this batch {len(batch)}; HEAD errors {len(errors)} {' '.join(errors[:5])}"
)
