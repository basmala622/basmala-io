(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Theme ---------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('basmala-theme');
  const initial = stored || 'dark';
  root.setAttribute('data-theme', initial);

  function setTheme(t){
    root.setAttribute('data-theme', t);
    localStorage.setItem('basmala-theme', t);
    themeToggle?.setAttribute('aria-checked', t === 'light');
  }
  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
  themeToggle?.setAttribute('aria-checked', initial === 'light');

  /* ---------------- Nav scroll state ---------------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active link on scroll */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const linkMap = new Map();
  navLinks.forEach(l => linkMap.set(l.getAttribute('href').replace('#',''), l));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = linkMap.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ---------------- Mobile menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));

  /* ---------------- Role cycler ---------------- */
  const roles = ['Flutter Developer', 'Web Developer', 'Cybersecurity Student', 'Software Developer'];
  const track = document.getElementById('roleTrack');
  if (track) {
    track.innerHTML = roles.map(r => `<span>${r}</span>`).join('');
    let idx = 0;
    if (!reducedMotion) {
      setInterval(() => {
        idx = (idx + 1) % roles.length;
        track.style.transform = `translateY(-${idx * 44}px)`;
      }, 2600);
    }
  }

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Skills tabs ---------------- */
  const tabs = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skill-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).classList.add('active');
    });
  });

  /* ---------------- Project case study modal ---------------- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('modalBody');
  const projectData = {
    nestify: {
      title: 'Nestify', category: 'Real Estate Mobile Application · Flutter',
      overview: 'Nestify is a modern real estate mobile application focused on creating a clean, intuitive, and user-friendly experience for browsing and exploring properties.',
      role: 'Flutter development and UI implementation, translating the property browsing experience into a smooth cross-platform mobile app.',
      tech: ['Flutter', 'Dart', 'Firebase'],
      features: ['Property browsing by category — house, villa, apartment, office', 'Detailed property view with amenities and pricing', 'Saved and viewed listings tracked on the profile', 'Email and Google sign-in flow'],
      images: ['assets/nestify-mockup.png']
    },
    yumquick: {
      title: 'YumQuick', category: 'Food Delivery Mobile Application · Flutter',
      overview: 'YumQuick is a modern food delivery application focused on creating a smooth, intuitive, and engaging mobile experience.',
      role: 'Flutter development and UI implementation across the ordering flow, from browsing dishes to checkout.',
      tech: ['Flutter', 'Dart', 'Firebase'],
      features: ['Dish discovery with search and category filters', 'Detailed dish view with quantity and price controls', 'Cart with subtotal, delivery fee and total breakdown', 'Rating and preparation-time indicators per dish'],
      images: ['assets/yumquick-mockup.png', 'assets/yumquick-screen.png']
    },
    remoteops: {
      title: 'RemoteOps', category: 'Responsive Web Landing Page',
      overview: 'RemoteOps is a modern responsive web experience focused on clean visual design, responsive layouts, and a professional user interface.',
      role: 'Web development and responsive UI implementation for the landing page across desktop and mobile.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      features: ['Responsive dashboard-style hero with live data cards', 'Desktop and mobile presentation of the same interface', 'Clear visual hierarchy for revenue, analytics and status widgets', 'Consistent dark UI system across breakpoints'],
      images: ['assets/remoteops-mockup.png', 'assets/remoteops-browser.png']
    }
  };

  function openModal(key){
    const d = projectData[key];
    if (!d) return;
    modalBody.innerHTML = `
      <span class="category">${d.category}</span>
      <h3>${d.title}</h3>
      <div class="modal-section">
        <h4>Project Overview</h4>
        <p>${d.overview}</p>
      </div>
      <div class="modal-section">
        <h4>My Role</h4>
        <p>${d.role}</p>
      </div>
      <div class="modal-section">
        <h4>Technologies</h4>
        <div class="project-tech">${d.tech.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
      <div class="modal-section">
        <h4>Key Features</h4>
        <ul class="project-features">${d.features.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="modal-section modal-gallery">
        ${d.images.map(src => `<img src="${src}" alt="${d.title} screenshot" loading="lazy">`).join('')}
      </div>
    `;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-project]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(el.dataset.project);
    });
  });
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------------- Service card glow follow ---------------- */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------------- Magnetic buttons ---------------- */
  if (!reducedMotion && window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------------- Custom cursor ---------------- */
  if (!reducedMotion && window.matchMedia('(hover:hover)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-dot';
    document.body.appendChild(cursor);
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .service-card, .project-visual, .skill-chip').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ---------------- Hero canvas particles ---------------- */
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;

    function resize(){
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    }
    function initParticles(){
      const count = Math.min(46, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.4 + 0.4) * devicePixelRatio,
        vx: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
        a: Math.random() * 0.5 + 0.15
      }));
    }
    function tick(){
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    resize(); initParticles(); tick();
    window.addEventListener('resize', () => { resize(); initParticles(); });
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
