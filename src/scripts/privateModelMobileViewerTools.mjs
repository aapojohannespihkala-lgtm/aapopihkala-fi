/**
 * Keep the original interaction-tools node as the viewport-panel dock target.
 * Mobile-only presentation is layered over the canvas, never cloned or moved.
 */
export function mountMobileViewerTools({ toolbar, toggle, tools, mediaQuery, keyboardTarget }) {
  if (!toolbar || !toggle || !tools || !mediaQuery || !keyboardTarget) return () => {};

  const isExpanded = () => toolbar.classList.contains('mobile-tools-open');
  const setExpanded = (expanded, restoreFocus = false) => {
    const next = mediaQuery.matches && Boolean(expanded);
    if (!next && restoreFocus && tools.contains(keyboardTarget.activeElement)) toggle.focus();
    toolbar.classList.toggle('mobile-tools-open', next);
    toggle.setAttribute('aria-expanded', String(next));
  };
  const onToggle = () => {
    if (mediaQuery.matches) setExpanded(!isExpanded());
  };
  const onKeyDown = event => {
    if (event.key !== 'Escape' || !mediaQuery.matches || !isExpanded()) return;
    setExpanded(false, true);
    event.stopPropagation();
  };
  const onBreakpointChange = () => setExpanded(false);

  toggle.addEventListener('click', onToggle);
  keyboardTarget.addEventListener('keydown', onKeyDown);
  mediaQuery.addEventListener?.('change', onBreakpointChange);
  setExpanded(false);
  // Without a running script, the original wrapping toolbar remains usable.
  toolbar.classList.add('mobile-tools-ready');

  return () => {
    toolbar.classList.remove('mobile-tools-ready', 'mobile-tools-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.removeEventListener('click', onToggle);
    keyboardTarget.removeEventListener('keydown', onKeyDown);
    mediaQuery.removeEventListener?.('change', onBreakpointChange);
  };
}
