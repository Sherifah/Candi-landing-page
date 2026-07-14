const navToggle = document.getElementById('navToggle');
const navbar = navToggle.closest('.navbar');

navToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

const wordmark = document.querySelector('.footer__wordmark');

wordmark.addEventListener('click', () => {
  wordmark.classList.remove('is-squished');
  void wordmark.offsetWidth;
  wordmark.classList.add('is-squished');
});

wordmark.addEventListener('animationend', () => {
  wordmark.classList.remove('is-squished');
});

const preloader = document.getElementById('preloader');

if (preloader) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('no-scroll');

  const finishIntro = () => {
    preloader.classList.add('is-exiting');
    const exitDuration = prefersReducedMotion ? 400 : 700;
    setTimeout(() => {
      preloader.remove();
      document.body.classList.remove('no-scroll');
    }, exitDuration);
  };

  if (prefersReducedMotion) {
    setTimeout(finishIntro, 300);
  } else {
    const letters = preloader.querySelectorAll('.preloader__letter');
    const lastLetter = letters[letters.length - 1];
    lastLetter.addEventListener('animationend', () => {
      setTimeout(finishIntro, 350);
    }, { once: true });
  }
}
