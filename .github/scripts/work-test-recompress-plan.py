"""Plan R2 gzip recompression (owner 27.12.2026, vaihe 2): HEAD every registry candidate through the
authenticated machine readback route and list the ones still stored as the exact GLB (identity),
largest first. Read-only. The Worker remains the authority: it accepts the gzip member only when the
decoded bytes match the candidate's pinned size and SHA-256."""
import json
import os
import sys
import urllib.error
import urllib.request

registry_path, out_path, min_bytes, count = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
headers = {
    "CF-Access-Client-Id": os.environ["CF_ACCESS_READBACK_CLIENT_ID"],
    "CF-Access-Client-Secret": os.environ["CF_ACCESS_READBACK_CLIENT_SECRET"],
    "Accept-Encoding": "gzip",
}
with open(registry_path, encoding="utf-8") as handle:
    candidates = sorted(json.load(handle)["candidates"])

identity, gzip_done, missing, small = [], 0, 0, 0
for candidate_id in candidates:
    url = f"https://aapopihkala.fi/private-model/work-test/verify/{candidate_id}.glb"
    request = urllib.request.Request(url, method="HEAD", headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            encoding = (response.headers.get("Content-Encoding") or "").lower()
            length = int(response.headers.get("Content-Length") or "0")
    except urllib.error.HTTPError as error:
        if error.code == 404:
            missing += 1
            continue
        raise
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
    f"({sum(size for size, _ in identity)} B); below threshold {small}; not in R2 {missing}; this batch {len(batch)}"
)
