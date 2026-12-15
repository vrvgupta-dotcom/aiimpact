// THE AI AND INDIA TRILOGY — shared site behaviour

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initMapTabs();
});

function initNavToggle() {
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.site-nav__toggle');
  if (!nav || !toggle) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });
  nav.querySelectorAll('.site-nav__links a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });
}

// The three descriptions live in index.html ([data-map-panel]); this shows the
// panel for the selected tab and hides the others.
function initMapTabs() {
  const tabsEl = document.querySelector('[data-map-tabs]');
  const panels = Array.from(document.querySelectorAll('[data-map-panel]'));
  if (!tabsEl || !panels.length) return;
  const tabs = Array.from(tabsEl.querySelectorAll('.map-tab'));

  function render(activeIndex) {
    tabs.forEach((btn, i) => {
      const active = i === activeIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== activeIndex;
    });
  }

  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => render(i));
  });

  render(0);
}
