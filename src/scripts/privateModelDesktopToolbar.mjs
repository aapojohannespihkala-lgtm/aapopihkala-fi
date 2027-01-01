/**
 * Desktop icon toolbar for the private Ylisrinne viewer (owner decisions 21.11.2026):
 * - one-click preset icons (whole building, D with roof, whole D, D 2F, D 1F, technical review)
 * - one-click camera-angle icons (3D, isometric, plan, four elevations)
 * - a small arrow at the right edge of each group opens the remaining choices
 * - Layers opens the existing layer tree from its own icon
 * The toolbar only calls the viewer's existing actions; it never changes model data.
 */
/**
 * WORK_TEST opened by a plain /private-model/. Owner 21.11.2026: latest WORK_TEST.
 * Owner 22.11.2026 (04.11): roof in the model and the whole building forward.
 * Owner 25.11.2026: open the whole building preset.
 * R31 9e0bf34f scene 769 = R22 scene 688 (468/480 roots shared) + whole-building
 * roof group (intendedViewerLayer 'roof') + ABC building masses. Its D-scope
 * presets looked odd; the start therefore opens the whole building with the roof.
 * 23.11.2026: R32H c26d99c1 (R31 + baked gables/gutters/downpipes, P6 V8 carport,
 * hallface SW04/SW05) replaces R31 as the latest WORK_TEST after its production
 * WebGL check (scenes 814-817, Layerit/technical/site networks, no runtime doubles).
 * 23.11.2026 20.30: R33 3a226f98 (R32H + D2F WC open door leaf out of the wall end and
 * floor) after its production check (818/820 receipts, Layerit, technical review, networks).
 * 23.11.2026 21.20: R34 99210ea5 (R33 + D/C party wall attic gable, balcony frieze, unified
 * west gable, north facade boarding, east gable brick) after its production check (822/824,
 * Layerit, technical review SADEVESI 28, site networks).
 * 29.11.2026 00.10: R35 74f21501 (GPT's R34 FOURWAY: KATTO5 roof, ABC/BC north, D2F LV/KV
 * + views 906-908) after its production check (904/906/907/908, Layerit, technical review
 * SADEVESI 31, site networks).
 * 29.11.2026 01.15: R36 71bb9b73 (R35 + D electrical network, best estimate, technical review
 * only) after its production check (909/911, concealed 4/3, SAHKO 258/57).
 * 29.11.2026 14.40: R38 c27c39e7 (R36 + rebuilt D network: floor split, 9.2/13.1 sockets, 4.1 fan
 * feed) after its production check (913/915, concealed 2/1, sockets 21/7, SAHKO 310/77).
 * 29.11.2026 15.50: R39 a02cef91 (owner review: 13.1 to the existing Exxact sockets, island socket
 * above the plinth) after its production check (917/919, concealed 2/1, sockets 21/7, SAHKO 357/124).
 * 29.11.2026 16.50: R40 fcd19db0 (R39 + storage IV duct as galvanized steel outside Talotekniikka)
 * after its production check (921, d-1f: duct grey, IV colour in Talotekniikka, sockets 21).
 * 29.11.2026 23.10: R43 8ff802b8 (R41 ladder+T2, R42 duct, owner review: brown gutters, gables, roof vent,
 * storages) after its production check (933, sockets 21, concealed 2, SADEVESI 31).
 * 30.11.2026 20.55: R48 2b86d311 (A/B/C 1F apertures, dark depth boxes, north seam bands) after its production
 * check (953, sockets 21, concealed 2, transition matrix 160/0).
 * 30.11.2026 22.10: R50 2eb2a518 (R49 KP011 jambs out of the new apertures + white 1F seam fills) after its
 * production check (961, sockets 21, concealed 2; matrix 160/0 for R49 and R50).
 * 30.11.2026 22.45: R52 11702872 (High R51 C/B/A 2F balconies + R52 balcony door frames) after its production
 * check (969, sockets 21, concealed 2, matrix 160/0).
 * 30.11.2026 23.59: R55 597607e6 (High R53 2F door trims, R54/R55 north and south waterboards) after its
 * production check (981, sockets 21, concealed 2, matrix 159/1: one camera reading taken mid-animation, recheck 4/4 stable).
 * 1.12.2026 00.40: R56 2ef12195 (High H78 north storage tops, visual-only) after its production check
 * (985, sockets 21, concealed 2, matrix 160/0).
 * 1.12.2026 02.30: R57 80a53ae6 (north slope snow guards, best estimate from the 2026 oblique photo) after its
 * production check (989, sockets 21, concealed 2, matrix 160/0).
 * 1.12.2026 03.10: R58 13d6c9c8 (A/B/C balcony tops, fronts, sides, door leaves; High kits H74/H76) after its
 * production check (993, sockets 21, concealed 2, matrix 159/1: camera reading mid-animation, recheck 6/6 stable).
 * 2.12.2026 00.30: R59 8bd26e0b (SOL1 R58 + H17 A/B/C 2F coplanar fix + H18 darker 1F glass, PR #2448) after its
 * production check (1001, sockets 21, concealed 2).
 * 2.12.2026 01.30: R60 511d65c5 (SOL: six visible technical/ceiling fixes from HIGH-QA-R59, PR #2450) after its
 * production check (1005, sockets 21, concealed 2).
 * 2.12.2026 09.25: R61 7623243b (IV2 ceiling penetration and 2F cable routing, PR #2452) after
 * the owner opened it in the production viewer.
 * 5.12.2026: R101 7b5370f0 (R61 + R62-R100 owner-approved work incl. LOW3/sauna, C2, H74 A, sink socket;
 * PR #2457) after Claude's production check, owner decision 5.12.2026 23.46.
 * 6.12.2026: R102 f7ea8d32 (R101 + owner photo approvals K2-K8; PR #2462) after Claude's production check.
 * 6.12.2026: R103 adc66020 (R102 + owner production observations; PR #2464) after Claude's production check.
 * 13.12.2026: owner 00.24 "viimeisin malli aina oletusmalli": R162 47bc92f0 (PR #2522); rollback R120L eeb6646f.
 * 13.12.2026: R163 a6c753a6 (PR #2524, publish run 49037682836); rollback R162 47bc92f0.
 * 13.12.2026: R164 c88581a7 (PR #2526, publish run 49039793738); rollback R163 a6c753a6.
 * 13.12.2026: R165 38692d37 (PR #2528, publish run 49112171210); rollback R164 c88581a7.
 * 13.12.2026: R167 b6c7cf3b (PR #2530, publish run 49115811942); rollback R165 38692d37.
 * 13.12.2026: R169 5d9ed235 (PR #2532, publish run 49117867618); rollback R167 b6c7cf3b.
 * 13.12.2026: R170 54812220 (PR #2534, publish run 49131600197); rollback R169 5d9ed235.
 * 13.12.2026: R171 64a3d44a (PR #2536, publish run 49138051814); rollback R170 54812220.
 * 13.12.2026: R172 665db1bd (PR #2539, publish run 49141557201); rollback R171 64a3d44a.
 * 13.12.2026: R173 b1253ca5 (PR #2541, publish run 49144922344); rollback R172 665db1bd.
 * 13.12.2026: R174 0418eee0 (PR #2543, publish run 49150910369); rollback R173 b1253ca5.
 * 13.12.2026: R175 93b03aff (PR #2545, publish run 49153676216); rollback R174 0418eee0.
 * 13.12.2026: R176 1b945eb1 (PR #2547, publish run 49161109193); rollback R175 93b03aff.
 * 14.12.2026: R187 3a42d9e5 (R177-R187 chain, PR #2549, publish run 49315189138); rollback R176 1b945eb1.
 * 19.12.2026: R188d 10c99c6e (R188a-c G chain + Y1 K rows, PR #2566, publish run 50542318773, owner 23.41); rollback R187 3a42d9e5.
 * 27.12.2026: owner 18.39 "otetaan uusin": R189m fc5ef526 (PR #2627, publish run 52137568131); rollback R189l 0aa7ba31.
 * 27.12.2026: R189n a9a75e6c (Astra D-Y-2712-L fixes; owner rule "viimeisin malli aina oletusmalli"); rollback R189m fc5ef526.
 * 28.12.2026: R189o 4c52f51b (Astra D-Y-2712-L 5 ja 8); rollback R189n a9a75e6c.
 * 29.12.2026: R189p bb9faec8 (Astra D-Y-2812-M1..M3); rollback R189o 4c52f51b.
 * 29.12.2026: R189q 9fcee87b (omistajan 7 mittaa + Astra N1/O/M2); rollback R189p bb9faec8.
 * 30.12.2026: R189r 3114e733 (Astra D-Y-2912-P: KIV 002, reitit, taso, WC, huullokset); rollback R189q 9fcee87b.
 * 30.12.2026: R189s 0710dc4e (Astra kuvakoe: K17 kasijohde 135, parvekekaide +180); rollback R189r 3114e733.
 * 30.12.2026: R189t 75d4e073 (Astra versiovertailu Q3 1-7, kaiteen tolpat 2F); rollback R189s 0710dc4e.
 * 30.12.2026: R189u a1a39f8a (C/B/A-kaiteet ja hatatikkaat D:n mukaan); rollback R189t 75d4e073.
 * 30.12.2026: R189v b3f9607c (Astra nakymavertailu: huoltonakyma normaalin mukaan, V75-paa); rollback R189u a1a39f8a.
 * 30.12.2026: R189w ede97b3c (Astra kuvasovitus: D/C-ulkolaudoitus 3708, hatatikkaiden puolajako 280, kiinnikeparit); rollback R189v b3f9607c.
 * 30.12.2026: R189x 6f21732a (Astra kuvasovitus 2: D/C-tikkaiden johteet ja koukut X 6175/6625, Y -1800, R185); rollback R189w ede97b3c.
 * 30.12.2026: R189y efa17a35 (B/A D-referenssin mukaan: laudoitus 2708, tikkaat ja koukut D/C:n mukaan); rollback R189x 6f21732a.
 * 30.12.2026: R189z cb23eec5 (Astra etelajulkisivu: C/B/A kynnykset, 1F pikkuikkunat ja ovitaustat, koukkujen liitos); rollback R189y efa17a35.
 * 1.1.2027: R190j f98013f4 (Astra 25, ylä-WC:n putkitilat ja itäseinän läpiviennit). Rollback R190i 310b2442.
 * 31.12.2026: R190i 310b2442 (Astra 24, sahkokeskuksen huoltoasento ja saarekkeen pistorasia); rollback R190h 719c1f92.
 * 31.12.2026: R190h 719c1f92 (Astra 23, KIV-lapiviennit ja parvekeovien lasitilat); rollback R190g b7d591b6.
 * 31.12.2026: R190g b7d591b6 (Astra 22, VH, johdot, ovet, tuuletusluukut ja ulkorasiat); rollback R190f 308819ed.
 * 31.12.2026: R190f 308819ed (omistajan ovilehdet H3/H4 845 ja yla-WC 645, Astra R190F: paaoven karmi, parvekeoven lista ja vipu, Savo, terassiovien tiivisteet; tiskiallas); rollback R190e 67163649.
 * 30.12.2026: R190e 67163649 (Astra AVOIMET 01/03: C/B/A-kopioiden asuntotunnukset, terassin ylapuite ja parvekkeen verhousreuna); rollback R190d da4a65ce.
 * 30.12.2026: R190d da4a65ce (oviasentojen sovitukset: varasto, sauna, terassi, parveke, paaoven tapit); rollback R190c 5d4a3a44.
 * 30.12.2026: R190c 5d4a3a44 (H4-saranoiden kiinteat osat karmiin oviasentoja varten); rollback R190b e2ef075b.
 * 30.12.2026: R190b e2ef075b (C/B/A 2F lasiovet D:n mukaan, nakyva lasi 680 x 1460, saranatuet ja reittien paat); rollback R190a ab9c722a.
 * 30.12.2026: R190a ab9c722a (Astra kuvat 16: makuuhuoneen ovi 825 ja saranat, varaston pistorasia, eteisen laitteet); rollback R189z cb23eec5.
 */
