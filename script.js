const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
progress.innerHTML = '<span></span>';
document.body.prepend(progress);

const revealSelectors = [
  '.section-heading',
  '.stats div',
  '.project-card',
  '.skill-panel > div',
  '.timeline article',
  '.contact-section',
  '.site-footer',
];

const revealElements = document.querySelectorAll(revealSelectors.join(', '));

revealElements.forEach((element, index) => {
  element.classList.add('reveal');

  if (
    element.matches('.project-card') ||
    element.matches('.skill-panel > div') ||
    element.matches('.timeline article') ||
    element.matches('.stats div')
  ) {
    element.classList.add(`reveal-delay-${(index % 3) + 1}`);
  }
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (reducedMotion.matches) {
  revealElements.forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.14,
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

const updateScrollEffects = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
  const heroShift = Math.min(window.scrollY * 0.08, 42);

  document.documentElement.style.setProperty('--scroll-progress', progressValue.toFixed(4));
  document.documentElement.style.setProperty('--hero-shift', `${heroShift}px`);
};

updateScrollEffects();
window.addEventListener('scroll', updateScrollEffects, { passive: true });
window.addEventListener('resize', updateScrollEffects);
