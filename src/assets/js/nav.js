document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('site-nav');
  if (!toggle || !menu) return;

  const label = toggle.querySelector('[data-nav-label]');
  const icon = toggle.querySelector('[data-nav-icon]');
  const links = Array.from(menu.querySelectorAll('a'));

  function updateState(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));
    if (label) label.textContent = isOpen ? 'Close' : 'Menu';
    if (icon) icon.textContent = isOpen ? '\u2715' : '\u2630';
  }

  function openMenu() {
    menu.classList.remove('hidden');
    menu.classList.add('flex');
    updateState(true);
  }

  function closeMenu() {
    menu.classList.add('hidden');
    menu.classList.remove('flex');
    updateState(false);
  }

  toggle.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      if (typeof toggle.focus === 'function') toggle.focus();
    }
  });

  links.forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  // Initialize state
  updateState(false);
});

