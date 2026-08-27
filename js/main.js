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

const MAP_TABS = [
  {
    key: 'economy',
    label: 'ECONOMY',
    description:
      'Urban nodes, industrial corridors and labour markets recalibrating around automation, productivity and new work.',
  },
  {
    key: 'democracy',
    label: 'DEMOCRACY',
    description:
      'Institutions, elections and courts absorbing algorithmic tools into the exercise of public power.',
  },
  {
    key: 'social',
    label: 'SOCIAL CONTRACT',
    description:
      'Rural and aspiring India navigating uneven access to opportunity, welfare and inclusion.',
  },
];

function initMapTabs() {
  const tabsEl = document.querySelector('[data-map-tabs]');
  const labelEl = document.querySelector('[data-map-label]');
  const descEl = document.querySelector('[data-map-desc]');
  if (!tabsEl || !labelEl || !descEl) return;

  function render(activeIndex) {
    tabsEl.querySelectorAll('.map-tab').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === activeIndex);
    });
    const active = MAP_TABS[activeIndex];
    labelEl.textContent = active.label;
    descEl.textContent = active.description;
  }

  tabsEl.querySelectorAll('.map-tab').forEach((btn, i) => {
    btn.addEventListener('click', () => render(i));
  });

  render(0);
}
