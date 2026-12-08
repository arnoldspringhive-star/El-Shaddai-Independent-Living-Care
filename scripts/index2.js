/**
 * El Shaddai Independent Living Care — index2.html Interactive Behavior
 * Handles sticky header state, mobile navigation drawer, interactive Living Spaces
 * spotlight switcher, accessible FAQ accordion, scroll reveal, map loader, & form.
 */

(function () {
  'use strict';

  const EMAIL_TARGET = 'Elshaddaiilcare@gmail.com';

  /* --------------------------------------------------------------------------
     1. Sticky Header, Sliding Indicator & Scroll-Spy Active Link
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const desktopNav = document.getElementById('desktop-nav');
  const navIndicator = document.getElementById('nav-indicator');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const trackedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let hoveredNavLink = null;

  function positionNavIndicator(target) {
    if (!desktopNav || !navIndicator) return;
    const link = target || document.querySelector('.desktop-nav .nav-link.is-active') || navLinks[0];
    if (!link) return;

    navIndicator.style.width = `${link.offsetWidth}px`;
    navIndicator.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
    navIndicator.classList.add('is-ready');
  }

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);

    const scrollPosition = window.scrollY + 150;
    let activeId = '#home';

    for (const section of trackedSections) {
      if (section.offsetTop <= scrollPosition) {
        activeId = `#${section.id}`;
      }
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === activeId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (!hoveredNavLink) {
      positionNavIndicator();
    }
  }

  if (desktopNav && navIndicator) {
    navLinks.forEach((link) => {
      link.addEventListener('pointerenter', () => {
        hoveredNavLink = link;
        positionNavIndicator(link);
      });
      link.addEventListener('focus', () => {
        hoveredNavLink = link;
        positionNavIndicator(link);
      });
      link.addEventListener('blur', () => {
        if (hoveredNavLink === link) {
          hoveredNavLink = null;
          requestAnimationFrame(() => positionNavIndicator());
        }
      });
    });

    desktopNav.addEventListener('pointerleave', () => {
      hoveredNavLink = null;
      positionNavIndicator();
    });

    window.addEventListener('resize', () => positionNavIndicator(hoveredNavLink));
    window.addEventListener('load', () => positionNavIndicator(hoveredNavLink));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => positionNavIndicator(hoveredNavLink));
    }
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-menu-close');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-drawer a'));

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.hidden = !isOpen;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen && mobileClose) {
      mobileClose.focus();
    } else if (!isOpen) {
      mobileToggle.focus();
    }
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => setDrawerOpen(true));
    if (mobileClose) mobileClose.addEventListener('click', () => setDrawerOpen(false));
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', () => setDrawerOpen(false));

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Interactive Living Spaces & Services Spotlight Switcher
     -------------------------------------------------------------------------- */
  const SPACE_DATA = {
    rooms: {
      img: 'assets/images/room-private.jpg',
      alt: 'Clean, sunlit, fully furnished bedroom with white linens, navy throw, and silver accent pillows',
      tag: 'Private & Semi-Private Suites',
      title: 'Clean, Move-In-Ready Personal Spaces',
      desc: 'Choose between private and semi-private rooms thoughtfully prepared with clean furnishings so you can settle in smoothly from day one without heavy moving stress.',
      points: [
        'Private and semi-private room arrangements available',
        'Clean, fully furnished, move-in-ready living quarters',
        'All-inclusive high-speed Wi-Fi, electricity, water, and gas'
      ]
    },
    kitchen: {
      img: 'assets/images/kitchen-dining.jpg',
      alt: 'Sunlit residential kitchen with brushed silver hardware, stainless appliances, and oak dining table',
      tag: 'Shared Common Areas',
      title: 'Fully Equipped Kitchens & Dining Spaces',
      desc: 'Prepare home-cooked meals whenever you like in a spotless residential kitchen, and enjoy relaxed dining beside bright garden windows with neighbors and friends.',
      points: [
        'Full-size residential kitchen appliances and bright prep counters',
        'Welcoming dining table set for casual meals and warm conversation',
        'Freedom to keep your own dining preferences and routine'
      ]
    },
    lounge: {
      img: 'assets/images/living-lounge.jpg',
      alt: 'Quiet, comfortable living room lounge with silver seating, navy cushions, and natural window light',
      tag: 'Comfort & Community',
      title: 'Cozy Living Rooms & Quiet Lounges',
      desc: 'Unwind with a book, visit with family, or share afternoon coffee in soft, inviting common rooms crafted for everyday peace and neighborly connection.',
      points: [
        'Comfortable shared living spaces with warm natural light',
        'Calm, respectful household atmosphere for reading and relaxing',
        'Balanced mix of personal privacy and friendly social areas'
      ]
    },
    safety: {
      img: 'assets/images/home-exterior.jpg',
      alt: 'Single-story Kissimmee residential home exterior with landscaped lawn and welcoming front entrance',
      tag: 'Peace & Safety',
      title: 'Secure Entry & Quiet Residential Setting',
      desc: 'Located in a peaceful Kissimmee neighborhood with secure entry and supportive management, offering everyday peace of mind for self-sustaining adults.',
      points: [
        'Secure entry and well-maintained neighborhood residence',
        'Supportive, caring management committed to dignity and respect',
        'Quiet atmosphere built for comfortable independent living'
      ]
    },
    location: {
      img: 'assets/images/convenient-location.jpg',
      alt: 'Sunlit tree-lined Kissimmee neighborhood avenue with smooth sidewalks and transit shelter nearby',
      tag: 'Convenient Location',
      title: 'Close to Transit, Groceries & Local Offices',
      desc: 'Situated at 940 Stockport Drive, Kissimmee, FL 34758 with practical access to everyday neighborhood essentials and local resource connections.',
      points: [
        'Accessible public transportation routes nearby',
        'Close to grocery stores, neighborhood shops, and medical offices',
        'Helpful assistance connecting with local Kissimmee community resources'
      ]
    }
  };

  const spaceTabs = Array.from(document.querySelectorAll('.space-tab[data-space]'));
  const spotlightImg = document.getElementById('spotlight-img');
  const spotlightTag = document.getElementById('spotlight-tag');
  const spotlightTitle = document.getElementById('spotlight-title');
  const spotlightDesc = document.getElementById('spotlight-desc');
  const spotlightPoints = document.getElementById('spotlight-points');

  function activateSpaceTab(tab) {
    const key = tab.dataset.space;
    const item = SPACE_DATA[key];
    if (!item) return;

    spaceTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (spotlightImg) {
      spotlightImg.classList.add('is-swapping');
      spotlightImg.src = item.img;
      spotlightImg.alt = item.alt;
      requestAnimationFrame(() => spotlightImg.classList.remove('is-swapping'));
    }
    if (spotlightTag) spotlightTag.textContent = item.tag;
    if (spotlightTitle) spotlightTitle.textContent = item.title;
    if (spotlightDesc) spotlightDesc.textContent = item.desc;
    if (spotlightPoints) {
      spotlightPoints.innerHTML = '';
      item.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        spotlightPoints.appendChild(li);
      });
    }
  }

  spaceTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateSpaceTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const nextIndex = event.key === 'ArrowDown'
        ? (index + 1) % spaceTabs.length
        : (index - 1 + spaceTabs.length) % spaceTabs.length;
      const nextTab = spaceTabs[nextIndex];
      nextTab.focus();
      activateSpaceTab(nextTab);
    });
  });

  /* --------------------------------------------------------------------------
     4. Accessible FAQ Accordion
     -------------------------------------------------------------------------- */
  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherId = other.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* --------------------------------------------------------------------------
     5. Gentle Scroll Reveal (Ensures jumped-to sections stay visible)
     -------------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealVisibleItems() {
    const viewportBottom = window.innerHeight + 60;
    revealItems.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= viewportBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisibleItems, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleItems, 60));
    revealVisibleItems();
  }

  /* --------------------------------------------------------------------------
     6. Interactive Google Maps Loader
     -------------------------------------------------------------------------- */
  const loadMapBtn = document.getElementById('load-map-btn');
  const mapEmbedWrap = document.getElementById('map-embed-wrap');

  if (loadMapBtn && mapEmbedWrap) {
    loadMapBtn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.className = 'map-frame';
      iframe.title = 'Google Map showing 940 Stockport Drive, Kissimmee, FL 34758';
      iframe.src = 'https://maps.google.com/maps?q=940%20Stockport%20Drive,%20Kissimmee,%20FL%2034758&t=m&z=15&ie=UTF8&iwloc=&output=embed';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      mapEmbedWrap.innerHTML = '';
      mapEmbedWrap.appendChild(iframe);
    });
  }

  /* --------------------------------------------------------------------------
     7. Accessible Contact Inquiry Form
     -------------------------------------------------------------------------- */
  const form = document.getElementById('inquiry-form');
  const statusBox = document.getElementById('form-status');
  const statusSummary = document.getElementById('form-status-summary');
  const mailtoBtn = document.getElementById('form-mailto-link');
  const copyBtn = document.getElementById('form-copy-btn');
  const resetBtn = document.getElementById('form-reset-btn');

  let lastPreparedText = '';

  function setFieldError(field, message) {
    const errorEl = document.getElementById(`${field.id}-error`);
    const hasError = Boolean(message);
    field.setAttribute('aria-invalid', String(hasError));
    if (errorEl) errorEl.textContent = message || '';
  }

  function validateField(field) {
    const value = field.value.trim();
    if (field.required && !value) {
      return 'Please complete this required field.';
    }
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address.';
    }
    if (field.id === 'inquiry-phone' && value && value.replace(/\D/g, '').length < 10) {
      return 'Please enter a valid 10-digit phone number.';
    }
    return '';
  }

  if (form) {
    const fields = Array.from(form.querySelectorAll('.form-control'));

    fields.forEach((field) => {
      field.addEventListener('blur', () => setFieldError(field, validateField(field)));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, validateField(field));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach((field) => {
        const errorMessage = validateField(field);
        setFieldError(field, errorMessage);
        if (errorMessage && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const name = document.getElementById('inquiry-name').value.trim();
      const email = document.getElementById('inquiry-email').value.trim();
      const phone = document.getElementById('inquiry-phone').value.trim();
      const interest = document.getElementById('inquiry-interest').value;
      const preferred = document.getElementById('inquiry-preferred').value;
      const message = document.getElementById('inquiry-message').value.trim();

      const subject = `Independent Living Inquiry - ${interest} (${name})`;
      const bodyLines = [
        'Hello El Shaddai Independent Living Care,',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Topic of Interest: ${interest}`,
        `Preferred Contact Method: ${preferred}`,
        '',
        'Message:',
        message
      ];

      lastPreparedText = bodyLines.join('\n');

      if (mailtoBtn) {
        mailtoBtn.setAttribute(
          'href',
          `mailto:${EMAIL_TARGET}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastPreparedText)}`
        );
      }

      if (statusSummary) {
        statusSummary.textContent = `Thank you, ${name}. Your inquiry details regarding "${interest}" are ready to send directly to ${EMAIL_TARGET}, or you may call us directly at 352-881-3673.`;
      }

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!lastPreparedText) return;
      try {
        await navigator.clipboard.writeText(lastPreparedText);
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Inquiry Details Copied';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2500);
      } catch {
        copyBtn.textContent = 'Select & Copy From Email';
      }
    });
  }

  if (resetBtn && form && statusBox) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      statusBox.hidden = true;
      Array.from(form.querySelectorAll('.form-control')).forEach((field) => setFieldError(field, ''));
      const nameField = document.getElementById('inquiry-name');
      if (nameField) nameField.focus();
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
