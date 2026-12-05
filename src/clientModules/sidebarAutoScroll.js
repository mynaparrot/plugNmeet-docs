// Keeps the docs sidebar in sync with the current page: after each
// navigation (and on direct-link loads) the active sidebar link is scrolled
// into view inside the sidebar container. The page itself never scrolls.
function scrollSidebarToActive() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  var active = document.querySelector(
    '.theme-doc-sidebar-container .menu__link--active',
  );
  if (!active) {
    return;
  }
  // Nearest scrollable ancestor = the sidebar nav, never the page.
  var el = active.parentElement;
  while (el && el !== document.body) {
    if (el.scrollHeight > el.clientHeight + 1) {
      break;
    }
    el = el.parentElement;
  }
  if (!el || el === document.body) {
    return;
  }
  var linkRect = active.getBoundingClientRect();
  var boxRect = el.getBoundingClientRect();
  if (linkRect.top >= boxRect.top && linkRect.bottom <= boxRect.bottom) {
    return;
  }
  el.scrollTop +=
    linkRect.top - boxRect.top - boxRect.height / 2 + linkRect.height / 2;
}

// Called by Docusaurus on every SPA navigation.
export function onRouteDidUpdate() {
  if (typeof window === 'undefined') {
    return;
  }
  window.requestAnimationFrame(scrollSidebarToActive);
  // Categories expand async, so retry once the sidebar settled.
  window.setTimeout(scrollSidebarToActive, 300);
}

// Direct-link loads: the active item may sit far down (e.g. API) and the
// sidebar expands after first paint, so retry a few times.
if (typeof window !== 'undefined') {
  window.requestAnimationFrame(scrollSidebarToActive);
  window.setTimeout(scrollSidebarToActive, 300);
  window.setTimeout(scrollSidebarToActive, 1000);
}
