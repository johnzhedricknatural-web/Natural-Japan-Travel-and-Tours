/* OTAKU ODYSSEY — lightweight JavaScript interactions */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation: add a compact menu button without requiring extra HTML.
  const navbar = document.querySelector('.navbar');
  const nav = navbar?.querySelector('nav');
  if (navbar && nav) {
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.type = 'button';
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-controls', 'primary-navigation');
    menuButton.textContent = '☰ Menu';
    nav.id = 'primary-navigation';
    navbar.insertBefore(menuButton, nav);
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '✕ Close' : '☰ Menu';
    });
  }

  // Gentle reveal as sections enter the viewport; respects reduced-motion settings.
  const revealTargets = document.querySelectorAll('.section-head, .dest-card, .package-card, .split, .feature-row, .value, .step, .cta');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(element => {
      element.classList.add('reveal');
      observer.observe(element);
    });
  }

  // Package filters are generated only on the tour packages page.
  const packageGrid = document.querySelector('.package-grid');
  if (packageGrid && document.querySelector('title')?.textContent.includes('Tour Packages')) {
    const cards = [...packageGrid.querySelectorAll('.package-card')];
    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';
    filterBar.setAttribute('aria-label', 'Filter tour packages');
    const filters = [
      { label: 'All experiences', key: 'all' },
      { label: 'Tokyo', key: 'tokyo' },
      { label: 'Multi-city', key: 'multi' }
    ];
    filters.forEach((filter, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `filter-btn${index === 0 ? ' active' : ''}`;
      button.textContent = filter.label;
      button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        filterBar.querySelectorAll('button').forEach(item => {
          item.classList.remove('active');
          item.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        cards.forEach(card => {
          const text = card.textContent.toLowerCase();
          const matches = filter.key === 'all' ||
            (filter.key === 'tokyo' && text.includes('tokyo')) ||
            (filter.key === 'multi' && (text.includes('multi-city') || text.includes('kyoto') || text.includes('osaka')));
          card.classList.toggle('is-hidden', !matches);
        });
      });
      filterBar.appendChild(button);
    });
    packageGrid.parentNode.insertBefore(filterBar, packageGrid);
  }

  // Friendly front-end inquiry feedback. No information is sent or stored online.
  const inquiryForm = document.querySelector('.form-card');
  if (inquiryForm) {
    const feedback = document.createElement('p');
    feedback.className = 'form-feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    inquiryForm.appendChild(feedback);
    const dateField = inquiryForm.querySelector('input[type="date"]');
    if (dateField) dateField.min = new Date().toISOString().split('T')[0];

    inquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!inquiryForm.reportValidity()) return;
      const travelerName = inquiryForm.querySelector('[name="Full name"]')?.value.trim() || 'traveler';
      feedback.textContent = `Thank you, ${travelerName}! Your sample inquiry is ready. This student-project form does not send or save bookings online.`;
      feedback.classList.add('show');
      feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
