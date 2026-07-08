document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('is-loaded');

  const header = document.querySelector('[data-site-header]');
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-close-drawer]').forEach((link) => {
    link.addEventListener('click', () => {
      const drawer = link.closest('details');
      if (drawer) drawer.removeAttribute('open');
    });
  });

  const cartDrawer = document.getElementById('CartDrawer');
  const openCartDrawer = () => {
    if (!cartDrawer) return;
    cartDrawer.hidden = false;
    cartDrawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => cartDrawer.classList.add('is-open'));
  };

  const closeCartDrawer = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      if (cartDrawer.classList.contains('is-open')) return;
      cartDrawer.hidden = true;
    }, 250);
  };

  document.querySelectorAll('[data-cart-drawer-open]').forEach((trigger) => {
    trigger.addEventListener('click', openCartDrawer);
  });

  document.querySelectorAll('[data-cart-drawer-close]').forEach((trigger) => {
    trigger.addEventListener('click', closeCartDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCartDrawer();
  });

  document.querySelectorAll('.btn, .shopify-payment-button__button, button:not(.site-header__toggle)').forEach((control) => {
    control.addEventListener('click', (event) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ripple = document.createElement('span');
      const bounds = control.getBoundingClientRect();
      ripple.className = 'button-ripple';
      ripple.style.left = `${event.clientX - bounds.left}px`;
      ripple.style.top = `${event.clientY - bounds.top}px`;
      control.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 500);
    });
  });

  const parallaxItems = document.querySelectorAll('[data-parallax]');
  if (parallaxItems.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let parallaxFrame = null;
    const updateParallax = () => {
      const viewportHeight = window.innerHeight;
      parallaxItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const progress = Math.min(Math.max(bounds.top / viewportHeight, -1), 1);
        item.style.transform = `translateY(${progress * 12}px)`;
      });
      parallaxFrame = null;
    };

    const requestParallaxUpdate = () => {
      if (parallaxFrame) return;
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    };

    requestParallaxUpdate();
    window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
    window.addEventListener('resize', requestParallaxUpdate);
  }
});