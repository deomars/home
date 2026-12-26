/**
 * Deomars Landing Page — Pure ES6 Vanilla JavaScript
 * Connected to Google Apps Script (Google Sheets DB) with Asia/Dhaka Local Time.
 */

(() => {
  'use strict';

  /* ========================================================================
     1. Configuration & Product Data
     ======================================================================== */
  const GAS_URL =
    'https://script.google.com/macros/s/AKfycbw39MAwuEbBgVjw6W5Derpx1gpLkQwZ8LihyBwe4SRgl81emB2U8LbeDeyuWGiSiVq3/exec';

  const OFFERS = {
    heritage: {
      id: 'heritage',
      pid: 'K3316',
      code: 'Heritage — K3316',
      titleBn: 'হেরিটেজ ডার্ক ব্রাউন (Heritage Matte)',
      colorLabel: 'Dark Brown (এক্সক্লুসিভ)',
      price: 499,
      originalPrice: null,
      stock: 50,
      thumb: './assets/images/p1_5a_angled.png',
    },
    drift: {
      id: 'drift',
      pid: 'JH004',
      code: 'Drift — JH004',
      titleBn: 'ড্রিফট ক্যারামেল (Drift Retro Canvas)',
      colorLabel: 'Caramel (সিগনেচার)',
      price: 499,
      originalPrice: null,
      stock: 50,
      thumb: './assets/images/p4_studio.jpg',
    },
    combo: {
      id: 'combo',
      pid: 'COMBO',
      code: 'COMBO (Heritage + Drift)',
      titleBn: 'স্মার্ট কম্বো (Heritage Dark Brown + Drift Caramel)',
      colorLabel: 'Dark Brown + Caramel',
      price: 899,
      originalPrice: 998,
      stock: 50,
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
  const ORDERS_CACHE_KEY = 'deomars_orders_cache_v2';
  const VISITOR_UID_KEY = 'deomars_visitor_uid_v1';
  const VISITOR_SESSION_KEY = 'deomars_visitor_logged_v1';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let selectedOffer = 'combo';
  let appliedPromo = null; // { code, discount, type, value, label }
  let cachedPromos = [];

  /* ========================================================================
     2. Shared Utility, Local Time (Asia/Dhaka) & GAS API Helpers
     ======================================================================== */
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDhakaTimestamp() {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Dhaka',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).formatToParts(new Date());
      const map = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      return `${map.year}-${map.month}-${map.day} ${map.hour}:${map.minute}:${map.second}`;
    } catch {
      return new Date().toISOString().slice(0, 19).replace('T', ' ');
    }
  }

  function formatDhakaDisplay(dateInput) {
    try {
      const date = dateInput ? new Date(String(dateInput).replace(' ', 'T') + '+06:00') : new Date();
      if (Number.isNaN(date.getTime())) return String(dateInput || getDhakaTimestamp());
      return new Intl.DateTimeFormat('bn-BD', {
        timeZone: 'Asia/Dhaka',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(date);
    } catch {
      return getDhakaTimestamp();
    }
  }

  function normalizePhone(raw) {
    let clean = String(raw || '').replace(/[\s\-()]/g, '');
    if (clean.startsWith('+88')) clean = clean.slice(3);
    else if (clean.startsWith('88') && clean.length === 13) clean = clean.slice(2);
    return clean;
  }

  async function gasGet(params) {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${GAS_URL}?${qs}`, {
      method: 'GET',
      redirect: 'follow',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function gasPost(payload) {
    const res = await fetch(GAS_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return { ok: res.ok, raw: text };
    }
  }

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

  function replayAnimationClass(el, className) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* ========================================================================
     3. Visitor Tracking (Google Sheet Visitor Tab with Local Time)
     ======================================================================== */
  function getOrCreateVisitorUid() {
    try {
      let uid = localStorage.getItem(VISITOR_UID_KEY);
      if (!uid) {
        const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
        uid = `VIS-${Date.now().toString(36).toUpperCase()}-${rand}`;
        localStorage.setItem(VISITOR_UID_KEY, uid);
      }
      return uid;
    } catch {
      return `VIS-${Date.now().toString(36).toUpperCase()}`;
    }
  }

  function detectTrafficSource() {
    const params = new URLSearchParams(window.location.search);
    const utm = (params.get('utm_source') || params.get('from') || params.get('src') || '').toLowerCase();
    if (utm.includes('ig') || utm.includes('insta')) return 'Instagram';
    if (utm.includes('fb') || utm.includes('face') || params.has('fbclid')) return 'Facebook';
    if (utm.includes('msg') || utm.includes('messenger')) return 'Messenger';
    if (utm) return utm;

    const ref = (document.referrer || '').toLowerCase();
    if (ref.includes('instagram.com') || ref.includes('l.instagram.com')) return 'Instagram';
    if (ref.includes('facebook.com') || ref.includes('l.facebook.com') || ref.includes('fb.com')) return 'Facebook';
    if (ref.includes('messenger.com')) return 'Messenger';
    if (ref) return ref;
    return 'Direct';
  }

  function detectDeviceDetails() {
    const ua = navigator.userAgent || '';
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    let os = 'Other';
    if (/Android/i.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Mac/i.test(ua)) os = 'macOS';
    else if (/Linux/i.test(ua)) os = 'Linux';

    const width = window.innerWidth || screen.width || 0;
    return `${isMobile ? 'Mobile' : 'Desktop'} (${os}, ${width}px)`;
  }

  function initVisitorLogging() {
    try {
      if (sessionStorage.getItem(VISITOR_SESSION_KEY)) return;
      sessionStorage.setItem(VISITOR_SESSION_KEY, '1');
    } catch {
      // continue if sessionStorage unavailable
    }

    const payload = {
      action: 'logVisitor',
      time: getDhakaTimestamp(),
      uid: getOrCreateVisitorUid(),
      device: detectDeviceDetails(),
      from: detectTrafficSource(),
    };

    gasPost(payload).catch(() => {
      // Silent fallback so tracking never interrupts UX
    });
  }

  /* ========================================================================
     4. Marquee Cloning & Smooth Anchor Navigation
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
     5. Scroll Progress Bar, Sticky Header & Scroll-Velocity Skew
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
     6. Magnetic Buttons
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
     7. Hero Section (Fixed Stacking-Context Click Swap, 3D Tilt, Count-Up)
     ======================================================================== */
  function initHeroSection() {
    const stage = document.getElementById('hero-stage');
    const frontWrapper = document.getElementById('hero-card-front-scroll');
    const backWrapper = document.getElementById('hero-card-back-scroll');
    const frontCard = document.getElementById('hero-front-card');
    const backCard = document.getElementById('hero-back-card');
    const swapBtn = document.getElementById('hero-swap-btn');
    const swapLabel = document.getElementById('hero-swap-label');

    let frontWallet = 'heritage';

    function applyHeroWalletState(targetWallet) {
      frontWallet = targetWallet;
      const isHeritageFront = frontWallet === 'heritage';

      if (stage) {
        stage.setAttribute('data-active-wallet', frontWallet);
      }

      // Critical fix: toggle z-index on outer scroll wrappers so scroll transforms never trap clicks
      if (frontWrapper && backWrapper) {
        frontWrapper.classList.toggle('is-layer-front', isHeritageFront);
        frontWrapper.classList.toggle('is-layer-back', !isHeritageFront);
        backWrapper.classList.toggle('is-layer-back', isHeritageFront);
        backWrapper.classList.toggle('is-layer-front', !isHeritageFront);
      }

      if (frontCard && backCard) {
        frontCard.style.transform = '';
        backCard.style.transform = '';
        frontCard.classList.toggle('is-front', isHeritageFront);
        frontCard.classList.toggle('is-back', !isHeritageFront);
        backCard.classList.toggle('is-back', isHeritageFront);
        backCard.classList.toggle('is-front', !isHeritageFront);

        frontCard.setAttribute(
          'aria-label',
          isHeritageFront
            ? 'Heritage Dark Brown ওয়ালেট সামনে রয়েছে, Drift Retro দেখতে ক্লিক করুন'
            : 'Heritage Dark Brown ওয়ালেট সামনে আনতে ক্লিক করুন'
        );
        backCard.setAttribute(
          'aria-label',
          isHeritageFront
            ? 'Drift Retro Caramel ওয়ালেট সামনে আনতে ক্লিক করুন'
            : 'Drift Caramel ওয়ালেট সামনে রয়েছে, Heritage Matte দেখতে ক্লিক করুন'
        );
      }

      if (swapLabel) {
        swapLabel.textContent = isHeritageFront
          ? 'Drift ক্যারামেল দেখুন'
          : 'Heritage ডার্ক ব্রাউন দেখুন';
      }
    }

    function handleCardActivation(clickedWallet) {
      if (clickedWallet && clickedWallet !== frontWallet) {
        applyHeroWalletState(clickedWallet);
      } else {
        applyHeroWalletState(frontWallet === 'heritage' ? 'drift' : 'heritage');
      }
    }

    [frontCard, backCard].forEach((card) => {
      if (!card) return;
      const walletKey = card.getAttribute('data-wallet-card');
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        handleCardActivation(walletKey);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardActivation(walletKey);
        }
      });
    });

    if (swapBtn) {
      swapBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleCardActivation(null);
      });
    }

    // 3D Stage Mouse Tilt (Desktop only)
    if (stage && frontCard && backCard) {
      stage.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion() || window.innerWidth < 1024) return;
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const fBase =
          frontWallet === 'heritage'
            ? 'rotate(2deg)'
            : 'rotate(-6deg) translate(2.5rem, -2rem)';
        const bBase =
          frontWallet === 'heritage'
            ? 'rotate(-6deg) translate(0.5rem, 0.5rem)'
            : 'rotate(3deg) translate(-1.25rem, 2rem)';

        frontCard.style.transform = `${fBase} translate3d(${(nx * -20).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0) rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(ny * -6).toFixed(2)}deg)`;
        backCard.style.transform = `${bBase} translate3d(${(nx * 22).toFixed(1)}px, ${(ny * 16).toFixed(1)}px, 0) rotateY(${(nx * -7).toFixed(2)}deg) rotateX(${(ny * 5).toFixed(2)}deg)`;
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
          single: { from: 0, to: OFFERS.heritage.price },
          combo: { from: 0, to: OFFERS.combo.price },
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
     8. Pocket Comparison Slider & Dimension Proof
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
     9. Live Stock UI & Shared Offer Selection State
     ======================================================================== */
  function updateStockUI() {
    const hStock = Math.max(0, Number(OFFERS.heritage.stock || 0));
    const dStock = Math.max(0, Number(OFFERS.drift.stock || 0));
    const cStock = Math.min(hStock, dStock);
    OFFERS.combo.stock = cStock;

    // Update Model Cards stock badges
    const hBadge = document.getElementById('heritage-stock-badge');
    const hCount = document.getElementById('heritage-stock-count');
    if (hBadge && hCount) {
      hBadge.classList.remove('is-low', 'is-out');
      if (hStock <= 0) {
        hBadge.classList.add('is-out');
        hCount.textContent = 'স্টক শেষ';
      } else if (hStock <= 15) {
        hBadge.classList.add('is-low');
        hCount.textContent = `মাত্র ${hStock}টি বাকি`;
      } else {
        hCount.textContent = `${hStock}টি আছে`;
      }
    }

    const dBadge = document.getElementById('drift-stock-badge');
    const dCount = document.getElementById('drift-stock-count');
    if (dBadge && dCount) {
      dBadge.classList.remove('is-low', 'is-out');
      if (dStock <= 0) {
        dBadge.classList.add('is-out');
        dCount.textContent = 'স্টক শেষ';
      } else if (dStock <= 15) {
        dBadge.classList.add('is-low');
        dCount.textContent = `মাত্র ${dStock}টি বাকি`;
      } else {
        dCount.textContent = `${dStock}টি আছে`;
      }
    }

    const cBadge = document.getElementById('combo-stock-badge');
    if (cBadge) {
      cBadge.textContent = cStock <= 0 ? '· (স্টক শেষ)' : cStock <= 15 ? `· (মাত্র ${cStock} সেট বাকি)` : '';
    }

    // Update Step 1 Checkout Radio Tags & Disabled States
    const stockMap = { heritage: hStock, drift: dStock, combo: cStock };
    Object.entries(stockMap).forEach(([offerKey, qty]) => {
      const tag = document.querySelector(`[data-stock-tag="${offerKey}"]`);
      if (tag) {
        if (qty <= 0) {
          tag.textContent = 'স্টক শেষ';
          tag.classList.add('text-red-700');
        } else if (qty <= 15) {
          tag.textContent = `মাত্র ${qty}টি বাকি`;
          tag.classList.remove('text-red-700');
        } else {
          tag.textContent = `স্টক আছে (${qty}টি)`;
          tag.classList.remove('text-red-700');
        }
      }

      const radio = document.querySelector(`[data-offer-radio="${offerKey}"]`);
      if (radio) {
        radio.disabled = qty <= 0;
        radio.classList.toggle('is-out-of-stock', qty <= 0);
      }

      document.querySelectorAll(`[data-offer-btn="${offerKey}"]`).forEach((btn) => {
        btn.disabled = qty <= 0;
      });
    });

    const hCard = document.getElementById('model-card-heritage');
    const dCard = document.getElementById('model-card-drift');
    const comboBanner = document.querySelector('.combo-banner');
    if (hCard) hCard.classList.toggle('is-out-of-stock', hStock <= 0);
    if (dCard) dCard.classList.toggle('is-out-of-stock', dStock <= 0);
    if (comboBanner) comboBanner.classList.toggle('is-out-of-stock', cStock <= 0);

    // Update Checkout Live Stock Bar
    const totalRemaining = hStock + dStock;
    const stockRemainingEl = document.getElementById('stock-remaining-count');
    const stockPctEl = document.getElementById('stock-pct-val');
    const stockFillEl = document.getElementById('stock-bar-fill');
    const stockLabelEl = document.getElementById('stock-label-text');

    if (stockRemainingEl) stockRemainingEl.textContent = String(totalRemaining);

    if (stockLabelEl && totalRemaining <= 0) {
      stockLabelEl.textContent = 'এই লটের সব ওয়ালেট স্টক শেষ হয়েছে';
    }

    if (stockPctEl && stockFillEl) {
      const refCap = Math.max(totalRemaining, 100);
      const bookedPct = totalRemaining <= 0 ? 100 : clamp(Math.round(((refCap - totalRemaining) / refCap) * 100), 65, 96);
      stockPctEl.textContent = String(bookedPct);
      stockFillEl.style.width = `${bookedPct}%`;
    }

    // Auto-switch selectedOffer if currently chosen option is out of stock
    if (stockMap[selectedOffer] <= 0) {
      const fallback = ['heritage', 'drift', 'combo'].find((k) => stockMap[k] > 0);
      if (fallback) {
        applyOfferSelection(fallback, { pulse: false });
      }
    }
  }

  function updateOrderPricingSummary(options = { pulse: false }) {
    const active = OFFERS[selectedOffer];
    if (!active) return;

    const basePrice = Number(active.price || 0);
    let discountAmount = 0;

    if (appliedPromo) {
      if (appliedPromo.type === 'percent') {
        discountAmount = Math.round((basePrice * appliedPromo.value) / 100);
      } else {
        discountAmount = Math.min(basePrice, Math.round(appliedPromo.value));
      }
    }

    const finalTotal = Math.max(0, basePrice - discountAmount);

    const origPrice = document.getElementById('summary-orig-price');
    const price = document.getElementById('summary-price');
    const discountRow = document.getElementById('summary-discount-row');
    const promoCodeTag = document.getElementById('summary-promo-code-tag');
    const discountEl = document.getElementById('summary-discount');
    const totalPrice = document.getElementById('summary-total-price');
    const submitPrice = document.getElementById('submit-btn-price');

    if (origPrice) {
      if (active.originalPrice) {
        origPrice.textContent = `৳${active.originalPrice}`;
        origPrice.classList.remove('hidden');
      } else {
        origPrice.classList.add('hidden');
      }
    }
    if (price) price.textContent = `৳${basePrice}`;

    if (discountRow && promoCodeTag && discountEl) {
      if (appliedPromo && discountAmount > 0) {
        promoCodeTag.textContent = appliedPromo.code;
        discountEl.textContent = `-৳${discountAmount}`;
        discountRow.classList.remove('hidden');
      } else {
        discountRow.classList.add('hidden');
      }
    }

    if (totalPrice) {
      totalPrice.textContent = `৳${finalTotal}`;
      if (options.pulse) {
        totalPrice.classList.add('is-pulsing');
        setTimeout(() => totalPrice.classList.remove('is-pulsing'), 300);
      }
    }
    if (submitPrice) submitPrice.textContent = `৳${finalTotal}`;
  }

  function applyOfferSelection(offerId, options = { pulse: true }) {
    if (!OFFERS[offerId]) return;
    selectedOffer = offerId;
    const active = OFFERS[offerId];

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

    document.querySelectorAll('[data-offer-radio]').forEach((card) => {
      const id = card.getAttribute('data-offer-radio');
      const isSelected = id === offerId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
      const checkIcon = card.querySelector('.offer-radio-check');
      if (checkIcon) checkIcon.classList.toggle('hidden', !isSelected);
    });

    const thumb = document.getElementById('summary-thumb');
    const title = document.getElementById('summary-product-title');
    const color = document.getElementById('summary-color-label');

    if (thumb) {
      thumb.src = active.thumb;
      thumb.alt = active.titleBn;
    }
    if (title) title.textContent = active.titleBn;
    if (color) color.textContent = active.colorLabel;

    updateOrderPricingSummary(options);
  }

  /* ========================================================================
     10. Product Showcase Gallery & Interaction
     ======================================================================== */
  function initProductShowcase() {
    const heritageImg = document.getElementById('heritage-main-img');
    const heritagePeekBtn = document.getElementById('heritage-peek-btn');
    const heritagePills = document.querySelectorAll('#model-card-heritage .view-pill');

    function setHeritageView(idx) {
      const view = HERITAGE_VIEWS[idx] || HERITAGE_VIEWS[0];
      if (heritageImg) {
        heritageImg.src = view.src;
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
      if (heritagePeekBtn) {
        heritagePeekBtn.classList.toggle('hidden', idx === 2);
      }
    }

    document.querySelectorAll('[data-heritage-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setHeritageView(Number(btn.getAttribute('data-heritage-view')));
      });
    });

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
        setDriftView(Number(btn.getAttribute('data-drift-view')));
      });
    });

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

    const modelsGrid = document.querySelector('.models-grid');
    onEnterOnce(modelsGrid, 0.2, () => {
      const singleEls = document.querySelectorAll('.js-single-price');
      const comboEls = document.querySelectorAll('.js-combo-price');
      const savingsEl = document.getElementById('combo-savings-val');
      const hwEl = document.getElementById('heritage-weight');
      const dwEl = document.getElementById('drift-weight');

      const targetSingle = OFFERS.heritage.price;
      const targetCombo = OFFERS.combo.price;
      const targetSave = Math.max(0, targetSingle * 2 - targetCombo);

      animateNumbers(
        {
          single: { from: 200, to: targetSingle },
          combo: { from: 500, to: targetCombo },
          save: { from: 0, to: targetSave },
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

    document.querySelectorAll('[data-select-offer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const offerId = btn.getAttribute('data-select-offer');
        applyOfferSelection(offerId, { pulse: true });
        scrollToSelector('#order-form', 1050);
      });
    });
  }

  /* ========================================================================
     11. Anatomy Section (Hotspots, Crossfade, Auto-Cycle)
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

      if (btnOpen) btnOpen.classList.toggle('is-open-active', !showZipper);
      if (btnZipper) btnZipper.classList.toggle('is-zipper-active', showZipper);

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
     12. Dynamic Reviews (Google Sheet Review Tab) & FAQ Accordion
     ======================================================================== */
  function buildStarIconsHtml(starCount) {
    const count = clamp(Math.round(Number(starCount) || 5), 1, 5);
    let html = '';
    for (let i = 0; i < count; i += 1) {
      html += `<svg style="animation-delay: ${(i * 0.14).toFixed(2)}s" class="icon icon-4 fill-amber text-amber animate-icon-shake" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
    return html;
  }

  function renderReviewsFromSheet(reviews) {
    const grid = document.getElementById('reviews-grid');
    if (!grid || !Array.isArray(reviews)) return;

    const visibleReviews = reviews.filter((r) => {
      const vis = r.Visible !== undefined ? r.Visible : r.visible;
      if (vis === false || String(vis).toLowerCase() === 'false' || String(vis).toLowerCase() === 'hidden') {
        return false;
      }
      return Boolean(r.Txt || r.txt || r.text || r.quote);
    });

    if (visibleReviews.length === 0) return;

    const avgRating =
      visibleReviews.reduce((acc, r) => acc + clamp(Number(r.Star || r.star || 5), 1, 5), 0) /
      visibleReviews.length;

    const statRatingEl = document.getElementById('stat-rating');
    const heroRatingEl = document.getElementById('hero-rating-val');
    const reviewCountEl = document.getElementById('stat-review-count');
    if (statRatingEl) statRatingEl.textContent = avgRating.toFixed(1);
    if (heroRatingEl) heroRatingEl.textContent = avgRating.toFixed(1);
    if (reviewCountEl) reviewCountEl.textContent = `${visibleReviews.length}টি রিভিউ`;

    grid.innerHTML = visibleReviews
      .map((rev, idx) => {
        const star = clamp(Number(rev.Star || rev.star || 5), 1, 5);
        const txt = escapeHtml(rev.Txt || rev.txt || rev.text || rev.quote || '');
        const name = escapeHtml(rev.Name || rev.name || 'ভেরিফায়েড ক্রেতা');
        const loc = escapeHtml(rev.Location || rev.location || 'বাংলাদেশ');
        const model = escapeHtml(rev.Model || rev.model || 'Deomars Slim Wallet');
        const imgSrc = escapeHtml(rev.Image || rev.image || './assets/images/p1_hand.png');
        const rawTime = rev.Time || rev.time || '';
        const timeStr = escapeHtml(rawTime ? formatDhakaDisplay(rawTime) : 'সাম্প্রতিক');
        const initials = escapeHtml((rev.Name || rev.name || 'ক্রে').trim().slice(0, 2));
        const floatClass = idx % 2 === 0 ? 'md-animate-float-slow' : 'md-animate-float-delayed';

        return `
          <article class="review-card ${floatClass} animate-offer-word">
            <div>
              <div class="review-top-row">
                <div class="stars-row" aria-label="${star} স্টার">
                  ${buildStarIconsHtml(star)}
                </div>
                <span class="font-latin review-model">${model}</span>
              </div>
              <p class="review-quote">“${txt}”</p>
            </div>
            <div class="review-footer">
              <div class="review-author">
                <div class="review-avatar font-display">${initials}</div>
                <div>
                  <p class="font-display review-name">${name}</p>
                  <p class="review-loc">${loc} · <time class="review-time">${timeStr}</time></p>
                </div>
              </div>
              <img
                src="${imgSrc}"
                alt="${name} এর রিভিউ ছবি"
                loading="lazy"
                class="review-thumb"
                onerror="this.src='./assets/images/p1_hand.png'"
              />
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initSocialProofAndFaq() {
    const statsStrip = document.querySelector('.stats-strip');
    const deliveredEl = document.getElementById('stat-delivered');
    const ratingEl = document.getElementById('stat-rating');
    const deliveryEl = document.getElementById('stat-delivery');

    onEnterOnce(statsStrip, 0.2, () => {
      const targetRating = parseFloat(ratingEl ? ratingEl.textContent : '4.8') || 4.8;
      animateNumbers(
        {
          delivered: { from: 0, to: 2100 },
          rating: { from: 0, to: targetRating },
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
     13. Live Google Sheet Bootstrap (Products/Stock, Reviews, Promos)
     ======================================================================== */
  async function syncLandingDataFromSheet() {
    try {
      const res = await gasGet({ action: 'getLandingData' });
      const data = res && res.data ? res.data : res;
      if (!data || typeof data !== 'object') return;

      // 1. Live Stock & Product Prices
      const products = Array.isArray(data.products) ? data.products : Array.isArray(data.Product) ? data.Product : null;
      if (products) {
        products.forEach((p) => {
          const pid = String(p.PID || p.pid || '').trim().toUpperCase();
          const stock = Number(p.Stock !== undefined ? p.Stock : p.stock);
          const price = Number(p.Price !== undefined ? p.Price : p.price);

          if (pid === 'K3316') {
            if (!Number.isNaN(stock)) OFFERS.heritage.stock = stock;
            if (!Number.isNaN(price) && price > 0) OFFERS.heritage.price = price;
          } else if (pid === 'JH004') {
            if (!Number.isNaN(stock)) OFFERS.drift.stock = stock;
            if (!Number.isNaN(price) && price > 0) OFFERS.drift.price = price;
          } else if (pid === 'COMBO') {
            if (!Number.isNaN(price) && price > 0) OFFERS.combo.price = price;
          }
        });

        // Update displayed prices if sheet prices differ
        document.querySelectorAll('[data-price-pid="K3316"]').forEach((el) => {
          el.textContent = String(OFFERS.heritage.price);
        });
        document.querySelectorAll('[data-price-pid="JH004"]').forEach((el) => {
          el.textContent = String(OFFERS.drift.price);
        });
        document.querySelectorAll('[data-price-pid="COMBO"]').forEach((el) => {
          el.textContent = String(OFFERS.combo.price);
        });
        updateStockUI();
        updateOrderPricingSummary({ pulse: false });
      }

      // 2. Dynamic Reviews
      const reviews = Array.isArray(data.reviews) ? data.reviews : Array.isArray(data.Review) ? data.Review : null;
      if (reviews && reviews.length > 0) {
        renderReviewsFromSheet(reviews);
      }

      // 3. Cached Promos for instant client fallback
      const promos = Array.isArray(data.promos) ? data.promos : Array.isArray(data.Promo) ? data.Promo : null;
      if (promos) {
        cachedPromos = promos;
      }
    } catch {
      // Keep static fallback gracefully if offline or GAS endpoint hasn't implemented getLandingData yet
      updateStockUI();
    }
  }

  /* ========================================================================
     14. Order Tracking System (Phone Number OR Order ID)
     ======================================================================== */
  function initOrderTracking() {
    const form = document.getElementById('order-track-form');
    const input = document.getElementById('track-query-input');
    const submitBtn = document.getElementById('track-submit-btn');
    const errEl = document.getElementById('track-error');
    const resultsWrap = document.getElementById('track-results');
    const templateCard = document.getElementById('track-result-card');

    if (!form || !input || !resultsWrap || !templateCard) return;
    const cardHtmlTemplate = templateCard.outerHTML;

    function getStatusInfo(rawStatus) {
      const code = String(rawStatus || 'P').trim().toUpperCase().charAt(0);
      if (code === 'D') {
        return { code: 'D', label: 'ডেলিভারি সম্পন্ন (D)', badgeClass: 'is-d' };
      }
      if (code === 'C') {
        return { code: 'C', label: 'কনফার্মড ও প্যাকিং (C)', badgeClass: 'is-c' };
      }
      return { code: 'P', label: 'অর্ডার রিসিভড (P)', badgeClass: 'is-p' };
    }

    function renderTrackingOrders(orders) {
      resultsWrap.innerHTML = '';
      orders.forEach((order) => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = cardHtmlTemplate;
        const card = wrapper.firstElementChild;
        if (!card) return;

        card.removeAttribute('id');
        const oid = order.Order_ID || order.orderId || order.oid || 'DM-0000';
        const timeStr = formatDhakaDisplay(order.Time || order.time || order.createdAt);
        const statusInfo = getStatusInfo(order.Status || order.status);

        const oidEl = card.querySelector('#track-order-id');
        const timeEl = card.querySelector('#track-order-time');
        const badgeEl = card.querySelector('#track-status-badge');
        const detailsEl = card.querySelector('#track-details');
        const paymentEl = card.querySelector('#track-payment');
        const promoWrap = card.querySelector('#track-promo-wrap');
        const promoEl = card.querySelector('#track-promo');
        const locEl = card.querySelector('#track-location');

        if (oidEl) oidEl.textContent = String(oid).startsWith('#') ? oid : `#${oid}`;
        if (timeEl) timeEl.textContent = timeStr;
        if (badgeEl) {
          badgeEl.textContent = statusInfo.label;
          badgeEl.className = `track-status-badge font-display ${statusInfo.badgeClass}`;
        }

        const stepP = card.querySelector('[data-step="P"]');
        const stepC = card.querySelector('[data-step="C"]');
        const stepD = card.querySelector('[data-step="D"]');

        [stepP, stepC, stepD].forEach((s) => {
          if (s) s.classList.remove('is-active', 'is-done');
        });

        if (statusInfo.code === 'P') {
          if (stepP) stepP.classList.add('is-active');
        } else if (statusInfo.code === 'C') {
          if (stepP) stepP.classList.add('is-done');
          if (stepC) stepC.classList.add('is-active');
        } else if (statusInfo.code === 'D') {
          if (stepP) stepP.classList.add('is-done');
          if (stepC) stepC.classList.add('is-done');
          if (stepD) stepD.classList.add('is-active');
        }

        const rawDetails = order.Details || order.details || order.packageTitle || '--';
        const paymentVal = order.Payment !== undefined ? order.Payment : order.total;
        const promoUsed = order.Promo_Used || order.promoCode || '';
        const locationVal = order.Location || order.address || '--';

        if (detailsEl) detailsEl.textContent = rawDetails;
        if (paymentEl) paymentEl.textContent = `৳${paymentVal} (COD · ফ্রি ডেলিভারি)`;
        if (promoWrap && promoEl) {
          if (promoUsed) {
            promoEl.textContent = promoUsed;
            promoWrap.classList.remove('hidden');
          } else {
            promoWrap.classList.add('hidden');
          }
        }
        if (locEl) locEl.textContent = locationVal;

        card.classList.add('animate-offer-word');
        resultsWrap.appendChild(card);
      });

      resultsWrap.classList.remove('hidden');
    }

    function searchLocalOrdersCache(cleanQuery) {
      try {
        const list = JSON.parse(localStorage.getItem(ORDERS_CACHE_KEY) || '[]');
        const last = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        const combined = [...(Array.isArray(list) ? list : [])];
        if (last && !combined.some((o) => o.orderId === last.orderId)) {
          combined.unshift(last);
        }
        const qUpper = cleanQuery.replace('#', '').toUpperCase();
        const qPhone = normalizePhone(cleanQuery);

        return combined.filter((o) => {
          const oid = String(o.orderId || o.Order_ID || '').replace('#', '').toUpperCase();
          const ph = normalizePhone(o.phone || o.Phone || '');
          return (oid && oid === qUpper) || (qPhone.length >= 6 && ph === qPhone);
        });
      } catch {
        return [];
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawQuery = input.value.trim();

      if (rawQuery.length < 4) {
        if (errEl) {
          errEl.textContent = 'সঠিক মোবাইল নম্বর (যেমন: 017XXXXXXXX) অথবা অর্ডার আইডি (যেমন: DM-1042) লিখুন।';
          errEl.classList.remove('hidden');
        }
        resultsWrap.classList.add('hidden');
        return;
      }

      if (errEl) errEl.classList.add('hidden');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'খোঁজা হচ্ছে...';
      }

      let foundOrders = [];
      try {
        const res = await gasGet({ action: 'trackOrder', query: rawQuery });
        const orders = res && Array.isArray(res.orders) ? res.orders : res && res.order ? [res.order] : [];
        foundOrders = orders;
      } catch {
        // Fallback to local cache if GAS fails or offline
      }

      if (foundOrders.length === 0) {
        foundOrders = searchLocalOrdersCache(rawQuery);
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }

      if (foundOrders.length > 0) {
        renderTrackingOrders(foundOrders);
      } else {
        resultsWrap.classList.add('hidden');
        if (errEl) {
          errEl.textContent = 'দুঃখিত, এই নম্বর বা অর্ডার আইডি দিয়ে কোনো অর্ডার পাওয়া যায়নি।';
          errEl.classList.remove('hidden');
        }
      }
    });
  }

  /* ========================================================================
     15. Order Form, Promo Validation, Google Sheet Submit & Receipt Ticket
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

    const promoInput = document.getElementById('checkout-promo-code');
    const promoApplyBtn = document.getElementById('apply-promo-btn');
    const promoRemoveBtn = document.getElementById('remove-promo-btn');
    const promoFeedback = document.getElementById('promo-feedback');
    const submitBtn = document.getElementById('checkout-submit-btn');

    const receiptOrderId = document.getElementById('receipt-order-id');
    const receiptTime = document.getElementById('receipt-time');
    const receiptPkg = document.getElementById('receipt-package');
    const receiptName = document.getElementById('receipt-name');
    const receiptPhone = document.getElementById('receipt-phone');
    const receiptAddress = document.getElementById('receipt-address');
    const receiptPromoRow = document.getElementById('receipt-promo-row');
    const receiptPromo = document.getElementById('receipt-promo');
    const receiptDiscount = document.getElementById('receipt-discount');
    const receiptTotal = document.getElementById('receipt-total');
    const receiptCopied = document.getElementById('receipt-copied-notice');
    const receiptIgBtn = document.getElementById('receipt-ig-btn');
    const receiptTrackBtn = document.getElementById('receipt-track-btn');
    const receiptResetBtn = document.getElementById('receipt-new-order-btn');

    let currentConfirmedOrder = null;
    let copiedTimer = null;

    function setPromoMessage(msg, isValid) {
      if (!promoFeedback) return;
      if (!msg) {
        promoFeedback.textContent = '';
        promoFeedback.className = 'promo-feedback hidden';
        return;
      }
      promoFeedback.textContent = msg;
      promoFeedback.className = `promo-feedback ${isValid ? 'is-valid' : 'is-invalid'}`;
    }

    function clearAppliedPromo() {
      appliedPromo = null;
      if (promoInput) {
        promoInput.value = '';
        promoInput.disabled = false;
      }
      if (promoApplyBtn) promoApplyBtn.classList.remove('hidden');
      if (promoRemoveBtn) promoRemoveBtn.classList.add('hidden');
      setPromoMessage('', false);
      updateOrderPricingSummary({ pulse: true });
    }

    async function handleApplyPromo() {
      if (!promoInput) return;
      const code = promoInput.value.trim().toUpperCase();
      if (!code) {
        setPromoMessage('দয়া করে একটি প্রোমো কোড লিখুন।', false);
        return;
      }

      const phoneVal = normalizePhone(phoneInput ? phoneInput.value : '');
      const subtotal = OFFERS[selectedOffer] ? OFFERS[selectedOffer].price : 499;

      if (promoApplyBtn) {
        promoApplyBtn.disabled = true;
        promoApplyBtn.textContent = 'চেক হচ্ছে...';
      }

      let promoResult = null;
      try {
        const res = await gasGet({
          action: 'validatePromo',
          code,
          phone: phoneVal,
          subtotal: String(subtotal),
        });
        if (res && res.valid) {
          promoResult = {
            code,
            type: String(res.discountType || res.type || 'fixed').toLowerCase().includes('percent')
              ? 'percent'
              : 'fixed',
            value: Number(res.discountValue || res.discount || res.amount || 0),
          };
        } else if (res && res.valid === false) {
          setPromoMessage(res.message || 'এই প্রোমো কোডটি সঠিক নয় বা মেয়াদ শেষ হয়েছে।', false);
          if (promoApplyBtn) {
            promoApplyBtn.disabled = false;
            promoApplyBtn.textContent = 'যাচাই করুন';
          }
          return;
        }
      } catch {
        // Fallback: check cachedPromos loaded during bootstrap
        const match = cachedPromos.find(
          (p) => String(p.Promo_Code || p.code || '').trim().toUpperCase() === code
        );
        if (match) {
          const status = String(match.Status || 'Active').toLowerCase();
          const uidMatch = String(match.UID_ID || match.UID || 'ALL').trim().toUpperCase();
          const userMatchOk = uidMatch === 'ALL' || !phoneVal || uidMatch.includes(phoneVal);
          if (status === 'active' && userMatchOk) {
            promoResult = {
              code,
              type: String(match.Discount_Type || 'fixed').toLowerCase().includes('percent')
                ? 'percent'
                : 'fixed',
              value: Number(match.Discount_Amount || 0),
            };
          }
        }
      }

      if (promoApplyBtn) {
        promoApplyBtn.disabled = false;
        promoApplyBtn.textContent = 'যাচাই করুন';
      }

      if (promoResult && promoResult.value > 0) {
        appliedPromo = promoResult;
        promoInput.disabled = true;
        if (promoApplyBtn) promoApplyBtn.classList.add('hidden');
        if (promoRemoveBtn) promoRemoveBtn.classList.remove('hidden');

        const discLabel =
          promoResult.type === 'percent' ? `${promoResult.value}%` : `৳${promoResult.value}`;
        setPromoMessage(`প্রোমো কোড "${code}" সফলভাবে যোগ হয়েছে (${discLabel} ছাড়)!`, true);
        updateOrderPricingSummary({ pulse: true });
      } else {
        setPromoMessage('দুঃখিত, এই প্রোমো কোডটি সঠিক নয় বা এই নম্বরের জন্য প্রযোজ্য নয়।', false);
      }
    }

    if (promoApplyBtn) {
      promoApplyBtn.addEventListener('click', handleApplyPromo);
    }
    if (promoRemoveBtn) {
      promoRemoveBtn.addEventListener('click', clearAppliedPromo);
    }
    if (promoInput) {
      promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleApplyPromo();
        }
      });
    }

    function showReceipt(order) {
      currentConfirmedOrder = order;
      const offer = OFFERS[order.offerId] || OFFERS.combo;

      if (receiptOrderId) receiptOrderId.textContent = `#${order.orderId}`;
      if (receiptTime) receiptTime.textContent = formatDhakaDisplay(order.time || order.createdAt);
      if (receiptPkg) receiptPkg.textContent = offer.titleBn;
      if (receiptName) receiptName.textContent = order.name;
      if (receiptPhone) receiptPhone.textContent = order.phone;
      if (receiptAddress) receiptAddress.textContent = order.address;

      if (receiptPromoRow && receiptPromo && receiptDiscount) {
        if (order.promoCode && Number(order.discount || 0) > 0) {
          receiptPromo.textContent = order.promoCode;
          receiptDiscount.textContent = `-৳${order.discount}`;
          receiptPromoRow.classList.remove('hidden');
        } else {
          receiptPromoRow.classList.add('hidden');
        }
      }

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

    // Restore last order from localStorage if available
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

    document.querySelectorAll('[data-offer-radio]').forEach((card) => {
      card.addEventListener('click', () => {
        if (card.disabled) return;
        const id = card.getAttribute('data-offer-radio');
        applyOfferSelection(id, { pulse: true });
      });
    });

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

    if (nameInput) nameInput.addEventListener('input', () => setFieldError(nameInput, errName, ''));
    if (phoneInput) phoneInput.addEventListener('input', () => setFieldError(phoneInput, errPhone, ''));
    if (addressInput) addressInput.addEventListener('input', () => setFieldError(addressInput, errAddress, ''));

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameVal = (nameInput ? nameInput.value : '').trim();
        const cleanPhone = normalizePhone(phoneInput ? phoneInput.value : '');
        const addressVal = (addressInput ? addressInput.value : '').trim();

        let hasError = false;

        if (nameVal.length < 2) {
          setFieldError(nameInput, errName, 'দয়া করে আপনার পুরো নাম লিখুন।');
          hasError = true;
        } else {
          setFieldError(nameInput, errName, '');
        }

        if (!/^01[3-9]\d{8}$/.test(cleanPhone)) {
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
        if (!activeOffer || activeOffer.stock <= 0) {
          setFieldError(addressInput, errAddress, 'দুঃখিত, এই প্যাকেজটির স্টক শেষ। অন্য প্যাকেজ বেছে নিন।');
          return;
        }

        const basePrice = Number(activeOffer.price || 0);
        let discountVal = 0;
        if (appliedPromo) {
          discountVal =
            appliedPromo.type === 'percent'
              ? Math.round((basePrice * appliedPromo.value) / 100)
              : Math.min(basePrice, Math.round(appliedPromo.value));
        }
        const finalTotal = Math.max(0, basePrice - discountVal);
        const localTime = getDhakaTimestamp();
        const generatedId = `DM-${Math.floor(1000 + Math.random() * 9000)}`;

        const originalSubmitHtml = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'অর্ডার প্রসেস হচ্ছে...';
        }

        let confirmedOrderId = generatedId;
        try {
          const response = await gasPost({
            action: 'createOrder',
            orderId: generatedId,
            time: localTime,
            visitorUid: getOrCreateVisitorUid(),
            name: nameVal,
            phone: cleanPhone,
            location: addressVal,
            pid: activeOffer.pid,
            details: `${activeOffer.code} × 1`,
            promoUsed: appliedPromo ? appliedPromo.code : '',
            discount: discountVal,
            payment: finalTotal,
            status: 'P',
          });
          if (response && response.orderId) {
            confirmedOrderId = String(response.orderId).replace('#', '');
          }
        } catch {
          // Proceed gracefully with local confirmation if offline
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalSubmitHtml;
        }

        const order = {
          orderId: confirmedOrderId,
          offerId: selectedOffer,
          pid: activeOffer.pid,
          details: `${activeOffer.code} × 1`,
          name: nameVal,
          phone: cleanPhone,
          address: addressVal,
          promoCode: appliedPromo ? appliedPromo.code : '',
          discount: discountVal,
          total: finalTotal,
          status: 'P',
          time: localTime,
          createdAt: localTime,
        };

        // Update local stock count immediately
        if (selectedOffer === 'heritage') {
          OFFERS.heritage.stock = Math.max(0, OFFERS.heritage.stock - 1);
        } else if (selectedOffer === 'drift') {
          OFFERS.drift.stock = Math.max(0, OFFERS.drift.stock - 1);
        } else if (selectedOffer === 'combo') {
          OFFERS.heritage.stock = Math.max(0, OFFERS.heritage.stock - 1);
          OFFERS.drift.stock = Math.max(0, OFFERS.drift.stock - 1);
        }
        updateStockUI();

        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
          const history = JSON.parse(localStorage.getItem(ORDERS_CACHE_KEY) || '[]');
          const nextHistory = [order, ...(Array.isArray(history) ? history : [])].slice(0, 20);
          localStorage.setItem(ORDERS_CACHE_KEY, JSON.stringify(nextHistory));
        } catch {
          // ignore storage errors
        }

        showReceipt(order);
      });
    }

    if (receiptIgBtn) {
      receiptIgBtn.addEventListener('click', () => {
        if (!currentConfirmedOrder) return;
        const item = OFFERS[currentConfirmedOrder.offerId] || OFFERS.combo;
        const promoLine = currentConfirmedOrder.promoCode
          ? `\nপ্রোমো কোড: ${currentConfirmedOrder.promoCode} (-৳${currentConfirmedOrder.discount})`
          : '';
        const msg = `আসসালামু আলাইকুম Deomars! আমার অর্ডারটি কনফার্ম করছি:\nঅর্ডার আইডি: #${currentConfirmedOrder.orderId}\nসময়: ${formatDhakaDisplay(currentConfirmedOrder.time)}\nপ্যাকেজ: ${item.titleBn}\nকালার: ${item.colorLabel}${promoLine}\nমোট মূল্য: ৳${currentConfirmedOrder.total} (ফ্রি ডেলিভারি - COD)\nনাম: ${currentConfirmedOrder.name}\nমোবাইল: ${currentConfirmedOrder.phone}\nঠিকানা: ${currentConfirmedOrder.address}`;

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

    if (receiptTrackBtn) {
      receiptTrackBtn.addEventListener('click', () => {
        if (currentConfirmedOrder) {
          const trackInput = document.getElementById('track-query-input');
          const trackForm = document.getElementById('order-track-form');
          if (trackInput && trackForm) {
            trackInput.value = currentConfirmedOrder.orderId;
            trackForm.dispatchEvent(new Event('submit', { cancelable: true }));
          }
        }
      });
    }

    if (receiptResetBtn) {
      receiptResetBtn.addEventListener('click', () => {
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (addressInput) addressInput.value = '';
        clearAppliedPromo();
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

    applyOfferSelection(selectedOffer, { pulse: false });
    updateStockUI();
  }

  /* ========================================================================
     16. Mobile Sticky Bottom Bar & Keyboard Avoidance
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

    document.addEventListener('focusin', (e) => {
      if (window.innerWidth < 768 && e.target.matches('input, textarea')) {
        bar.classList.add('is-keyboard-open');
      }
    });

    document.addEventListener('focusout', () => {
      setTimeout(() => {
        if (!document.activeElement || !document.activeElement.matches('input, textarea')) {
          bar.classList.remove('is-keyboard-open');
        }
      }, 120);
    });
  }

  /* ========================================================================
     17. Scroll-Scrubbed Parallax & One-Shot Reveal Animations
     ======================================================================== */
  function initScrollMotion() {
    if (prefersReducedMotion()) return;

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
    const trackShell = document.querySelector('.track-shell');
    const checkoutShell = document.querySelector('.checkout-shell-scrub');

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

      if (heroSec) {
        const rect = heroSec.getBoundingClientRect();
        const hp = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
        const shiftScale = isDesktopLg ? 1 : 0.35;

        if (heroCardFront) {
          heroCardFront.style.transform = `translate3d(${(-26 * hp * shiftScale).toFixed(1)}px, ${(-58 * hp * shiftScale).toFixed(1)}px, 0) rotate(${(-5 * hp * shiftScale).toFixed(2)}deg)`;
        }
        if (heroCardBack) {
          heroCardBack.style.transform = `translate3d(${(30 * hp * shiftScale).toFixed(1)}px, ${(-20 * hp * shiftScale).toFixed(1)}px, 0) rotate(${(6 * hp * shiftScale).toFixed(2)}deg)`;
        }
        heroBadges1.forEach((b) => {
          b.style.marginTop = `${(-70 * hp * shiftScale).toFixed(1)}px`;
        });
        heroBadges2.forEach((b) => {
          b.style.marginTop = `${(-28 * hp * shiftScale).toFixed(1)}px`;
        });
        if (heroCopy) {
          heroCopy.style.transform = `translate3d(0, ${(28 * hp * shiftScale).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = String(lerp(1, isDesktopLg ? 0.65 : 0.85, hp).toFixed(3));
        }
      }

      if (compShell) {
        const cp = getProgress(compShell, 0.95, 0.4);
        const y = lerp(48, 0, cp);
        const sc = lerp(0.94, 1, cp);
        const rx = lerp(7, 0, cp);
        compShell.style.transform = `perspective(1000px) translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotateX(${rx.toFixed(2)}deg) skewY(var(--scroll-skew, 0deg))`;
      }

      if (painRow) {
        const pp = getProgress(painRow, 0.92, 0.6);
        if (painCol) {
          painCol.style.transform = `translate3d(${lerp(-28, 0, pp).toFixed(1)}px, 0, 0)`;
          painCol.style.opacity = String(lerp(0.5, 1, pp).toFixed(3));
        }
        if (solCol) {
          solCol.style.transform = `translate3d(${lerp(28, 0, pp).toFixed(1)}px, 0, 0)`;
          solCol.style.opacity = String(lerp(0.5, 1, pp).toFixed(3));
        }
      }

      if (slimBar && dimCard) {
        const sp = getProgress(dimCard, 0.92, 0.42);
        slimBar.style.width = `${lerp(100, 28, sp).toFixed(1)}%`;
      }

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
        comboBanner.style.transform = `perspective(1000px) translate3d(0, ${lerp(36, 0, cbp).toFixed(1)}px, 0) scale(${lerp(0.94, 1, cbp).toFixed(3)}) rotateX(${lerp(6, 0, cbp).toFixed(2)}deg)`;
      }

      if (anatomyStage) {
        const ap = getProgress(anatomyStage, 0.95, 0.46);
        anatomyStage.style.transform = `perspective(1000px) translate3d(0, ${lerp(40, 0, ap).toFixed(1)}px, 0) scale(${lerp(0.94, 1, ap).toFixed(3)}) rotateY(${lerp(-5, 0, ap).toFixed(2)}deg)`;
      }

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

      if (statsStrip) {
        const stp = getProgress(statsStrip, 0.95, 0.56);
        statsStrip.style.transform = `perspective(900px) translate3d(0, ${lerp(32, 0, stp).toFixed(1)}px, 0) scale(${lerp(0.94, 1, stp).toFixed(3)}) rotateX(${lerp(6, 0, stp).toFixed(2)}deg)`;
      }

      if (trackShell) {
        const trp = getProgress(trackShell, 0.95, 0.54);
        trackShell.style.transform = `perspective(1000px) translate3d(0, ${lerp(34, 0, trp).toFixed(1)}px, 0) scale(${lerp(0.95, 1, trp).toFixed(3)})`;
      }

      if (checkoutShell && !checkoutShell.classList.contains('hidden')) {
        const chp = getProgress(checkoutShell, 0.95, 0.5);
        checkoutShell.style.transform = `perspective(1000px) translate3d(0, ${lerp(38, 0, chp).toFixed(1)}px, 0) scale(${lerp(0.95, 1, chp).toFixed(3)}) rotateX(${lerp(5, 0, chp).toFixed(2)}deg)`;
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
     18. Boot Application
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initMarquees();
    initSmoothAnchors();
    initScrollChrome();
    initMagneticButtons();
    initHeroSection();
    initPocketComparison();
    initProductShowcase();
    initAnatomySection();
    initSocialProofAndFaq();
    initOrderTracking();
    initOrderForm();
    initMobileStickyBar();
    initScrollMotion();
    initVisitorLogging();
    syncLandingDataFromSheet();
  });
})();