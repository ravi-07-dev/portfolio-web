/**
 * Modern Developer Portfolio Scripts
 * Ravi Prasad Gupta | Full Stack Engineer
 */

(function () {
  'use strict';

  // 1. Dynamic Typing Effect for Hero Subtitle
  const roles = [
    'Python Backend Architectures (FastAPI & Django)',
    'Scalable RESTful APIs & Microservices',
    'Video Management Systems (VMS & Go)',
    'Full Stack Web Apps (Vue.js & React)',
    'High-Performance Systems & PostgreSQL'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingElement = document.getElementById('dynamicRole');
  const typeSpeed = 90;
  const deleteSpeed = 45;
  const pauseTime = 1800;

  function typeRole() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(typeRole, delay);
  }

  // 2. Header Scroll Effect & Scrollspy
  const header = document.getElementById('siteHeader');
  const navItems = document.querySelectorAll('.nav-item');
  const drawerNavItems = document.querySelectorAll('.drawer-nav-item');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleScroll() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Header background intensity
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // ScrollSpy active link update
    let currentSectionId = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navItems.forEach(function (item) {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + currentSectionId) {
          item.classList.add('active');
        }
      });

      drawerNavItems.forEach(function (item) {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + currentSectionId) {
          item.classList.add('active');
        }
      });
    }
  }

  // 3. Smooth Scrolling for Navigation Links
  function initSmoothScroll() {
    const allNavAnchors = document.querySelectorAll('a[href^="#"]');

    allNavAnchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Close mobile drawer if open
          closeMobileDrawer();
        }
      });
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  // 4. Mobile Navigation Drawer
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerClose');
  const drawerOverlay = document.getElementById('drawerOverlay');

  function openMobileDrawer(e) {
    if (e) {
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
    }
    if (mobileDrawer) {
      mobileDrawer.classList.add('open');
      document.body.classList.add('drawer-open');
    }
  }

  function closeMobileDrawer(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (mobileDrawer) {
      mobileDrawer.classList.remove('open');
      document.body.classList.remove('drawer-open');
    }
  }

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', function (e) {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobileDrawer(e);
      } else {
        openMobileDrawer(e);
      }
    });
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeMobileDrawer);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileDrawer();
    }
  });

  // Auto-close drawer when clicking any link inside the mobile drawer
  const drawerNavLinks = document.querySelectorAll('.drawer-nav a, .btn-drawer-download');
  drawerNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMobileDrawer();
    });
  });

  // 5. Interactive Skill Filter Tabs
  function initSkillFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const skillCards = document.querySelectorAll('.skill-category-card');

    if (!filterTabs.length || !skillCards.length) return;

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        filterTabs.forEach(function (t) { t.classList.remove('active'); });
        this.classList.add('active');

        const filterValue = this.getAttribute('data-filter');

        skillCards.forEach(function (card) {
          const cardCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'flex';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 6. Copy-to-Clipboard with Toast Notification
  const copyToast = document.getElementById('copyToast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(text) {
    if (!copyToast) return;
    if (toastMsg) toastMsg.textContent = text || 'Copied to clipboard!';

    copyToast.classList.add('show');
    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      copyToast.classList.remove('show');
    }, 2400);
  }

  function initCopyButtons() {
    const copyButtons = document.querySelectorAll('[data-copy]');

    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const textToCopy = this.getAttribute('data-copy');
        if (!textToCopy) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(function () {
            showToast('Copied: ' + textToCopy);
          }).catch(function () {
            fallbackCopy(textToCopy);
          });
        } else {
          fallbackCopy(textToCopy);
        }
      });
    });

    const heroCopyBtn = document.getElementById('heroCopyEmail');
    if (heroCopyBtn) {
      heroCopyBtn.addEventListener('click', function () {
        const email = 'ravigupta152000@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            showToast('Email copied: ' + email);
          });
        } else {
          fallbackCopy(email);
        }
      });
    }
  }

  function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast('Copied: ' + text);
    } catch (err) {
      showToast('Press Ctrl+C to copy: ' + text);
    }
    document.body.removeChild(textArea);
  }

  // 7. Interactive Hover Tilt / Card Glow Effect (Micro-interaction)
  function initCardHoverGlow() {
    const cards = document.querySelectorAll('.service-glass-card, .project-glass-card, .metric-card');

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
      });
    });
  }

  // 8. Animate On Scroll (IntersectionObserver - active on desktop only for buttery smooth mobile experience)
  function initScrollObserver() {
    if (!('IntersectionObserver' in window) || window.innerWidth < 768) return;

    const cardsToAnimate = document.querySelectorAll(
      '.service-glass-card, .skill-category-card, .timeline-card-item, .project-glass-card, .edu-card, .pillar-card'
    );

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    cardsToAnimate.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
      observer.observe(el);
    });
  }

  // 9. Auto-Cycling Language Switcher (Python & Go with duration)
  function initTerminalSwitcher() {
    const tabPython = document.getElementById('tabPython');
    const tabGo = document.getElementById('tabGo');
    const slidePython = document.getElementById('slidePython');
    const slideGo = document.getElementById('slideGo');
    const badgesPython = document.getElementById('badgesPython');
    const badgesGo = document.getElementById('badgesGo');
    const terminalBadge = document.getElementById('terminalBadge');
    const terminalCard = document.getElementById('heroTerminalCard');

    if (!tabPython || !tabGo || !slidePython || !slideGo) return;

    let currentLang = 'python';
    let switchInterval = null;
    const switchDuration = 4500; // 4.5 seconds duration per code snippet

    function setLanguage(lang) {
      currentLang = lang;

      if (lang === 'python') {
        tabPython.classList.add('active');
        tabGo.classList.remove('active');
        slidePython.classList.add('active');
        slideGo.classList.remove('active');

        if (badgesPython) badgesPython.classList.add('active');
        if (badgesGo) badgesGo.classList.remove('active');

        if (terminalBadge) {
          terminalBadge.textContent = 'Python 3.12';
          terminalBadge.style.color = '#c084fc';
        }
      } else {
        tabGo.classList.add('active');
        tabPython.classList.remove('active');
        slideGo.classList.add('active');
        slidePython.classList.remove('active');

        if (badgesGo) badgesGo.classList.add('active');
        if (badgesPython) badgesPython.classList.remove('active');

        if (terminalBadge) {
          terminalBadge.textContent = 'Go 1.22';
          terminalBadge.style.color = '#a855f7';
        }
      }
    }

    function startAutoSwitch() {
      stopAutoSwitch();
      switchInterval = setInterval(function () {
        const nextLang = (currentLang === 'python') ? 'go' : 'python';
        setLanguage(nextLang);
      }, switchDuration);
    }

    function stopAutoSwitch() {
      if (switchInterval) {
        clearInterval(switchInterval);
        switchInterval = null;
      }
    }

    tabPython.addEventListener('click', function () {
      setLanguage('python');
      startAutoSwitch();
    });

    tabGo.addEventListener('click', function () {
      setLanguage('go');
      startAutoSwitch();
    });

    // Pause rotation when user is hovering over terminal to read code
    if (terminalCard) {
      terminalCard.addEventListener('mouseenter', stopAutoSwitch);
      terminalCard.addEventListener('mouseleave', startAutoSwitch);
    }

    startAutoSwitch();
  }

  // Initialize Everything on DOM Ready
  document.addEventListener('DOMContentLoaded', function () {
    typeRole();
    initSmoothScroll();
    initSkillFilters();
    initCopyButtons();
    initCardHoverGlow();
    initScrollObserver();
    initTerminalSwitcher();
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  });

})();