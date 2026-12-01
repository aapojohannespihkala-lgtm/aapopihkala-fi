import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

// Owner 22.11.2026: a layout resize must not reset the user's camera. 1.12.2026: toggling Talotekniikka in a D view
// changed the status line, the canvas resize refitted the elevation/top camera and the view jumped (transition
// matrix R55/R58). The resize branch keeps the ortho pose (target, direction, visible height) for isometric,
// elevation and top/bottom alike and only fits when there is no pose yet.
const source = readFileSync(new URL('../../src/pages/private-model/index.astro', import.meta.url), 'utf8');
const start = source.indexOf('const updateSize = () => {');
const body = source.slice(start, source.indexOf('const computeContentFitBounds', start));

test('a layout resize keeps the elevation and top/bottom pose instead of refitting', () => {
  assert.ok(start > 0);
  const keep = body.indexOf('if (halfHeight > 0) {');
  const elevationFit = body.indexOf('fitElevationCamera(activeElevationDirection)');
  const axisFit = body.indexOf('fitAxisCamera(canvas.dataset.viewPreset)');
  assert.ok(keep > 0 && elevationFit > keep && axisFit > keep, 'fits only as the fallback after the keep-pose branch');
  assert.match(body.slice(keep, elevationFit + 60), /\} else if \(activeElevationDirection\) fitElevationCamera\(activeElevationDirection\)/);
  assert.match(body.slice(keep, elevationFit), /updateHeightScale\(\)/);
});

test('an isometric/elevation pose restores its exact camera distance', () => {
  const apply = source.slice(source.indexOf('const deskApplyPose ='), source.indexOf('const deskCurrentAngle ='));
  const capture = source.slice(source.indexOf('const deskCapturePose ='), source.indexOf('const deskApplyPose ='));
  assert.match(capture, /kind: 'iso', target: isoControls\.target\.clone\(\), distance: offset\.length\(\)/);
  assert.match(apply, /pose\.kind === 'iso' && \(pose\.distance \?\? 0\) > 1e-6\s*\? pose\.distance! : Math\.max\(halfHeight \* 6, 50\)/);
});
