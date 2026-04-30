/* ========================================
   PORTFOLIO — INTERACTIONS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Navigation scroll effect ---
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    updateActiveLink();
  });

  function updateActiveLink() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  // --- Mobile menu toggle ---
  const toggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.querySelector('.nav__links');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- Scroll reveal ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Projects data ---
  const projectsData = [
    {
      id: 'throughtheireyes',
      title: 'Through Their Eyes',
      category: 'Editorial Design',
      description: 'An editorial design project titled Through Their Eyes.',
      cover: 'mind map/Screenshot 2026-04-30 192123.png',
      images: [
        'mind map/Screenshot 2026-04-30 192123.png'
      ]
    },
    {
      id: 'editorialtype',
      title: 'Editorial Type Design',
      category: 'Type Design',
      description: 'Custom editorial typography and layout design.',
      cover: 'typeface project/Screenshot 2026-04-30 192159.png',
      images: [
        'typeface project/Screenshot 2026-04-30 192159.png'
      ]
    },
    {
      id: 'logofolio',
      title: 'Logofolio',
      category: 'Branding / Identity',
      description: 'Collection of logo designs',
      cover: 'logofolio.png',
      images: ['logofolio.png']
    }
  ];

  // --- Lightbox ---
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxBody = document.getElementById('lightbox-body');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.dataset.project;
      const project = projectsData.find(p => p.id === projectId);
      if (!project) return;

      lightboxTitle.textContent = project.title;
      lightboxCategory.textContent = project.category;
      lightboxBody.innerHTML = '';

      project.images.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = project.title;
        img.className = 'lightbox__image';
        img.loading = 'lazy';
        lightboxBody.appendChild(img);
      });

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // --- Smooth scroll for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
        const top = target.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Parallax hero text ---
  const heroContent = document.querySelector('.hero__content');
  window.addEventListener('scroll', () => {
    if (heroContent) {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.3;
      heroContent.style.transform = `translateY(${rate}px)`;
      heroContent.style.opacity = 1 - (scrolled / 700);
    }
  });

  // Initial active link
  updateActiveLink();
});
