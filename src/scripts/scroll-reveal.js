/**
 * scroll-reveal.js — Revelado progresivo de secciones y cabecera con IntersectionObserver y CSS.
 * Sustituye GSAP + ScrollTrigger manteniendo el efecto visual y respetando prefers-reduced-motion.
 */

document.documentElement.classList.add('js-enabled');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroElements = Array.from(document.querySelectorAll('.hero-blur-in'));
const revealElements = Array.from(document.querySelectorAll('.gs_reveal'));

function clearWillChange(el) {
  el.addEventListener(
    'transitionend',
    () => {
      el.style.willChange = 'auto';
    },
    { once: true }
  );
}

if (prefersReducedMotion) {
  for (const el of heroElements) {
    el.classList.add('is-revealed');
  }
  for (const el of revealElements) {
    el.classList.add('is-revealed');
  }
} else {
  if (heroElements.length > 0) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroElements.forEach((el, index) => {
          if (el instanceof HTMLElement) {
            el.style.transitionDelay = `${50 + index * 120}ms`;
            clearWillChange(el);
          }
          el.classList.add('is-revealed');
        });
      });
    });
  }

  if (revealElements.length > 0) {
    const revealElement = (el) => {
      if (el instanceof HTMLElement) {
        clearWillChange(el);
      }
      el.classList.add('is-revealed');
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              observer.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.01,
          rootMargin: '0px 0px -15% 0px',
        }
      );

      requestAnimationFrame(() => {
        for (const el of revealElements) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.85) {
            revealElement(el);
          } else {
            observer.observe(el);
          }
        }
      });
    } else {
      for (const el of revealElements) {
        revealElement(el);
      }
    }
  }
}
