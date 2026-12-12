(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  // Nav darkens after scrolling
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile sheet
  const burger = document.querySelector('.nav__burger');
  const sheet = document.querySelector('.sheet');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open);
    sheet.classList.toggle('is-open', open);
    sheet.setAttribute('aria-hidden', !open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Menu tabs
  const tabs = document.querySelectorAll('.tabs button');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((b) => b.setAttribute('aria-selected', b === t));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === t.dataset.tab));
  }));

  // Live music line
  const status = document.querySelector('[data-status]');
  if (status) {
    const days = ['Nedelja', 'Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota'];
    const d = new Date().getDay();
    const time = d === 0 || d === 5 || d === 6 ? '21.00' : '20.30';
    status.textContent = `${days[d]} · Muzika uživo od ${time}`;
  }

  if (!hasGsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -20 }); }
    }));
  }

  // Hero intro
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero__bg', { scale: 1.15, duration: 2 })
    .from('.hero__title .line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.2)
    .from('.hero__sub, .hero .btn', { y: 18, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.7)
    .from('.nav', { y: -30, opacity: 0, duration: 0.9 }, 0.5)
    .from('.badge', { scale: 0.5, opacity: 0, duration: 1, ease: 'back.out(1.6)' }, 0.9);

  gsap.to('.hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: 30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Reveals
  gsap.utils.toArray('[data-up]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // Welcome picture parallax
  gsap.fromTo('.welcome__pic img', { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.welcome', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Toma collage drifts at different speeds
  [['.tc--a', -40], ['.tc--b', 60], ['.tc--c', -70], ['.tc--d', 40]].forEach(([sel, y]) => {
    gsap.fromTo(sel, { y: -y / 2 }, { y: y / 2, ease: 'none', scrollTrigger: { trigger: '.toma', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Quote cards float
  gsap.utils.toArray('.q').forEach((q, i) => {
    gsap.fromTo(q, { y: 60 + i * 20 }, { y: -60 - i * 20, ease: 'none', scrollTrigger: { trigger: '.quotes', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
