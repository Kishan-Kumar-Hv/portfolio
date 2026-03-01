(() => {
  const body = document.body;
  window.requestAnimationFrame(() => body.classList.add('is-loaded'));

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || '';
        let value = 0;
        const duration = 950;
        const increment = Math.max(1, Math.ceil(target / (duration / 16)));

        const step = () => {
          value += increment;
          if (value >= target) {
            el.textContent = `${target}${suffix}`;
            observer.unobserve(el);
            return;
          }
          el.textContent = `${value}${suffix}`;
          window.requestAnimationFrame(step);
        };

        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.45 });

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;
        filterButtons.forEach((item) => item.classList.remove('is-active'));
        button.classList.add('is-active');

        projectCards.forEach((card) => {
          const tags = (card.dataset.tags || '').split(' ');
          const shouldShow = category === 'all' || tags.includes(category);
          card.classList.toggle('hidden', !shouldShow);
        });
      });
    });
  }

  const contactForm = document.querySelector('#contact-form');
  const formResult = document.querySelector('#form-result');
  if (contactForm && formResult) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameField = contactForm.querySelector('input[name="name"]');
      const name = nameField ? nameField.value.trim() : 'there';
      formResult.textContent = `Thanks ${name}. Message drafted. Connect this form to your backend/email API to receive submissions.`;
      formResult.classList.remove('hidden');
      contactForm.reset();
    });
  }
})();
