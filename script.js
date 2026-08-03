(function () {
  'use strict';

  /* ================================================
     1. HERO WORD SPLIT ANIMATION
  ================================================ */
  function initHeroWords() {
    const headline = document.querySelector('.hero-content h1');
    if (!headline) return;

    const words = headline.textContent.trim().split(' ');
    headline.innerHTML = words
      .map((w) => `<span class="word">${w}</span>`)
      .join(' ');
  }

  /* ================================================
     2. CURSOR GLOW FOLLOWER
  ================================================ */
  function initCursorGlow() {
    const el = document.createElement('div');
    el.className = 'cursor-glow';
    document.body.appendChild(el);

    let mx = 0, my = 0;
    let cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    function animate() {
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      el.style.left = cx + 'px';
      el.style.top = cy + 'px';
      requestAnimationFrame(animate);
    }
    animate();

    const hoverTargets = 'a, button, .btn, .pill, .service-card, .strip-card, .contact-channel, .nav-cta, .logo, .logo-mark';
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest(hoverTargets);
      if (t) el.classList.add('hovering');
    });
    document.addEventListener('mouseout', (e) => {
      const t = e.target.closest(hoverTargets);
      if (t) el.classList.remove('hovering');
    });
  }

  /* ================================================
     3. SCROLL PROGRESS BAR
  ================================================ */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ================================================
     3. ROTATING HERO ROLES
  ================================================ */
  function initHeroRoles() {
    const roles = document.querySelectorAll('.hero-role');
    if (!roles.length) return;

    let current = 0;
    roles[current].classList.add('active');

    setInterval(() => {
      const currentRole = roles[current];
      currentRole.classList.remove('active');
      currentRole.classList.add('fade-out');

      setTimeout(() => {
        currentRole.classList.remove('fade-out');
        current = (current + 1) % roles.length;
        roles[current].classList.add('active');
      }, 400);
    }, 3000);
  }

  /* ================================================
     4. INTERSECTION OBSERVER — REVEAL SECTIONS
  ================================================ */
  function initRevealObserver() {
    const revealElements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger'
    );

    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* ================================================
     3. NAV SCROLL SHADOW
  ================================================ */
  function initNavShadow() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        nav.classList.toggle('scrolled', !entry.isIntersecting);
      },
      { rootMargin: '-1px 0px 0px 0px', threshold: 0 }
    );

    observer.observe(document.querySelector('.hero'));
  }

  /* ================================================
     4. CONTENT STRIP TABS
  ================================================ */
  function initContentStrip() {
    const track = document.getElementById('stripTrack');
    const tabs = document.querySelectorAll('.strip-tab');
    if (!track || !tabs.length) return;

    const contentData = {
      business: [
        {
          title: 'Outreach That Actually Works',
          desc: '3 templates I use daily',
          tag: 'Outreach Tips',
          type: 'business',
          quote: 'The best outreach feels like a conversation, not a pitch.',
        },
        {
          title: 'VA Life: My Morning Routine',
          desc: 'How I structure a remote day',
          tag: 'VA Life',
          type: 'business',
          quote: 'Structure isn\'t rigidity — it\'s freedom to focus.',
        },
        {
          title: 'Cold DM to Client Call',
          desc: 'Real conversation breakdown',
          tag: 'Client Communication',
          type: 'business',
          quote: 'Every "yes" started with a genuine question.',
        },
        {
          title: 'LinkedIn Profile Optimization',
          desc: 'What I changed to get replies',
          tag: 'Outreach Tips',
          type: 'business',
          quote: 'Your profile is your storefront. Make it invite people in.',
        },
      ],
      reviews: [
        {
          title: 'Best CRM for Solo Operators',
          desc: 'Honest comparison review',
          tag: 'Tool Reviews',
          type: 'reviews',
          quote: 'The right tool should work for you, not the other way around.',
        },
        {
          title: 'My Daily Productivity Stack',
          desc: 'Tools I actually use',
          tag: 'Product Reviews',
          type: 'reviews',
          quote: 'I don\'t chase productivity hacks. I chase what actually sticks.',
        },
        {
          title: 'Notion vs. Asana for VAs',
          desc: 'Which one wins?',
          tag: 'Honest Recommendations',
          type: 'reviews',
          quote: 'The best system is the one you\'ll actually use.',
        },
      ],
      faith: [
        {
          title: 'Purpose Over Hustle',
          desc: 'Redefining success',
          tag: 'Faith-Based Reflections',
          type: 'faith',
          quote: 'Success without purpose is just busyness.',
        },
        {
          title: 'Gratitude in the Workday',
          desc: 'A short reflection',
          tag: 'Purpose-Driven Living',
          type: 'faith',
          quote: 'Gratitude is the pause that makes the work meaningful.',
        },
        {
          title: 'Faith & Career: No Separation',
          desc: 'Why I bring my whole self',
          tag: 'Purpose-Driven Living',
          type: 'faith',
          quote: 'I don\'t compartmentalize my faith — I integrate it.',
        },
      ],
    };

    function renderContent(tabId) {
      const items = contentData[tabId] || contentData.business;
      track.style.opacity = '0.4';
      track.style.transform = 'translateY(6px)';

      setTimeout(() => {
        track.innerHTML = items
          .map(
            (item) => `
            <div class="strip-card">
              <div class="strip-card-inner">
                <div class="strip-card-thumb">
                  <div class="pulse-ring"></div>
                  <div class="play-icon">&#9654;</div>
                  <div class="strip-card-overlay">
                    <q>${item.quote}</q>
                    <span class="quote-attribution">key takeaway</span>
                  </div>
                </div>
                <div class="strip-card-body">
                  <span class="tag tag-${item.type}">${item.tag}</span>
                  <h4>${item.title}</h4>
                  <p>${item.desc}</p>
                </div>
              </div>
            </div>
          `
          )
          .join('');

        track.style.opacity = '1';
        track.style.transform = 'translateY(0)';
        track.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      }, 150);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        renderContent(tab.dataset.tab);
      });
    });

    renderContent('business');
  }

  /* ================================================
     5. MOBILE NAV TOGGLE
  ================================================ */
  function initMobileNav() {
    const toggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      toggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  /* ================================================
     6. BACK TO TOP
  ================================================ */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '&#8593;';
    document.body.appendChild(btn);

    const observer = new IntersectionObserver(
      ([entry]) => {
        btn.classList.toggle('visible', !entry.isIntersecting);
      },
      { rootMargin: '0px 0px -300px 0px' }
    );

    const hero = document.querySelector('.hero');
    if (hero) observer.observe(hero);

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ================================================
     7. TIMELINE DOT LETTERS (auto-generate initials)
  ================================================ */
  function initTimelineDots() {
    document.querySelectorAll('.timeline-dot').forEach((dot) => {
      const info = dot
        .closest('.timeline-item')
        .querySelector('.timeline-info h4');
      if (info) {
        const letter = info.textContent.trim().charAt(0).toUpperCase();
        dot.textContent = letter;
      }
    });
  }

  /* ================================================
     8. SMOOTH ANCHOR SCROLL (enhanced)
  ================================================ */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const navHeight = 72;
          const targetPos =
            target.getBoundingClientRect().top +
            window.pageYOffset -
            navHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      });
    });
  }

  /* ================================================
     9. KEYBOARD NAV — ESC closes mobile menu
  ================================================ */
  function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        const toggle = document.getElementById('mobileToggle');
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          toggle.classList.remove('active');
        }
      }
    });
  }

  /* ================================================
     10. 3D CARD TILT (service cards + strip cards)
  ================================================ */
  function initCardTilt() {
    const cards = document.querySelectorAll('.service-card, .strip-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        card.classList.add('tilt-active');
      });

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('tilt-active');
        card.style.transform = '';
      });
    });
  }

  /* ================================================
     11. MAGNETIC BUTTONS
  ================================================ */
  function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const dist = Math.sqrt(x * x + y * y);
        const maxDist = 120;
        const strength = Math.max(0, 1 - dist / maxDist);
        const pullX = x * strength * 0.15;
        const pullY = y * strength * 0.15;
        btn.style.transform = `translate(${pullX}px, ${pullY}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ================================================
     12. TIMELINE PROGRESSIVE RAIL
  ================================================ */
  function initTimelineRail() {
    const rail = document.getElementById('timelineRail');
    const section = document.querySelector('.timeline');
    if (!rail || !section) return;

    function updateRail() {
      const rect = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      const sectionH = rect.height;
      const visible = Math.min(rect.bottom, windowH) - Math.max(rect.top, 0);
      const totalVisible = sectionH + windowH;
      const progress = Math.max(0, Math.min(1, (windowH - rect.top) / (sectionH + windowH * 0.5)));
      rail.style.transform = `scaleY(${progress})`;
    }

    window.addEventListener('scroll', updateRail, { passive: true });
    updateRail();
  }

  /* ================================================
     13. RIPPLE CLICK EFFECT
  ================================================ */
  function initRipple() {
    const targets = document.querySelectorAll('.btn, .nav-cta, .contact-channel');
    if (!targets.length) return;

    targets.forEach((el) => {
      el.addEventListener('click', (e) => {
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        el.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  /* ================================================
     14. INIT
  ================================================ */
  function init() {
    initHeroWords();
    initScrollProgress();
    initHeroRoles();
    initRevealObserver();
    initNavShadow();
    initContentStrip();
    initMobileNav();
    initBackToTop();
    initTimelineDots();
    initSmoothAnchors();
    initKeyboardNav();
    initCardTilt();
    initMagneticButtons();
    initTimelineRail();
    initRipple();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
