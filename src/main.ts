// ===== Header Scroll Effect =====
const header = document.getElementById('header');

function handleScroll() {
  if (window.scrollY > 100) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll);
handleScroll();

// ===== Mobile Navigation Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle?.addEventListener('click', () => {
  navMenu?.classList.toggle('active');
  mobileToggle.classList.toggle('active');
});

// Close menu when clicking a link
if (navMenu) {
  for (const link of navMenu.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle?.classList.remove('active');
    });
  }
}

// ===== Counter Animation =====
function animateCounter(element: HTMLElement, target: number) {
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current).toString();
  }, 16);
}

// Intersection Observer for counter animation
const statsObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.stat-number');
      for (const counter of counters) {
        const element = counter as HTMLElement;
        const target = Number.parseInt(element.dataset.count || '0');
        animateCounter(element, target);
      }
      statsObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

// ===== Fade In Animation on Scroll =====
const fadeElements = document.querySelectorAll('.domain-card, .initiative-card, .flag-item, .partner-logo, .about-grid, .where-grid, .ta-grid, .section-header');

for (const element of fadeElements) {
  element.classList.add('fade-in');
}

const fadeObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  }
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

for (const element of fadeElements) {
  fadeObserver.observe(element);
}

// ===== Smooth Scroll for Anchor Links =====
for (const anchor of document.querySelectorAll('a[href^="#"]')) {
  anchor.addEventListener('click', function(this: HTMLAnchorElement, e: Event) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId && targetId !== '#') {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = header?.offsetHeight || 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
}

// ===== Parallax Effect on Hero =====
const heroBg = document.querySelector('.hero-bg img') as HTMLElement;

window.addEventListener('scroll', () => {
  if (heroBg && window.innerWidth > 768) {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

console.log('R4D International - Website Loaded Successfully');
