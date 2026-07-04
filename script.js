// Unified MENU overlay (all devices)
const mobileMenu = document.getElementById('mobileMenu');
const openMenuBtn = document.getElementById('openMenu');
const closeMenuBtn = document.getElementById('closeMenu');
const menuLinks = document.querySelectorAll('.ml');
const contactBtn = document.getElementById('contactBtn');

function openMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'false');
}

// update ARIA expanded state on trigger
if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'false');

openMenuBtn && openMenuBtn.addEventListener('click', openMenu);
closeMenuBtn && closeMenuBtn.addEventListener('click', closeMenu);
menuLinks.forEach(l => l.addEventListener('click', closeMenu));

// Contact button scroll behavior
contactBtn && contactBtn.addEventListener('click', () => {
  const el = document.getElementById('connect');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


// Minimal GSAP reveal-on-scroll (no pinning, no complex timelines)
document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('.hero');

  if (heroSection) {
    heroSection.addEventListener('click', (event) => {
      const rect = heroSection.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.className = 'hero-grid-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      heroSection.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  const revealSelectors = [
    '.hero-title', '.hero-based', '.img-bg', '.hero-services', '.hero-desc', '.hero-bottom > div',
    '.about-title', '.about-screen-title', '.screen-box', '.glass-card', '.skills-list .skill-pill',
    '.works-grid .work-tile', '.service-card', '.services-title', '.connect-title', '.connect-form',
    '.direct-mail', '.floating-contacts', '.menu-links a', '.menu-top'
  ];

  revealSelectors.forEach(sel => {
    gsap.utils.toArray(sel).forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 18,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  });

  gsap.utils.toArray('section').forEach(section => {
    gsap.fromTo(section,
      { opacity: 0.96 },
      {
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          end: 'bottom 10%',
          scrub: 0.6
        }
      }
    );
  });

  window.addEventListener('resize', () => {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  });
});