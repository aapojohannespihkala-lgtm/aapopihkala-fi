import type { WorkTestCandidate } from './privateModelWorkTest';

export type WorkTestPickerGroup = {
  key: string;
  label: string;
  candidates: WorkTestCandidate[];
};

const autoLabelPrefix = 'Auto:';
const datePattern = /(?<!\d)(20\d{2})(\d{2})(\d{2})(?!\d)/g;

const isAutoCandidate = (candidate: WorkTestCandidate) =>
  candidate.label.trim().startsWith(autoLabelPrefix);

/** Latest valid YYYYMMDD date written in a candidate label, as YYYY-MM-DD. */
export const workTestCandidateLabelDate = (label: string): string | null => {
  let latest: string | null = null;
  for (const match of label.matchAll(datePattern)) {
    const [, year, month, day] = match;
    const monthNumber = Number(month);
    const dayNumber = Number(day);
    if (monthNumber < 1 || monthNumber > 12 || dayNumber < 1 || dayNumber > 31) continue;
    const iso = `${year}-${month}-${day}`;
    if (!latest || iso > latest) latest = iso;
  }
  return latest;
};

const formatFinnishDate = (iso: string) => {
  const [year, month, day] = iso.split('-');
  return `${Number(day)}.${Number(month)}.${year}`;
};

/** Shorter option text: the group heading already says the version is automatic. */
export const workTestCandidateOptionText = (candidate: WorkTestCandidate) => {
  if (!isAutoCandidate(candidate)) return candidate.label;
  const text = candidate.label
    .trim()
    .slice(autoLabelPrefix.length)
    .replace(/\s+-\s+WORK_TEST$/, '')
    .trim();
  return text || candidate.label;
};

const normalizeSearch = (value: string) => value.toLocaleLowerCase('fi').replace(/\s+/g, ' ').trim();

export const workTestCandidateMatchesFilter = (candidate: WorkTestCandidate, filter: string) => {
  const terms = normalizeSearch(filter).split(' ').filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = normalizeSearch(`${candidate.label} ${candidate.id}`);
  return terms.every((term) => haystack.includes(term));
};

/** Model number from a "C80 530 - …" style label, or null. */
// "C80 620R13" and "C80 614 R10" are revisions of one model number; the revision
// counts after the base number so the newest revision sorts first (608C counts as 608).
export const c80ModelNumber = (label: string): number | null => {
  const match = /^C80 (\d{3,4})(?: ?R(\d{1,3})|[A-QS-Z])?(?![\w])/.exec(label.trim());
  return match ? Number(match[1]) * 1000 + Number(match[2] ?? 0) : null;
};

/**
 * Newest first. Catalog order is registration order, so automatic Drive-queue
 * versions are grouped by the date in their label (newest date first) and,
 * inside one date, the later-registered version comes first. Manually
 * registered review versions with a date in their label or id get their own
 * dated group in the same newest-first order (before the automatic group of
 * the same date), so the newest model is always on top. Undated manual
 * versions follow last, also newest registration first.
 */
export const groupWorkTestCandidatesForPicker = (
  candidates: readonly WorkTestCandidate[],
): WorkTestPickerGroup[] => {
  const autoByDate = new Map<string, WorkTestCandidate[]>();
  const manualByDate = new Map<string, WorkTestCandidate[]>();
  const undatedAuto: WorkTestCandidate[] = [];
  const manual: WorkTestCandidate[] = [];

  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    const candidate = candidates[index];
    if (!isAutoCandidate(candidate)) {
      const date = workTestCandidateLabelDate(candidate.label) ?? workTestCandidateLabelDate(candidate.id);
      if (!date) {
        manual.push(candidate);
        continue;
      }
      const bucket = manualByDate.get(date);
      if (bucket) bucket.push(candidate);
      else manualByDate.set(date, [candidate]);
      continue;
    }
    const date = workTestCandidateLabelDate(candidate.label);
    if (!date) {
      undatedAuto.push(candidate);
      continue;
    }
    const bucket = autoByDate.get(date);
    if (bucket) bucket.push(candidate);
    else autoByDate.set(date, [candidate]);
  }

  const dates = [...new Set([...manualByDate.keys(), ...autoByDate.keys()])]
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  const groups: WorkTestPickerGroup[] = dates.flatMap((date) => {
    const dated: WorkTestPickerGroup[] = [];
    // Same-day review versions: the higher C80 model number is the newer
    // chain successor (e.g. C80 530 over 524), whatever the catalog order.
    const reviewed = manualByDate.get(date)?.slice().sort((a, b) =>
      (c80ModelNumber(b.label) ?? -1) - (c80ModelNumber(a.label) ?? -1));
    if (reviewed) {
      dated.push({ key: `manual-${date}`, label: `Tarkistusversiot ${formatFinnishDate(date)}`, candidates: reviewed });
    }
    const automatic = autoByDate.get(date);
    if (automatic) {
      dated.push({ key: `auto-${date}`, label: `Automaattijulkaisut ${formatFinnishDate(date)}`, candidates: automatic });
    }
    return dated;
  });

  if (undatedAuto.length > 0) {
    groups.push({ key: 'auto-undated', label: 'Automaattijulkaisut, ei päiväystä', candidates: undatedAuto });
  }
  if (manual.length > 0) {
    groups.push({ key: 'manual', label: 'Aiemmat tarkistusversiot', candidates: manual });
  }
  return groups;
};

