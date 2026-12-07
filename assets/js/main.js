(() => {
  const year = document.getElementById('yr');
  if (year) year.textContent = String(new Date().getFullYear());

  const burger = document.getElementById('burger');
  const navlinks = document.getElementById('navlinks');
  if (burger && navlinks) {
    const close = () => {
      navlinks.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    };
    burger.addEventListener('click', () => {
      const open = !navlinks.classList.contains('is-open');
      navlinks.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    navlinks.addEventListener('click', event => {
      if (event.target.closest('a')) close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1000) close();
    });
  }

  const preloader = document.querySelector('[data-preloader]');
  if (preloader) {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      preloader.classList.add('is-done');
    };
    window.addEventListener('load', finish);
    setTimeout(finish, 1400);
  }

  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');
  if (quoteForm && formStatus) {
    const required = Array.from(quoteForm.querySelectorAll('[required]'));
    required.forEach(field => {
      field.addEventListener('input', () => {
        if (field.checkValidity()) field.removeAttribute('aria-invalid');
      });
    });
    quoteForm.addEventListener('submit', event => {
      let invalid = null;
      required.forEach(field => {
        if (!field.checkValidity()) {
          field.setAttribute('aria-invalid', 'true');
          if (!invalid) invalid = field;
        } else {
          field.removeAttribute('aria-invalid');
        }
      });
      if (invalid) {
        event.preventDefault();
        formStatus.textContent = 'Please complete the required name and phone fields before sending.';
        formStatus.className = 'form-status is-visible is-error';
        invalid.focus();
        return;
      }
      formStatus.textContent = 'Opening your email app with your quote details — or call (08) 9459 6307 directly.';
      formStatus.className = 'form-status is-visible';
    });
  }
})();