export const DESKTOP_START_CANDIDATE_ID = 'c80-r190j-f98013f4-astrakorjaus25-sc19062-sc19065-work-test';

// The renderer can die during a large model load before the viewer's catch
// block runs. A reload in that tab gets one recovery attempt with CURRENT.
export async function runDesktopStartupAttempt(candidateId, load, getStorage = () => window.sessionStorage) {
  const key = 'ylisrinne-viewer:pending-start';
  const tracked = (update) => {
    try { return update(getStorage()); } catch { return undefined; }
  };
  if (tracked(storage => storage.getItem(key)) === candidateId) {
    tracked(storage => storage.removeItem(key));
    return 'interrupted';
  }
  tracked(storage => storage.setItem(key, candidateId));
  try {
    return await load() ? 'loaded' : 'unavailable';
  } finally {
    tracked(storage => {
      if (storage.getItem(key) === candidateId) storage.removeItem(key);
    });
  }
}

const presetOutlineIcon = shapes => `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <g fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
${shapes}
  </g>
</svg>`;

export const DESKTOP_PRESETS = Object.freeze([
  Object.freeze({ id: 'whole-building', label: 'Koko rakennus', aria: 'rakennus kokonaan', icon: presetOutlineIcon(`
    <path d="M2.6 8.3 4.7 4.1H19.3L21.4 8.3Z M3.25 8.3V19.9H20.75V8.3 M7.6 8.3V19.9 M12 8.3V19.9 M16.4 8.3V19.9"/>`) }),
  Object.freeze({ id: 'd-roof', label: 'Koko D katolla', icon: presetOutlineIcon(`
    <path d="M3.6 9.2 12 3.65 20.4 9.2"/>
    <path d="M4.7 9.2H19.3V19.5H4.7Z M4.7 14.35H19.3"/>`) }),
  Object.freeze({ id: 'd-apartment', label: 'Koko D, katto piilossa', icon: presetOutlineIcon(`
    <path d="M3.6 9.2 12 3.65 20.4 9.2" stroke="#8597A3"/>
    <path d="M4.7 9.2H19.3V19.5H4.7Z M4.7 14.35H19.3"/>`) }),
  Object.freeze({ id: 'd-2f', label: 'D yläkerta', icon: presetOutlineIcon(`
    <path d="M3.6 9.2 12 3.65 20.4 9.2" stroke="#8597A3"/>
    <path d="M4.7 14.35V19.5H19.3V14.35" stroke="#8597A3"/>
    <path d="M4.7 9.2H19.3V14.35H4.7Z"/>`) }),
  Object.freeze({ id: 'd-1f', label: 'D alakerta', icon: presetOutlineIcon(`
    <path d="M3.6 9.2 12 3.65 20.4 9.2" stroke="#8597A3"/>
    <path d="M4.7 14.35V9.2H19.3V14.35" stroke="#8597A3"/>
    <path d="M4.7 14.35H19.3V19.5H4.7Z"/>`) }),
  Object.freeze({ id: 'technical', label: 'Talotekniikka korostettuna', toggle: true, icon: presetOutlineIcon(`
    <path d="M3.6 9.2 12 3.65 20.4 9.2 M4.7 9.2V19.5H19.3V9.2" stroke="#8597A3"/>
    <path d="M10.28 16.4H11.8V12.68 M11.8 13.95H14.32"/>
    <circle cx="9.1" cy="16.4" r="1.18"/>
    <circle cx="11.8" cy="11.5" r="1.18"/>
    <circle cx="15.5" cy="13.95" r="1.18"/>`) }),
]);

