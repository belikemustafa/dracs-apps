(function () {
  'use strict';

  const STORAGE_THEME_KEY = 'dracs_apps_theme_v1';
  const STORAGE_BLUR_KEY = 'dracs_apps_bg_blur_v1';
  const STORAGE_SOUND_KEY = 'dracs_apps_sound_enabled_v1';
  const ALLOWED_VIDEO_MIMES = new Set(['video/mp4', 'video/webm', 'video/ogg']);
  const MAX_CUSTOM_VIDEO_BYTES = 250 * 1024 * 1024;

  const THEMES = {
    winter: {
      name: 'Winter',
      kicker: 'Winter · Season',
      quote: '\u201CIn the midst of winter, I found there was, within me, an invincible summer.\u201D',
      attribution: '\u2014 Albert Camus',
      themeColor: '#060b12',
      note: 659.25,
      sky: ['#0b1929', '#07111d', '#05090f'],
      accentRgb: '142, 202, 230',
      secRgb: '216, 240, 250',
      ambientMode: 'snow',
      quoteAnim: 'winter',
    },
    spring: {
      name: 'Spring',
      kicker: 'Spring · Season',
      quote: '\u201CNo winter lasts forever; no spring skips its turn.\u201D',
      attribution: '\u2014 Hal Borland',
      themeColor: '#120c0f',
      note: 739.99,
      sky: ['#24151c', '#160e12', '#0d090b'],
      accentRgb: '229, 152, 155',
      secRgb: '248, 215, 218',
      ambientMode: 'petals',
      quoteAnim: 'spring',
    },
    summer: {
      name: 'Summer',
      kicker: 'Summer · Season',
      quote: '\u201CLive in the sunshine, swim the sea, drink the wild air.\u201D',
      attribution: '\u2014 Ralph Waldo Emerson',
      themeColor: '#120f09',
      note: 783.99,
      sky: ['#2a1f10', '#181814', '#0d0c09'],
      accentRgb: '224, 159, 62',
      secRgb: '246, 216, 153',
      ambientMode: 'motes',
      quoteAnim: 'summer',
    },
    autumn: {
      name: 'Autumn',
      kicker: 'Autumn · Season',
      quote: '\u201CAutumn is a second spring when every leaf is a flower.\u201D',
      attribution: '\u2014 Albert Camus',
      themeColor: '#130b07',
      note: 587.33,
      sky: ['#2a140b', '#190d07', '#0e0704'],
      accentRgb: '207, 103, 60',
      secRgb: '240, 184, 143',
      ambientMode: 'leaves',
      quoteAnim: 'autumn',
    },
    supernova: {
      name: 'Supernova',
      kicker: 'Supernova · Cosmos',
      quote: '\u201CWe are made of star-stuff.\u201D',
      attribution: '\u2014 Carl Sagan',
      themeColor: '#06070d',
      note: 880.0,
      sky: ['#101326', '#090b16', '#04050a'],
      accentRgb: '212, 163, 115',
      secRgb: '186, 210, 255',
      ambientMode: 'stars',
      quoteAnim: 'supernova',
    },
    interstellar: {
      name: 'Interstellar',
      kicker: 'Interstellar · 2014',
      quote: '\u201CDo not go gentle into that good night. Rage, rage against the dying of the light.\u201D',
      attribution: '\u2014 Interstellar · Dylan Thomas',
      themeColor: '#050506',
      note: 523.25,
      sky: ['#120e09', '#090807', '#040405'],
      accentRgb: '217, 155, 67',
      secRgb: '247, 217, 156',
      ambientMode: 'stars',
      quoteAnim: 'interstellar',
    },
    berserk: {
      name: 'Berserk',
      kicker: 'Berserk · Anime',
      quote: '\u201CStruggle, endure, contend. For that alone is the sword of one who defies death.\u201D',
      attribution: '\u2014 Skull Knight, Berserk',
      themeColor: '#090304',
      note: 440.0,
      sky: ['#240709', '#120405', '#070203'],
      accentRgb: '200, 40, 40',
      secRgb: '242, 166, 166',
      ambientMode: 'embers',
      quoteAnim: 'berserk',
    },
    onepiece: {
      name: 'One Piece',
      kicker: 'One Piece · Anime',
      quote: '\u201CInherited will, the swelling of the changing times, and the dreams of people \u2014 these are things that cannot be stopped.\u201D',
      attribution: '\u2014 Gol D. Roger, One Piece',
      themeColor: '#06111e',
      note: 783.99,
      sky: ['#0f2842', '#08182a', '#040c15'],
      accentRgb: '224, 159, 36',
      secRgb: '142, 202, 230',
      ambientMode: 'spray',
      quoteAnim: 'onepiece',
    },
    naruto: {
      name: 'Naruto',
      kicker: 'Naruto · Anime',
      quote: '\u201CHard work is worthless for those that don\u2019t believe in themselves.\u201D',
      attribution: '\u2014 Naruto Uzumaki, Naruto',
      themeColor: '#0c0a12',
      note: 698.46,
      sky: ['#221314', '#131120', '#090810'],
      accentRgb: '234, 98, 32',
      secRgb: '125, 211, 252',
      ambientMode: 'sparks',
      quoteAnim: 'naruto',
    },
    chainsawman: {
      name: 'Chainsaw Man',
      kicker: 'Chainsaw Man · Anime',
      quote: '\u201CShow me your dreams.\u201D',
      attribution: '\u2014 Pochita, Chainsaw Man',
      themeColor: '#0a090a',
      note: 493.88,
      sky: ['#1c0b0d', '#110f10', '#070607'],
      accentRgb: '234, 179, 8',
      secRgb: '220, 38, 38',
      ambientMode: 'slashes',
      quoteAnim: 'chainsawman',
    },
    jjk: {
      name: 'Jujutsu Kaisen',
      kicker: 'Jujutsu Kaisen · Anime',
      quote: '\u201CThroughout Heaven and Earth, I alone am the honored one.\u201D',
      attribution: '\u2014 Satoru Gojo, Jujutsu Kaisen',
      themeColor: '#070810',
      note: 622.25,
      sky: ['#10132a', '#0a0b18', '#05050a'],
      accentRgb: '96, 165, 250',
      secRgb: '225, 29, 72',
      ambientMode: 'cursed',
      quoteAnim: 'jjk',
    },
  };

  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);
  const isCoarseTouch = Boolean(
    window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches
  );

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_e) { return null; }
  }
  function safeStorageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_e) { /* ignore */ }
  }
  function isSafeHttpsUrl(rawUrl) {
    try { return new URL(rawUrl, window.location.origin).protocol === 'https:'; } catch (_e) { return false; }
  }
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

  // Stable viewport height guard (width-locked so mobile URL bar never causes jumps)
  let lastStableWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  function updateStableVh(force) {
    const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    if (!force && Math.abs(curWidth - lastStableWidth) <= 1) return;
    if (!force && isTextInputElement(document.activeElement)) return;
    lastStableWidth = curWidth;
    const vh = (window.innerHeight || document.documentElement.clientHeight || 0) * 0.01;
    if (vh > 0) document.documentElement.style.setProperty('--stable-vh', `${vh.toFixed(4)}px`);
  }
  updateStableVh(true);

  function getLockedBoxSize(el) {
    const w = Math.max(1, (el && el.clientWidth) || window.innerWidth || document.documentElement.clientWidth || 1);
    const h = Math.max(1, (el && el.clientHeight) || window.innerHeight || document.documentElement.clientHeight || 1);
    return { w, h };
  }

  // =========================================================================
  // 1. Minimal Status Toast & Subtle Audio Chimes
  // =========================================================================
  const statusToast = document.getElementById('status-toast');
  const statusToastText = document.getElementById('status-toast-text');
  let toastTimer = null;

  function showToast(msg, ms = 1800) {
    if (!statusToast || !statusToastText) return;
    statusToastText.textContent = String(msg);
    statusToast.classList.add('is-open');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      statusToast.classList.remove('is-open');
    }, ms);
  }

  const soundToggle = document.getElementById('sound-toggle');
  const savedSound = safeStorageGet(STORAGE_SOUND_KEY);
  let soundEnabled = savedSound === null ? true : savedSound === 'true';
  let audioCtx = null;

  function syncSoundUi() {
    if (!soundToggle) return;
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.textContent = soundEnabled ? 'On' : 'Off';
  }
  syncSoundUi();

  function getAudioCtx() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_e) { return null; }
  }

  function playTone(freq = 587.33, vol = 0.015, dur = 0.16) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_e) { /* ignore */ }
  }

  window.addEventListener('pointerdown', () => getAudioCtx(), { once: true });

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      safeStorageSet(STORAGE_SOUND_KEY, String(soundEnabled));
      syncSoundUi();
      if (soundEnabled) { getAudioCtx(); playTone(659.25, 0.02, 0.16); }
      showToast(soundEnabled ? 'Chimes on' : 'Chimes off', 1300);
    });
  }

  // =========================================================================
  // 2. Pinned Live Playing Video Backdrop (100lvh Locked — Never Shifts on Scroll)
  // =========================================================================
  const bgVideo = document.getElementById('bg-video');
  const fallbackCanvas = document.getElementById('galaxy-fallback-canvas');
  const fallbackCtx = fallbackCanvas ? fallbackCanvas.getContext('2d') : null;
  const blurSlider = document.getElementById('blur-slider');
  const blurValue = document.getElementById('blur-value');
  const videoFileInput = document.getElementById('video-file-input');
  const videoPickerBtn = document.getElementById('video-picker-btn');
  const videoDropOverlay = document.getElementById('video-drop-overlay');
  const backdropStatus = document.getElementById('backdrop-status');

  let currentTheme =
    document.documentElement.dataset.theme && THEMES[document.documentElement.dataset.theme]
      ? document.documentElement.dataset.theme
      : 'winter';

  let customVideoUrl = null;
  let videoPlaying = false;

  function updateBlur(val, persist = false) {
    const num = parseFloat(val);
    const clamped = Number.isNaN(num) ? 4 : Math.max(0, Math.min(20, num));
    document.documentElement.style.setProperty('--bg-blur', `${clamped}px`);
    if (blurSlider && String(blurSlider.value) !== String(clamped)) blurSlider.value = String(clamped);
    if (blurValue) blurValue.textContent = `${clamped}px`;
    if (persist) safeStorageSet(STORAGE_BLUR_KEY, String(clamped));
  }

  if (blurSlider) {
    const saved = safeStorageGet(STORAGE_BLUR_KEY);
    updateBlur(saved !== null ? saved : blurSlider.value, false);
    blurSlider.addEventListener('input', (e) => updateBlur(e.target.value, true));
  }

  function paintFallbackBackdrop() {
    if (!fallbackCanvas || !fallbackCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const { w, h } = getLockedBoxSize(fallbackCanvas);
    fallbackCanvas.width = Math.floor(w * dpr);
    fallbackCanvas.height = Math.floor(h * dpr);
    fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cfg = THEMES[currentTheme] || THEMES.winter;
    const g = fallbackCtx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, cfg.sky[0]);
    g.addColorStop(0.55, cfg.sky[1]);
    g.addColorStop(1, cfg.sky[2]);
    fallbackCtx.fillStyle = g;
    fallbackCtx.fillRect(0, 0, w, h);
  }

  function ensureVideoPlays() {
    if (!bgVideo) return;
    bgVideo.classList.add('is-playing');
    videoPlaying = true;
    if (prefersReducedMotion) {
      bgVideo.pause();
      if (backdropStatus) backdropStatus.textContent = 'Still Frame';
    } else if (!document.hidden) {
      bgVideo.play().then(() => {
        if (backdropStatus) backdropStatus.textContent = customVideoUrl ? 'Custom Video' : 'Live Video';
      }).catch(() => {
        // Autoplay blocked until first interaction
      });
    }
  }

  if (bgVideo) {
    bgVideo.addEventListener('loadeddata', ensureVideoPlays);
    bgVideo.addEventListener('canplay', ensureVideoPlays);
    bgVideo.addEventListener('playing', () => {
      videoPlaying = true;
      bgVideo.classList.add('is-playing');
      if (backdropStatus) backdropStatus.textContent = customVideoUrl ? 'Custom Video' : 'Live Video';
    });
    bgVideo.addEventListener('error', () => {
      videoPlaying = false;
      bgVideo.classList.remove('is-playing');
      paintFallbackBackdrop();
      if (backdropStatus) backdropStatus.textContent = 'Live Atmosphere';
    });
    if (bgVideo.readyState >= 2) ensureVideoPlays();
  }

  function loadCustomVideo(file) {
    if (!file || !bgVideo) return;
    if (!ALLOWED_VIDEO_MIMES.has((file.type || '').toLowerCase())) {
      showToast('Use .mp4, .webm, or .ogg video', 2200);
      return;
    }
    if (file.size > MAX_CUSTOM_VIDEO_BYTES) {
      showToast('Video exceeds 250 MB limit', 2200);
      return;
    }
    try {
      if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
      customVideoUrl = URL.createObjectURL(file);
      bgVideo.src = customVideoUrl;
      bgVideo.load();
      ensureVideoPlays();
      showToast('Custom background video loaded', 1900);
    } catch (_e) {
      showToast('Could not load video', 2000);
    }
  }

  window.addEventListener('pagehide', () => {
    if (customVideoUrl) { URL.revokeObjectURL(customVideoUrl); customVideoUrl = null; }
  });

  if (videoPickerBtn && videoFileInput) {
    videoPickerBtn.addEventListener('click', () => videoFileInput.click());
    videoFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadCustomVideo(file);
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
    if (file) loadCustomVideo(file);
  });

  // =========================================================================
  // 3. Pinned Live Atmospheric Particles (Locked 100lvh Canvas)
  // =========================================================================
  const ambCanvas = document.getElementById('ambient-particles-canvas');
  const ambCtx = ambCanvas ? ambCanvas.getContext('2d') : null;
  let ambW = 1, ambH = 1;
  let ambParticles = [];

  function resizeAmbientCanvas() {
    if (!ambCanvas || !ambCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h } = getLockedBoxSize(ambCanvas);
    ambW = w;
    ambH = h;
    ambCanvas.width = Math.floor(ambW * dpr);
    ambCanvas.height = Math.floor(ambH * dpr);
    ambCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedAmbientParticles() {
    ambParticles = [];
    const count = isCoarseTouch ? 32 : 52;
    for (let i = 0; i < count; i++) {
      ambParticles.push({
        x: Math.random() * ambW,
        y: Math.random() * ambH,
        r: 0.9 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 18,
        vy: 14 + Math.random() * 28,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 1.6,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.44,
        alt: i % 3 === 0,
      });
    }
  }

  function drawAmbientFrame(dt) {
    if (!ambCtx) return;
    ambCtx.clearRect(0, 0, ambW, ambH);
    const cfg = THEMES[currentTheme] || THEMES.winter;
    const mode = cfg.ambientMode;

    for (let i = 0; i < ambParticles.length; i++) {
      const p = ambParticles[i];
      p.phase += dt * 1.2;
      p.rot += p.vrot * dt;

      if (mode === 'embers' || mode === 'sparks' || mode === 'motes' || mode === 'cursed') {
        p.y -= p.vy * 0.72 * dt;
        p.x += Math.sin(p.phase) * 11 * dt;
        if (p.y < -8) { p.y = ambH + 8; p.x = Math.random() * ambW; }
      } else if (mode === 'slashes') {
        p.x -= 48 * dt;
        p.y += 72 * dt;
        if (p.y > ambH + 14 || p.x < -14) { p.x = Math.random() * (ambW + 160); p.y = -12; }
      } else if (mode === 'stars') {
        p.y += p.vy * 0.12 * dt;
        if (p.y > ambH + 6) { p.y = -6; p.x = Math.random() * ambW; }
      } else {
        p.y += p.vy * dt;
        p.x += (p.vx * 0.45 + Math.sin(p.phase) * 14) * dt;
        if (p.y > ambH + 10) { p.y = -10; p.x = Math.random() * ambW; }
        if (p.x > ambW + 10) p.x = -10;
        if (p.x < -10) p.x = ambW + 10;
      }

      const rgb = p.alt ? cfg.secRgb : cfg.accentRgb;

      if (mode === 'petals' || mode === 'leaves') {
        ambCtx.save();
        ambCtx.translate(p.x, p.y);
        ambCtx.rotate(p.rot);
        ambCtx.fillStyle = `rgba(${rgb}, ${p.alpha.toFixed(2)})`;
        ambCtx.beginPath();
        const ry = (mode === 'petals' ? 1.9 : 2.3) * (0.5 + 0.5 * Math.abs(Math.cos(p.phase)));
        ambCtx.ellipse(0, 0, p.r * 2.2, ry * p.r * 0.65, 0, 0, Math.PI * 2);
        ambCtx.fill();
        ambCtx.restore();
      } else if (mode === 'slashes') {
        ambCtx.strokeStyle = `rgba(${rgb}, ${(p.alpha * 0.85).toFixed(2)})`;
        ambCtx.lineWidth = 1.1;
        ambCtx.beginPath();
        ambCtx.moveTo(p.x, p.y);
        ambCtx.lineTo(p.x + 8, p.y - 12);
        ambCtx.stroke();
      } else {
        const twinkle = mode === 'stars' ? (0.45 + 0.55 * Math.sin(p.phase * 1.8)) : 1;
        const fillRgb = mode === 'snow' ? '240, 248, 255' : rgb;
        ambCtx.fillStyle = `rgba(${fillRgb}, ${(p.alpha * twinkle).toFixed(2)})`;
        ambCtx.beginPath();
        ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ambCtx.fill();
      }
    }
  }

  // =========================================================================
  // 4. Dedicated Behind-Quote Theme Animation Canvas (11 Bespoke Animations)
  // =========================================================================
  const quoteCanvas = document.getElementById('quote-anim-canvas');
  const qCtx = quoteCanvas ? quoteCanvas.getContext('2d') : null;
  let qW = 1, qH = 1;

  function resizeQuoteCanvas() {
    if (!quoteCanvas || !qCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = quoteCanvas.getBoundingClientRect();
    qW = Math.max(1, rect.width || 600);
    qH = Math.max(1, rect.height || 260);
    quoteCanvas.width = Math.floor(qW * dpr);
    quoteCanvas.height = Math.floor(qH * dpr);
    qCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawQuoteAnimation(tSec) {
    if (!qCtx) return;
    qCtx.clearRect(0, 0, qW, qH);
    const cfg = THEMES[currentTheme] || THEMES.winter;
    const kind = cfg.quoteAnim;
    const cx = qW * (qW > 640 ? 0.68 : 0.58);
    const cy = qH * 0.48;
    const unit = Math.min(qW, qH);

    qCtx.save();

    if (kind === 'winter') {
      // Rotating delicate 6-axis geometric frost crystal + shimmering aurora ribbon
      qCtx.save();
      qCtx.translate(cx, cy);
      qCtx.rotate(tSec * 0.08);
      const R = unit * 0.38;
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.24)`;
      qCtx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        qCtx.rotate(Math.PI / 3);
        qCtx.beginPath();
        qCtx.moveTo(0, 0);
        qCtx.lineTo(0, -R);
        qCtx.moveTo(0, -R * 0.48);
        qCtx.lineTo(-R * 0.16, -R * 0.64);
        qCtx.moveTo(0, -R * 0.48);
        qCtx.lineTo(R * 0.16, -R * 0.64);
        qCtx.moveTo(0, -R * 0.75);
        qCtx.lineTo(-R * 0.11, -R * 0.87);
        qCtx.moveTo(0, -R * 0.75);
        qCtx.lineTo(R * 0.11, -R * 0.87);
        qCtx.stroke();
      }
      qCtx.restore();
      // Subtle aurora wave behind text
      qCtx.beginPath();
      for (let x = 0; x <= qW; x += 24) {
        const y = cy + Math.sin(x * 0.008 + tSec * 0.7) * 26 + Math.cos(x * 0.015 - tSec * 0.45) * 12;
        if (x === 0) qCtx.moveTo(x, y); else qCtx.lineTo(x, y);
      }
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.12)`;
      qCtx.lineWidth = 22;
      qCtx.lineCap = 'round';
      qCtx.stroke();
    } else if (kind === 'spring') {
      // Sweeping blossom branch arc + orbiting translucent sakura petals
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.2)`;
      qCtx.lineWidth = 1.25;
      qCtx.beginPath();
      qCtx.moveTo(qW * 0.2, qH * 0.82);
      qCtx.quadraticCurveTo(cx, cy - unit * 0.18, qW * 0.96, qH * 0.24);
      qCtx.stroke();
      for (let i = 0; i < 11; i++) {
        const prog = ((tSec * 0.07 + i * 0.095) % 1);
        const px = qW * (0.22 + prog * 0.74);
        const py = cy + Math.sin(prog * 5 + tSec * 0.9 + i) * unit * 0.24;
        const fade = Math.sin(prog * Math.PI);
        qCtx.save();
        qCtx.translate(px, py);
        qCtx.rotate(tSec * 0.7 + i * 1.1);
        qCtx.fillStyle = `rgba(${cfg.accentRgb}, ${(0.28 * fade).toFixed(2)})`;
        qCtx.beginPath();
        qCtx.ellipse(0, 0, 7, 3.2, 0, 0, Math.PI * 2);
        qCtx.fill();
        qCtx.restore();
      }
    } else if (kind === 'summer') {
      // Golden coastal sun ripples + rising horizon shimmer lines
      const sunR = unit * 0.26;
      const g = qCtx.createRadialGradient(cx, cy, 4, cx, cy, sunR * 2.1);
      g.addColorStop(0, `rgba(${cfg.accentRgb}, 0.26)`);
      g.addColorStop(0.5, `rgba(${cfg.accentRgb}, 0.08)`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = g;
      qCtx.beginPath();
      qCtx.arc(cx, cy, sunR * 2.1, 0, Math.PI * 2);
      qCtx.fill();
      for (let r = 0; r < 3; r++) {
        const pulse = ((tSec * 0.28 + r * 0.33) % 1);
        qCtx.strokeStyle = `rgba(${cfg.secRgb}, ${(0.22 * (1 - pulse)).toFixed(2)})`;
        qCtx.lineWidth = 1;
        qCtx.beginPath();
        qCtx.arc(cx, cy, sunR * (0.55 + pulse * 1.1), 0, Math.PI * 2);
        qCtx.stroke();
      }
    } else if (kind === 'autumn') {
      // Gentle windstream curves & drifting autumn leaves
      for (let s = 0; s < 2; s++) {
        qCtx.beginPath();
        for (let x = 0; x <= qW; x += 24) {
          const y = cy + (s - 0.5) * 44 + Math.sin(x * 0.009 - tSec * 0.8 + s * 2) * 20;
          if (x === 0) qCtx.moveTo(x, y); else qCtx.lineTo(x, y);
        }
        qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.15)`;
        qCtx.lineWidth = 1.2;
        qCtx.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const prog = ((tSec * 0.09 + i * 0.125) % 1);
        const px = qW * (0.1 + prog * 0.85);
        const py = cy + Math.sin(prog * 6 + i) * unit * 0.28;
        const fade = Math.sin(prog * Math.PI);
        qCtx.save();
        qCtx.translate(px, py);
        qCtx.rotate(tSec * 0.9 + i);
        qCtx.fillStyle = `rgba(${i % 2 ? cfg.secRgb : cfg.accentRgb}, ${(0.3 * fade).toFixed(2)})`;
        qCtx.beginPath();
        qCtx.moveTo(0, -7);
        qCtx.quadraticCurveTo(6, 0, 0, 7);
        qCtx.quadraticCurveTo(-6, 0, 0, -7);
        qCtx.fill();
        qCtx.restore();
      }
    } else if (kind === 'supernova') {
      // Expanding stellar shockwave rings & starlight cross-flare
      const R = unit * 0.42;
      for (let i = 0; i < 3; i++) {
        const p = (tSec * 0.22 + i * 0.33) % 1;
        qCtx.strokeStyle = `rgba(${i % 2 ? cfg.secRgb : cfg.accentRgb}, ${(0.28 * (1 - p)).toFixed(2)})`;
        qCtx.lineWidth = 1.1;
        qCtx.beginPath();
        qCtx.arc(cx, cy, R * (0.18 + p * 1.05), 0, Math.PI * 2);
        qCtx.stroke();
      }
      const flare = 0.75 + 0.25 * Math.sin(tSec * 1.4);
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, ${(0.32 * flare).toFixed(2)})`;
      qCtx.lineWidth = 1;
      qCtx.beginPath();
      qCtx.moveTo(cx - R * 0.75, cy);
      qCtx.lineTo(cx + R * 0.75, cy);
      qCtx.moveTo(cx, cy - R * 0.45);
      qCtx.lineTo(cx, cy + R * 0.45);
      qCtx.stroke();
    } else if (kind === 'interstellar') {
      // Gargantua Black Hole: dark event horizon, glowing photon ring & tilted rotating accretion disk
      const er = unit * 0.21;
      const halo = qCtx.createRadialGradient(cx, cy, er * 0.85, cx, cy, er * 2.4);
      halo.addColorStop(0, `rgba(${cfg.secRgb}, 0.52)`);
      halo.addColorStop(0.26, `rgba(${cfg.accentRgb}, 0.22)`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = halo;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 2.4, 0, Math.PI * 2);
      qCtx.fill();

      // Bent upper/lower lensed arcs
      qCtx.strokeStyle = `rgba(${cfg.secRgb}, 0.38)`;
      qCtx.lineWidth = 2.2;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 1.05, 0, Math.PI * 2);
      qCtx.stroke();

      // Event horizon shadow
      qCtx.fillStyle = '#040405';
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 0.92, 0, Math.PI * 2);
      qCtx.fill();

      // Tilted luminous accretion disk streaks rotating smoothly
      qCtx.save();
      qCtx.translate(cx, cy);
      qCtx.rotate(-0.14);
      for (let ring = 0; ring < 3; ring++) {
        const rx = er * (2.15 + ring * 0.38);
        const ry = er * (0.28 + ring * 0.07);
        qCtx.strokeStyle = `rgba(${ring === 0 ? cfg.secRgb : cfg.accentRgb}, ${(0.46 - ring * 0.11).toFixed(2)})`;
        qCtx.lineWidth = ring === 0 ? 2.4 : 1.3;
        qCtx.beginPath();
        qCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        qCtx.stroke();
      }
      // Orbiting bright dust knots along disk
      for (let k = 0; k < 6; k++) {
        const a = tSec * (0.45 + (k % 3) * 0.14) + k * 1.05;
        const kx = Math.cos(a) * er * (2.15 + (k % 3) * 0.34);
        const ky = Math.sin(a) * er * (0.28 + (k % 3) * 0.06);
        qCtx.fillStyle = `rgba(${cfg.secRgb}, 0.65)`;
        qCtx.beginPath();
        qCtx.arc(kx, ky, 1.8, 0, Math.PI * 2);
        qCtx.fill();
      }
      qCtx.restore();
    } else if (kind === 'berserk') {
      // The Crimson Eclipse: pulsing blood corona around obsidian black sun
      const er = unit * 0.25;
      const pulse = 1 + 0.05 * Math.sin(tSec * 1.3);
      const corona = qCtx.createRadialGradient(cx, cy, er * 0.88, cx, cy, er * 2.35 * pulse);
      corona.addColorStop(0, `rgba(${cfg.secRgb}, 0.52)`);
      corona.addColorStop(0.18, `rgba(${cfg.accentRgb}, 0.44)`);
      corona.addColorStop(0.55, `rgba(${cfg.accentRgb}, 0.12)`);
      corona.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = corona;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 2.35 * pulse, 0, Math.PI * 2);
      qCtx.fill();

      qCtx.fillStyle = '#070203';
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 0.92, 0, Math.PI * 2);
      qCtx.fill();

      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.55)`;
      qCtx.lineWidth = 1.6;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 0.96, 0, Math.PI * 2);
      qCtx.stroke();
    } else if (kind === 'onepiece') {
      // Grand Line rolling ocean swells + slow-turning golden Log Pose compass rose
      for (let w = 0; w < 3; w++) {
        qCtx.beginPath();
        const baseY = cy + (w - 0.5) * 28;
        for (let x = 0; x <= qW; x += 20) {
          const y = baseY + Math.sin(x * 0.012 - tSec * (1.1 + w * 0.25) + w * 1.4) * (10 + w * 3);
          if (x === 0) qCtx.moveTo(x, y); else qCtx.lineTo(x, y);
        }
        qCtx.strokeStyle = `rgba(${w === 1 ? cfg.accentRgb : cfg.secRgb}, ${(0.22 - w * 0.04).toFixed(2)})`;
        qCtx.lineWidth = 1.25;
        qCtx.stroke();
      }
      qCtx.save();
      qCtx.translate(cx, cy);
      const R = unit * 0.34;
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.28)`;
      qCtx.lineWidth = 1.1;
      qCtx.beginPath();
      qCtx.arc(0, 0, R, 0, Math.PI * 2);
      qCtx.stroke();
      qCtx.rotate(Math.sin(tSec * 0.55) * 0.42);
      qCtx.beginPath();
      qCtx.moveTo(0, -R * 0.9);
      qCtx.lineTo(R * 0.14, 0);
      qCtx.lineTo(0, R * 0.9);
      qCtx.lineTo(-R * 0.14, 0);
      qCtx.closePath();
      qCtx.fillStyle = `rgba(${cfg.accentRgb}, 0.2)`;
      qCtx.fill();
      qCtx.stroke();
      qCtx.restore();
    } else if (kind === 'naruto') {
      // Rotating Rasengan chakra spiral & twin energy rings
      qCtx.save();
      qCtx.translate(cx, cy);
      const R = unit * 0.32;
      const g = qCtx.createRadialGradient(0, 0, 2, 0, 0, R * 1.4);
      g.addColorStop(0, `rgba(${cfg.secRgb}, 0.26)`);
      g.addColorStop(0.5, `rgba(${cfg.accentRgb}, 0.14)`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = g;
      qCtx.beginPath();
      qCtx.arc(0, 0, R * 1.4, 0, Math.PI * 2);
      qCtx.fill();

      for (let ring = 0; ring < 3; ring++) {
        qCtx.save();
        qCtx.rotate(tSec * (0.9 + ring * 0.35) * (ring % 2 ? -1 : 1) + ring);
        qCtx.strokeStyle = `rgba(${ring === 0 ? cfg.secRgb : cfg.accentRgb}, 0.32)`;
        qCtx.lineWidth = 1.25;
        qCtx.beginPath();
        qCtx.ellipse(0, 0, R * (0.95 - ring * 0.14), R * (0.38 + ring * 0.12), 0, 0, Math.PI * 1.65);
        qCtx.stroke();
        qCtx.restore();
      }
      qCtx.restore();
    } else if (kind === 'chainsawman') {
      // Kinetic ripcord ring + sharp metallic hazard spark streaks
      qCtx.save();
      qCtx.translate(cx, cy);
      const R = unit * 0.28;
      qCtx.strokeStyle = `rgba(${cfg.accentRgb}, 0.34)`;
      qCtx.lineWidth = 2;
      qCtx.beginPath();
      qCtx.arc(0, 0, R * 0.55, 0, Math.PI * 2);
      qCtx.stroke();
      // Rotating saw teeth ticks around outer ring
      qCtx.rotate(tSec * 1.15);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        qCtx.strokeStyle = i % 4 === 0 ? `rgba(${cfg.secRgb}, 0.45)` : `rgba(${cfg.accentRgb}, 0.3)`;
        qCtx.lineWidth = 1.6;
        qCtx.beginPath();
        qCtx.moveTo(Math.cos(a) * R * 0.78, Math.sin(a) * R * 0.78);
        qCtx.lineTo(Math.cos(a + 0.08) * R * 1.05, Math.sin(a + 0.08) * R * 1.05);
        qCtx.stroke();
      }
      qCtx.restore();
    } else if (kind === 'jjk') {
      // Jujutsu Kaisen: Limitless (Lapse Blue + Reversal Red slowly orbiting a dark Infinity core)
      const orbitR = unit * 0.22;
      const coreR = unit * 0.14;
      const angle = tSec * 0.65;
      const bx = cx + Math.cos(angle) * orbitR;
      const by = cy + Math.sin(angle) * orbitR * 0.55;
      const rx = cx - Math.cos(angle) * orbitR;
      const ry = cy - Math.sin(angle) * orbitR * 0.55;

      // Subtle infinity orbital track
      qCtx.strokeStyle = 'rgba(241, 240, 245, 0.14)';
      qCtx.lineWidth = 1;
      qCtx.beginPath();
      qCtx.ellipse(cx, cy, orbitR, orbitR * 0.55, 0, 0, Math.PI * 2);
      qCtx.stroke();

      // Lapse Blue orb
      const bg = qCtx.createRadialGradient(bx, by, 2, bx, by, coreR * 1.6);
      bg.addColorStop(0, `rgba(${cfg.accentRgb}, 0.55)`);
      bg.addColorStop(0.5, `rgba(${cfg.accentRgb}, 0.16)`);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = bg;
      qCtx.beginPath();
      qCtx.arc(bx, by, coreR * 1.6, 0, Math.PI * 2);
      qCtx.fill();

      // Reversal Red orb
      const rg = qCtx.createRadialGradient(rx, ry, 2, rx, ry, coreR * 1.6);
      rg.addColorStop(0, `rgba(${cfg.secRgb}, 0.55)`);
      rg.addColorStop(0.5, `rgba(${cfg.secRgb}, 0.16)`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      qCtx.fillStyle = rg;
      qCtx.beginPath();
      qCtx.arc(rx, ry, coreR * 1.6, 0, Math.PI * 2);
      qCtx.fill();

      // Center Void ring
      qCtx.strokeStyle = 'rgba(241, 240, 245, 0.32)';
      qCtx.lineWidth = 1.25;
      qCtx.beginPath();
      qCtx.arc(cx, cy, coreR * 0.68, 0, Math.PI * 2);
      qCtx.stroke();
    }

    qCtx.restore();
  }

  // Single unified lightweight animation loop (pauses cleanly when hidden or reduced motion)
  let animRafId = null;
  let lastFrameTs = 0;

  function renderLoop(ts) {
    animRafId = null;
    if (document.hidden || prefersReducedMotion) return;
    const safeTs = Number.isFinite(ts) ? ts : performance.now();
    const dt = lastFrameTs ? Math.min(0.05, Math.max(0.001, (safeTs - lastFrameTs) / 1000)) : 0.016;
    lastFrameTs = safeTs;

    drawAmbientFrame(dt);
    drawQuoteAnimation(safeTs * 0.001);

    animRafId = window.requestAnimationFrame(renderLoop);
  }

  function startAnimationLoop() {
    if (prefersReducedMotion) {
      drawAmbientFrame(0);
      drawQuoteAnimation(0);
      return;
    }
    if (!document.hidden && animRafId === null) {
      lastFrameTs = 0;
      animRafId = window.requestAnimationFrame(renderLoop);
    }
  }

  function stopAnimationLoop() {
    if (animRafId !== null) {
      window.cancelAnimationFrame(animRafId);
      animRafId = null;
    }
  }

  // =========================================================================
  // 5. Theme Switcher (11 Themes, Popover + Quote Sync)
  // =========================================================================
  const themePopover = document.getElementById('theme-popover');
  const backdropPopover = document.getElementById('backdrop-popover');
  const themeTriggerBtn = document.getElementById('theme-trigger-btn');
  const controlsTriggerBtn = document.getElementById('controls-trigger-btn');
  const themePopoverClose = document.getElementById('theme-popover-close');
  const backdropPopoverClose = document.getElementById('backdrop-popover-close');
  const activeThemeLabel = document.getElementById('active-theme-label');
  const themeKicker = document.getElementById('theme-kicker');
  const themeQuote = document.getElementById('theme-quote');
  const themeAttribution = document.getElementById('theme-attribution');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const themeRowBtns = Array.from(document.querySelectorAll('.theme-row'));

  function togglePop(el) {
    if (!el) return;
    if (typeof el.togglePopover === 'function') {
      try { el.togglePopover(); } catch (_e) { /* ignore */ }
    } else {
      el.classList.toggle(':popover-open');
    }
  }
  function hidePop(el) {
    if (!el) return;
    if (typeof el.hidePopover === 'function') {
      try { if (el.matches(':popover-open')) el.hidePopover(); } catch (_e) { /* ignore */ }
    } else {
      el.classList.remove(':popover-open');
    }
  }

  if (themePopoverClose) themePopoverClose.addEventListener('click', () => hidePop(themePopover));
  if (backdropPopoverClose) backdropPopoverClose.addEventListener('click', () => hidePop(backdropPopover));
  if (themeTriggerBtn && typeof themePopover.showPopover !== 'function') {
    themeTriggerBtn.addEventListener('click', () => togglePop(themePopover));
  }
  if (controlsTriggerBtn && typeof backdropPopover.showPopover !== 'function') {
    controlsTriggerBtn.addEventListener('click', () => togglePop(backdropPopover));
  }

  function applyTheme(themeId, options = {}) {
    const { persist = true, notify = true, chime = true } = options;
    const nextId = THEMES[themeId] ? themeId : 'winter';
    currentTheme = nextId;
    const cfg = THEMES[nextId];

    document.documentElement.dataset.theme = nextId;
    if (themeColorMeta) themeColorMeta.setAttribute('content', cfg.themeColor);
    if (activeThemeLabel) activeThemeLabel.textContent = cfg.name;
    if (themeKicker) themeKicker.textContent = cfg.kicker;
    if (themeQuote) themeQuote.textContent = cfg.quote;
    if (themeAttribution) themeAttribution.textContent = cfg.attribution;

    themeRowBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === nextId));
    });

    if (persist) safeStorageSet(STORAGE_THEME_KEY, nextId);
    if (!videoPlaying) paintFallbackBackdrop();
    resizeQuoteCanvas();
    if (prefersReducedMotion) drawQuoteAnimation(0);
    if (chime) playTone(cfg.note, 0.018, 0.18);
    if (notify) showToast(`Theme: ${cfg.name}`, 1500);
  }

  themeRowBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.themeChoice;
      if (chosen && THEMES[chosen]) {
        applyTheme(chosen, { persist: true, notify: true, chime: true });
        hidePop(themePopover);
      }
    });
  });

  // =========================================================================
  // 6. Quiet Index Filtering, Search & Keyboard Shortcuts
  // =========================================================================
  const portalItems = Array.from(document.querySelectorAll('.quiet-item'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-link'));
  const searchInput = document.getElementById('portal-search');
  const searchClear = document.getElementById('portal-search-clear');
  const emptyState = document.getElementById('portal-empty-state');
  const emptyResetBtn = document.getElementById('portal-reset-filters');
  const filterStatusLive = document.getElementById('filter-status-live');

  let activeCategory = 'all';
  let searchQuery = '';

  portalItems.forEach((item) => {
    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      const note = parseFloat(item.dataset.note);
      if (Number.isFinite(note)) playTone(note, 0.011, 0.14);
    });
    item.addEventListener('click', () => {
      const name = item.dataset.name || 'app';
      const note = parseFloat(item.dataset.note) || 659.25;
      playTone(note * 1.2, 0.018, 0.16);
      showToast(`Opening ${name}…`, 1600);
    });
  });

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    let visible = 0;
    portalItems.forEach((item) => {
      const cats = (item.dataset.categories || '').split(/\s+/).filter(Boolean);
      const okCat = activeCategory === 'all' || cats.includes(activeCategory);
      const hay = `${item.dataset.name || ''} ${item.dataset.keywords || ''}`.toLowerCase();
      const okQ = !q || hay.includes(q);
      const show = okCat && okQ;
      item.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    if (emptyState) emptyState.classList.toggle('is-hidden', visible > 0);
    if (searchClear) searchClear.classList.toggle('is-hidden', q.length === 0);
    if (filterStatusLive) filterStatusLive.textContent = `Showing ${visible} of ${portalItems.length} apps`;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      filterButtons.forEach((o) => o.setAttribute('aria-pressed', String(o === btn)));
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
        if (searchInput.value) { searchInput.value = ''; searchQuery = ''; applyFilters(); }
        else searchInput.blur();
      } else if (e.key === 'Enter') {
        const first = portalItems.find((el) => !el.classList.contains('is-hidden'));
        if (first) { e.preventDefault(); launchPortal(first); }
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) { searchInput.value = ''; searchQuery = ''; applyFilters(); searchInput.focus(); }
    });
  }
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
      applyFilters();
    });
  }

  const SHORTCUT_MAP = {
    '1': 'portal-1', '2': 'portal-2', '3': 'portal-3', '4': 'portal-4',
    '5': 'portal-5', '6': 'portal-6', '7': 'portal-7', '8': 'portal-8',
    '9': 'portal-9', '0': 'portal-10', '-': 'portal-11', '=': 'portal-12',
    '[': 'portal-13',
  };

  function launchPortal(el) {
    if (!el || !isSafeHttpsUrl(el.href)) return;
    const name = el.dataset.name || 'app';
    el.classList.add('is-highlighted');
    playTone((parseFloat(el.dataset.note) || 659.25) * 1.2, 0.02, 0.18);
    const popup = window.open(el.href, '_blank', 'noopener,noreferrer');
    showToast(popup ? `Opening ${name}…` : `Pop-up blocked — click "${name}"`, 2200);
    window.setTimeout(() => el.classList.remove('is-highlighted'), 450);
  }

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isTextInputElement(e.target)) return;

    if (e.key === '/') {
      if (searchInput) { e.preventDefault(); searchInput.focus(); }
      return;
    }
    const key = e.key.toLowerCase();
    if (key === 't') {
      e.preventDefault();
      togglePop(themePopover);
      return;
    }
    if (Object.prototype.hasOwnProperty.call(SHORTCUT_MAP, key)) {
      e.preventDefault();
      launchPortal(document.getElementById(SHORTCUT_MAP[key]));
    }
  });

  // =========================================================================
  // 7. Lifecycle & Width-Only Resize (Zero Mobile URL-Bar Scroll Jitter)
  // =========================================================================
  let started = false;
  function init() {
    if (started) return;
    started = true;
    paintFallbackBackdrop();
    resizeAmbientCanvas();
    seedAmbientParticles();
    resizeQuoteCanvas();
    applyTheme(currentTheme, { persist: false, notify: false, chime: false });
    startAnimationLoop();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimationLoop();
      if (bgVideo && !bgVideo.paused) bgVideo.pause();
    } else {
      if (bgVideo && videoPlaying && !prefersReducedMotion) bgVideo.play().catch(() => {});
      startAnimationLoop();
    }
  });

  if (motionQuery && typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopAnimationLoop();
        if (bgVideo && !bgVideo.paused) bgVideo.pause();
        drawAmbientFrame(0);
        drawQuoteAnimation(0);
      } else {
        if (bgVideo && videoPlaying) bgVideo.play().catch(() => {});
        startAnimationLoop();
      }
    });
  }

  let lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;

  window.addEventListener('orientationchange', () => {
    window.setTimeout(() => {
      updateStableVh(true);
      lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;
      paintFallbackBackdrop();
      resizeAmbientCanvas();
      seedAmbientParticles();
      resizeQuoteCanvas();
    }, 220);
  }, { passive: true });

  window.addEventListener('resize', () => {
    const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    // Strictly ignore mobile height-only resizes caused by scrolling / URL bar hide-show
    if (Math.abs(curWidth - lastResizeWidth) <= 1) return;
    lastResizeWidth = curWidth;
    updateStableVh(false);
    paintFallbackBackdrop();
    resizeAmbientCanvas();
    seedAmbientParticles();
    resizeQuoteCanvas();
  }, { passive: true });

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
