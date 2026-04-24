(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');

  if (nav && toggle) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('is-open');
      setOpen(!isOpen);
    });

    nav.addEventListener('click', (e) => {
      const el = e.target;
      if (!(el instanceof HTMLElement)) return;
      if (el.matches('a[href^="#"]')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });

    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!(t instanceof Node)) return;
      if (nav.contains(t) || toggle.contains(t)) return;
      setOpen(false);
    });
  }

  // Tabs
  const tabsRoot = document.querySelector('[data-tabs]');
  if (tabsRoot) {
    const tabs = [...tabsRoot.querySelectorAll('[data-tab]')];
    const panels = [...tabsRoot.querySelectorAll('[data-panel]')];

    const activate = (name) => {
      for (const tab of tabs) {
        const isActive = tab.getAttribute('data-tab') === name;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      }

      for (const panel of panels) {
        const isActive = panel.getAttribute('data-panel') === name;
        panel.classList.toggle('is-active', isActive);
      }
    };

    tabsRoot.addEventListener('click', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      const btn = t.closest('[data-tab]');
      if (!(btn instanceof HTMLElement)) return;
      const name = btn.getAttribute('data-tab');
      if (!name) return;
      activate(name);
    });
  }

  // Reveal on scroll
  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  if (revealEls.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (const el of revealEls) io.observe(el);
  }
})();
