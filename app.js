(function () {
  'use strict';

  const STORAGE_THEME_KEY = 'dracs_apps_theme_v1';
  const STORAGE_BLUR_KEY = 'dracs_apps_bg_blur_v1';
  const STORAGE_SOUND_KEY = 'dracs_apps_sound_enabled_v1';
  const ALLOWED_VIDEO_MIMES = new Set(['video/mp4', 'video/webm', 'video/ogg']);
  const MAX_CUSTOM_VIDEO_BYTES = 250 * 1024 * 1024;
  const APP_COUNT = 13;

  const THEMES = {
    winter: {
      name: 'Winter',
      badge: 'Winter Edition',
      themeColor: '#050c18',
      note: 659.25,
      aura: [125, 211, 252, 0.14],
      edge: [125, 211, 252, 0.08],
      sky: ['#071629', '#0c2340', '#040a14'],
      blobs: [
        { c0: 'rgba(125, 211, 252, 0.34)', c1: 'rgba(56, 189, 248, 0.12)' },
        { c0: 'rgba(165, 243, 252, 0.26)', c1: 'rgba(14, 165, 233, 0.09)' },
        { c0: 'rgba(110, 231, 183, 0.20)', c1: 'rgba(59, 130, 246, 0.08)' },
      ],
      particleMode: 'snow',
    },
    spring: {
      name: 'Spring',
      badge: 'Spring Blossom',
      themeColor: '#130916',
      note: 739.99,
      aura: [249, 168, 212, 0.15],
      edge: [244, 114, 182, 0.08],
      sky: ['#2b1332', '#1d0d24', '#100713'],
      blobs: [
        { c0: 'rgba(249, 168, 212, 0.34)', c1: 'rgba(244, 114, 182, 0.12)' },
        { c0: 'rgba(167, 243, 208, 0.22)', c1: 'rgba(52, 211, 153, 0.08)' },
        { c0: 'rgba(253, 230, 138, 0.18)', c1: 'rgba(232, 121, 249, 0.09)' },
      ],
      particleMode: 'petals',
    },
    summer: {
      name: 'Summer',
      badge: 'Summer Coast',
      themeColor: '#11100a',
      note: 783.99,
      aura: [251, 191, 36, 0.15],
      edge: [45, 212, 191, 0.08],
      sky: ['#3d2310', '#1c2833', '#0c1218'],
      blobs: [
        { c0: 'rgba(251, 191, 36, 0.38)', c1: 'rgba(249, 115, 22, 0.14)' },
        { c0: 'rgba(45, 212, 191, 0.28)', c1: 'rgba(14, 165, 233, 0.1)' },
        { c0: 'rgba(253, 224, 71, 0.22)', c1: 'rgba(245, 158, 11, 0.08)' },
      ],
      particleMode: 'fireflies',
    },
    autumn: {
      name: 'Autumn',
      badge: 'Autumn Ember',
      themeColor: '#140a06',
      note: 587.33,
      aura: [251, 146, 60, 0.15],
      edge: [234, 88, 12, 0.09],
      sky: ['#3d180a', '#241007', '#110704'],
      blobs: [
        { c0: 'rgba(251, 146, 60, 0.36)', c1: 'rgba(234, 88, 12, 0.14)' },
        { c0: 'rgba(252, 211, 77, 0.24)', c1: 'rgba(180, 83, 9, 0.1)' },
        { c0: 'rgba(239, 68, 68, 0.22)', c1: 'rgba(154, 52, 18, 0.09)' },
      ],
      particleMode: 'leaves',
    },
    supernova: {
      name: 'Supernova',
      badge: 'Supernova Cosmos',
      themeColor: '#04050b',
      note: 880.0,
      aura: [245, 185, 95, 0.14],
      edge: [129, 140, 248, 0.07],
      sky: ['#161030', '#0a0d1e', '#03040a'],
      blobs: [
        { c0: 'rgba(255, 224, 152, 0.42)', c1: 'rgba(245, 158, 11, 0.15)' },
        { c0: 'rgba(34, 211, 238, 0.34)', c1: 'rgba(59, 130, 246, 0.1)' },
        { c0: 'rgba(217, 70, 239, 0.32)', c1: 'rgba(129, 140, 248, 0.12)' },
      ],
      particleMode: 'supernova',
    },
    berserk: {
      name: 'Berserk',
      badge: 'Eclipse of Iron',
      themeColor: '#090304',
      note: 440.0,
      aura: [220, 38, 38, 0.18],
      edge: [220, 38, 38, 0.12],
      sky: ['#2b060b', '#140406', '#070203'],
      blobs: [
        { c0: 'rgba(220, 38, 38, 0.42)', c1: 'rgba(127, 29, 29, 0.16)' },
        { c0: 'rgba(248, 113, 113, 0.22)', c1: 'rgba(69, 10, 10, 0.12)' },
        { c0: 'rgba(229, 231, 235, 0.12)', c1: 'rgba(153, 27, 27, 0.08)' },
      ],
      particleMode: 'berserk',
    },
    onepiece: {
      name: 'One Piece',
      badge: 'Grand Line Voyage',
      themeColor: '#061326',
      note: 783.99,
      aura: [250, 204, 21, 0.16],
      edge: [56, 189, 248, 0.1],
      sky: ['#103b66', '#08203f', '#040d1b'],
      blobs: [
        { c0: 'rgba(250, 204, 21, 0.34)', c1: 'rgba(234, 179, 8, 0.12)' },
        { c0: 'rgba(56, 189, 248, 0.32)', c1: 'rgba(2, 132, 199, 0.12)' },
        { c0: 'rgba(239, 68, 68, 0.22)', c1: 'rgba(185, 28, 28, 0.08)' },
      ],
      particleMode: 'onepiece',
    },
    naruto: {
      name: 'Naruto',
      badge: 'Konoha Chakra',
      themeColor: '#0b0a18',
      note: 698.46,
      aura: [249, 115, 22, 0.16],
      edge: [56, 189, 248, 0.1],
      sky: ['#2e1718', '#171535', '#090814'],
      blobs: [
        { c0: 'rgba(249, 115, 22, 0.38)', c1: 'rgba(234, 88, 12, 0.14)' },
        { c0: 'rgba(56, 189, 248, 0.3)', c1: 'rgba(37, 99, 235, 0.1)' },
        { c0: 'rgba(253, 224, 71, 0.2)', c1: 'rgba(249, 115, 22, 0.08)' },
      ],
      particleMode: 'naruto',
    },
    chainsawman: {
      name: 'Chainsaw Man',
      badge: 'Public Safety Noir',
      themeColor: '#0a090b',
      note: 523.25,
      aura: [250, 204, 21, 0.16],
      edge: [239, 68, 68, 0.12],
      sky: ['#2a0a0f', '#151114', '#080709'],
      blobs: [
        { c0: 'rgba(239, 68, 68, 0.36)', c1: 'rgba(153, 27, 27, 0.14)' },
        { c0: 'rgba(250, 204, 21, 0.26)', c1: 'rgba(202, 138, 4, 0.1)' },
        { c0: 'rgba(244, 244, 245, 0.12)', c1: 'rgba(239, 68, 68, 0.08)' },
      ],
      particleMode: 'chainsawman',
    },
  };

  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);
  const isCoarseTouch = Boolean(
    window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches
  );

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage quota or private-mode errors
    }
  }

  function isSafeHttpsUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl, window.location.origin);
      return parsed.protocol === 'https:';
    } catch (_err) {
      return false;
    }
  }

  // =========================================================================
  // 0. Mobile Viewport & Keyboard Stability Guard
  // =========================================================================
  let lastStableWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  let savedScrollY = 0;

  function isTextInputElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') {
      const type = (el.type || 'text').toLowerCase();
      return !['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color'].includes(type);
    }
    return false;
  }

  function updateStableVh(force) {
    const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    if (!force && curWidth === lastStableWidth) return;
    if (!force && isTextInputElement(document.activeElement)) return;
    lastStableWidth = curWidth;
    const vh = (window.innerHeight || document.documentElement.clientHeight || 0) * 0.01;
    if (vh > 0) {
      document.documentElement.style.setProperty('--stable-vh', `${vh.toFixed(4)}px`);
    }
  }

  updateStableVh(true);

  document.addEventListener('focusin', (e) => {
    if (isTextInputElement(e.target)) {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
    }
  });

  document.addEventListener('focusout', (e) => {
    if (isTextInputElement(e.target)) {
      window.setTimeout(() => {
        if (!isTextInputElement(document.activeElement)) {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const targetY = Math.min(savedScrollY, maxScroll);
          if (Math.abs((window.scrollY || 0) - targetY) > 2) {
            window.scrollTo({ top: targetY, behavior: 'auto' });
          }
        }
      }, 120);
    }
  });

  // =========================================================================
  // 1. Toast Notification Helper
  // =========================================================================
  const statusToast = document.getElementById('status-toast');
  const statusToastText = document.getElementById('status-toast-text');
  let toastTimer = null;
  let toastRemaining = 0;
  let toastStartedAt = 0;

  function hideToast() {
    if (!statusToast) return;
    statusToast.classList.remove('is-open');
    window.clearTimeout(toastTimer);
    toastTimer = null;
    toastRemaining = 0;
  }

  function scheduleToastHide(ms) {
    window.clearTimeout(toastTimer);
    toastRemaining = Math.max(0, ms);
    toastStartedAt = performance.now();
    if (!document.hidden && toastRemaining > 0) {
      toastTimer = window.setTimeout(hideToast, toastRemaining);
    }
  }

  function showToast(message, duration = 2000) {
    if (!statusToast || !statusToastText) return;
    statusToastText.textContent = String(message);
    statusToast.classList.add('is-open');
    scheduleToastHide(duration);
  }

  // =========================================================================
  // 2. Subtle Web Audio Hover & Launch Chimes
  // =========================================================================
  const soundToggle = document.getElementById('sound-toggle');
  const soundIconOn = document.getElementById('sound-icon-on');
  const soundIconOff = document.getElementById('sound-icon-off');
  const savedSound = safeStorageGet(STORAGE_SOUND_KEY);
  let soundEnabled = savedSound === null ? true : savedSound === 'true';
  let audioCtx = null;

  function syncSoundUi() {
    if (!soundToggle) return;
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.setAttribute('aria-label', soundEnabled ? 'Mute hover chimes' : 'Enable hover chimes');
    soundToggle.classList.toggle('pill-btn-muted', !soundEnabled);
    if (soundIconOn) soundIconOn.classList.toggle('is-hidden', !soundEnabled);
    if (soundIconOff) soundIconOff.classList.toggle('is-hidden', soundEnabled);
  }

  syncSoundUi();

  function getAudioContext() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function playCosmicTone(freq = 587.33, volume = 0.02, duration = 0.18) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_err) {
      // Ignore autoplay restrictions
    }
  }

  window.addEventListener('pointerdown', () => getAudioContext(), { once: true });

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      safeStorageSet(STORAGE_SOUND_KEY, String(soundEnabled));
      syncSoundUi();
      if (soundEnabled) {
        getAudioContext();
        playCosmicTone(659.25, 0.024, 0.18);
      }
      showToast(soundEnabled ? 'Hover chimes enabled' : 'Hover chimes muted', 1400);
    });
  }

  // =========================================================================
  // 3. Theme State, Popover Switcher & Video Integration
  // =========================================================================
  const themeTriggerBtn = document.getElementById('theme-trigger-btn');
  const activeThemeLabel = document.getElementById('active-theme-label');
  const themePopover = document.getElementById('theme-popover');
  const themePopoverClose = document.getElementById('theme-popover-close');
  const themeOptionBtns = Array.from(document.querySelectorAll('.theme-option'));
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const backdropModeLabel = document.getElementById('backdrop-mode-label');

  const bgVideo = document.getElementById('bg-video');
  const bgMediaFiltered = document.getElementById('bg-media-filtered');
  const galaxyFallbackCanvas = document.getElementById('galaxy-fallback-canvas');
  const galaxyFallbackCtx = galaxyFallbackCanvas ? galaxyFallbackCanvas.getContext('2d') : null;
  const blurSlider = document.getElementById('blur-slider');
  const blurValue = document.getElementById('blur-value');
  const videoFileInput = document.getElementById('video-file-input');
  const videoPickerBtn = document.getElementById('video-picker-btn');
  const videoDropOverlay = document.getElementById('video-drop-overlay');

  let currentTheme =
    document.documentElement.dataset.theme && THEMES[document.documentElement.dataset.theme]
      ? document.documentElement.dataset.theme
      : 'winter';

  let customVideoObjectUrl = null;
  let customVideoLoaded = false;
  let bgVideoReady = false;
  let bgVideoActive = false;
  let galaxyRafId = null;

  function hasNativePopover() {
    return Boolean(themePopover && typeof themePopover.showPopover === 'function');
  }

  function closeThemePopover() {
    if (!themePopover) return;
    if (hasNativePopover()) {
      try {
        if (themePopover.matches(':popover-open')) themePopover.hidePopover();
      } catch (_err) {
        // ignore
      }
    } else {
      themePopover.classList.remove(':popover-open');
    }
  }

  function toggleThemePopover() {
    if (!themePopover) return;
    if (hasNativePopover()) {
      try {
        themePopover.togglePopover();
      } catch (_err) {
        // ignore
      }
    } else {
      themePopover.classList.toggle(':popover-open');
    }
  }

  if (themePopoverClose) {
    themePopoverClose.addEventListener('click', closeThemePopover);
  }

  if (themeTriggerBtn && !hasNativePopover()) {
    themeTriggerBtn.addEventListener('click', toggleThemePopover);
  }

  function updateBlur(val, persist = false) {
    const numeric = parseFloat(val);
    const clamped = Number.isNaN(numeric) ? 5 : Math.max(0, Math.min(24, numeric));
    document.documentElement.style.setProperty('--bg-blur', `${clamped}px`);
    if (blurSlider && String(blurSlider.value) !== String(clamped)) {
      blurSlider.value = String(clamped);
    }
    if (blurValue) blurValue.textContent = `${clamped}px`;
    if (persist) safeStorageSet(STORAGE_BLUR_KEY, String(clamped));
  }

  if (blurSlider) {
    const savedBlur = safeStorageGet(STORAGE_BLUR_KEY);
    updateBlur(savedBlur !== null ? savedBlur : blurSlider.value, false);
    blurSlider.addEventListener('input', (e) => updateBlur(e.target.value, true));
  }

  function getLockedCanvasSize(el) {
    const w = Math.max(
      1,
      (el && el.clientWidth) || window.innerWidth || document.documentElement.clientWidth || 1
    );
    const h = Math.max(
      1,
      (el && el.clientHeight) || window.innerHeight || document.documentElement.clientHeight || 1
    );
    return { w, h };
  }

  function syncBackdropVideoForTheme() {
    const t = THEMES[currentTheme] || THEMES.winter;
    const shouldShowVideo = Boolean(bgVideo && customVideoLoaded);

    if (shouldShowVideo) {
      bgVideoActive = true;
      bgVideo.classList.add('is-playing');
      if (prefersReducedMotion) {
        bgVideo.pause();
      } else if (!document.hidden) {
        bgVideo.play().catch(() => {});
      }
    } else {
      bgVideoActive = false;
      if (bgVideo) {
        bgVideo.classList.remove('is-playing');
        if (!bgVideo.paused) bgVideo.pause();
      }
      if (galaxyFallbackCtx) {
        resizeGalaxyFallback();
        renderThemeBackdrop();
      }
    }

    if (backdropModeLabel) {
      backdropModeLabel.textContent = customVideoLoaded
        ? `Custom Video · ${t.name} · ${APP_COUNT} Apps`
        : `${t.badge} · ${APP_COUNT} Apps`;
    }
  }

  // =========================================================================
  // 4. Static Theme Backdrop Canvas (Locked 100lvh — Zero Scroll/Drift Motion)
  // =========================================================================
  let galW = 1;
  let galH = 1;
  const galArms = Array.from({ length: 120 }, (_, i) => {
    const arm = i % 3;
    const frac = i / 120;
    const angle = arm * ((Math.PI * 2) / 3) + frac * 5.2 + Math.sin(i * 12.9898) * 0.45;
    const palette = [
      [255, 226, 150],
      [56, 218, 248],
      [217, 70, 239],
      [165, 180, 252],
    ];
    return {
      angle,
      radius: 0.05 + frac * 0.44,
      size: 1.4 + (1 - frac) * 3.6,
      col: palette[i % palette.length],
      alpha: 0.25 + (1 - frac) * 0.52,
    };
  });

  function resizeGalaxyFallback() {
    if (!galaxyFallbackCanvas || !galaxyFallbackCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = getLockedCanvasSize(galaxyFallbackCanvas);
    galW = size.w;
    galH = size.h;
    galaxyFallbackCanvas.width = Math.floor(galW * dpr);
    galaxyFallbackCanvas.height = Math.floor(galH * dpr);
    galaxyFallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderThemeBackdrop() {
    galaxyRafId = null;
    if (!galaxyFallbackCtx || bgVideoActive) return;
    if (galW <= 1 || galH <= 1) resizeGalaxyFallback();
    const cx = galW * 0.5;
    const cy = galH * 0.44;
    const span = Math.min(galW, galH);
    const cfg = THEMES[currentTheme] || THEMES.winter;

    // 1. Base Sky Gradient
    galaxyFallbackCtx.globalCompositeOperation = 'source-over';
    const skyGrad = galaxyFallbackCtx.createLinearGradient(0, 0, 0, galH);
    skyGrad.addColorStop(0, cfg.sky[0]);
    skyGrad.addColorStop(0.55, cfg.sky[1]);
    skyGrad.addColorStop(1, cfg.sky[2]);
    galaxyFallbackCtx.fillStyle = skyGrad;
    galaxyFallbackCtx.fillRect(0, 0, galW, galH);

    // 2. Static Atmospheric Glows
    galaxyFallbackCtx.globalCompositeOperation = 'screen';
    const positions = [
      { x: cx + span * 0.04, y: cy - span * 0.14, r: span * 0.52 },
      { x: cx - span * 0.26, y: cy + span * 0.06, r: span * 0.48 },
      { x: cx + span * 0.26, y: cy + span * 0.12, r: span * 0.46 },
    ];
    cfg.blobs.forEach((b, idx) => {
      const p = positions[idx % positions.length];
      const g = galaxyFallbackCtx.createRadialGradient(p.x, p.y, 6, p.x, p.y, p.r);
      g.addColorStop(0, b.c0);
      g.addColorStop(0.5, b.c1);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      galaxyFallbackCtx.fillStyle = g;
      galaxyFallbackCtx.fillRect(0, 0, galW, galH);
    });

    // 3. Static Theme-Signature Backdrop Motif
    if (currentTheme === 'winter') {
      galaxyFallbackCtx.save();
      for (let band = 0; band < 2; band++) {
        galaxyFallbackCtx.beginPath();
        const baseY = galH * (0.2 + band * 0.12);
        galaxyFallbackCtx.moveTo(0, baseY);
        for (let x = 0; x <= galW; x += 60) {
          const wave = Math.sin(x * 0.004 + band * 1.9) * 32 + Math.cos(x * 0.008) * 16;
          galaxyFallbackCtx.lineTo(x, baseY + wave);
        }
        galaxyFallbackCtx.lineWidth = band === 0 ? 52 : 34;
        galaxyFallbackCtx.strokeStyle = band === 0 ? 'rgba(56, 189, 248, 0.14)' : 'rgba(110, 231, 183, 0.11)';
        galaxyFallbackCtx.stroke();
      }
      galaxyFallbackCtx.restore();
    } else if (currentTheme === 'berserk') {
      const ex = cx;
      const ey = galH * 0.26;
      const er = Math.min(galW, galH) * 0.14;
      const corona = galaxyFallbackCtx.createRadialGradient(ex, ey, er * 0.82, ex, ey, er * 2.5);
      corona.addColorStop(0, 'rgba(248, 113, 113, 0.65)');
      corona.addColorStop(0.28, 'rgba(220, 38, 38, 0.34)');
      corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
      galaxyFallbackCtx.fillStyle = corona;
      galaxyFallbackCtx.beginPath();
      galaxyFallbackCtx.arc(ex, ey, er * 2.5, 0, Math.PI * 2);
      galaxyFallbackCtx.fill();

      galaxyFallbackCtx.globalCompositeOperation = 'source-over';
      galaxyFallbackCtx.fillStyle = '#070203';
      galaxyFallbackCtx.beginPath();
      galaxyFallbackCtx.arc(ex, ey, er * 0.88, 0, Math.PI * 2);
      galaxyFallbackCtx.fill();
    } else if (currentTheme === 'chainsawman') {
      galaxyFallbackCtx.save();
      galaxyFallbackCtx.globalCompositeOperation = 'screen';
      galaxyFallbackCtx.strokeStyle = 'rgba(250, 204, 21, 0.08)';
      galaxyFallbackCtx.lineWidth = 28;
      for (let i = -2; i < 6; i++) {
        const sx = i * 240 + 80;
        galaxyFallbackCtx.beginPath();
        galaxyFallbackCtx.moveTo(sx, 0);
        galaxyFallbackCtx.lineTo(sx - galH * 0.55, galH);
        galaxyFallbackCtx.stroke();
      }
      galaxyFallbackCtx.restore();
    } else if (currentTheme === 'supernova') {
      for (let i = 0; i < galArms.length; i++) {
        const st = galArms[i];
        const x = cx + Math.cos(st.angle) * st.radius * galW * 0.86;
        const y = cy + Math.sin(st.angle) * st.radius * galH * 0.72;
        const g = galaxyFallbackCtx.createRadialGradient(x, y, 0, x, y, st.size * 3.2);
        g.addColorStop(0, `rgba(${st.col[0]}, ${st.col[1]}, ${st.col[2]}, ${st.alpha.toFixed(2)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        galaxyFallbackCtx.fillStyle = g;
        galaxyFallbackCtx.beginPath();
        galaxyFallbackCtx.arc(x, y, st.size * 3.2, 0, Math.PI * 2);
        galaxyFallbackCtx.fill();
      }
    }
  }

  if (bgVideo) {
    const onVideoReady = () => {
      bgVideoReady = true;
      syncBackdropVideoForTheme();
    };
    bgVideo.addEventListener('loadeddata', onVideoReady);
    bgVideo.addEventListener('canplay', onVideoReady);
    bgVideo.addEventListener('error', () => {
      bgVideoReady = false;
      syncBackdropVideoForTheme();
    });
    if (bgVideo.readyState >= 2) bgVideoReady = true;
  }

  function loadLocalVideoFile(file) {
    if (!file || !bgVideo) return;
    const mime = (file.type || '').toLowerCase();
    if (!ALLOWED_VIDEO_MIMES.has(mime)) {
      showToast('Please select an .mp4, .webm, or .ogg video file', 2400);
      return;
    }
    if (file.size > MAX_CUSTOM_VIDEO_BYTES) {
      showToast('Video file is too large (max 250 MB)', 2400);
      return;
    }
    try {
      if (customVideoObjectUrl) URL.revokeObjectURL(customVideoObjectUrl);
      customVideoObjectUrl = URL.createObjectURL(file);
      customVideoLoaded = true;
      bgVideo.src = customVideoObjectUrl;
      bgVideo.load();
      const safeName =
        Array.from(
          String(file.name || 'video').replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069\u061c]/g, '')
        )
          .slice(0, 60)
          .join('') || 'video';
      syncBackdropVideoForTheme();
      showToast(`Loaded "${safeName}"`, 2100);
    } catch (_err) {
      showToast('Could not load that video file', 2200);
    }
  }

  window.addEventListener('pagehide', () => {
    if (customVideoObjectUrl) {
      URL.revokeObjectURL(customVideoObjectUrl);
      customVideoObjectUrl = null;
    }
  });

  if (videoPickerBtn && videoFileInput) {
    videoPickerBtn.addEventListener('click', () => videoFileInput.click());
    videoFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadLocalVideoFile(file);
      e.target.value = '';
    });
  }

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
      dragDepth++;
      if (videoDropOverlay) {
        videoDropOverlay.classList.add('is-visible');
        videoDropOverlay.setAttribute('aria-hidden', 'false');
      }
    }
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0 && videoDropOverlay) {
      videoDropOverlay.classList.remove('is-visible');
      videoDropOverlay.setAttribute('aria-hidden', 'true');
    }
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    if (videoDropOverlay) {
      videoDropOverlay.classList.remove('is-visible');
      videoDropOverlay.setAttribute('aria-hidden', 'true');
    }
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadLocalVideoFile(file);
  });

  // =========================================================================
  // 5. Static Foreground 9-Theme Accents (Locked 100lvh — Zero Drift/Scroll Shift)
  // =========================================================================
  const shootingCanvas = document.getElementById('shooting-stars-canvas');
  const shootingCtx = shootingCanvas ? shootingCanvas.getContext('2d') : null;
  let shootW = 1;
  let shootH = 1;
  let shootRafId = null;

  function makeSeededRng(seedStr) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6d2b79f5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function resizeShootingCanvas() {
    if (!shootingCanvas || !shootingCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = getLockedCanvasSize(shootingCanvas);
    shootW = size.w;
    shootH = size.h;
    shootingCanvas.width = Math.floor(shootW * dpr);
    shootingCanvas.height = Math.floor(shootH * dpr);
    shootingCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderStaticThemeDetails() {
    if (!shootingCtx) return;
    if (shootW <= 1 || shootH <= 1) resizeShootingCanvas();
    shootingCtx.clearRect(0, 0, shootW, shootH);

    const mode = (THEMES[currentTheme] || THEMES.winter).particleMode;
    const rng = makeSeededRng(`dracs-static-${currentTheme}`);
    const density = isCoarseTouch ? 0.65 : 1;

    if (mode === 'supernova') {
      const count = Math.round(90 * density);
      const colors = ['255, 250, 232', '253, 214, 138', '165, 180, 252', '125, 211, 252'];
      for (let i = 0; i < count; i++) {
        const x = rng() * shootW;
        const y = rng() * shootH;
        const r = 0.8 + rng() * 2.1;
        const a = 0.25 + rng() * 0.6;
        const col = colors[i % colors.length];
        const g = shootingCtx.createRadialGradient(x, y, 0, x, y, r * 2.4);
        g.addColorStop(0, `rgba(${col}, ${a.toFixed(2)})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        shootingCtx.fillStyle = g;
        shootingCtx.beginPath();
        shootingCtx.arc(x, y, r * 2.4, 0, Math.PI * 2);
        shootingCtx.fill();
      }
    } else if (mode === 'snow') {
      const count = Math.round(78 * density);
      for (let i = 0; i < count; i++) {
        const x = rng() * shootW;
        const y = rng() * shootH;
        const r = 1.1 + rng() * 3.0;
        const a = 0.3 + rng() * 0.55;
        const g = shootingCtx.createRadialGradient(x, y, 0, x, y, r * 1.8);
        g.addColorStop(0, `rgba(240, 249, 255, ${a.toFixed(2)})`);
        g.addColorStop(0.55, `rgba(186, 230, 253, ${(a * 0.55).toFixed(2)})`);
        g.addColorStop(1, 'rgba(186, 230, 253, 0)');
        shootingCtx.fillStyle = g;
        shootingCtx.beginPath();
        shootingCtx.arc(x, y, r * 1.8, 0, Math.PI * 2);
        shootingCtx.fill();
      }
    } else if (mode === 'petals' || mode === 'leaves') {
      const count = Math.round((mode === 'petals' ? 46 : 40) * density);
      const colors =
        mode === 'petals'
          ? ['#fbcfe8', '#f9a8d4', '#fdf2f8', '#f472b6']
          : ['#fb923c', '#ea580c', '#fcd34d', '#dc2626', '#f59e0b'];
      for (let i = 0; i < count; i++) {
        const x = rng() * shootW;
        const y = rng() * shootH;
        const r = (mode === 'petals' ? 4 : 5) + rng() * 4.5;
        const rot = rng() * Math.PI * 2;
        const a = 0.42 + rng() * 0.4;
        shootingCtx.save();
        shootingCtx.translate(x, y);
        shootingCtx.rotate(rot);
        shootingCtx.globalAlpha = a;
        shootingCtx.fillStyle = colors[i % colors.length];
        shootingCtx.beginPath();
        shootingCtx.ellipse(0, 0, r, r * (mode === 'petals' ? 0.52 : 0.68), 0, 0, Math.PI * 2);
        shootingCtx.fill();
        shootingCtx.restore();
      }
    } else if (mode === 'chainsawman') {
      const count = Math.round(52 * density);
      const colors = ['250, 204, 21', '239, 68, 68', '244, 244, 245'];
      for (let i = 0; i < count; i++) {
        const x = rng() * shootW;
        const y = rng() * shootH;
        const len = 8 + rng() * 14;
        const a = 0.35 + rng() * 0.45;
        shootingCtx.strokeStyle = `rgba(${colors[i % colors.length]}, ${a.toFixed(2)})`;
        shootingCtx.lineWidth = 1.2 + rng() * 1.4;
        shootingCtx.lineCap = 'round';
        shootingCtx.beginPath();
        shootingCtx.moveTo(x, y);
        shootingCtx.lineTo(x + len * 0.55, y - len * 0.85);
        shootingCtx.stroke();
      }
    } else {
      const paletteMap = {
        fireflies: ['253, 224, 71', '251, 191, 36', '45, 212, 191'],
        berserk: ['239, 68, 68', '248, 113, 113', '251, 146, 60', '209, 213, 219'],
        onepiece: ['250, 204, 21', '125, 211, 252', '254, 240, 138'],
        naruto: ['249, 115, 22', '56, 189, 248', '253, 224, 71'],
      };
      const colors = paletteMap[mode] || paletteMap.fireflies;
      const count = Math.round(56 * density);
      for (let i = 0; i < count; i++) {
        const x = rng() * shootW;
        const y = rng() * shootH;
        const r = 1.5 + rng() * 3.1;
        const a = 0.32 + rng() * 0.5;
        const col = colors[i % colors.length];
        const g = shootingCtx.createRadialGradient(x, y, 0, x, y, r * 2.6);
        g.addColorStop(0, `rgba(${col}, ${a.toFixed(2)})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        shootingCtx.fillStyle = g;
        shootingCtx.beginPath();
        shootingCtx.arc(x, y, r * 2.6, 0, Math.PI * 2);
        shootingCtx.fill();
      }
    }
  }

  // =========================================================================
  // 6. Leaf-Element Cursor Aura, Dust Trail & Parallax
  // =========================================================================
  const cursorAura = document.getElementById('cursor-aura');
  const ambientEdgeWash = document.querySelector('.ambient-edge-wash');
  const magicRing = document.getElementById('magic-cursor-ring');
  const magicDot = document.getElementById('magic-cursor-dot');
  const sparkleCanvas = document.getElementById('sparkle-canvas');
  const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;

  let sparkleW = 1;
  let sparkleH = 1;
  let dustParticles = [];
  let interactiveRafId = null;

  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, visible: false };
  const smoothAura = { x: pointer.x, y: pointer.y };
  const smoothRing = { x: pointer.x, y: pointer.y };
  const smoothDot = { x: pointer.x, y: pointer.y };
  const smoothParallax = { x: 0, y: 0 };

  const initialThemeCfg = THEMES[currentTheme] || THEMES.winter;
  const colorState = {
    auraR: initialThemeCfg.aura[0], auraG: initialThemeCfg.aura[1], auraB: initialThemeCfg.aura[2], auraA: initialThemeCfg.aura[3],
    targetAuraR: initialThemeCfg.aura[0], targetAuraG: initialThemeCfg.aura[1], targetAuraB: initialThemeCfg.aura[2], targetAuraA: initialThemeCfg.aura[3],
    edgeR: initialThemeCfg.edge[0], edgeG: initialThemeCfg.edge[1], edgeB: initialThemeCfg.edge[2], edgeA: initialThemeCfg.edge[3],
    targetEdgeR: initialThemeCfg.edge[0], targetEdgeG: initialThemeCfg.edge[1], targetEdgeB: initialThemeCfg.edge[2], targetEdgeA: initialThemeCfg.edge[3],
  };

  function parseRgba(str, fallback) {
    if (!str || typeof str !== 'string') return fallback;
    const match = str.match(/[\d.]+/g);
    if (!match || match.length < 3) return fallback;
    return {
      r: Number(match[0]) || fallback.r,
      g: Number(match[1]) || fallback.g,
      b: Number(match[2]) || fallback.b,
      a: match[3] !== undefined ? Number(match[3]) : fallback.a,
    };
  }

  function setAmbientTargets(auraStr, edgeStr) {
    const cfg = THEMES[currentTheme] || THEMES.winter;
    const a = parseRgba(auraStr, { r: cfg.aura[0], g: cfg.aura[1], b: cfg.aura[2], a: cfg.aura[3] });
    const e = parseRgba(edgeStr, { r: cfg.edge[0], g: cfg.edge[1], b: cfg.edge[2], a: cfg.edge[3] });
    colorState.targetAuraR = a.r;
    colorState.targetAuraG = a.g;
    colorState.targetAuraB = a.b;
    colorState.targetAuraA = Math.min(0.22, a.a);
    colorState.targetEdgeR = e.r;
    colorState.targetEdgeG = e.g;
    colorState.targetEdgeB = e.b;
    colorState.targetEdgeA = Math.min(0.14, e.a);
    wakeInteractiveLoop();
  }

  function resetAmbientTargets() {
    const cfg = THEMES[currentTheme] || THEMES.winter;
    colorState.targetAuraR = cfg.aura[0];
    colorState.targetAuraG = cfg.aura[1];
    colorState.targetAuraB = cfg.aura[2];
    colorState.targetAuraA = cfg.aura[3];
    colorState.targetEdgeR = cfg.edge[0];
    colorState.targetEdgeG = cfg.edge[1];
    colorState.targetEdgeB = cfg.edge[2];
    colorState.targetEdgeA = cfg.edge[3];
    wakeInteractiveLoop();
  }

  function applyTheme(themeId, options = {}) {
    const { persist = true, notify = true, chime = true } = options;
    const nextId = THEMES[themeId] ? themeId : 'winter';
    currentTheme = nextId;
    const cfg = THEMES[nextId];

    document.documentElement.dataset.theme = nextId;
    if (themeColorMeta) themeColorMeta.setAttribute('content', cfg.themeColor);
    if (activeThemeLabel) activeThemeLabel.textContent = cfg.name;

    themeOptionBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === nextId));
    });

    if (persist) safeStorageSet(STORAGE_THEME_KEY, nextId);
    resetAmbientTargets();
    syncBackdropVideoForTheme();
    renderStaticThemeDetails();
    if (chime) playCosmicTone(cfg.note, 0.02, 0.18);
    if (notify) showToast(`${cfg.name} theme active`, 1600);
  }

  themeOptionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.themeChoice;
      if (chosen && THEMES[chosen]) {
        applyTheme(chosen, { persist: true, notify: true, chime: true });
        closeThemePopover();
      }
    });
  });

  function resizeSparkleCanvas() {
    if (!sparkleCanvas || !sparkleCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sparkleW = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    sparkleH = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    sparkleCanvas.width = Math.floor(sparkleW * dpr);
    sparkleCanvas.height = Math.floor(sparkleH * dpr);
    sparkleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnDustMote(x, y, count = 1, burst = false) {
    if (prefersReducedMotion || isCoarseTouch || dustParticles.length > 48) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 0.5 + Math.random() * 1.6 : 0.12 + Math.random() * 0.42;
      dustParticles.push({
        x: x + (Math.random() - 0.5) * (burst ? 8 : 10),
        y: y + (Math.random() - 0.5) * (burst ? 8 : 10),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.15 : 0.12),
        radius: burst ? 2.2 + Math.random() * 2.4 : 1.6 + Math.random() * 2.2,
        alpha: burst ? 0.42 : 0.28,
        decay: burst ? 0.016 + Math.random() * 0.01 : 0.012 + Math.random() * 0.008,
        r: Math.round(colorState.auraR),
        g: Math.round(colorState.auraG),
        b: Math.round(colorState.auraB),
      });
    }
    wakeInteractiveLoop();
  }

  let lastDustX = 0;
  let lastDustY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.visible) {
        pointer.visible = true;
        smoothAura.x = pointer.x;
        smoothAura.y = pointer.y;
        smoothRing.x = pointer.x;
        smoothRing.y = pointer.y;
        smoothDot.x = pointer.x;
        smoothDot.y = pointer.y;
        if (cursorAura) cursorAura.style.opacity = '1';
        if (magicRing) magicRing.style.opacity = '1';
        if (magicDot) magicDot.style.opacity = '1';
      }
      if (Math.hypot(pointer.x - lastDustX, pointer.y - lastDustY) > 26) {
        spawnDustMote(pointer.x, pointer.y, 1, false);
        lastDustX = pointer.x;
        lastDustY = pointer.y;
      }
      wakeInteractiveLoop();
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    pointer.visible = false;
    if (cursorAura) cursorAura.style.opacity = '0';
    if (magicRing) magicRing.style.opacity = '0';
    if (magicDot) magicDot.style.opacity = '0';
    wakeInteractiveLoop();
  });

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (magicRing) magicRing.classList.add('is-clicking');
      if (e.pointerType !== 'touch') spawnDustMote(e.clientX, e.clientY, 5, true);
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      if (magicRing) magicRing.classList.remove('is-clicking');
    },
    { passive: true }
  );

  // =========================================================================
  // 7. Smooth 3D Pop-Up Card Hover Physics
  // =========================================================================
  const portalCards = Array.from(document.querySelectorAll('.portal-card'));
  const cardStates = new Map();

  portalCards.forEach((card) => {
    const state = {
      el: card,
      hovered: false,
      tiltX: 0,
      tiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      liftY: 0,
      targetLiftY: 0,
      scale: 1,
      targetScale: 1,
    };
    cardStates.set(card, state);

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      state.hovered = true;
      state.targetLiftY = prefersReducedMotion ? 0 : -6;
      state.targetScale = prefersReducedMotion ? 1 : 1.022;
      if (magicRing) magicRing.classList.add('is-hovering');
      if (magicDot) magicDot.classList.add('is-hovering');
      setAmbientTargets(card.dataset.aura, card.dataset.edge);
      const note = parseFloat(card.dataset.note);
      if (Number.isFinite(note)) playCosmicTone(note, 0.015, 0.17);
      wakeInteractiveLoop();
    });

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mouse-x', `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty('--mouse-y', `${(relY * 100).toFixed(1)}%`);
      if (!prefersReducedMotion) {
        state.targetTiltY = (relX - 0.5) * 7.5;
        state.targetTiltX = (0.5 - relY) * 7.5;
      }
      wakeInteractiveLoop();
    });

    card.addEventListener('pointerleave', () => {
      state.hovered = false;
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.targetLiftY = 0;
      state.targetScale = 1;
      if (magicRing) magicRing.classList.remove('is-hovering');
      if (magicDot) magicDot.classList.remove('is-hovering');
      resetAmbientTargets();
      wakeInteractiveLoop();
    });

    card.addEventListener('focus', () => {
      state.targetLiftY = prefersReducedMotion ? 0 : -6;
      state.targetScale = prefersReducedMotion ? 1 : 1.018;
      setAmbientTargets(card.dataset.aura, card.dataset.edge);
      wakeInteractiveLoop();
    });

    card.addEventListener('blur', () => {
      if (!state.hovered) {
        state.targetLiftY = 0;
        state.targetScale = 1;
        resetAmbientTargets();
        wakeInteractiveLoop();
      }
    });

    card.addEventListener('click', () => {
      const name = card.dataset.name || 'app';
      const note = parseFloat(card.dataset.note) || 659.25;
      playCosmicTone(note * 1.25, 0.022, 0.2);
      showToast(`Opening ${name}...`, 1800);
    });
  });

  const lastLeafVars = { auraRgb: '', auraAlpha: '', edgeRgb: '', edgeAlpha: '', parallaxTransform: '' };

  function wakeInteractiveLoop() {
    if (document.hidden || interactiveRafId !== null) return;
    interactiveRafId = window.requestAnimationFrame(renderInteractiveLoop);
  }

  function renderInteractiveLoop() {
    interactiveRafId = null;
    if (document.hidden) return;

    let keepRunning = false;

    const colorLerp = 0.08;
    colorState.auraR += (colorState.targetAuraR - colorState.auraR) * colorLerp;
    colorState.auraG += (colorState.targetAuraG - colorState.auraG) * colorLerp;
    colorState.auraB += (colorState.targetAuraB - colorState.auraB) * colorLerp;
    colorState.auraA += (colorState.targetAuraA - colorState.auraA) * colorLerp;

    colorState.edgeR += (colorState.targetEdgeR - colorState.edgeR) * colorLerp;
    colorState.edgeG += (colorState.targetEdgeG - colorState.edgeG) * colorLerp;
    colorState.edgeB += (colorState.targetEdgeB - colorState.edgeB) * colorLerp;
    colorState.edgeA += (colorState.targetEdgeA - colorState.edgeA) * colorLerp;

    const colorDelta =
      Math.abs(colorState.targetAuraR - colorState.auraR) +
      Math.abs(colorState.targetAuraG - colorState.auraG) +
      Math.abs(colorState.targetAuraB - colorState.auraB) +
      Math.abs(colorState.targetEdgeR - colorState.edgeR) +
      Math.abs(colorState.targetEdgeG - colorState.edgeG) +
      Math.abs(colorState.targetEdgeB - colorState.edgeB);
    if (colorDelta > 0.35) keepRunning = true;

    const nextAuraRgb = `${Math.round(colorState.auraR)}, ${Math.round(colorState.auraG)}, ${Math.round(colorState.auraB)}`;
    const nextAuraAlpha = colorState.auraA.toFixed(3);
    const nextEdgeRgb = `${Math.round(colorState.edgeR)}, ${Math.round(colorState.edgeG)}, ${Math.round(colorState.edgeB)}`;
    const nextEdgeAlpha = colorState.edgeA.toFixed(3);

    if (nextAuraRgb !== lastLeafVars.auraRgb) {
      if (cursorAura) cursorAura.style.setProperty('--aura-rgb', nextAuraRgb);
      if (magicRing) magicRing.style.setProperty('--aura-rgb', nextAuraRgb);
      if (magicDot) magicDot.style.setProperty('--aura-rgb', nextAuraRgb);
      lastLeafVars.auraRgb = nextAuraRgb;
    }
    if (nextAuraAlpha !== lastLeafVars.auraAlpha) {
      if (cursorAura) cursorAura.style.setProperty('--aura-alpha', nextAuraAlpha);
      lastLeafVars.auraAlpha = nextAuraAlpha;
    }
    if (nextEdgeRgb !== lastLeafVars.edgeRgb) {
      if (ambientEdgeWash) ambientEdgeWash.style.setProperty('--edge-rgb', nextEdgeRgb);
      lastLeafVars.edgeRgb = nextEdgeRgb;
    }
    if (nextEdgeAlpha !== lastLeafVars.edgeAlpha) {
      if (ambientEdgeWash) ambientEdgeWash.style.setProperty('--edge-alpha', nextEdgeAlpha);
      lastLeafVars.edgeAlpha = nextEdgeAlpha;
    }

    if (pointer.visible && !isCoarseTouch) {
      const dxAura = pointer.x - smoothAura.x;
      const dyAura = pointer.y - smoothAura.y;
      const dxRing = pointer.x - smoothRing.x;
      const dyRing = pointer.y - smoothRing.y;
      const dxDot = pointer.x - smoothDot.x;
      const dyDot = pointer.y - smoothDot.y;

      smoothAura.x += dxAura * 0.09;
      smoothAura.y += dyAura * 0.09;
      smoothRing.x += dxRing * 0.16;
      smoothRing.y += dyRing * 0.16;
      smoothDot.x += dxDot * 0.3;
      smoothDot.y += dyDot * 0.3;

      if (Math.abs(dxAura) + Math.abs(dyAura) + Math.abs(dxRing) + Math.abs(dyRing) > 0.25) {
        keepRunning = true;
      }

      if (cursorAura) {
        cursorAura.style.transform = `translate3d(${(smoothAura.x - 260).toFixed(1)}px, ${(smoothAura.y - 260).toFixed(1)}px, 0)`;
      }
      if (magicRing) {
        const halfR = (magicRing.offsetWidth || 44) * 0.5;
        magicRing.style.transform = `translate3d(${(smoothRing.x - halfR).toFixed(1)}px, ${(smoothRing.y - halfR).toFixed(1)}px, 0)`;
      }
      if (magicDot) {
        const halfD = (magicDot.offsetWidth || 10) * 0.5;
        magicDot.style.transform = `translate3d(${(smoothDot.x - halfD).toFixed(1)}px, ${(smoothDot.y - halfD).toFixed(1)}px, 0)`;
      }
    }

    if (!isCoarseTouch) {
      cardStates.forEach((st) => {
        st.tiltX += (st.targetTiltX - st.tiltX) * 0.14;
        st.tiltY += (st.targetTiltY - st.tiltY) * 0.14;
        st.liftY += (st.targetLiftY - st.liftY) * 0.14;
        st.scale += (st.targetScale - st.scale) * 0.14;

        const moving =
          Math.abs(st.targetTiltX - st.tiltX) > 0.02 ||
          Math.abs(st.targetTiltY - st.tiltY) > 0.02 ||
          Math.abs(st.targetLiftY - st.liftY) > 0.03 ||
          Math.abs(st.targetScale - st.scale) > 0.0005;

        if (moving || st.hovered) {
          keepRunning = true;
          st.el.style.setProperty('--tilt-x', `${st.tiltX.toFixed(2)}deg`);
          st.el.style.setProperty('--tilt-y', `${st.tiltY.toFixed(2)}deg`);
          st.el.style.setProperty('--lift-y', `${st.liftY.toFixed(2)}px`);
          st.el.style.setProperty('--card-scale', st.scale.toFixed(4));
        }
      });
    }

    if (sparkleCtx && !isCoarseTouch) {
      sparkleCtx.clearRect(0, 0, sparkleW, sparkleH);
      if (dustParticles.length > 0) {
        keepRunning = true;
        for (let i = dustParticles.length - 1; i >= 0; i--) {
          const p = dustParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;
          if (p.alpha <= 0.01) {
            dustParticles.splice(i, 1);
            continue;
          }
          const grad = sparkleCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
          grad.addColorStop(0, `rgba(${p.r}, ${p.g}, ${p.b}, ${p.alpha.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${p.r}, ${p.g}, ${p.b}, 0)`);
          sparkleCtx.fillStyle = grad;
          sparkleCtx.beginPath();
          sparkleCtx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
          sparkleCtx.fill();
        }
      }
    }

    if (keepRunning) {
      interactiveRafId = window.requestAnimationFrame(renderInteractiveLoop);
    }
  }

  // =========================================================================
  // 8. Category Filter & Instant Search
  // =========================================================================
  const filterButtons = Array.from(document.querySelectorAll('.filter-pill'));
  const searchInput = document.getElementById('portal-search');
  const searchClear = document.getElementById('portal-search-clear');
  const searchShortcutHint = document.getElementById('portal-search-shortcut');
  const emptyState = document.getElementById('portal-empty-state');
  const emptyResetBtn = document.getElementById('portal-reset-filters');
  const filterStatusLive = document.getElementById('filter-status-live');

  let activeCategory = 'all';
  let searchQuery = '';

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    portalCards.forEach((card) => {
      const cats = (card.dataset.categories || '').toLowerCase().split(/\s+/).filter(Boolean);
      const matchesCat = activeCategory === 'all' || cats.includes(activeCategory);
      const hay = `${card.dataset.name || ''} ${card.dataset.keywords || ''}`.toLowerCase();
      const matchesQuery = !q || hay.includes(q);
      const show = matchesCat && matchesQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount++;
    });

    if (emptyState) emptyState.classList.toggle('is-hidden', visibleCount > 0);
    if (searchClear) searchClear.classList.toggle('is-hidden', q.length === 0);
    if (searchShortcutHint) searchShortcutHint.classList.toggle('is-hidden', q.length > 0);
    if (filterStatusLive) {
      filterStatusLive.textContent =
        visibleCount === portalCards.length
          ? `Showing all ${visibleCount} apps`
          : `Showing ${visibleCount} of ${portalCards.length} apps`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      filterButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilters();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (searchInput.value) {
          searchInput.value = '';
          searchQuery = '';
          applyFilters();
        } else {
          searchInput.blur();
        }
      } else if (e.key === 'Enter') {
        const firstVisible = portalCards.find((card) => !card.classList.contains('is-hidden'));
        if (firstVisible) {
          e.preventDefault();
          launchPortalCard(firstVisible);
        }
      }
    });
  }

  function resetAllFilters() {
    activeCategory = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === 'all'));
    });
    applyFilters();
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        applyFilters();
        searchInput.focus();
      }
    });
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', () => {
      resetAllFilters();
      if (searchInput) searchInput.focus();
    });
  }

  // =========================================================================
  // 9. Keyboard Shortcuts (1–9, 0, -, =, [, /, T)
  // =========================================================================
  const SHORTCUT_MAP = {
    '1': 'portal-1',
    '2': 'portal-2',
    '3': 'portal-3',
    '4': 'portal-4',
    '5': 'portal-5',
    '6': 'portal-6',
    '7': 'portal-7',
    '8': 'portal-8',
    '9': 'portal-9',
    '0': 'portal-10',
    '-': 'portal-11',
    '=': 'portal-12',
    '[': 'portal-13',
  };

  function launchPortalCard(card) {
    if (!card || !isSafeHttpsUrl(card.href)) return;
    const name = card.dataset.name || 'app';
    const note = parseFloat(card.dataset.note) || 659.25;
    const st = cardStates.get(card);

    card.classList.add('is-highlighted');
    if (st && !prefersReducedMotion) {
      st.targetLiftY = -8;
      st.targetScale = 1.022;
    }
    setAmbientTargets(card.dataset.aura, card.dataset.edge);
    playCosmicTone(note * 1.2, 0.024, 0.2);

    const popup = window.open(card.href, '_blank', 'noopener,noreferrer');
    if (popup) {
      showToast(`Opening ${name}...`, 1900);
    } else {
      showToast(`Pop-up blocked — click "${name}" directly to open`, 2800);
    }

    window.setTimeout(() => {
      card.classList.remove('is-highlighted');
      if (st && !st.hovered) {
        st.targetLiftY = 0;
        st.targetScale = 1;
        resetAmbientTargets();
      }
    }, 520);
  }

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isTextInputElement(e.target)) return;

    if (e.key === '/') {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
      return;
    }

    const key = e.key.toLowerCase();
    if (key === 't') {
      e.preventDefault();
      toggleThemePopover();
      return;
    }

    const id = Object.prototype.hasOwnProperty.call(SHORTCUT_MAP, key) ? SHORTCUT_MAP[key] : null;
    if (id) {
      e.preventDefault();
      launchPortalCard(document.getElementById(id));
    }
  });

  // =========================================================================
  // 10. Lifecycle, Visibility & Static Resize Sync
  // =========================================================================
  let visualsStarted = false;

  function redrawStaticBackdrops() {
    if (!bgVideoActive) {
      resizeGalaxyFallback();
      renderThemeBackdrop();
    }
    resizeShootingCanvas();
    renderStaticThemeDetails();
    if (!isCoarseTouch) resizeSparkleCanvas();
  }

  function startVisuals() {
    if (visualsStarted) return;
    visualsStarted = true;
    resizeGalaxyFallback();
    resizeShootingCanvas();
    if (!isCoarseTouch) resizeSparkleCanvas();

    applyTheme(currentTheme, { persist: false, notify: false, chime: false });
    wakeInteractiveLoop();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (toastTimer && toastRemaining > 0) {
        toastRemaining = Math.max(0, toastRemaining - (performance.now() - toastStartedAt));
        window.clearTimeout(toastTimer);
        toastTimer = null;
      }
      if (bgVideo && !bgVideo.paused) bgVideo.pause();
      if (interactiveRafId) { window.cancelAnimationFrame(interactiveRafId); interactiveRafId = null; }
    } else {
      if (toastRemaining > 0 && statusToast && statusToast.classList.contains('is-open')) {
        scheduleToastHide(toastRemaining);
      }
      if (bgVideo && bgVideoActive && !prefersReducedMotion) bgVideo.play().catch(() => {});
      wakeInteractiveLoop();
    }
  });

  if (motionQuery && typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        if (bgVideo && !bgVideo.paused) bgVideo.pause();
      } else if (!document.hidden) {
        if (bgVideo && bgVideoActive) bgVideo.play().catch(() => {});
        wakeInteractiveLoop();
      }
    });
  }

  let lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;

  window.addEventListener(
    'orientationchange',
    () => {
      window.setTimeout(() => {
        updateStableVh(true);
        lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;
        redrawStaticBackdrops();
      }, 220);
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
      const widthChanged = Math.abs(curWidth - lastResizeWidth) > 1;
      // Ignore height-only resizes (e.g. mobile URL bar hide/show on scroll or virtual keyboard)
      if (!widthChanged) return;
      lastResizeWidth = curWidth;
      updateStableVh(false);
      redrawStaticBackdrops();
    },
    { passive: true }
  );

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', startVisuals);
  } else {
    startVisuals();
  }
})();
