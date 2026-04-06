/* ===================================================================
   MANGALAM HDPE PIPES - Interactive Functionality
   Vanilla JavaScript only (no frameworks/libraries)
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ─── DOM References ─── */
  const stickyHeader = document.getElementById('stickyHeader');
  const mainNav = document.getElementById('mainNav');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  const mainImage = document.getElementById('mainImage');
  const mainImageWrapper = document.getElementById('mainImageWrapper');
  const zoomLens = document.getElementById('zoomLens');
  const zoomPreview = document.getElementById('zoomPreview');
  const zoomPreviewImg = document.getElementById('zoomPreviewImg');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');

  const faqAccordion = document.getElementById('faqAccordion');
  const processTabs = document.getElementById('processTabs');
  const processContent = document.getElementById('processContent');

  const appTrack = document.getElementById('appTrack');
  const appPrev = document.getElementById('appPrev');
  const appNext = document.getElementById('appNext');

  /* ─── Gallery Image Data ─── */
  const galleryImages = [
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=100',
    'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1600&q=100',
    'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=1600&q=100',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=100',
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1600&q=100',
    'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=1600&q=100',
    'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=100',
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&q=100',
  ];
  let currentImageIndex = 0;

  /* ===================================================================
     1. STICKY HEADER — show on scroll past first fold, hide on scroll up
     =================================================================== */
  let lastScrollY = 0;
  let heroBottom = 0;

  function updateHeroBottom() {
    const hero = document.getElementById('productHero');
    if (hero) {
      heroBottom = hero.offsetTop + hero.offsetHeight;
    }
  }

  updateHeroBottom();
  window.addEventListener('resize', updateHeroBottom);

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > heroBottom) {
      // Past first fold
      if (currentScroll < lastScrollY) {
        // Scrolling UP — show sticky header
        stickyHeader.classList.add('visible');
      } else {
        // Scrolling DOWN — hide sticky header
        stickyHeader.classList.remove('visible');
      }
    } else {
      // Within first fold — always hide sticky header
      stickyHeader.classList.remove('visible');
    }

    lastScrollY = currentScroll;
  }, { passive: true });

  /* ===================================================================
     2. MOBILE HAMBURGER NAVIGATION
     =================================================================== */
  function toggleMobileNav() {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
    navOverlay.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileNav);
  }
  if (navOverlay) {
    navOverlay.addEventListener('click', toggleMobileNav);
  }

  // Close mobile nav when a link is clicked
  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  /* ===================================================================
     3. PRODUCT IMAGE GALLERY — thumbnail switching + prev/next
     =================================================================== */
  function setActiveImage(index) {
    if (index < 0) index = galleryImages.length - 1;
    if (index >= galleryImages.length) index = 0;
    currentImageIndex = index;

    mainImage.src = galleryImages[currentImageIndex];

    const thumbs = galleryThumbs.querySelectorAll('.thumb');
    thumbs.forEach((t, i) => {
      t.classList.toggle('active', i === currentImageIndex);
    });
  }

  // Thumbnail clicks
  galleryThumbs?.querySelectorAll('.thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.getAttribute('data-index'), 10);
      setActiveImage(idx);
    });
  });

  // Prev/Next
  galleryPrev?.addEventListener('click', () => setActiveImage(currentImageIndex - 1));
  galleryNext?.addEventListener('click', () => setActiveImage(currentImageIndex + 1));

  /* ===================================================================
     4. IMAGE ZOOM ON HOVER
     =================================================================== */
  if (mainImageWrapper && zoomPreview && zoomPreviewImg && zoomLens) {
    mainImageWrapper.addEventListener('mouseenter', () => {
      zoomPreview.classList.add('active');
      zoomPreviewImg.src = galleryImages[currentImageIndex];
    });

    mainImageWrapper.addEventListener('mouseleave', () => {
      zoomPreview.classList.remove('active');
      zoomLens.style.opacity = '0';
    });

    mainImageWrapper.addEventListener('mousemove', (e) => {
      const rect = mainImageWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;

      // Position lens
      zoomLens.style.left = x + 'px';
      zoomLens.style.top = y + 'px';
      zoomLens.style.opacity = '1';

      // Position zoomed image
      zoomPreviewImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    });
  }

  /* ===================================================================
     5. FAQ ACCORDION
     =================================================================== */
  if (faqAccordion) {
    faqAccordion.addEventListener('click', (e) => {
      const questionBtn = e.target.closest('.faq-item__question');
      if (!questionBtn) return;

      const faqItem = questionBtn.closest('.faq-item');
      const isActive = faqItem.classList.contains('active');

      // Close all
      faqAccordion.querySelectorAll('.faq-item').forEach((item) => {
        item.classList.remove('active');
        item.querySelector('.faq-item__question')?.setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it wasn't already open)
      if (!isActive) {
        faqItem.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ===================================================================
     6. MANUFACTURING PROCESS TABS
     =================================================================== */
  if (processTabs && processContent) {
    processTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.mfg-tab');
      if (!tab) return;

      const tabName = tab.getAttribute('data-tab');

      // Remove active from all tabs
      processTabs.querySelectorAll('.mfg-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      // Show matching panel
      processContent.querySelectorAll('.mfg-process__panel').forEach((panel) => {
        panel.classList.toggle('active', panel.getAttribute('data-panel') === tabName);
      });
    });
  }

  /* ===================================================================
     7. APPLICATIONS CAROUSEL
     =================================================================== */
  let appScrollPosition = 0;

  function getAppCardWidth() {
    const card = appTrack?.querySelector('.app-card');
    if (!card) return 0;
    return card.offsetWidth + 20; // card width + gap
  }

  function scrollAppCarousel(direction) {
    if (!appTrack) return;
    const cardWidth = getAppCardWidth();
    const maxScroll = appTrack.scrollWidth - appTrack.parentElement.offsetWidth;

    appScrollPosition += direction * cardWidth;
    appScrollPosition = Math.max(0, Math.min(appScrollPosition, maxScroll));

    appTrack.style.transform = `translateX(-${appScrollPosition}px)`;
  }

  appPrev?.addEventListener('click', () => scrollAppCarousel(-1));
  appNext?.addEventListener('click', () => scrollAppCarousel(1));

  /* ===================================================================
     8. TESTIMONIALS CAROUSEL (auto-scroll optional)
     =================================================================== */
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  // Simple touch/drag scroll support for testimonials
  if (testimonialsTrack) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    testimonialsTrack.addEventListener('mousedown', (e) => {
      isDown = true;
      testimonialsTrack.style.cursor = 'grabbing';
      startX = e.pageX - testimonialsTrack.offsetLeft;
      scrollLeft = testimonialsTrack.parentElement.scrollLeft;
    });

    document.addEventListener('mouseup', () => {
      isDown = false;
      if (testimonialsTrack) testimonialsTrack.style.cursor = 'grab';
    });

    testimonialsTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialsTrack.offsetLeft;
      const walk = (x - startX) * 1.5;
      testimonialsTrack.parentElement.scrollLeft = scrollLeft - walk;
    });

    // Allow scroll with overflow for mobile
    testimonialsTrack.parentElement.style.overflowX = 'auto';
    testimonialsTrack.parentElement.style.scrollbarWidth = 'none';
    testimonialsTrack.parentElement.style.msOverflowStyle = 'none';
    testimonialsTrack.style.cursor = 'grab';
  }

  /* ===================================================================
     9. SMOOTH SCROLL FOR ANCHOR LINKS
     =================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10) || 64;
        const topOffset = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: topOffset, behavior: 'smooth' });
      }
    });
  });

  /* ===================================================================
     10. FORM HANDLING
     =================================================================== */
  // Catalogue form
  const catalogueForm = document.getElementById('catalogueForm');
  catalogueForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = catalogueForm.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
      alert('Catalogue request sent to: ' + emailInput.value);
      emailInput.value = '';
    }
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you shortly.');
    contactForm.reset();
  });

  /* ===================================================================
     11. SCROLL REVEAL ANIMATIONS (Intersection Observer)
     =================================================================== */
  const fadeElements = document.querySelectorAll(
    '.features-section, .tech-specs, .faq-section, .applications, .mfg-process, .testimonials, .solutions, .resources, .contact-cta'
  );

  fadeElements.forEach((el) => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  fadeElements.forEach((el) => observer.observe(el));
});
