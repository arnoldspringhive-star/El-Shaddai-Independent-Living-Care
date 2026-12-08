/**
 * El Shaddai Independent Living Care — Interactive Behavior
 * Handles sticky header elevation, accessible mobile drawer, scroll-spy nav,
 * community lifestyle spotlight filtering, scroll reveal, and contact form validation.
 */

(function () {
  'use strict';

  const EMAIL_TARGET = 'Elshaddaiilcare@gmail.com';

  /* --------------------------------------------------------------------------
     1. Sticky Header Elevation & Active Nav Highlighting
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const trackedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);

    const scrollPosition = window.scrollY + 140;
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
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* --------------------------------------------------------------------------
     2. Accessible Mobile Navigation Drawer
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
     3. Gentle Scroll Reveal (Never leaves jumped-to sections hidden)
     -------------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealVisibleItems() {
    const viewportBottom = window.innerHeight + 60;
    revealItems.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportBottom) {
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
     4b. Interactive Google Maps Embed Loader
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
     3c. Service Card "Learn More" Details Dialog
     -------------------------------------------------------------------------- */
  const SERVICE_DETAILS = {
    utilities: {
      eyebrow: 'All-Inclusive Utilities',
      title: 'Simple, All-Inclusive Living',
      desc: 'El Shaddai Independent Living Care simplifies monthly budgeting by bundling essential home utilities into your weekly or monthly living arrangement.',
      points: [
        'High-speed Wi-Fi included throughout the residence',
        'Electricity, water, and gas included with zero surprise utility bills',
        'No long-term or complicated utility contracts to set up'
      ]
    },
    safety: {
      eyebrow: 'Peace & Safety',
      title: 'A Calm, Secure Home-Like Environment',
      desc: 'Designed for men and women who sustain themselves with minimal assistance, our home prioritizes quiet comfort, dignity, and peace of mind.',
      points: [
        'Secure residential entry and quiet neighborhood atmosphere',
        'Caring, supportive management focused on respectful community living',
        'Independent living environment (non-medical; no nursing or assisted living care)'
      ]
    },
    location: {
      eyebrow: 'Convenient Location',
      title: '940 Stockport Drive, Kissimmee, FL 34758',
      desc: 'Well positioned in Kissimmee so residents can stay connected to everyday errands, neighborhood services, and local community resources.',
      points: [
        'Convenient access to public transportation routes',
        'Close to neighborhood grocery stores and everyday essentials',
        'Near local medical offices, with assistance connecting to local resources'
      ]
    }
  };

  const serviceModal = document.getElementById('service-modal');
  const serviceModalBackdrop = document.getElementById('service-modal-backdrop');
  const serviceModalClose = document.getElementById('service-modal-close');
  const serviceModalCta = document.getElementById('service-modal-cta');
  const serviceModalEyebrow = document.getElementById('service-modal-eyebrow');
  const serviceModalTitle = document.getElementById('service-modal-title');
  const serviceModalDesc = document.getElementById('service-modal-desc');
  const serviceModalList = document.getElementById('service-modal-list');
  const learnMoreButtons = Array.from(document.querySelectorAll('.acc-badge--btn[data-detail]'));
  let lastDetailTrigger = null;

  function openServiceModal(key, trigger) {
    const info = SERVICE_DETAILS[key];
    if (!info || !serviceModal) return;

    lastDetailTrigger = trigger || null;
    if (serviceModalEyebrow) serviceModalEyebrow.textContent = info.eyebrow;
    if (serviceModalTitle) serviceModalTitle.textContent = info.title;
    if (serviceModalDesc) serviceModalDesc.textContent = info.desc;
    if (serviceModalList) {
      serviceModalList.innerHTML = '';
      info.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        serviceModalList.appendChild(li);
      });
    }

    serviceModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (serviceModalClose) serviceModalClose.focus();
  }

  function closeServiceModal() {
    if (!serviceModal || serviceModal.hidden) return;
    serviceModal.hidden = true;
    document.body.style.overflow = '';
    if (lastDetailTrigger) lastDetailTrigger.focus();
  }

  learnMoreButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openServiceModal(btn.dataset.detail, btn);
    });
  });

  if (serviceModalClose) serviceModalClose.addEventListener('click', closeServiceModal);
  if (serviceModalBackdrop) serviceModalBackdrop.addEventListener('click', closeServiceModal);
  if (serviceModalCta) serviceModalCta.addEventListener('click', closeServiceModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && serviceModal && !serviceModal.hidden) {
      closeServiceModal();
    }
  });

  /* --------------------------------------------------------------------------
     5. Accessible Contact Inquiry Form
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
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  function validateField(field) {
    const value = field.value.trim();

    if (field.required && !value) {
      return 'Please complete this required field.';
    }

    if (field.type === 'email' && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        return 'Please enter a valid email address.';
      }
    }

    if (field.id === 'inquiry-phone' && value) {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) {
        return 'Please enter a valid 10-digit phone number.';
      }
    }

    return '';
  }

  if (form) {
    const fields = Array.from(form.querySelectorAll('.form-control'));

    fields.forEach((field) => {
      field.addEventListener('blur', () => {
        setFieldError(field, validateField(field));
      });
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
        if (errorMessage && !firstInvalid) {
          firstInvalid = field;
        }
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
        const mailtoUrl = `mailto:${EMAIL_TARGET}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastPreparedText)}`;
        mailtoBtn.setAttribute('href', mailtoUrl);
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
      const fields = Array.from(form.querySelectorAll('.form-control'));
      fields.forEach((field) => setFieldError(field, ''));
      const nameField = document.getElementById('inquiry-name');
      if (nameField) nameField.focus();
    });
  }

  /* --------------------------------------------------------------------------
     6. Dynamic Footer Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
