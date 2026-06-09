/**
 * ByteLink - Router SPA e inicialização global
 */
(function () {
  'use strict';

  const ROUTES = {
    home: 'pages/home.html',
    plans: 'pages/plans.html',
    coverage: 'pages/coverage.html',
    speedtest: 'pages/speedtest.html',
    faq: 'pages/faq.html',
    contact: 'pages/contact.html',
    'client-area': 'pages/client-area.html'
  };

  let currentRoute = 'home';
  let particlesAnimId = null;

  function getRouteFromHash() {
    const hash = (window.location.hash || '#home').slice(1);
    return ROUTES[hash] ? hash : 'home';
  }

  function setActiveNav(route) {
    document.querySelectorAll('.navbar__link, .nav-drawer__links a').forEach((link) => {
      link.classList.toggle('navbar__link--active', link.dataset.route === route);
    });
  }

  function closeDrawer() {
    const drawer = document.getElementById('nav-drawer');
    const toggle = document.getElementById('nav-toggle');
    if (drawer) drawer.classList.remove('nav-drawer--open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (drawer) drawer.setAttribute('aria-hidden', 'true');
  }

  async function loadPage(route) {
    const main = document.getElementById('app-content');
    const path = ROUTES[route];
    if (!main || !path) return;

    main.classList.add('page-transition-out');
    stopParticles();

    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('Página não encontrada');
      const html = await res.text();
      main.innerHTML = html;
      main.classList.remove('page-transition-out');
      main.classList.add('page-transition-in');
      setTimeout(() => main.classList.remove('page-transition-in'), 300);

      currentRoute = route;
      document.title = `ByteLink | ${route.charAt(0).toUpperCase() + route.slice(1).replace('-', ' ')}`;
      setActiveNav(route);
      ByteLink.refreshIcons();
      ByteLink.initReveal();

      initPage(route);
    } catch (err) {
      main.innerHTML = `<div class="container section"><h2>Erro ao carregar página</h2><p>${err.message}</p><a href="#home" class="btn btn--primary">Voltar ao início</a></div>`;
      ByteLink.refreshIcons();
    }
  }

  function initPage(route) {
    const inits = {
      home: initHome,
      plans: () => {},
      coverage: () => window.CoverageModule && CoverageModule.init(),
      speedtest: () => window.SpeedtestModule && SpeedtestModule.init(),
      faq: initFaq,
      contact: () => window.ContactInit && ContactInit(),
      'client-area': () => window.AuthModule && AuthModule.init()
    };
    const fn = inits[route];
    if (fn) fn();
  }

  /* Partículas no hero */
  function initParticles(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, points;

    function resize() {
      const parent = canvas.parentElement;
      w = canvas.width = parent.offsetWidth;
      h = canvas.height = parent.offsetHeight;
      const count = Math.floor((w * h) / 12000);
      points = Array.from({ length: Math.min(count, 80) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      points.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(0, 198, 255, ${0.15 * (1 - dist / 140)})`;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }
      points.forEach((p) => {
        ctx.fillStyle = 'rgba(0, 102, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      particlesAnimId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  function stopParticles() {
    if (particlesAnimId) {
      cancelAnimationFrame(particlesAnimId);
      particlesAnimId = null;
    }
  }

  function initHome() {
    initStatsCounters();
    initHeroCarousel();
    initReviewsCarousel();
    initReviewForm();
    initHomeCepForm();
    initHeroParallax();
    initFaq();
    initChatWidget();
  }

  function initHeroCarousel() {
    const track = document.getElementById('hero-carousel-track');
    const dotsWrap = document.getElementById('hero-carousel-dots');
    const slides = track?.querySelectorAll('.hero-carousel__slide');
    if (!track || !slides?.length) return;

    let idx = 0;
    let interval;

    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-carousel__dot' + (i === 0 ? ' hero-carousel__dot--active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Slide ${i + 1}`);
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        clearInterval(interval);
        goTo(i);
        startAutoplay();
      });
      dotsWrap.appendChild(btn);
    });

    const dots = dotsWrap.querySelectorAll('.hero-carousel__dot');

    function goTo(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, j) => {
        d.classList.toggle('hero-carousel__dot--active', j === idx);
        d.setAttribute('aria-selected', j === idx ? 'true' : 'false');
      });
    }

    function startAutoplay() {
      clearInterval(interval);
      interval = setInterval(() => goTo(idx + 1), 6000);
    }

    const wrap = document.getElementById('hero-carousel');
    wrap?.addEventListener('mouseenter', () => clearInterval(interval));
    wrap?.addEventListener('mouseleave', startAutoplay);

    goTo(0);
    startAutoplay();
  }

  function initStatsCounters() {
    const clients = document.getElementById('stat-clients');
    const cities = document.getElementById('stat-cities');
    const uptime = document.getElementById('stat-uptime');
    if (clients) ByteLink.animateCounter(clients, 12847, 2200);
    if (cities) ByteLink.animateCounter(cities, 18, 1800);
    if (uptime) {
      const el = uptime;
      const start = performance.now();
      const target = 99.9;
      const step = (now) => {
        const p = Math.min((now - start) / 2000, 1);
        el.textContent = (target * p).toFixed(1).replace('.', ',');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  function initReviewsCarousel() {
    const track = document.getElementById('reviews-track');
    const slides = track?.querySelectorAll('.reviews-carousel__slide');
    if (!track || !slides?.length) return;

    let idx = 0;
    let interval;

    function goTo(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
    }

    function startAutoplay() {
      interval = setInterval(() => goTo(idx + 1), 5000);
    }

    document.getElementById('reviews-prev')?.addEventListener('click', () => {
      clearInterval(interval);
      goTo(idx - 1);
      startAutoplay();
    });
    document.getElementById('reviews-next')?.addEventListener('click', () => {
      clearInterval(interval);
      goTo(idx + 1);
      startAutoplay();
    });

    const wrap = document.querySelector('.reviews-carousel');
    wrap?.addEventListener('mouseenter', () => clearInterval(interval));
    wrap?.addEventListener('mouseleave', startAutoplay);

    goTo(0);
    startAutoplay();
  }

  function initReviewForm() {
    const form = document.getElementById('review-form');
    const starContainer = document.getElementById('star-rating');
    const hiddenStars = document.getElementById('review-stars-value');
    if (!form || !starContainer) return;

    let selected = 0;
    starContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        selected = parseInt(btn.dataset.star, 10);
        if (hiddenStars) hiddenStars.value = selected;
        starContainer.querySelectorAll('button').forEach((b, i) => {
          b.classList.toggle('active', i < selected);
        });
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selected) {
        ByteLink.toast('Selecione uma nota de 1 a 5 estrelas', 'error');
        return;
      }
      const name = document.getElementById('review-name')?.value?.trim();
      const text = document.getElementById('review-text')?.value?.trim();
      if (!name || !text || text.length < 10) {
        ByteLink.toast('Preencha nome e depoimento (mín. 10 caracteres)', 'error');
        return;
      }
      ByteLink.toast('Obrigado pela sua avaliação!');
      form.reset();
      selected = 0;
      if (hiddenStars) hiddenStars.value = 0;
      starContainer.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    });
  }

  function initHomeCepForm() {
    const form = document.getElementById('home-cep-form');
    const input = document.getElementById('home-cep-input');
    const result = document.getElementById('home-cep-result');
    if (!form || !input) return;

    input.addEventListener('input', () => {
      let v = input.value.replace(/\D/g, '').slice(0, 8);
      if (v.length > 5) v = v.replace(/^(\d{5})(\d)/, '$1-$2');
      input.value = v;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cep = input.value.replace(/\D/g, '');
      const lookup = ByteLink.lookupCepCoverage(cep);
      if (!result) return;
      if (!lookup.valid) {
        result.className = 'cep-result cep-result--visible';
        result.style.background = 'rgba(239,68,68,0.2)';
        result.style.color = '#fff';
        result.innerHTML = `<strong>CEP inválido</strong><p>${lookup.message}</p>`;
        return;
      }
      const nb = lookup.neighborhood;
      const info = ByteLink.getStatusLabel(nb.status);
      result.className = 'cep-result cep-result--visible';
      result.style.background = 'rgba(34,197,94,0.25)';
      result.style.color = '#fff';
      result.innerHTML = `<strong>${nb.nome}</strong> — ${info.label}<br>Prazo: ${nb.installDays}`;
    });
  }

  function initHeroParallax() {
    const layer = document.getElementById('hero-parallax');
    if (!layer) return;
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.35;
      layer.style.transform = `translateY(${y}px)`;
    }, { passive: true });
  }

  function initChatWidget() {
    const fab = document.getElementById('chat-fab');
    const panel = document.getElementById('chat-panel');
    if (!fab || !panel || fab._bound) return;
    fab._bound = true;
    fab.addEventListener('click', () => {
      panel.classList.toggle('chat-panel--open');
    });
    document.addEventListener('click', (e) => {
      if (!panel.classList.contains('chat-panel--open')) return;
      if (!panel.contains(e.target) && !fab.contains(e.target)) {
        panel.classList.remove('chat-panel--open');
      }
    });
  }

  function initCarousel() {
    const track = document.querySelector('.carousel__track');
    const slides = document.querySelectorAll('.carousel__slide');
    const dots = document.querySelectorAll('.carousel__dot');
    if (!track || !slides.length) return;

    let idx = 0;
    let interval;

    function goTo(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('carousel__dot--active', j === idx));
    }

    function startAutoplay() {
      interval = setInterval(() => goTo(idx + 1), 5000);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        clearInterval(interval);
        goTo(i);
        startAutoplay();
      });
    });

    const carousel = document.querySelector('.carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(interval));
      carousel.addEventListener('mouseleave', startAutoplay);
    }

    goTo(0);
    startAutoplay();
  }

  function initHomeMiniMap() {
    const el = document.getElementById('home-coverage-map');
    if (!el || typeof L === 'undefined') return;

    if (el._map) {
      el._map.remove();
      el._map = null;
    }

    const map = L.map(el, { scrollWheelZoom: false }).setView([-5.7945, -35.211], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    const available = ByteLink.neighborhoods.filter((n) => n.status === 'available').slice(0, 3);
    available.forEach((n) => {
      L.circle([n.lat, n.lng], {
        color: '#22c55e',
        fillColor: '#22c55e',
        fillOpacity: 0.3,
        radius: 400
      }).addTo(map).bindPopup(`<b>${n.nome}</b><br>Cobertura disponível`);
    });

    el._map = map;
    setTimeout(() => map.invalidateSize(), 200);
  }

  function initFaq() {
    document.querySelectorAll('.accordion-item__trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const wasOpen = item.classList.contains('accordion-item--open');
        document.querySelectorAll('.accordion-item').forEach((i) => i.classList.remove('accordion-item--open'));
        if (!wasOpen) item.classList.add('accordion-item--open');
        btn.setAttribute('aria-expanded', !wasOpen);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar--scrolled', window.scrollY > 40);
    });

    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('nav-drawer');
    const overlay = document.getElementById('nav-overlay');
    const closeBtn = document.getElementById('nav-close');

    function openDrawer() {
      drawer.classList.add('nav-drawer--open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
    }

    toggle?.addEventListener('click', openDrawer);
    overlay?.addEventListener('click', closeDrawer);
    closeBtn?.addEventListener('click', closeDrawer);

    document.body.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-route], a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const route = href.slice(1).split('?')[0];
      const scrollId = link.dataset.scroll;

      if (ROUTES[route]) {
        e.preventDefault();
        const isSame = currentRoute === route;
        window.location.hash = route;
        closeDrawer();
        if (scrollId && (isSame || route === 'home')) {
          setTimeout(() => {
            document.getElementById(scrollId)?.scrollIntoView({ behavior: 'smooth' });
          }, isSame ? 0 : 400);
        }
      }
    });
  }

  window.addEventListener('hashchange', () => {
    loadPage(getRouteFromHash());
  });

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initChatWidget();
    if (!window.location.hash) window.location.hash = 'home';
    loadPage(getRouteFromHash());
  });
})();