/** "c80-r189z-…" -> 189 * 100 + letter (z = 26); null for ids outside the C80 R series. */
export const c80SeriesKey = (id: string): number | null => {
  const match = /^c80-r(\d{1,4})([a-z])?-/i.exec(id.trim());
  if (!match) return null;
  const letter = match[2] ? match[2].toLowerCase().charCodeAt(0) - 96 : 0;
  return Number(match[1]) * 100 + letter;
};

export type WorkTestPickerLayout = {
  /** Pinned groups shown first: current default, its rollback and the latest versions. */
  pinned: WorkTestPickerGroup[];
  /** Everything else, in the usual newest-first groups. Nothing is removed. */
  archive: WorkTestPickerGroup[];
};

export const WORK_TEST_PICKER_RECENT_COUNT = 5;

/**
 * Owner decision 30.12.2026: the version menu shows the current default, its
 * rollback (the previous C80 R version) and the five latest C80 R versions;
 * every other version moves to an "Arkisto" submenu. Nothing is deleted and
 * old links keep working. Small catalogs (no pinned versions or at most
 * current + rollback + recent in total) stay flat.
 */
export const layoutWorkTestCandidatesForPicker = (
  candidates: readonly WorkTestCandidate[],
  currentId: string | null,
  recentCount = WORK_TEST_PICKER_RECENT_COUNT,
): WorkTestPickerLayout => {
  const groups = groupWorkTestCandidatesForPicker(candidates);
  if (candidates.length <= recentCount + 2) return { pinned: [], archive: groups };
  const series = candidates
    .map((candidate, index) => ({ candidate, index, key: c80SeriesKey(candidate.id) }))
    .filter((entry): entry is { candidate: WorkTestCandidate; index: number; key: number } => entry.key !== null)
    .sort((a, b) => b.key - a.key || b.index - a.index);
  const current = candidates.find((candidate) => candidate.id === currentId) ?? null;
  const currentKey = current ? c80SeriesKey(current.id) : null;
  const rollback = currentKey === null
    ? null
    : series.find((entry) => entry.key < currentKey)?.candidate ?? null;
  const taken = new Set([current?.id, rollback?.id].filter(Boolean) as string[]);
  const recent = series
    .map((entry) => entry.candidate)
    .filter((candidate) => !taken.has(candidate.id))
    .slice(0, recentCount);
  const pinned: WorkTestPickerGroup[] = [];
  if (current) pinned.push({ key: 'pinned-current', label: 'Nykyinen oletus', candidates: [current] });
  if (rollback) pinned.push({ key: 'pinned-rollback', label: 'Palautusversio', candidates: [rollback] });
  if (recent.length > 0) pinned.push({ key: 'pinned-recent', label: 'Viimeisimmät', candidates: recent });
  if (pinned.length === 0) return { pinned: [], archive: groups };
  const pinnedIds = new Set(pinned.flatMap((group) => group.candidates.map((candidate) => candidate.id)));
  const archive = groups
    .map((group) => ({ ...group, candidates: group.candidates.filter((candidate) => !pinnedIds.has(candidate.id)) }))
    .filter((group) => group.candidates.length > 0);
  return { pinned, archive };
};
