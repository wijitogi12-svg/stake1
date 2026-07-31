const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const menuPanel = document.querySelector('[data-menu-panel]');
const featureToggles = Array.from(document.querySelectorAll('[data-feature-target]'));
const featurePanels = Array.from(document.querySelectorAll('[data-feature-panel]'));
const faqItems = Array.from(document.querySelectorAll('[data-faq-item]'));
const yearNode = document.querySelector('[data-year]');

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const syncHeader = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
};

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

if (menuToggle && menuPanel) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuPanel.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  menuPanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuPanel.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

const activateFeature = (targetName) => {
  featureToggles.forEach((toggle) => {
    const isActive = toggle.dataset.featureTarget === targetName;
    toggle.classList.toggle('is-active', isActive);
    toggle.setAttribute('aria-pressed', String(isActive));
  });

  featurePanels.forEach((panel) => {
    const isActive = panel.dataset.featurePanel === targetName;
    panel.hidden = !isActive;
  });
};

if (featureToggles.length && featurePanels.length) {
  featureToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => activateFeature(toggle.dataset.featureTarget));
  });
  activateFeature(featureToggles[0].dataset.featureTarget);
}

faqItems.forEach((item) => {
  const trigger = item.querySelector('[data-faq-trigger]');
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    const willOpen = !item.classList.contains('is-open');
    faqItems.forEach((entry) => {
      entry.classList.remove('is-open');
      const button = entry.querySelector('[data-faq-trigger]');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});
