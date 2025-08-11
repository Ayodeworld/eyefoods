document.addEventListener('DOMContentLoaded', () => {
  console.log("EyeFoods website loaded successfully!");

  // 1. Smooth Scrolling for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });

        // Close mobile nav if open
        const navMenu = document.querySelector('.nav-links');
        const navToggle = document.querySelector('.nav-toggle');
        if (navMenu && navToggle && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          navToggle.classList.remove('active');
        }
      }
    });
  });

  // 2. Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-links');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
  }

  // 3. Form Validation
  const contactForm = document.querySelector('footer form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const messageTextarea = contactForm.querySelector('textarea');

      let isValid = true;

      if (nameInput.value.trim() === '') {
        alert('Please enter your name.');
        isValid = false;
      } else if (emailInput.value.trim() === '' || !emailInput.value.includes('@')) {
        alert('Please enter a valid email address.');
        isValid = false;
      } else if (messageTextarea.value.trim() === '') {
        alert('Please enter your message.');
        isValid = false;
      }

      if (!isValid) {
        e.preventDefault();
      } else {
        console.log('Form submitted!');
        console.log('Name:', nameInput.value);
        console.log('Email:', emailInput.value);
        console.log('Message:', messageTextarea.value);
        // contactForm.reset();
      }
    });
  }

  // 4. Scroll Top Button
  const scrollTop = document.querySelector('.scroll-top');
  const toggleScrollTop = () => {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  };

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);
});

// IIFE for scroll behavior, mobile nav toggle, etc.
(function () {
  "use strict";

  // Sticky Header Behavior
  function toggleScrolled() {
    const body = document.querySelector('body');
    const header = document.querySelector('#header');
    if (!header) return;
    if (!header.classList.contains('scroll-up-sticky') && !header.classList.contains('sticky-top') && !header.classList.contains('fixed-top')) return;

    window.scrollY > 100 ? body.classList.add('scrolled') : body.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  let lastScrollTop = 0;
  window.addEventListener('scroll', function () {
    const header = document.querySelector('#header');
    if (!header || !header.classList.contains('scroll-up-sticky')) return;

    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
      header.style.setProperty('position', 'sticky', 'important');
      header.style.top = `-${header.offsetHeight + 50}px`;
    } else if (scrollTop > header.offsetHeight) {
      header.style.setProperty('position', 'sticky', 'important');
      header.style.top = "0";
    } else {
      header.style.removeProperty('top');
      header.style.removeProperty('position');
    }
    lastScrollTop = scrollTop;
  });

  // Mobile Nav Toggle (Bootstrap icon)
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('mobile-nav-active');
      mobileNavToggleBtn.classList.toggle('bi-list');
      mobileNavToggleBtn.classList.toggle('bi-x');
    });
  }

  // Auto-close mobile nav on link click
  document.querySelectorAll('#navmenu a').forEach(navLink => {
    navLink.addEventListener('click', () => {
      if (document.body.classList.contains('mobile-nav-active')) {
        document.body.classList.remove('mobile-nav-active');
        if (mobileNavToggleBtn) {
          mobileNavToggleBtn.classList.toggle('bi-list');
          mobileNavToggleBtn.classList.toggle('bi-x');
        }
      }
    });
  });

  // Mobile Nav Dropdowns
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(dropdownToggle => {
    dropdownToggle.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  // Preloader
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  // Auto-generate carousel indicators
  document.querySelectorAll('.carousel-indicators').forEach(indicators => {
    const carousel = indicators.closest('.carousel');
    const items = carousel.querySelectorAll('.carousel-item');
    indicators.innerHTML = '';
    items.forEach((item, index) => {
      indicators.innerHTML += `
        <li data-bs-target="#${carousel.id}" data-bs-slide-to="${index}"${index === 0 ? ' class="active"' : ''}></li>
      `;
    });
  });

  // Swiper Init
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      const configEl = swiperElement.querySelector(".swiper-config");
      if (!configEl) return;
      let config = JSON.parse(configEl.innerHTML.trim());
      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }
  window.addEventListener("load", initSwiper);

  // AOS Init
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  // GLightbox Init
  const glightbox = GLightbox({ selector: '.glightbox' });

})();
