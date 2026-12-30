/**
 * MS. Q Cafe & Restaurant — Interactive Behaviour
 * - Sticky header state
 * - Mobile navigation drawer
 * - Dynamic Menu rendering from MENU_COURSES (js/menu-data.js)
 * - Subtle IntersectionObserver scroll reveal
 * - Reservation form validation & WhatsApp / Email dispatch
 */

(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta');

  /* ------------------------------------------------------------------------
     1. Sticky Header on Scroll
     ------------------------------------------------------------------------ */
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     3. Dynamic Menu Rendering (reads from MENU_COURSES in js/menu-data.js)
     ------------------------------------------------------------------------ */
  const tabsContainer = document.getElementById('menu-tabs');
  const menuPanel = document.getElementById('menu-panel');

  function formatPrice(amount) {
    return `GH₵ ${Number(amount).toFixed(0)}`;
  }

  function renderCourse(courseId) {
    if (!menuPanel || typeof MENU_COURSES === 'undefined') return;
    const course = MENU_COURSES.find((c) => c.id === courseId) || MENU_COURSES[0];
    if (!course) return;

    const introHtml = course.intro
      ? `<p class="menu-course-intro">${course.intro}</p>`
      : '';

    const itemsHtml = course.items
      .map(
        (item) => `
        <article class="menu-item">
          <div class="menu-item__header">
            <h3 class="menu-item__name">${item.name}${item.tag ? ` <span class="menu-item__tag">${item.tag}</span>` : ''}</h3>
            <span class="menu-item__price">${formatPrice(item.price)}</span>
          </div>
          ${item.description ? `<p class="menu-item__desc">${item.description}</p>` : ''}
        </article>
      `
      )
      .join('');

    menuPanel.innerHTML = `${introHtml}<div class="menu-grid">${itemsHtml}</div>`;
  }

  function initMenu() {
    if (!tabsContainer || typeof MENU_COURSES === 'undefined' || !MENU_COURSES.length) return;

    tabsContainer.innerHTML = MENU_COURSES.map(
      (course, index) => `
      <button
        type="button"
        role="tab"
        class="menu-tab ${index === 0 ? 'is-active' : ''}"
        aria-selected="${index === 0 ? 'true' : 'false'}"
        data-course="${course.id}"
      >
        ${course.label}
      </button>
    `
    ).join('');

    tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.menu-tab');
      if (!btn) return;

      tabsContainer.querySelectorAll('.menu-tab').forEach((tab) => {
        tab.classList.remove('is-active');
        tab.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderCourse(btn.dataset.course);
    });

    renderCourse(MENU_COURSES[0].id);
  }

  initMenu();

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Reservations Form (WhatsApp & Email)
     ------------------------------------------------------------------------ */
  const reserveForm = document.getElementById('reservation-form');
  const formStatus = document.getElementById('form-status');
  const dateInput = document.getElementById('res-date');
  const emailBtn = document.getElementById('reserve-email-btn');
  const floatingWa = document.getElementById('floating-whatsapp');

  // Prevent selecting past dates
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // Sync floating WhatsApp link with RESTAURANT_CONFIG
  if (floatingWa && typeof RESTAURANT_CONFIG !== 'undefined') {
    const prefill = encodeURIComponent(
      'Hello MS. Q Cafe & Restaurant, I would like to inquire about a table reservation.'
    );
    floatingWa.href = `https://api.whatsapp.com/send/?phone=${RESTAURANT_CONFIG.whatsappNumber}&text=${prefill}&type=phone_number&app_absent=0`;
  }

  function getBookingData() {
    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const notes = document.getElementById('res-notes').value.trim();
    return { name, phone, date, time, guests, notes };
  }

  function validateBooking(data) {
    if (!data.name || !data.phone || !data.date || !data.time || !data.guests) {
      if (formStatus) {
        formStatus.textContent = 'Please complete all required reservation fields.';
      }
      return false;
    }
    return true;
  }

  function buildBookingMessage(data) {
    const lines = [
      'Table Reservation Request — MS. Q Cafe & Restaurant',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
      `Guests: ${data.guests}`,
      `Special Requests: ${data.notes || 'None'}`,
    ];
    return lines.join('\n');
  }

  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getBookingData();
      if (!validateBooking(data)) return;

      const waNumber =
        typeof RESTAURANT_CONFIG !== 'undefined'
          ? RESTAURANT_CONFIG.whatsappNumber
          : '233543960742';
      const message = encodeURIComponent(buildBookingMessage(data));
      const waUrl = `https://api.whatsapp.com/send/?phone=${waNumber}&text=${message}&type=phone_number&app_absent=0`;

      if (formStatus) {
        formStatus.textContent = 'Opening WhatsApp with your reservation details…';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (emailBtn && reserveForm) {
    emailBtn.addEventListener('click', () => {
      const data = getBookingData();
      if (!validateBooking(data)) return;

      const emailTo =
        typeof RESTAURANT_CONFIG !== 'undefined'
          ? RESTAURANT_CONFIG.email
          : 'reservations@msqcafe.example';
      const subject = encodeURIComponent(
        `Table Reservation: ${data.name} (${data.date} at ${data.time})`
      );
      const body = encodeURIComponent(buildBookingMessage(data));

      if (formStatus) {
        formStatus.textContent = 'Opening your email client with your reservation details…';
      }
      window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
    });
  }

  /* ------------------------------------------------------------------------
     6. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
