/**
 * Deomars Landing Page — Pure ES6 Vanilla JavaScript
 * No external dependencies, frameworks, or build steps required.
 */

(() => {
  'use strict';

  /* ========================================================================
     1. Product & Content Data
     ======================================================================== */
  const OFFERS = {
    heritage: {
      id: 'heritage',
      code: 'Heritage — K3316',
      titleBn: 'হেরিটেজ ডার্ক ব্রাউন (Heritage Matte)',
      colorLabel: 'Dark Brown (এক্সক্লুসিভ)',
      price: 499,
      originalPrice: null,
      thumb: './assets/images/p1_5a_angled.png',
    },
    drift: {
      id: 'drift',
      code: 'Drift — JH004',
      titleBn: 'ড্রিফট ক্যারামেল (Drift Retro Canvas)',
      colorLabel: 'Caramel (সিগনেচার)',
      price: 499,
      originalPrice: null,
      thumb: './assets/images/p4_studio.jpg',
    },
    combo: {
      id: 'combo',
      code: 'COMBO (Heritage + Drift)',
      titleBn: 'স্মার্ট কম্বো (Heritage Dark Brown + Drift Caramel)',
      colorLabel: 'Dark Brown + Caramel',
      price: 899,
      originalPrice: 998,
      thumb: './assets/images/hero_p1.jpg',
    },
  };

  const HERITAGE_VIEWS = [
    {
      key: 'front',
      src: './assets/images/p1_5a_angled.png',
      alt: 'Deomars Heritage Dark Brown বাম-পাশের অ্যাঙ্গেল্ড ভিউ',
    },
    {
      key: 'back',
      src: './assets/images/p1_5c_back.png',
      alt: 'Deomars Heritage Dark Brown পেছনের ক্লিন লেদার প্যানেল',
    },
    {
      key: 'inside',
      src: './assets/images/p1_5d_open.jpg',
      alt: 'Deomars Heritage Dark Brown খোলা ভেতরের অংশ — ৩টি কার্ড স্লট ও আইডি উইন্ডো',
    },
  ];

  const DRIFT_VIEWS = [
    {
      key: 'studio',
      src: './assets/images/p4_studio.jpg',
      alt: 'Deomars Drift Retro ওয়ালেট রেট্রো নিউজপেপার স্টুডিও ফটো',
    },
    {
      key: 'charcoal',
      src: './assets/images/hero_p4.png',
      alt: 'Deomars Drift Retro মেটাল অ্যাকসেন্ট ক্লিপ ও কার্ভড স্টিচিং ভিউ',
    },
    {
      key: 'inside',
      src: './assets/images/p4_extra.jpg',
      alt: 'Deomars Drift Retro ভেতরের কার্ড স্লট ও স্লিম ক্যানভাস ফিনিশ',
    },
  ];

  const ANATOMY_HOTSPOTS = [
    {
      id: 1,
      titleBn: 'ড্রাইভিং লাইসেন্স ও NID উইন্ডো',
      descBn:
        'ট্রান্সপারেন্ট থাম্ব-স্লাইড উইন্ডো—পুলিশ চেকপোস্ট বা ক্যাম্পাস গেটে কার্ড না খুলেই দেখাতে পারবেন।',
      tagBn: 'থাম্ব-স্লাইড অ্যাক্সেস',
      view: 'open',
      pinX: 54,
      pinY: 28,
    },
    {
      id: 2,
      titleBn: '২টি ফুল-লেন্থ ক্যাশ চেম্বার',
      descBn: '৫০০ ও ১০০০ টাকার নোট কোনো ভাঁজ ছাড়াই সুন্দরভাবে আলাদা করে রাখা যায়।',
      tagBn: 'নোট ভাঁজ হয় না',
      view: 'open',
      pinX: 60,
      pinY: 66,
    },
    {
      id: 3,
      titleBn: '৩+ কার্ড ও মেট্রো র‍্যাপিড পাস স্লট',
      descBn: 'ডেবিট/ক্রেডিট কার্ড, ভিজিটিং কার্ড এবং এনএফসি কার্ডের জন্য আলাদা স্লিম স্লট।',
      tagBn: 'স্মার্ট কার্ড অর্গানাইজার',
      view: 'open',
      pinX: 35,
      pinY: 68,
    },
    {
      id: 4,
      titleBn: 'গোপন জিপার পকেট (Heritage মডেলে)',
      descBn: 'জরুরি টাকা, কয়েন, সিম বা বাইকের এক্সট্রা চাবি লুকিয়ে রাখার নিরাপদ চেম্বার!',
      tagBn: 'অতিরিক্ত নিরাপত্তা',
      view: 'zipper',
      pinX: 41,
      pinY: 42,
    },
  ];

  const KINETIC_OFFER_LINES = [
    {
      icon: 'flame',
      anim: 'animate-icon-shake',
      paths:
        '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
      text: 'লঞ্চিং অফার: যেকোনো ১টি ওয়ালেট মাত্র ৳499',
    },
    {
      icon: 'sparkles',
      anim: 'animate-icon-shake',
      paths:
        '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
      text: 'ডুয়াল কম্বো (Heritage + Drift) মাত্র ৳899 — ৳99 সাশ্রয়!',
    },
    {
      icon: 'truck',
      anim: 'animate-icon-wobble',
      paths:
        '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
      text: 'সারা বাংলাদেশে ফ্রি হোম ডেলিভারি (৳0) + ক্যাশ অন ডেলিভারি',
    },
    {
      icon: 'zap',
      anim: 'animate-icon-shake',
      paths:
        '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
      text: 'আজ অর্ডার করলে পাচ্ছেন ৭ দিনের ফ্রি রিপ্লেসমেন্ট গ্যারান্টি!',
    },
  ];

  const STORAGE_KEY = 'deomars_last_order_v2';
  const DEOMARS_GAS_URL =
    'https://script.google.com/macros/s/AKfycbzTqONn4jhmbP0pNqDTFE9KKrXPWrL6ogXSHIoOYNgzUBFePvZMPcI7RiSBCb_Vf9uu/exec';
  const DEOMARS_GAS_KEY = 'DEOMARS_SECRET_2026';
  const OFFER_SKU_MAP = {
    combo: 'COMBO x 1',
    heritage: 'K3316 x 1',
    drift: 'JH004 x 1',
  };
  const BN_DIGITS = {
    '০': '0',
    '১': '1',
    '২': '2',
    '৩': '3',
    '৪': '4',
    '৫': '5',
    '৬': '6',
    '৭': '7',
    '৮': '8',
    '৯': '9',
  };
  const normalizeDigits = (val) => String(val || '').replace(/[০-৯]/g, (d) => BN_DIGITS[d] || d);
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1B. Google Sheets / Apps Script Live Bridge
     ======================================================================== */
  function postToDeomarsSheet(payload) {
    if (!DEOMARS_GAS_URL || typeof fetch !== 'function') return Promise.resolve();
    return fetch(DEOMARS_GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  function trackDeomarsVisitor() {
    try {
      if (sessionStorage.getItem('dm_vis_logged')) return;
      let uid = localStorage.getItem('dm_vis_uid');
      if (!uid) {
        uid = `DM-VIS-${Math.floor(1000 + Math.random() * 9000)}`;
        localStorage.setItem('dm_vis_uid', uid);
      }
      const time = new Date().toISOString();
      const deviceType = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop';
      const screenInfo = window.screen ? `${window.screen.width}x${window.screen.height}` : '';
      const device = `${deviceType} (${screenInfo}) — ${navigator.userAgent.slice(0, 120)}`;
      const params = new URLSearchParams(window.location.search);
      const from =
        params.get('utm_source') || params.get('fbclid')
          ? params.get('utm_source') || 'Facebook Ads'
          : document.referrer || 'Direct';

      sessionStorage.setItem('dm_vis_logged', '1');
      postToDeomarsSheet({
        key: DEOMARS_GAS_KEY,
        action: 'logVisitor',
        tab: 'Visitor',
        visitor: {
          Time: time,
          UID: uid,
          'Device Details': device,
          From: from,
        },
        row: [time, uid, device, from],
      });
    } catch {
      // ignore storage/network errors
    }
  }

  function sendOrderToDeomarsSheet(order, activeOffer) {
    const time = new Date().toISOString();
    const details = OFFER_SKU_MAP[order.offerId] || `${activeOffer.code} x 1`;
    const payment = `${order.total} Tk (COD)`;

    return postToDeomarsSheet({
      key: DEOMARS_GAS_KEY,
      action: 'createOrder',
      tab: 'Order',
      order: {
        Order_ID: order.orderId,
        BUID: '',
        Time: time,
        Name: order.name,
        Phone: order.phone,
        Location: order.address,
        Details: details,
        Payment: payment,
        Status: 'P',
      },
      row: [order.orderId, '', time, order.name, order.phone, order.address, details, payment, 'P'],
    });
  }

  /* ========================================================================
     2. Shared Utility Helpers
     ======================================================================== */
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);

  /**
   * Smoothly scroll to an element with a 68px sticky header offset.
   */
  let activeScrollAnim = null;
  function scrollToSelector(selector, durationMs = 950) {
    const target = document.querySelector(selector);
    if (!target) return;

    if (prefersReducedMotion()) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    if (activeScrollAnim) {
      cancelAnimationFrame(activeScrollAnim);
      activeScrollAnim = null;
    }

    const startY = window.scrollY;
    const rectTop = target.getBoundingClientRect().top + startY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = clamp(rectTop - 68, 0, maxScroll);
    const distance = destY - startY;
    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    function step(now) {
      const elapsed = now - startTime;
      const progress = clamp(elapsed / durationMs, 0, 1);
      window.scrollTo(0, startY + distance * easeOutExpo(progress));
      if (progress < 1) {
        activeScrollAnim = requestAnimationFrame(step);
      } else {
        activeScrollAnim = null;
      }
    }

    activeScrollAnim = requestAnimationFrame(step);
  }

  /**
   * Animate numeric count-up/count-down via requestAnimationFrame.
   */
  function animateNumbers(configs, durationMs, onStep) {
    if (prefersReducedMotion()) {
      const finalVals = {};
      for (const [key, cfg] of Object.entries(configs)) {
        finalVals[key] = cfg.to;
      }
      onStep(finalVals);
      return;
    }

    const start = performance.now();
    const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

    function frame(now) {
      const t = clamp((now - start) / durationMs, 0, 1);
      const eased = easeOutQuad(t);
      const current = {};
      for (const [key, cfg] of Object.entries(configs)) {
        current[key] = lerp(cfg.from, cfg.to, eased);
      }
      onStep(current);
      if (t < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /**
   * Trigger a callback once when an element enters the viewport.
   */
  function onEnterOnce(el, threshold, callback) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      callback();
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            obs.disconnect();
            callback();
            break;
          }
        }
      },
      { threshold }
    );
    obs.observe(el);
  }

  /**
   * Replay a CSS keyframe class cleanly by toggling it.
   */
  function replayAnimationClass(el, className) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove(className);
    // Force reflow so browser restarts animation
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* ========================================================================
     3. Marquee Cloning & Anchor Navigation
     ======================================================================== */
  function initMarquees() {
    const trackIds = [
      'top-ticker-track',
      'hero-bottom-track',
      'models-ribbon-fwd',
      'models-ribbon-rev',
    ];
    trackIds.forEach((id) => {
      const track = document.getElementById(id);
      if (!track || track.children.length === 0) return;
      const original = track.children[0];
      for (let i = 0; i < 3; i += 1) {
        const clone = original.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
    });
  }

  function initSmoothAnchors() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const hash = anchor.getAttribute('href');
        if (hash && hash.length > 1 && document.querySelector(hash)) {
          e.preventDefault();
          scrollToSelector(hash, 950);
          return;
        }
      }

      const scrollBtn = e.target.closest('[data-scroll-to]');
      if (scrollBtn) {
        const target = scrollBtn.getAttribute('data-scroll-to');
        if (target) scrollToSelector(target, 1050);
      }
    });
  }

  /* ========================================================================
     4. Scroll Progress Bar, Sticky Header & Scroll-Velocity Skew
     ======================================================================== */
  function initScrollChrome() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const header = document.getElementById('site-header');
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let resetTimer = null;

    function updateChrome() {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 36);
      }

      if (!prefersReducedMotion()) {
        const now = performance.now();
        const dt = Math.max(16, now - lastTime);
        const velocity = ((scrollY - lastScrollY) / dt) * 16;
        const skew = clamp(velocity * 0.08, -1.8, 1.8);
        document.documentElement.style.setProperty('--scroll-skew', `${skew.toFixed(3)}deg`);
        lastScrollY = scrollY;
        lastTime = now;

        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          document.documentElement.style.setProperty('--scroll-skew', '0deg');
        }, 90);
      }
    }

    window.addEventListener('scroll', updateChrome, { passive: true });
    updateChrome();
  }

  /* ========================================================================
     5. Magnetic Buttons
     ======================================================================== */
  function initMagneticButtons() {
    const strength = 6;
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion() || window.innerWidth < 1024) return;
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const x = clamp(relX * strength * 2, -strength, strength);
        const y = clamp(relY * strength * 2, -strength, strength);
        btn.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ========================================================================
     6. Hero Section (Card Swap, 3D Stage Tilt, Kinetic Line, Count-Up)
     ======================================================================== */
  function initHeroSection() {
    const stage = document.getElementById('hero-stage');
    const frontCard = document.getElementById('hero-front-card');
    const backCard = document.getElementById('hero-back-card');
    const swapBtn = document.getElementById('hero-swap-btn');
    const swapLabel = document.getElementById('hero-swap-label');

    let frontWallet = 'heritage';

    function toggleFrontWallet() {
      frontWallet = frontWallet === 'heritage' ? 'drift' : 'heritage';
      const isHeritageFront = frontWallet === 'heritage';

      if (frontCard && backCard) {
        frontCard.classList.toggle('is-front', isHeritageFront);
        frontCard.classList.toggle('is-back', !isHeritageFront);
        backCard.classList.toggle('is-back', isHeritageFront);
        backCard.classList.toggle('is-front', !isHeritageFront);

        frontCard.setAttribute(
          'aria-label',
          isHeritageFront
            ? 'Heritage Dark Brown ওয়ালেট সামনে রয়েছে, Drift Retro দেখতে ক্লিক করুন'
            : 'Drift Caramel ওয়ালেট সামনে রয়েছে, Heritage Matte দেখতে ক্লিক করুন'
        );
        backCard.setAttribute(
          'aria-label',
          isHeritageFront
            ? 'Drift Retro Caramel ওয়ালেট সামনে আনতে ক্লিক করুন'
            : 'Heritage Dark Brown ওয়ালেট সামনে আনতে ক্লিক করুন'
        );
      }

      if (swapLabel) {
        swapLabel.textContent = isHeritageFront
          ? 'Drift ক্যারামেল দেখুন'
          : 'Heritage ডার্ক ব্রাউন দেখুন';
      }
    }

    [frontCard, backCard].forEach((card) => {
      if (!card) return;
      card.addEventListener('click', toggleFrontWallet);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFrontWallet();
        }
      });
    });

    if (swapBtn) {
      swapBtn.addEventListener('click', toggleFrontWallet);
    }

    // 3D Stage Mouse Tilt
    if (stage && frontCard && backCard) {
      stage.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion() || window.innerWidth < 1024) return;
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const fBase = frontWallet === 'heritage' ? 'rotate(2deg)' : 'rotate(-6deg) translate(2.5rem, -2rem)';
        const bBase = frontWallet === 'heritage' ? 'rotate(-6deg) translate(0.5rem, 0.5rem)' : 'rotate(3deg) translate(-1.25rem, 2rem)';

        frontCard.style.transform = `${fBase} translate3d(${(nx * -22).toFixed(1)}px, ${(ny * -16).toFixed(1)}px, 0) rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(ny * -7).toFixed(2)}deg)`;
        backCard.style.transform = `${bBase} translate3d(${(nx * 26).toFixed(1)}px, ${(ny * 20).toFixed(1)}px, 0) rotateY(${(nx * -8).toFixed(2)}deg) rotateX(${(ny * 6).toFixed(2)}deg)`;
      });

      stage.addEventListener('mouseleave', () => {
        frontCard.style.transform = '';
        backCard.style.transform = '';
      });
    }

    // Rotating kinetic offer line every 2s
    const kineticLine = document.getElementById('hero-kinetic-line');
    const kineticIcon = document.getElementById('hero-kinetic-icon');
    const kineticText = document.getElementById('hero-kinetic-text');
    let offerIdx = 0;

    if (!prefersReducedMotion() && kineticLine && kineticIcon && kineticText) {
      setInterval(() => {
        offerIdx = (offerIdx + 1) % KINETIC_OFFER_LINES.length;
        const item = KINETIC_OFFER_LINES[offerIdx];
        kineticIcon.innerHTML = item.paths;
        kineticIcon.setAttribute('class', `icon icon-4 shrink-0 ${item.anim}`);
        kineticText.textContent = item.text;
        replayAnimationClass(kineticLine, 'animate-offer-word');
      }, 2000);
    }

    // Initial numbers count-up
    const thickEl = document.getElementById('hero-thickness-val');
    const soldEl = document.getElementById('hero-sold-val');
    const priceInlineEl = document.getElementById('hero-price-inline');
    const priceBtnEl = document.getElementById('hero-price-btn');
    const comboBtnEl = document.getElementById('hero-combo-btn');

    setTimeout(() => {
      animateNumbers(
        {
          single: { from: 0, to: 499 },
          combo: { from: 0, to: 899 },
          sold: { from: 1100, to: 2100 },
          thick: { from: 0, to: 1.0 },
        },
        1300,
        (vals) => {
          const single = Math.round(vals.single);
          const combo = Math.round(vals.combo);
          const sold = Math.round(vals.sold).toLocaleString('en-US');
          const thick = vals.thick.toFixed(1);
          if (thickEl) thickEl.textContent = thick;
          if (soldEl) soldEl.textContent = sold;
          if (priceInlineEl) priceInlineEl.textContent = String(single);
          if (priceBtnEl) priceBtnEl.textContent = String(single);
          if (comboBtnEl) comboBtnEl.textContent = String(combo);
        }
      );
    }, 200);
  }

  /* ========================================================================
     7. Pocket Comparison Slider & Dimension Proof
     ======================================================================== */
  function initPocketComparison() {
    const sliderBox = document.getElementById('comparison-slider-box');
    const clipLayer = document.getElementById('comparison-clip-layer');
    const divider = document.getElementById('comparison-divider');
    const rangeInput = document.getElementById('pocket-slider');
    const dimCard = document.querySelector('.dimensions-card');

    let sliderPos = 50;
    let hasInteracted = false;

    function setSlider(pct) {
      sliderPos = clamp(pct, 8, 92);
      if (clipLayer) {
        clipLayer.style.clipPath = `inset(0 ${(100 - sliderPos).toFixed(2)}% 0 0)`;
      }
      if (divider) {
        divider.style.left = `${sliderPos.toFixed(2)}%`;
      }
      if (rangeInput) {
        rangeInput.value = String(Math.round(sliderPos));
      }
    }

    if (sliderBox) {
      sliderBox.addEventListener('pointerdown', (e) => {
        if (sliderBox.setPointerCapture) {
          try {
            sliderBox.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }
        const rect = sliderBox.getBoundingClientRect();
        hasInteracted = true;
        setSlider(((e.clientX - rect.left) / rect.width) * 100);
      });

      sliderBox.addEventListener('pointermove', (e) => {
        if (e.buttons !== 1 && e.pointerType === 'mouse') return;
        const rect = sliderBox.getBoundingClientRect();
        hasInteracted = true;
        setSlider(((e.clientX - rect.left) / rect.width) * 100);
      });
    }

    if (rangeInput) {
      rangeInput.addEventListener('input', (e) => {
        hasInteracted = true;
        setSlider(Number(e.target.value));
      });
    }

    // Gentle auto-oscillation on scroll-in to signal interactivity
    onEnterOnce(sliderBox, 0.25, () => {
      if (hasInteracted || prefersReducedMotion()) return;
      const steps = [
        { from: 50, to: 24, dur: 500 },
        { from: 24, to: 76, dur: 750 },
        { from: 76, to: 50, dur: 450 },
      ];
      let stepIdx = 0;

      function runStep() {
        if (hasInteracted || stepIdx >= steps.length) return;
        const { from, to, dur } = steps[stepIdx];
        const start = performance.now();
        const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

        function tick(now) {
          if (hasInteracted) return;
          const t = clamp((now - start) / dur, 0, 1);
          setSlider(lerp(from, to, easeInOut(t)));
          if (t < 1) {
            requestAnimationFrame(tick);
          } else {
            stepIdx += 1;
            runStep();
          }
        }
        requestAnimationFrame(tick);
      }
      runStep();
    });

    // Dimensions Proof count-up & ruler SVG stroke draw-in
    const lenEl = document.getElementById('dim-length');
    const widEl = document.getElementById('dim-width');
    const thickTopEl = document.getElementById('dim-thick-top');
    const thickBigEl = document.getElementById('dim-thick-big');

    onEnterOnce(dimCard, 0.2, () => {
      if (dimCard) dimCard.classList.add('is-revealed');
      animateNumbers(
        {
          thick: { from: 0, to: 1.0 },
          len: { from: 0, to: 11.5 },
          wid: { from: 0, to: 9.5 },
        },
        1250,
        (vals) => {
          const thick = vals.thick.toFixed(1);
          if (lenEl) lenEl.textContent = vals.len.toFixed(1);
          if (widEl) widEl.textContent = vals.wid.toFixed(1);
          if (thickTopEl) thickTopEl.textContent = thick;
          if (thickBigEl) thickBigEl.textContent = thick;
        }
      );
    });
  }

  /* ========================================================================
     8. Shared Offer Selection State (Product Showcase <-> Order Form)
     ======================================================================== */
  let selectedOffer = 'combo';

  function applyOfferSelection(offerId, options = { pulse: true }) {
    if (!OFFERS[offerId]) return;
    selectedOffer = offerId;
    const active = OFFERS[offerId];

    // Update Product Showcase cards & select buttons
    const heritageCard = document.getElementById('model-card-heritage');
    const driftCard = document.getElementById('model-card-drift');
    if (heritageCard) heritageCard.classList.toggle('is-selected', offerId === 'heritage');
    if (driftCard) driftCard.classList.toggle('is-selected', offerId === 'drift');

    document.querySelectorAll('[data-offer-btn]').forEach((btn) => {
      const id = btn.getAttribute('data-offer-btn');
      const isSelected = id === offerId;
      btn.classList.toggle('is-selected', isSelected);
      const checkIcon = btn.querySelector('.js-selected-check');
      if (checkIcon) checkIcon.classList.toggle('hidden', !isSelected);
    });

    // Update Checkout Step 1 Radio Cards
    document.querySelectorAll('[data-offer-radio]').forEach((card) => {
      const id = card.getAttribute('data-offer-radio');
      const isSelected = id === offerId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
      const checkIcon = card.querySelector('.offer-radio-check');
      if (checkIcon) checkIcon.classList.toggle('hidden', !isSelected);
    });

    // Update Checkout Live Order Summary Aside
    const thumb = document.getElementById('summary-thumb');
    const title = document.getElementById('summary-product-title');
    const color = document.getElementById('summary-color-label');
    const origPrice = document.getElementById('summary-orig-price');
    const price = document.getElementById('summary-price');
    const totalPrice = document.getElementById('summary-total-price');
    const submitPrice = document.getElementById('submit-btn-price');

    if (thumb) {
      thumb.src = active.thumb;
      thumb.alt = active.titleBn;
    }
    if (title) title.textContent = active.titleBn;
    if (color) color.textContent = active.colorLabel;
    if (origPrice) {
      if (active.originalPrice) {
        origPrice.textContent = `৳${active.originalPrice}`;
        origPrice.classList.remove('hidden');
      } else {
        origPrice.classList.add('hidden');
      }
    }
    if (price) price.textContent = `৳${active.price}`;
    if (totalPrice) {
      totalPrice.textContent = `৳${active.price}`;
      if (options.pulse) {
        totalPrice.classList.add('is-pulsing');
        setTimeout(() => totalPrice.classList.remove('is-pulsing'), 300);
      }
    }
    if (submitPrice) submitPrice.textContent = `৳${active.price}`;
  }

  function initProductShowcase() {
    // Heritage gallery switcher
    const heritageImg = document.getElementById('heritage-main-img');
    const heritagePeekBtn = document.getElementById('heritage-peek-btn');
    const heritagePills = document.querySelectorAll('#model-card-heritage .view-pill');
    const heritageThumbs = document.querySelectorAll('#model-card-heritage .thumb-btn-contain');

    function setHeritageView(idx, customSrc = null, clickedThumbIdx = null) {
      const view = HERITAGE_VIEWS[idx] || HERITAGE_VIEWS[0];
      if (heritageImg) {
        heritageImg.src = customSrc || view.src;
        heritageImg.alt = view.alt;
        if (idx === 2) {
          heritageImg.className = 'model-main-img model-img-cover animate-offer-word';
        } else {
          heritageImg.className =
            'model-main-img model-img-contain animate-wallet-breathe animate-offer-word';
        }
        replayAnimationClass(heritageImg, 'animate-offer-word');
      }
      heritagePills.forEach((pill, i) => {
        pill.classList.toggle('is-active', i === idx);
      });
      let matchedFirst = false;
      heritageThumbs.forEach((thumb, i) => {
        if (clickedThumbIdx !== null) {
          thumb.classList.toggle('is-active', i === clickedThumbIdx);
        } else {
          const thumbView = Number(thumb.getAttribute('data-heritage-view'));
          const isMatch = !matchedFirst && thumbView === idx;
          if (isMatch) matchedFirst = true;
          thumb.classList.toggle('is-active', isMatch);
        }
      });
      if (heritagePeekBtn) {
        heritagePeekBtn.classList.toggle('hidden', idx === 2);
      }
    }

    const heritageThumbsArr = Array.from(heritageThumbs);
    document.querySelectorAll('[data-heritage-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-heritage-view'));
        const thumbImg = btn.classList.contains('thumb-btn-contain') ? btn.querySelector('img') : null;
        const customSrc =
          btn.getAttribute('data-heritage-src') || (thumbImg ? thumbImg.getAttribute('src') : null);
        const thumbAttr = btn.getAttribute('data-heritage-thumb');
        const thumbIdx =
          thumbAttr !== null
            ? Number(thumbAttr)
            : btn.classList.contains('thumb-btn-contain')
            ? heritageThumbsArr.indexOf(btn)
            : null;
        setHeritageView(idx, customSrc, thumbIdx);
      });
    });

    // Drift gallery switcher
    const driftImg = document.getElementById('drift-main-img');
    const driftPills = document.querySelectorAll('#model-card-drift .view-pill');
    const driftThumbs = document.querySelectorAll('#model-card-drift .thumb-btn-cover');

    function setDriftView(idx) {
      const view = DRIFT_VIEWS[idx] || DRIFT_VIEWS[0];
      if (driftImg) {
        driftImg.src = view.src;
        driftImg.alt = view.alt;
        replayAnimationClass(driftImg, 'animate-offer-word');
      }
      driftPills.forEach((pill, i) => {
        pill.classList.toggle('is-active', i === idx);
      });
      driftThumbs.forEach((thumb, i) => {
        thumb.classList.toggle('is-active', i === idx);
      });
    }

    document.querySelectorAll('[data-drift-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-drift-view'));
        setDriftView(idx);
      });
    });

    // Desktop 3D hover tilt on product cards
    ['model-card-heritage', 'model-card-drift'].forEach((cardId) => {
      const card = document.getElementById(cardId);
      if (!card) return;
      card.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion() || window.innerWidth < 1024) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1100px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(ny * -4).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Price & Weight count-up on scroll-in
    const modelsGrid = document.querySelector('.models-grid');
    onEnterOnce(modelsGrid, 0.2, () => {
      const singleEls = document.querySelectorAll('.js-single-price');
      const comboEls = document.querySelectorAll('.js-combo-price');
      const savingsEl = document.getElementById('combo-savings-val');
      const hwEl = document.getElementById('heritage-weight');
      const dwEl = document.getElementById('drift-weight');

      animateNumbers(
        {
          single: { from: 200, to: 499 },
          combo: { from: 500, to: 899 },
          save: { from: 0, to: 99 },
          hw: { from: 20, to: 75 },
          dw: { from: 15, to: 60 },
        },
        1250,
        (vals) => {
          singleEls.forEach((el) => (el.textContent = String(Math.round(vals.single))));
          comboEls.forEach((el) => (el.textContent = String(Math.round(vals.combo))));
          if (savingsEl) savingsEl.textContent = String(Math.round(vals.save));
          if (hwEl) hwEl.textContent = String(Math.round(vals.hw));
          if (dwEl) dwEl.textContent = String(Math.round(vals.dw));
        }
      );
    });

    // Offer selection triggers (Hero + Showcase + Combo Banner)
    document.querySelectorAll('[data-select-offer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const offerId = btn.getAttribute('data-select-offer');
        applyOfferSelection(offerId, { pulse: true });
        scrollToSelector('#order-form', 1050);
      });
    });
  }

  /* ========================================================================
     9. Anatomy Section (Hotspots, Crossfade, Auto-Cycle)
     ======================================================================== */
  function initAnatomySection() {
    const section = document.getElementById('anatomy');
    const imgOpen = document.getElementById('anatomy-img-open');
    const imgZipper = document.getElementById('anatomy-img-zipper');
    const connLine = document.getElementById('anatomy-connector-line');
    const btnOpen = document.getElementById('anatomy-btn-open');
    const btnZipper = document.getElementById('anatomy-btn-zipper');
    const detailCard = document.getElementById('anatomy-detail-card');
    const detailTag = document.getElementById('anatomy-detail-tag-text');
    const detailTitle = document.getElementById('anatomy-detail-title');
    const detailDesc = document.getElementById('anatomy-detail-desc');

    const pins = document.querySelectorAll('[data-hotspot]');
    const listBtns = document.querySelectorAll('[data-spot-btn]');

    let activeId = 1;
    let userControlled = false;
    let inView = false;
    let cycleTimer = null;

    function renderHotspot(id, shouldAnimateCard = true) {
      activeId = id;
      const spot = ANATOMY_HOTSPOTS.find((s) => s.id === id) || ANATOMY_HOTSPOTS[0];
      const showZipper = spot.view === 'zipper';

      if (imgOpen) imgOpen.classList.toggle('is-visible', !showZipper);
      if (imgZipper) imgZipper.classList.toggle('is-visible', showZipper);

      if (connLine) {
        connLine.setAttribute('x1', String(spot.pinX));
        connLine.setAttribute('y1', String(spot.pinY));
      }

      if (btnOpen) {
        btnOpen.classList.toggle('is-open-active', !showZipper);
      }
      if (btnZipper) {
        btnZipper.classList.toggle('is-zipper-active', showZipper);
      }

      pins.forEach((pin) => {
        const pinId = Number(pin.getAttribute('data-hotspot'));
        const isActive = pinId === id;
        pin.classList.toggle('is-active', isActive);
        pin.setAttribute('aria-pressed', String(isActive));
      });

      listBtns.forEach((btn) => {
        const btnId = Number(btn.getAttribute('data-spot-btn'));
        const isActive = btnId === id;
        btn.classList.toggle('is-active', isActive);
        const statusEl = btn.querySelector('.spot-btn-status');
        if (statusEl) statusEl.textContent = isActive ? 'দেখছেন' : 'দেখুন →';
      });

      if (detailTag) detailTag.textContent = `০${spot.id} · ${spot.tagBn}`;
      if (detailTitle) detailTitle.textContent = spot.titleBn;
      if (detailDesc) detailDesc.textContent = spot.descBn;
      if (shouldAnimateCard) {
        replayAnimationClass(detailCard, 'animate-offer-word');
      }
    }

    function selectSpotByUser(id) {
      userControlled = true;
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
      renderHotspot(id, true);
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => {
        selectSpotByUser(Number(pin.getAttribute('data-hotspot')));
      });
    });

    listBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectSpotByUser(Number(btn.getAttribute('data-spot-btn')));
      });
    });

    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        const activeSpot = ANATOMY_HOTSPOTS.find((s) => s.id === activeId);
        const isZipper = activeSpot && activeSpot.view === 'zipper';
        selectSpotByUser(isZipper ? 1 : activeId);
      });
    }

    if (btnZipper) {
      btnZipper.addEventListener('click', () => selectSpotByUser(4));
    }

    // Auto-cycle while section is visible until user interacts
    if (section && 'IntersectionObserver' in window && !prefersReducedMotion()) {
      const obs = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView && !userControlled && !cycleTimer) {
            cycleTimer = setInterval(() => {
              if (userControlled || !inView) return;
              const nextId = (activeId % ANATOMY_HOTSPOTS.length) + 1;
              renderHotspot(nextId, true);
            }, 2400);
          } else if (!inView && cycleTimer) {
            clearInterval(cycleTimer);
            cycleTimer = null;
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(section);
    }

    // Count-up stats line
    const chambersEl = document.getElementById('anatomy-chambers');
    const capacityEl = document.getElementById('anatomy-capacity');
    onEnterOnce(document.querySelector('.anatomy-stats-line'), 0.3, () => {
      animateNumbers(
        { chambers: { from: 1, to: 4 }, capacity: { from: 2, to: 7 } },
        1000,
        (vals) => {
          if (chambersEl) chambersEl.textContent = String(Math.round(vals.chambers));
          if (capacityEl) capacityEl.textContent = String(Math.round(vals.capacity));
        }
      );
    });
  }

  /* ========================================================================
     10. Social Proof Stats Count-Up & FAQ Accordion
     ======================================================================== */
  function initSocialProofAndFaq() {
    const statsStrip = document.querySelector('.stats-strip');
    const deliveredEl = document.getElementById('stat-delivered');
    const ratingEl = document.getElementById('stat-rating');
    const deliveryEl = document.getElementById('stat-delivery');

    onEnterOnce(statsStrip, 0.2, () => {
      animateNumbers(
        {
          delivered: { from: 0, to: 2100 },
          rating: { from: 0, to: 4.8 },
          delivery: { from: 110, to: 0 },
        },
        1450,
        (vals) => {
          if (deliveredEl) deliveredEl.textContent = Math.round(vals.delivered).toLocaleString('en-US');
          if (ratingEl) ratingEl.textContent = vals.rating.toFixed(1);
          if (deliveryEl) deliveryEl.textContent = String(Math.round(vals.delivery));
        }
      );
    });

    // FAQ Accordion
    const items = document.querySelectorAll('.accordion-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';
        items.forEach((other) => {
          other.setAttribute('data-open', 'false');
          const btn = other.querySelector('.accordion-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.setAttribute('data-open', 'true');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     11. Order Form, Validation, LocalStorage Receipt & Clipboard Copy
     ======================================================================== */
  function initOrderForm() {
    const checkoutForm = document.getElementById('checkout-form');
    const orderReceipt = document.getElementById('order-receipt');
    const nameInput = document.getElementById('checkout-name');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');
    const errName = document.getElementById('error-name');
    const errPhone = document.getElementById('error-phone');
    const errAddress = document.getElementById('error-address');
    const stockPctEl = document.getElementById('stock-pct-val');
    const stockFillEl = document.getElementById('stock-bar-fill');

    const receiptOrderId = document.getElementById('receipt-order-id');
    const receiptPkg = document.getElementById('receipt-package');
    const receiptName = document.getElementById('receipt-name');
    const receiptPhone = document.getElementById('receipt-phone');
    const receiptAddress = document.getElementById('receipt-address');
    const receiptTotal = document.getElementById('receipt-total');
    const receiptCopied = document.getElementById('receipt-copied-notice');
    const receiptIgBtn = document.getElementById('receipt-ig-btn');
    const receiptResetBtn = document.getElementById('receipt-new-order-btn');

    let currentConfirmedOrder = null;
    let copiedTimer = null;

    function showReceipt(order) {
      currentConfirmedOrder = order;
      const offer = OFFERS[order.offerId];
      if (!offer) return;

      if (receiptOrderId) receiptOrderId.textContent = `#${order.orderId}`;
      if (receiptPkg) receiptPkg.textContent = offer.titleBn;
      if (receiptName) receiptName.textContent = order.name;
      if (receiptPhone) receiptPhone.textContent = order.phone;
      if (receiptAddress) receiptAddress.textContent = order.address;
      if (receiptTotal) receiptTotal.textContent = `৳${order.total} (ফ্রি ডেলিভারি)`;

      if (checkoutForm) checkoutForm.classList.add('hidden');
      if (orderReceipt) {
        orderReceipt.classList.remove('hidden');
        replayAnimationClass(orderReceipt, 'animate-offer-word');
      }
    }

    function showForm() {
      currentConfirmedOrder = null;
      if (orderReceipt) orderReceipt.classList.add('hidden');
      if (checkoutForm) checkoutForm.classList.remove('hidden');
      if (receiptCopied) receiptCopied.classList.add('hidden');
    }

    // Restore order from localStorage if available
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.orderId && OFFERS[parsed.offerId]) {
          showReceipt(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }

    // Stock percentage count-up
    onEnterOnce(checkoutForm, 0.15, () => {
      animateNumbers({ pct: { from: 20, to: 84 } }, 1250, (vals) => {
        const p = Math.round(vals.pct);
        if (stockPctEl) stockPctEl.textContent = String(p);
        if (stockFillEl) stockFillEl.style.width = `${p}%`;
      });
    });

    // Step 1 Offer Radio Clicks
    document.querySelectorAll('[data-offer-radio]').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-offer-radio');
        applyOfferSelection(id, { pulse: true });
      });
    });

    // Error Helpers
    function setFieldError(input, errEl, message) {
      if (!input || !errEl) return;
      if (message) {
        input.classList.add('is-error');
        errEl.textContent = message;
        errEl.classList.remove('hidden');
      } else {
        input.classList.remove('is-error');
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
    }

    if (nameInput) {
      nameInput.addEventListener('input', () => setFieldError(nameInput, errName, ''));
    }
    if (phoneInput) {
      phoneInput.addEventListener('input', () => setFieldError(phoneInput, errPhone, ''));
    }
    if (addressInput) {
      addressInput.addEventListener('input', () => setFieldError(addressInput, errAddress, ''));
    }

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameVal = (nameInput ? nameInput.value : '').trim();
        const rawPhone = phoneInput ? phoneInput.value : '';
        const cleanPhone = normalizeDigits(rawPhone).replace(/[\s-]/g, '');
        const addressVal = (addressInput ? addressInput.value : '').trim();

        let hasError = false;

        if (nameVal.length < 2) {
          setFieldError(nameInput, errName, 'দয়া করে আপনার পুরো নাম লিখুন।');
          hasError = true;
        } else {
          setFieldError(nameInput, errName, '');
        }

        if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
          setFieldError(phoneInput, errPhone, 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
          hasError = true;
        } else {
          setFieldError(phoneInput, errPhone, '');
        }

        if (addressVal.length < 6) {
          setFieldError(addressInput, errAddress, 'বাসা/রোড নং, এলাকা, থানা ও জেলা স্পষ্টভাবে লিখুন।');
          hasError = true;
        } else {
          setFieldError(addressInput, errAddress, '');
        }

        if (hasError) return;

        const activeOffer = OFFERS[selectedOffer];
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const order = {
          orderId: `DM-${randomCode}`,
          offerId: selectedOffer,
          name: nameVal,
          phone: cleanPhone,
          address: addressVal,
          total: activeOffer.price,
          createdAt: new Date().toLocaleDateString('bn-BD', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
        };

        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
        } catch {
          // ignore storage errors
        }

        sendOrderToDeomarsSheet(order, activeOffer);
        showReceipt(order);
      });
    }

    if (receiptIgBtn) {
      receiptIgBtn.addEventListener('click', () => {
        if (!currentConfirmedOrder) return;
        const item = OFFERS[currentConfirmedOrder.offerId];
        const msg = `আসসালামু আলাইকুম Deomars! আমার অর্ডারটি কনফার্ম করছি:\nঅর্ডার আইডি: #${currentConfirmedOrder.orderId}\nপ্যাকেজ: ${item.titleBn}\nকালার: ${item.colorLabel}\nমোট মূল্য: ৳${currentConfirmedOrder.total} (ফ্রি ডেলিভারি - COD)\nনাম: ${currentConfirmedOrder.name}\nমোবাইল: ${currentConfirmedOrder.phone}\nঠিকানা: ${currentConfirmedOrder.address}`;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).catch(() => {});
          if (receiptCopied) {
            receiptCopied.classList.remove('hidden');
            replayAnimationClass(receiptCopied, 'animate-offer-word');
            if (copiedTimer) clearTimeout(copiedTimer);
            copiedTimer = setTimeout(() => {
              receiptCopied.classList.add('hidden');
            }, 4500);
          }
        }
      });
    }

    if (receiptResetBtn) {
      receiptResetBtn.addEventListener('click', () => {
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (addressInput) addressInput.value = '';
        setFieldError(nameInput, errName, '');
        setFieldError(phoneInput, errPhone, '');
        setFieldError(addressInput, errAddress, '');
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        showForm();
      });
    }

    // Initialize default offer summary UI
    applyOfferSelection(selectedOffer, { pulse: false });
  }

  /* ========================================================================
     12. Mobile Sticky Bottom Bar Visibility
     ======================================================================== */
  function initMobileStickyBar() {
    const bar = document.getElementById('mobile-sticky-bar');
    const heroEl = document.getElementById('hero');
    const orderEl = document.getElementById('order-form');
    if (!bar || !heroEl || !orderEl || !('IntersectionObserver' in window)) return;

    let heroVisible = true;
    let orderVisible = false;

    const update = () => {
      bar.classList.toggle('is-visible', !heroVisible && !orderVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === 'hero') heroVisible = entry.isIntersecting;
          if (entry.target.id === 'order-form') orderVisible = entry.isIntersecting;
        });
        update();
      },
      { threshold: 0.1 }
    );

    observer.observe(heroEl);
    observer.observe(orderEl);
  }

  /* ========================================================================
     13. Scroll-Scrubbed Parallax & One-Shot Reveal Animations
     ======================================================================== */
  function initScrollMotion() {
    if (prefersReducedMotion()) return;

    // One-shot entrance reveals
    const revealGroups = [
      { selector: '.model-card-anim', cls: 'reveal-fade-up', trigger: '.models-grid', desktopSkip: true },
      { selector: '.anatomy-spot-btn', cls: 'reveal-slide-right', trigger: '.anatomy-spot-list', stagger: 100 },
      { selector: '.lifestyle-card-item', cls: 'reveal-fade-up', trigger: '.lifestyle-grid', stagger: 140 },
      { selector: '.review-card-anim', cls: 'reveal-fade-up', trigger: '.reviews-grid', stagger: 160 },
      { selector: '.guarantee-card-anim', cls: 'reveal-scale-pop', trigger: '.guarantees-row', stagger: 120 },
      { selector: '.faq-row-anim', cls: 'reveal-slide-left', trigger: '.faq-list-anim', stagger: 100 },
    ];

    revealGroups.forEach((group) => {
      if (group.desktopSkip && window.innerWidth >= 1024) return;
      const els = document.querySelectorAll(group.selector);
      const triggerEl = document.querySelector(group.trigger);
      if (!els.length || !triggerEl) return;

      els.forEach((el) => el.classList.add(group.cls));
      onEnterOnce(triggerEl, 0.15, () => {
        els.forEach((el, idx) => {
          setTimeout(() => {
            el.classList.add('is-revealed');
          }, idx * (group.stagger || 120));
        });
      });
    });

    // Continuous scroll-scrubbed transforms via requestAnimationFrame
    const heroSec = document.getElementById('hero');
    const heroCardFront = document.getElementById('hero-card-front-scroll');
    const heroCardBack = document.getElementById('hero-card-back-scroll');
    const heroBadges1 = document.querySelectorAll('.hero-badge-parallax-1');
    const heroBadges2 = document.querySelectorAll('.hero-badge-parallax-2');
    const heroCopy = document.getElementById('hero-copy-col');

    const compShell = document.querySelector('.comparison-shell');
    const painCol = document.querySelector('.pain-col-scrub');
    const solCol = document.querySelector('.solution-col-scrub');
    const painRow = document.querySelector('.pain-solution-row');
    const slimBar = document.querySelector('.slim-bar-fill');
    const dimCard = document.querySelector('.dimensions-card');

    const modelsGrid = document.querySelector('.models-grid');
    const modelLeft = document.querySelector('.model-card-left-scrub');
    const modelRight = document.querySelector('.model-card-right-scrub');
    const comboBanner = document.querySelector('.combo-banner-scrub');

    const anatomyStage = document.querySelector('.anatomy-stage-scrub');
    const lifestyleGrid = document.querySelector('.lifestyle-grid');
    const lifeLeft = document.querySelector('.lifestyle-col-left');
    const lifeMid = document.querySelector('.lifestyle-col-middle');
    const lifeRight = document.querySelector('.lifestyle-col-right');

    const statsStrip = document.querySelector('.stats-strip');
    const checkoutShell = document.querySelector('.checkout-shell-scrub');

    /**
     * Compute normalized scroll progress [0..1] for a trigger element
     * matching GSAP ScrollTrigger start/end percentages of viewport height.
     */
    function getProgress(el, startVhPct, endVhPct) {
      if (!el) return 1;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startTop = vh * startVhPct;
      const endTop = vh * endVhPct;
      return clamp((startTop - rect.top) / (startTop - endTop), 0, 1);
    }

    function getSpanProgress(el) {
      if (!el) return 0.5;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      return clamp((vh - rect.top) / (vh + rect.height), 0, 1);
    }

    let ticking = false;
    function renderScrubs() {
      ticking = false;
      const isDesktopLg = window.innerWidth >= 1024;
      const isDesktopMd = window.innerWidth >= 768;

      // 1. Hero parallax (top top -> bottom top)
      if (heroSec) {
        const rect = heroSec.getBoundingClientRect();
        const hp = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
        if (heroCardFront) {
          heroCardFront.style.transform = `translate3d(${(-26 * hp).toFixed(1)}px, ${(-64 * hp).toFixed(1)}px, 0) rotate(${(-6 * hp).toFixed(2)}deg)`;
        }
        if (heroCardBack) {
          heroCardBack.style.transform = `translate3d(${(34 * hp).toFixed(1)}px, ${(-22 * hp).toFixed(1)}px, 0) rotate(${(8 * hp).toFixed(2)}deg)`;
        }
        heroBadges1.forEach((b) => {
          b.style.marginTop = `${(-85 * hp).toFixed(1)}px`;
          b.style.marginLeft = `${(-18 * hp).toFixed(1)}px`;
        });
        heroBadges2.forEach((b) => {
          b.style.marginTop = `${(-32 * hp).toFixed(1)}px`;
          b.style.marginLeft = `${(20 * hp).toFixed(1)}px`;
        });
        if (heroCopy) {
          heroCopy.style.transform = `translate3d(0, ${(34 * hp).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = String(lerp(1, 0.65, hp).toFixed(3));
        }
      }

      // 2. Pocket Comparison Shell & Columns
      if (compShell) {
        const cp = getProgress(compShell, 0.95, 0.4);
        const y = lerp(60, 0, cp);
        const sc = lerp(0.92, 1, cp);
        const rx = lerp(9, 0, cp);
        compShell.style.transform = `perspective(1000px) translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotateX(${rx.toFixed(2)}deg) skewY(var(--scroll-skew, 0deg))`;
      }

      if (painRow) {
        const pp = getProgress(painRow, 0.92, 0.6);
        if (painCol) {
          painCol.style.transform = `translate3d(${lerp(-36, 0, pp).toFixed(1)}px, 0, 0)`;
          painCol.style.opacity = String(lerp(0.5, 1, pp).toFixed(3));
        }
        if (solCol) {
          solCol.style.transform = `translate3d(${lerp(36, 0, pp).toFixed(1)}px, 0, 0)`;
          solCol.style.opacity = String(lerp(0.5, 1, pp).toFixed(3));
        }
      }

      if (slimBar && dimCard) {
        const sp = getProgress(dimCard, 0.92, 0.42);
        slimBar.style.width = `${lerp(100, 28, sp).toFixed(1)}%`;
      }

      // 3. Product Cards Opposing 3D Swing (Desktop lg+) & Combo Banner
      if (modelsGrid && isDesktopLg) {
        const mp = getProgress(modelsGrid, 0.95, 0.45);
        if (modelLeft) {
          modelLeft.style.transform = `perspective(1000px) translate3d(${lerp(-64, 0, mp).toFixed(1)}px, 0, 0) rotateY(${lerp(12, 0, mp).toFixed(2)}deg) rotate(${lerp(-3, 0, mp).toFixed(2)}deg)`;
          modelLeft.style.opacity = String(lerp(0.65, 1, mp).toFixed(3));
        }
        if (modelRight) {
          modelRight.style.transform = `perspective(1000px) translate3d(${lerp(64, 0, mp).toFixed(1)}px, 0, 0) rotateY(${lerp(-12, 0, mp).toFixed(2)}deg) rotate(${lerp(3, 0, mp).toFixed(2)}deg)`;
          modelRight.style.opacity = String(lerp(0.65, 1, mp).toFixed(3));
        }
      }

      if (comboBanner) {
        const cbp = getProgress(comboBanner, 0.96, 0.54);
        comboBanner.style.transform = `perspective(1000px) translate3d(0, ${lerp(42, 0, cbp).toFixed(1)}px, 0) scale(${lerp(0.92, 1, cbp).toFixed(3)}) rotateX(${lerp(8, 0, cbp).toFixed(2)}deg)`;
      }

      // 4. Anatomy Stage Scrub
      if (anatomyStage) {
        const ap = getProgress(anatomyStage, 0.95, 0.46);
        anatomyStage.style.transform = `perspective(1000px) translate3d(0, ${lerp(48, 0, ap).toFixed(1)}px, 0) scale(${lerp(0.93, 1, ap).toFixed(3)}) rotateY(${lerp(-6, 0, ap).toFixed(2)}deg)`;
      }

      // 5. Lifestyle Multi-Column Parallax (md+)
      if (lifestyleGrid && isDesktopMd) {
        const lp = getSpanProgress(lifestyleGrid);
        if (lifeLeft) {
          lifeLeft.style.transform = `translate3d(0, ${(42 * lp).toFixed(1)}px, 0) rotate(${(-2.5 * lp).toFixed(2)}deg)`;
        }
        if (lifeMid) {
          lifeMid.style.transform = `translate3d(0, ${(-72 * lp).toFixed(1)}px, 0) scale(${lerp(1, 1.03, lp).toFixed(3)})`;
        }
        if (lifeRight) {
          lifeRight.style.transform = `translate3d(0, ${(46 * lp).toFixed(1)}px, 0) rotate(${(2.5 * lp).toFixed(2)}deg)`;
        }
      } else {
        if (lifeLeft) lifeLeft.style.transform = '';
        if (lifeMid) lifeMid.style.transform = '';
        if (lifeRight) lifeRight.style.transform = '';
      }

      // 6. Stats Strip & Checkout Shell Scrub
      if (statsStrip) {
        const stp = getProgress(statsStrip, 0.95, 0.56);
        statsStrip.style.transform = `perspective(900px) translate3d(0, ${lerp(36, 0, stp).toFixed(1)}px, 0) scale(${lerp(0.92, 1, stp).toFixed(3)}) rotateX(${lerp(8, 0, stp).toFixed(2)}deg)`;
      }

      if (checkoutShell && !checkoutShell.classList.contains('hidden')) {
        const chp = getProgress(checkoutShell, 0.95, 0.5);
        checkoutShell.style.transform = `perspective(1000px) translate3d(0, ${lerp(44, 0, chp).toFixed(1)}px, 0) scale(${lerp(0.94, 1, chp).toFixed(3)}) rotateX(${lerp(6, 0, chp).toFixed(2)}deg)`;
      }
    }

    function requestRender() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(renderScrubs);
      }
    }

    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender, { passive: true });
    renderScrubs();
  }

  /* ========================================================================
     14. Boot Application
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    trackDeomarsVisitor();
    initMarquees();
    initSmoothAnchors();
    initScrollChrome();
    initMagneticButtons();
    initHeroSection();
    initPocketComparison();
    initProductShowcase();
    initAnatomySection();
    initSocialProofAndFaq();
    initOrderForm();
    initMobileStickyBar();
    initScrollMotion();
  });
})();