// Owner 30.12.2026 18.14: the preset menu offers one button per system ("Sähkö korostettuna"...).
// Each icon is the "Talotekniikka korostettuna" house (grey outline) with the system's own mark.
const SYSTEM_HOUSE = `
    <path d="M3.6 9.2 12 3.65 20.4 9.2 M4.7 9.2V19.5H19.3V9.2" stroke="#8597A3"/>`;
export const DESKTOP_SYSTEM_FOCUS = Object.freeze([
  Object.freeze({ id: 'SAHKO', label: 'Sähkö korostettuna', short: 'Sähkö', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M12.9 10.6 10.2 14.7H13.6L11.1 18.2"/>`) }),
  Object.freeze({ id: 'VESI', label: 'Vesi korostettuna (kylmä ja lämmin)', short: 'Vesi', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M12 10.4C12 10.4 9.6 13.2 9.6 15.1A2.4 2.4 0 0 0 14.4 15.1C14.4 13.2 12 10.4 12 10.4Z"/>`) }),
  Object.freeze({ id: 'VIEMARI', label: 'Viemäri korostettuna', short: 'Viemäri', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M7.9 12.1H13.6V19.5 M7.9 10.9V13.3 M12.4 16.2H14.8"/>`) }),
  Object.freeze({ id: 'IV', label: 'Ilmanvaihto korostettuna', short: 'IV', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M7.9 12.2C9.3 11.3 10.6 13.1 12 12.2S14.7 11.3 16.1 12.2 M7.9 15.4C9.3 14.5 10.6 16.3 12 15.4S14.7 14.5 16.1 15.4"/>`) }),
  Object.freeze({ id: 'SADEVESI', site: 'roofwater', label: 'Kattovedet korostettuna', short: 'Kattovedet', icon: presetOutlineIcon(`
    <path d="M4.7 9.2V19.5H19.3V9.2" stroke="#8597A3"/>
    <path d="M3.6 9.2 12 3.65 20.4 9.2 M20.4 9.2V17.6 M18.9 17.6H21.4"/>`) }),
  Object.freeze({ id: 'SALAOJAT', site: 'drainage', label: 'Salaojat korostettuna', short: 'Salaojat', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M2.4 21.4H5 M7 21.4H9.6 M11.6 21.4H14.2 M16.2 21.4H18.8 M20.8 21.4H21.6"/>`) }),
]);

// Site (municipal) networks: the same house with the network drawn in the ground below it.
export const DESKTOP_SITE_FOCUS = Object.freeze([
  Object.freeze({ id: 'SITE_INFRA', site: 'infra', label: 'Vesi ja jätevesi (Locus) korostettuna', short: 'Vesi, jätevesi', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M2.4 21.3H21.6 M12 19.5V21.3"/>`) }),
  Object.freeze({ id: 'SITE_STORM', site: 'storm', label: 'Sadevesiviemäri korostettuna', short: 'Sadevesi', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M2.4 21.3H20.4 M18.6 19.9 20.4 21.3 18.6 22.7"/>`) }),
  Object.freeze({ id: 'SITE_FIBER', site: 'fiber', label: 'Valokuitu korostettuna', short: 'Valokuitu', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M2.4 21.3C5 20.1 7 22.5 9.6 21.3S14.2 20.1 16.8 21.3 19.4 22.5 21.6 21.3"/>`) }),
  Object.freeze({ id: 'SITE_LOWVOLT', site: 'lowvolt', label: 'Pienjännite korostettuna', short: 'Pienjännite', icon: presetOutlineIcon(`${SYSTEM_HOUSE}
    <path d="M2.4 21.3 5.4 20.3 8.4 22.3 11.4 20.3 14.4 22.3 17.4 20.3 21.6 21.3"/>`) }),
]);

// Owner 30.12.2026 18.13: D apartment doors "kaikki kiinni" / "kaikki auki" (plan view: wall,
// door leaf and swing arc). "Mallin asento" keeps the doors as modelled.
export const DESKTOP_DOOR_POSES = Object.freeze([
  Object.freeze({ id: 'model', label: 'D:n ovet mallin asennossa', short: 'Mallin asento', icon: presetOutlineIcon(`
    <path d="M3 17H8.2 M15.8 17H21" stroke="#8597A3"/>
    <path d="M8.2 17V11.2 M8.2 11.2A5.8 5.8 0 0 1 14 17" stroke-dasharray="1.6 1.6"/>`) }),
  Object.freeze({ id: 'closed', label: 'D:n ovet kaikki kiinni', short: 'Kiinni', icon: presetOutlineIcon(`
    <path d="M3 17H8.2 M15.8 17H21" stroke="#8597A3"/>
    <path d="M8.2 17H15.8"/>`) }),
  Object.freeze({ id: 'open', label: 'D:n ovet kaikki auki', short: 'Auki', icon: presetOutlineIcon(`
    <path d="M3 17H8.2 M15.8 17H21" stroke="#8597A3"/>
    <path d="M8.2 17V9.4"/>
    <path d="M8.2 9.4A7.6 7.6 0 0 1 15.8 17" stroke="#8597A3" stroke-dasharray="1.6 1.6"/>`) }),
  Object.freeze({ id: 'storage', label: 'D:n ovet auki, ulkovaraston ovi pääoven sijaan', short: 'Varasto auki', icon: presetOutlineIcon(`
    <path d="M3 17H8.2 M15.8 17H21" stroke="#8597A3"/>
    <path d="M15.8 17V9.4"/>
    <path d="M15.8 9.4A7.6 7.6 0 0 0 8.2 17" stroke="#8597A3" stroke-dasharray="1.6 1.6"/>`) }),
]);

// Hall cabinet doors (front view: two cabinet fronts, closed or turned open).
export const DESKTOP_CABINET_POSES = Object.freeze([
  Object.freeze({ id: 'closed', label: 'Eteiskaapit kiinni', short: 'Kaapit kiinni', icon: presetOutlineIcon(`
    <path d="M5 4.5H19V20H5Z M12 4.5V20"/>
    <path d="M10.4 11V13.5 M13.6 11V13.5"/>`) }),
  Object.freeze({ id: 'open', label: 'Eteiskaapit auki', short: 'Kaapit auki', icon: presetOutlineIcon(`
    <path d="M5 4.5H19V20H5Z" stroke="#8597A3"/>
    <path d="M5 4.5 2.2 6.2V18.3L5 20 M19 4.5 21.8 6.2V18.3L19 20"/>`) }),
]);

// Astra D-Y-3012-ASENNOT 2/2: D balcony glazing in plan (rail, panes; the west pane turns in).
export const DESKTOP_BALCONY_GLASS_POSES = Object.freeze([
  Object.freeze({ id: 'closed', label: 'D:n parvekelasit kiinni', short: 'Kiinni', icon: presetOutlineIcon(`
    <path d="M3 9H21" stroke="#8597A3"/>
    <path d="M3.4 12H7.3 M8.4 12H12.3 M13.4 12H17.3 M18.4 12H20.6"/>`) }),
  Object.freeze({ id: 'one', label: 'D:n parvekelasit, yksi auki', short: 'Yksi auki', icon: presetOutlineIcon(`
    <path d="M3 9H21" stroke="#8597A3"/>
    <path d="M3.6 12.2 4.5 17 M8.4 12H12.3 M13.4 12H17.3 M18.4 12H20.6"/>`) }),
  Object.freeze({ id: 'stacked', label: 'D:n parvekelasit pinossa', short: 'Pinossa', icon: presetOutlineIcon(`
    <path d="M3 9H21" stroke="#8597A3"/>
    <path d="M3.6 12.2 4.5 17 M5.1 12.2 6 17 M6.6 12.2 7.5 17 M8.1 12.2 9 17"/>`) }),
]);

export const DESKTOP_ANGLES = Object.freeze([
  Object.freeze({ id: 'orbit', label: 'Vapaa 3D (perspektiivi)', aria: '3D, vapaa kierto', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <polygon points="15.333 3.500 19.518 7.001 19.518 16.999 15.333 20.500" fill="#8597A3" opacity=".48"/>
  <path d="M4.482 6.087L15.333 3.500L19.518 7.001L19.518 16.999L15.333 20.500L4.482 17.913Z" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M15.333 3.500L15.333 20.500" fill="none" stroke="#F7F8F9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'iso', label: 'Isometrinen', aria: 'isometria', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 12.35l7.6-4.4v8.8l-7.6 4.4z" fill="#8597A3" opacity=".48"/>
  <path d="M12 3.55l7.6 4.4v8.8l-7.6 4.4-7.6-4.4v-8.8zM4.4 7.95l7.6 4.4 7.6-4.4M12 12.35v8.8" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'top', label: 'Pohja ylhäältä', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <rect x="4.15" y="4.15" width="15.7" height="15.7" rx="1" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M5 11.55h8.05m0-6.55v14" fill="none" stroke="#8597A3" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'elev-pos-y', label: 'Julkisivu +Y (pohjoinen, YLIS-G1)', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <rect x="4.5" y="5" width="15" height="15" rx="1.5" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(-2.4 -6.7) scale(1.2)"><path d="M9.8 18.55v-5.05l4.4 5.05v-5.05" fill="none" stroke="#F7F8F9" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>` }),
  Object.freeze({ id: 'elev-neg-y', label: 'Julkisivu −Y (etelä, YLIS-G1)', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <rect x="4.5" y="5" width="15" height="15" rx="1.5" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(-2.4 -6.7) scale(1.2)"><path d="M14 14.08c-.56-.51-1.27-.69-2.04-.69-1.08 0-1.82.51-1.82 1.23 0 .77.67 1.06 1.95 1.4 1.24.33 1.9.69 1.9 1.44 0 .82-.79 1.28-1.95 1.28-.83 0-1.58-.27-2.19-.78" fill="none" stroke="#F7F8F9" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>` }),
  Object.freeze({ id: 'elev-pos-x', label: 'Julkisivu +X (itä, YLIS-G1)', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <rect x="4.5" y="5" width="15" height="15" rx="1.5" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(-2.4 -6.7) scale(1.2)"><path d="M14.25 13.5H9.9v5.05h4.35m-4.3-2.52h3.67" fill="none" stroke="#F7F8F9" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>` }),
  Object.freeze({ id: 'elev-neg-x', label: 'Julkisivu −X (länsi, YLIS-G1)', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <rect x="4.5" y="5" width="15" height="15" rx="1.5" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(-2.4 -6.7) scale(1.2)"><path d="M8.35 13.5l1.63 5.05 2.02-3.62 2.02 3.62 1.63-5.05" fill="none" stroke="#F7F8F9" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>` }),
]);

export const DESKTOP_EDGES = Object.freeze([
  Object.freeze({ id: 'visible', label: 'Näkyvät reunat', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 3.55l7.6 4.4-7.6 4.4-7.6-4.4z" fill="#82919C"/>
  <path d="M4.4 7.95l7.6 4.4v8.8l-7.6-4.4z" fill="#62717D"/>
  <path d="M12 12.35l7.6-4.4v8.8l-7.6 4.4z" fill="#46555F"/>
  <path d="M12 3.55l7.6 4.4v8.8l-7.6 4.4-7.6-4.4v-8.8z" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M4.4 7.95l7.6 4.4 7.6-4.4M12 12.35v8.8" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'object', label: 'Objektireunat', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 3.55l7.6 4.4-7.6 4.4-7.6-4.4z" fill="#4E5F6A"/>
  <path d="M4.4 7.95l7.6 4.4v8.8l-7.6-4.4z" fill="#34444F"/>
  <path d="M12 12.35l7.6-4.4v8.8l-7.6 4.4z" fill="#293941"/>
  <path d="M12 3.55l7.6 4.4v8.8l-7.6 4.4-7.6-4.4v-8.8z" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M4.4 7.95l7.6 4.4 7.6-4.4M12 12.35v8.8" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 3.7v8.65l-7.5 4.35M12 12.35l7.5 4.35" fill="none" stroke="#DCE6ED" stroke-width="1.12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'unified', label: 'Yhdistetyt reunat (myös piilossa olevat)', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 3.55l7.6 4.4-7.6 4.4-7.6-4.4z" fill="#82919C"/>
  <path d="M4.4 7.95l7.6 4.4v8.8l-7.6-4.4z" fill="#62717D"/>
  <path d="M12 12.35l7.6-4.4v8.8l-7.6 4.4z" fill="#46555F"/>
  <path d="M12 3.55l7.6 4.4v8.8l-7.6 4.4-7.6-4.4v-8.8z" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
</svg>` }),
  Object.freeze({ id: 'none', label: 'Ei reunaviivoja', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 3.55l7.6 4.4-7.6 4.4-7.6-4.4z" fill="#82919C"/>
  <path d="M4.4 7.95l7.6 4.4v8.8l-7.6-4.4z" fill="#62717D"/>
  <path d="M12 12.35l7.6-4.4v8.8l-7.6 4.4z" fill="#46555F"/>
</svg>` }),
]);

export const DESKTOP_LAYERS_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 4l8 4.2-8 4.2-8-4.2zM4 12.1l8 4.2 8-4.2M4 16l8 4.2 8-4.2" fill="none" stroke="#F7F8F9" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const DESKTOP_MORE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M5.33 9l6.67 6 6.67-6" fill="none" stroke="#D9E1E7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const DESKTOP_FOLDER_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3.2 6.7a1.3 1.3 0 0 1 1.3-1.3h4.3l2 2h8.7a1.3 1.3 0 0 1 1.3 1.3v8.6a1.3 1.3 0 0 1-1.3 1.3h-15a1.3 1.3 0 0 1-1.3-1.3z" fill="none" stroke="#F7F8F9" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const DESKTOP_NAV_CUBE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 12.35L12.00 6.80" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>
  <polygon points="12,3.2 10.25,6.80 13.75,6.80" fill="currentColor"/>
  <path d="M12 12.35L7.12 15.16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>
  <polygon points="4,16.95 7.99,16.67 6.25,13.64" fill="currentColor"/>
  <path d="M12 12.35L16.88 15.16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>
  <polygon points="20,16.95 17.75,13.64 16.01,16.67" fill="currentColor"/>
</svg>`;

/** Which preset icon is pressed for a viewer state. */
export function activeDesktopPreset({ standardViewPreset, roofVisible }) {
  if (standardViewPreset === 'd-apartment') return roofVisible ? 'd-roof' : 'd-apartment';
  return DESKTOP_PRESETS.some(p => p.id === standardViewPreset) ? standardViewPreset : null;
}
/** Which camera-angle icon is pressed for a viewer state. */
export function activeDesktopAngle({ viewPreset, elevationDirection }) {
  if (viewPreset === 'elevation') {
    const id = `elev-${elevationDirection}`;
    return DESKTOP_ANGLES.some(angle => angle.id === id) ? id : null;
  }
  if (viewPreset === 'isometric') return 'iso';
  return ['orbit', 'top'].includes(viewPreset) ? viewPreset : null;
}

/**
 * Build the toolbar. `actions` = { preset(id), angle(id), edge?(id), layers() }.
 * Returns { root, sync(state) } where state = { preset, angle, technical, layersOpen, edge }.
 */
export function mountDesktopToolbar(doc, actions) {
  const root = doc.createElement('div');
  root.className = 'desk-toolbar';
  root.setAttribute('role', 'toolbar');
  root.setAttribute('aria-label', 'Näkymät ja kuvakulmat');
  const buttons = new Map();
  const group = (name, items, kind) => {
    const g = doc.createElement('div');
    g.className = 'desk-group';
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', name);
    for (const item of items) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'desk-icon';
      b.dataset.deskKind = kind;
      b.dataset.deskId = item.id;
      b.title = item.label;
      // Prefixed so the old menu buttons keep their unique accessible names.
      b.setAttribute('aria-label', `${{ preset: 'Preset', angle: 'Kuvakulma', edge: 'Reunaviivat' }[kind]}: ${item.aria ?? item.label}`);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = item.icon;
      b.addEventListener('click', (event) => { event.stopPropagation(); actions[kind](item.id); });
      buttons.set(`${kind}:${item.id}`, b);
      g.append(b);
    }
    return g;
  };
  root.append(
    group('Presetit', DESKTOP_PRESETS, 'preset'),
    group('Kuvakulmat', DESKTOP_ANGLES, 'angle'),
  );
  if (actions.edge) root.append(group('Reunaviivat', DESKTOP_EDGES, 'edge'));
  const layers = doc.createElement('button');
  layers.type = 'button';
  layers.className = 'desk-icon desk-layers';
  layers.title = 'Layerit';
  layers.setAttribute('aria-label', 'Layerit');
  layers.setAttribute('aria-expanded', 'false');
  layers.innerHTML = DESKTOP_LAYERS_ICON;
  layers.addEventListener('click', (event) => { event.stopPropagation(); actions.layers(); });
  root.append(layers);
  const sync = ({ preset, angle, technical, layersOpen, edge }) => {
    for (const [key, b] of buttons) {
      const [kind, id] = key.split(':');
      const on = kind === 'preset'
        ? (id === 'technical' ? !!technical : id === preset)
        : kind === 'edge' ? id === edge : id === angle;
      b.setAttribute('aria-pressed', String(on));
    }
    layers.setAttribute('aria-expanded', String(!!layersOpen));
  };
  return { root, buttons, layers, sync };
}
