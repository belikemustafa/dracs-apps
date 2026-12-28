(function () {
  'use strict';

  const STORAGE_THEME_KEY = 'dracs_apps_theme_v1';
  const STORAGE_BLUR_KEY = 'dracs_apps_bg_blur_v1';
  const STORAGE_SOUND_KEY = 'dracs_apps_sound_enabled_v1';
  const STORAGE_QUOTE_IDX_KEY = 'dracs_apps_quote_idx_v1';
  const ALLOWED_VIDEO_MIMES = new Set(['video/mp4', 'video/webm', 'video/ogg']);
  const MAX_CUSTOM_VIDEO_BYTES = 250 * 1024 * 1024;

  const THEMES = {
    winter: {
      name: 'Winter',
      kicker: 'Winter · Season',
      quotes: [
        {
          text: '\u201CIn the midst of winter, I found there was, within me, an invincible summer.\u201D',
          attribution: '\u2014 Albert Camus',
        },
        {
          text: '\u201CWhat good is the warmth of summer, without the cold of winter to give it sweetness.\u201D',
          attribution: '\u2014 John Steinbeck',
        },
        {
          text: '\u201CTo appreciate the beauty of a snowflake it is necessary to stand out in the cold.\u201D',
          attribution: '\u2014 Aristotle',
        },
        {
          text: '\u201CWinter is not a season, it\u2019s a celebration.\u201D',
          attribution: '\u2014 Anamika Mishra',
        },
        {
          text: '\u201CKindness is like snow \u2014 it beautifies everything it covers.\u201D',
          attribution: '\u2014 Kahlil Gibran',
        },
      ],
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
      quotes: [
        {
          text: '\u201CNo winter lasts forever; no spring skips its turn.\u201D',
          attribution: '\u2014 Hal Borland',
        },
        {
          text: '\u201CYou can cut all the flowers, but you cannot keep spring from coming.\u201D',
          attribution: '\u2014 Pablo Neruda',
        },
        {
          text: '\u201CThe earth laughs in flowers.\u201D',
          attribution: '\u2014 Ralph Waldo Emerson',
        },
        {
          text: '\u201CIn the spring, at the end of the day, you should smell like dirt.\u201D',
          attribution: '\u2014 Margaret Atwood',
        },
        {
          text: '\u201CBlossom by blossom the spring begins.\u201D',
          attribution: '\u2014 Algernon Charles Swinburne',
        },
      ],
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
      quotes: [
        {
          text: '\u201CLive in the sunshine, swim the sea, drink the wild air.\u201D',
          attribution: '\u2014 Ralph Waldo Emerson',
        },
        {
          text: '\u201CAnd so with the sunshine and the great bursts of leaves growing on the trees, I had that familiar conviction that life was beginning over again with the summer.\u201D',
          attribution: '\u2014 F. Scott Fitzgerald',
        },
        {
          text: '\u201COne must maintain a little bit of summer, even in the middle of winter.\u201D',
          attribution: '\u2014 Henry David Thoreau',
        },
        {
          text: '\u201CDeep summer is when laziness finds respectability.\u201D',
          attribution: '\u2014 Sam Keen',
        },
        {
          text: '\u201CRest is not idleness, and to lie sometimes on the grass under trees on a summer\u2019s day is by no means a waste of time.\u201D',
          attribution: '\u2014 John Lubbock',
        },
      ],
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
      quotes: [
        {
          text: '\u201CAutumn is a second spring when every leaf is a flower.\u201D',
          attribution: '\u2014 Albert Camus',
        },
        {
          text: '\u201CEvery leaf speaks bliss to me, fluttering from the autumn tree.\u201D',
          attribution: '\u2014 Emily Bront\u00EB',
        },
        {
          text: '\u201CNotice that autumn is more the season of the soul than of nature.\u201D',
          attribution: '\u2014 Friedrich Nietzsche',
        },
        {
          text: '\u201CLife starts all over again when it gets crisp in the fall.\u201D',
          attribution: '\u2014 F. Scott Fitzgerald',
        },
        {
          text: '\u201CHow beautifully leaves grow old. How full of light and color are their last days.\u201D',
          attribution: '\u2014 John Burroughs',
        },
      ],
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
      quotes: [
        {
          text: '\u201CWe are made of star-stuff.\u201D',
          attribution: '\u2014 Carl Sagan',
        },
        {
          text: '\u201CSomewhere, something incredible is waiting to be known.\u201D',
          attribution: '\u2014 Carl Sagan',
        },
        {
          text: '\u201CLook up at the stars and not down at your feet.\u201D',
          attribution: '\u2014 Stephen Hawking',
        },
        {
          text: '\u201CThe cosmos is within us. We are a way for the universe to know itself.\u201D',
          attribution: '\u2014 Carl Sagan',
        },
        {
          text: '\u201CEvery atom in your body came from a star that exploded.\u201D',
          attribution: '\u2014 Lawrence M. Krauss',
        },
      ],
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
      quotes: [
        {
          text: '\u201CDo not go gentle into that good night. Rage, rage against the dying of the light.\u201D',
          attribution: '\u2014 Professor Brand · Interstellar',
        },
        {
          text: '\u201CMankind was born on Earth. It was never meant to die here.\u201D',
          attribution: '\u2014 Cooper · Interstellar',
        },
        {
          text: '\u201CLove is the one thing we\u2019re capable of perceiving that transcends dimensions of time and space.\u201D',
          attribution: '\u2014 Amelia Brand · Interstellar',
        },
        {
          text: '\u201CWe used to look up at the sky and wonder at our place in the stars. Now we just look down, and worry about our place in the dirt.\u201D',
          attribution: '\u2014 Cooper · Interstellar',
        },
        {
          text: '\u201CMurphy\u2019s law doesn\u2019t mean that something bad will happen. It means that whatever can happen, will happen.\u201D',
          attribution: '\u2014 Cooper · Interstellar',
        },
        {
          text: '\u201CWe\u2019ve always defined ourselves by the ability to overcome the impossible.\u201D',
          attribution: '\u2014 Cooper · Interstellar',
        },
      ],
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
      quotes: [
        {
          text: '\u201CStruggle, endure, contend. For that alone is the sword of one who defies death.\u201D',
          attribution: '\u2014 Skull Knight · Berserk',
        },
        {
          text: '\u201CHate is a place where a man who can\u2019t stand sadness goes.\u201D',
          attribution: '\u2014 Godo · Berserk',
        },
        {
          text: '\u201CIf you\u2019re always worried about crushing the ants beneath you, you won\u2019t be able to walk.\u201D',
          attribution: '\u2014 Guts · Berserk',
        },
        {
          text: '\u201CDreams breathe life into men and can cage them in suffering.\u201D',
          attribution: '\u2014 Griffith · Berserk',
        },
        {
          text: '\u201CIn this world, is the destiny of mankind controlled by some transcendental entity or law?\u201D',
          attribution: '\u2014 Void · Berserk',
        },
        {
          text: '\u201CEven if you force back what was lost, it still won\u2019t be the way it was.\u201D',
          attribution: '\u2014 Guts · Berserk',
        },
      ],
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
      quotes: [
        {
          text: '\u201CInherited will, the swelling of the changing times, and the dreams of people \u2014 these are things that cannot be stopped.\u201D',
          attribution: '\u2014 Gol D. Roger · One Piece',
        },
        {
          text: '\u201CA man\u2019s dream will never die!\u201D',
          attribution: '\u2014 Marshall D. Teach · One Piece',
        },
        {
          text: '\u201CWhen do you think people die? When they are forgotten.\u201D',
          attribution: '\u2014 Dr. Hiriluk · One Piece',
        },
        {
          text: '\u201CI don\u2019t want to conquer anything. The person with the most freedom in this whole ocean is the Pirate King.\u201D',
          attribution: '\u2014 Monkey D. Luffy · One Piece',
        },
        {
          text: '\u201CScars on the back are a swordsman\u2019s shame.\u201D',
          attribution: '\u2014 Roronoa Zoro · One Piece',
        },
        {
          text: '\u201CNo matter how deep the night, it always turns to day eventually.\u201D',
          attribution: '\u2014 Brook · One Piece',
        },
      ],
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
      quotes: [
        {
          text: '\u201CHard work is worthless for those that don\u2019t believe in themselves.\u201D',
          attribution: '\u2014 Naruto Uzumaki · Naruto',
        },
        {
          text: '\u201CIn the ninja world, those who break the rules are scum, but those who abandon their friends are worse than scum.\u201D',
          attribution: '\u2014 Kakashi Hatake · Naruto',
        },
        {
          text: '\u201CWake up to reality! Nothing ever goes as planned in this accursed world.\u201D',
          attribution: '\u2014 Madara Uchiha · Naruto',
        },
        {
          text: '\u201CPeople live their lives bound by what they accept as correct and true. That\u2019s how they define reality.\u201D',
          attribution: '\u2014 Itachi Uchiha · Naruto',
        },
        {
          text: '\u201CWhen a person has something important they want to protect, that\u2019s when they can become truly strong.\u201D',
          attribution: '\u2014 Haku · Naruto',
        },
        {
          text: '\u201CRejection is a part of any man\u2019s life. If you can\u2019t accept and move past rejection, you\u2019re not a real man.\u201D',
          attribution: '\u2014 Jiraiya · Naruto',
        },
      ],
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
      quotes: [
        {
          text: '\u201CShow me your dreams.\u201D',
          attribution: '\u2014 Pochita · Chainsaw Man',
        },
        {
          text: '\u201CA corpse is talking.\u201D',
          attribution: '\u2014 Makima · Chainsaw Man',
        },
        {
          text: '\u201CThe devil hunters that devils fear the most are the ones with a few screws loose.\u201D',
          attribution: '\u2014 Kishibe · Chainsaw Man',
        },
        {
          text: '\u201CEverybody\u2019s after my Chainsaw heart! What about Denji\u2019s heart?!\u201D',
          attribution: '\u2014 Denji · Chainsaw Man',
        },
        {
          text: '\u201CEasy revenge!\u201D',
          attribution: '\u2014 Himeno · Chainsaw Man',
        },
      ],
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
      quotes: [
        {
          text: '\u201CThroughout Heaven and Earth, I alone am the honored one.\u201D',
          attribution: '\u2014 Satoru Gojo · Jujutsu Kaisen',
        },
        {
          text: '\u201CStand proud. You are strong.\u201D',
          attribution: '\u2014 Ryomen Sukuna · Jujutsu Kaisen',
        },
        {
          text: '\u201CLove is the most twisted curse of all.\u201D',
          attribution: '\u2014 Satoru Gojo · Jujutsu Kaisen',
        },
        {
          text: '\u201CDying to win and risking death to win are completely different things.\u201D',
          attribution: '\u2014 Satoru Gojo · Jujutsu Kaisen',
        },
        {
          text: '\u201CAre you the strongest because you\u2019re Satoru Gojo? Or are you Satoru Gojo because you\u2019re the strongest?\u201D',
          attribution: '\u2014 Suguru Geto · Jujutsu Kaisen',
        },
        {
          text: '\u201CThe sound of the Gion Shoja bells echoes the impermanence of all things.\u201D',
          attribution: '\u2014 Aoi Todo · Jujutsu Kaisen',
        },
      ],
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

  function isValidTheme(id) {
    return typeof id === 'string' && Object.prototype.hasOwnProperty.call(THEMES, id);
  }
  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_e) { return null; }
  }
  function safeStorageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_e) { /* ignore */ }
  }
  function loadQuoteIndexMap() {
    const clean = Object.create(null);
    const raw = safeStorageGet(STORAGE_QUOTE_IDX_KEY);
    if (!raw || raw.length > 2048) return clean;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return clean;
      for (const key of Object.keys(THEMES)) {
        if (Object.prototype.hasOwnProperty.call(parsed, key)) {
          const idx = parsed[key];
          const max = THEMES[key].quotes.length;
          if (Number.isInteger(idx) && idx >= 0 && idx < max) {
            clean[key] = idx;
          }
        }
      }
      return clean;
    } catch (_e) {
      return clean;
    }
  }
  function saveQuoteIndexMap(map) {
    const out = {};
    for (const key of Object.keys(THEMES)) {
      if (Number.isInteger(map[key])) out[key] = map[key];
    }
    try { safeStorageSet(STORAGE_QUOTE_IDX_KEY, JSON.stringify(out)); } catch (_e) { /* ignore */ }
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

  // Stable viewport height guard (width-locked on touch so mobile URL bar never causes jumps)
  let lastStableWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  function updateStableVh(force) {
    const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    if (!force && isCoarseTouch && Math.abs(curWidth - lastStableWidth) <= 1) return;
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

  let currentTheme = isValidTheme(document.documentElement.dataset.theme)
    ? document.documentElement.dataset.theme
    : 'winter';

  let customVideoUrl = null;
  let customVideoLoadToken = 0;
  let videoPlaying = false;

  function updateBlur(val, persist = false) {
    const num = parseFloat(val);
    const clamped = !Number.isFinite(num) ? 4 : Math.max(0, Math.min(20, num));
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
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
        customVideoUrl = null;
        bgVideo.removeAttribute('src');
        bgVideo.load();
        showToast('Could not play custom video — restored default', 2200);
        return;
      }
      videoPlaying = false;
      bgVideo.classList.remove('is-playing');
      paintFallbackBackdrop();
      if (backdropStatus) backdropStatus.textContent = 'Live Atmosphere';
    });
    if (bgVideo.readyState >= 2) ensureVideoPlays();
  }

  async function hasValidVideoSignature(file, mime) {
    try {
      const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
      if (header.length < 8) return false;
      if (mime === 'video/mp4') {
        // ISO Base Media File Format: bytes 4..7 === 'ftyp'
        return header[4] === 0x66 && header[5] === 0x74 && header[6] === 0x79 && header[7] === 0x70;
      }
      if (mime === 'video/webm') {
        // EBML header: 1A 45 DF A3
        return header[0] === 0x1a && header[1] === 0x45 && header[2] === 0xdf && header[3] === 0xa3;
      }
      if (mime === 'video/ogg') {
        // Ogg capture pattern: 'OggS'
        return header[0] === 0x4f && header[1] === 0x67 && header[2] === 0x67 && header[3] === 0x53;
      }
      return false;
    } catch (_e) {
      return false;
    }
  }

  async function loadCustomVideo(file) {
    if (!file || !bgVideo || !(file instanceof Blob)) return;
    const mime = (file.type || '').toLowerCase();
    if (!ALLOWED_VIDEO_MIMES.has(mime)) {
      showToast('Use .mp4, .webm, or .ogg video', 2200);
      return;
    }
    if (!Number.isFinite(file.size) || file.size <= 0 || file.size > MAX_CUSTOM_VIDEO_BYTES) {
      showToast(file.size <= 0 ? 'Video file is empty' : 'Video exceeds 250 MB limit', 2200);
      return;
    }
    const token = ++customVideoLoadToken;
    const signatureOk = await hasValidVideoSignature(file, mime);
    if (token !== customVideoLoadToken) return;
    if (!signatureOk) {
      showToast('Invalid or unsupported video file', 2200);
      return;
    }
    let nextUrl = null;
    try {
      nextUrl = URL.createObjectURL(file);
      if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
      customVideoUrl = nextUrl;
      bgVideo.src = customVideoUrl;
      bgVideo.load();
      ensureVideoPlays();
      showToast('Custom background video loaded', 1900);
    } catch (_e) {
      if (nextUrl && nextUrl !== customVideoUrl) URL.revokeObjectURL(nextUrl);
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

  function hasDraggedFiles(e) {
    return Boolean(e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files'));
  }

  let dragDepth = 0;
  function resetDropOverlay() {
    dragDepth = 0;
    if (videoDropOverlay) {
      videoDropOverlay.classList.remove('is-visible');
      videoDropOverlay.setAttribute('aria-hidden', 'true');
    }
  }

  window.addEventListener('dragenter', (e) => {
    if (hasDraggedFiles(e)) {
      dragDepth++;
      if (videoDropOverlay) {
        videoDropOverlay.classList.add('is-visible');
        videoDropOverlay.setAttribute('aria-hidden', 'false');
      }
    }
  });
  window.addEventListener('dragover', (e) => {
    if (hasDraggedFiles(e)) {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    }
  });
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) resetDropOverlay();
  });
  window.addEventListener('dragend', resetDropOverlay);
  window.addEventListener('blur', resetDropOverlay);
  window.addEventListener('drop', (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    resetDropOverlay();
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
    const count = isCoarseTouch ? 26 : 42;
    for (let i = 0; i < count; i++) {
      ambParticles.push({
        x: Math.random() * ambW,
        y: Math.random() * ambH,
        r: 0.9 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 16,
        vy: 14 + Math.random() * 26,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 1.5,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.36,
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
  // 4. Cinematic Multi-Layered Behind-Quote Canvas Animations (11 Themes)
  // =========================================================================
  const quoteCanvas = document.getElementById('quote-anim-canvas');
  const qCtx = quoteCanvas ? quoteCanvas.getContext('2d') : null;
  let qW = 1, qH = 1;

  // Stateful physics pools for rich particle/fluid motion across all 11 themes
  const qPools = {
    seeded: false,
    snowflakes: [],
    petals: [],
    fireflies: [],
    mapleLeaves: [],
    stars: [],
    diskStreaks: [],
    embers: [],
    sparks: [],
    seaSpray: [],
    konohaLeaves: [],
    voidWisps: [],
  };

  function seedQuotePools() {
    qPools.seeded = true;

    // Winter: 24 multi-depth dendritic snowflakes
    qPools.snowflakes = Array.from({ length: 24 }, (_, i) => {
      const depth = 0.35 + (i % 3) * 0.32 + Math.random() * 0.15;
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        size: (4.5 + Math.random() * 10) * depth,
        speedY: (0.045 + Math.random() * 0.065) * depth,
        driftX: (Math.random() - 0.35) * 0.03,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Spring: 28 curved sakura petals
    qPools.petals = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 4.5 + Math.random() * 6.5,
      speedX: -(0.04 + Math.random() * 0.08),
      speedY: 0.03 + Math.random() * 0.055,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 1.4,
      tumble: Math.random() * Math.PI * 2,
      vtumble: 1.1 + Math.random() * 1.8,
      tint: i % 3 === 0 ? '255, 228, 234' : i % 3 === 1 ? '242, 168, 180' : '229, 140, 152',
    }));

    // Summer: 26 coastal fireflies / warm light motes
    qPools.fireflies = Array.from({ length: 26 }, () => ({
      x: 0.25 + Math.random() * 0.75,
      y: 0.15 + Math.random() * 0.8,
      r: 1.4 + Math.random() * 2.8,
      speedY: -(0.015 + Math.random() * 0.032),
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 1.2 + Math.random() * 2.2,
    }));

    // Autumn: 22 serrated 5-lobed maple leaves
    const autumnPalette = [
      '214, 86, 42',
      '235, 134, 52',
      '184, 48, 34',
      '242, 178, 88',
    ];
    qPools.mapleLeaves = Array.from({ length: 22 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 7 + Math.random() * 9.5,
      speedX: 0.055 + Math.random() * 0.085,
      speedY: 0.025 + Math.random() * 0.055,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 1.6,
      flip: Math.random() * Math.PI * 2,
      vflip: 1.0 + Math.random() * 2.1,
      rgb: autumnPalette[i % autumnPalette.length],
    }));

    // Supernova & Interstellar & JJK deep-field stars
    qPools.stars = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.65,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 2.4,
      warm: i % 4 === 0,
    }));

    // Interstellar: 42 Keplerian plasma streaks orbiting Gargantua
    qPools.diskStreaks = Array.from({ length: 42 }, (_, i) => {
      const orbit = 1.38 + (i / 42) * 1.65 + (Math.random() - 0.5) * 0.08;
      return {
        orbit,
        angle: Math.random() * Math.PI * 2,
        speed: (0.72 / Math.pow(orbit, 1.15)) * (0.85 + Math.random() * 0.3),
        arcLen: 0.16 + Math.random() * 0.32,
        width: 0.8 + Math.random() * 2.1,
        yOffset: (Math.random() - 0.5) * 0.06,
      };
    });

    // Berserk: 36 incandescent eclipse cinders & ash
    qPools.embers = Array.from({ length: 36 }, (_, i) => ({
      x: 0.25 + Math.random() * 0.75,
      y: Math.random(),
      size: 1.1 + Math.random() * 2.8,
      speedY: -(0.065 + Math.random() * 0.14),
      driftX: (Math.random() - 0.4) * 0.06,
      phase: Math.random() * Math.PI * 2,
      hot: i % 3 !== 0,
    }));

    // Chainsaw Man: 44 ballistic grinding sparks
    qPools.sparks = Array.from({ length: 44 }, () => resetSpark({}));

    // One Piece: 24 sea-spray golden glints
    qPools.seaSpray = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: 0.52 + Math.random() * 0.45,
      r: 0.9 + Math.random() * 2.0,
      vx: -(0.03 + Math.random() * 0.06),
      vy: -(0.018 + Math.random() * 0.038),
      life: Math.random(),
    }));

    // Naruto: 12 Konoha wind leaves
    qPools.konohaLeaves = Array.from({ length: 12 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 5.5 + Math.random() * 5,
      speedX: -(0.08 + Math.random() * 0.1),
      speedY: (Math.random() - 0.5) * 0.04,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 2.4,
      phase: Math.random() * Math.PI * 2,
    }));

    // JJK: 28 cursed-energy wisps drifting around Limitless
    qPools.voidWisps = Array.from({ length: 28 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.18 + Math.random() * 0.72,
      speed: (0.22 + Math.random() * 0.45) * (i % 2 ? 1 : -1),
      size: 1.4 + Math.random() * 2.6,
      kind: i % 3, // 0 blue, 1 red, 2 purple/white
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resetSpark(s) {
    // Emit along the diagonal chainsaw blade edge
    const edgeT = Math.random();
    s.edgeT = edgeT;
    s.x = 0.52 + edgeT * 0.36;
    s.y = 0.72 - edgeT * 0.46;
    const angle = Math.PI * (0.65 + Math.random() * 0.58); // spray down-left & out
    const spd = 0.22 + Math.random() * 0.55;
    s.vx = Math.cos(angle) * spd;
    s.vy = Math.sin(angle) * spd - 0.12;
    s.life = 0.35 + Math.random() * 0.75;
    s.age = Math.random() * s.life;
    s.hot = Math.random() > 0.28;
    return s;
  }

  function resizeQuoteCanvas() {
    if (!quoteCanvas || !qCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = quoteCanvas.getBoundingClientRect();
    qW = Math.max(1, rect.width || 600);
    qH = Math.max(1, rect.height || 240);
    quoteCanvas.width = Math.floor(qW * dpr);
    quoteCanvas.height = Math.floor(qH * dpr);
    qCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!qPools.seeded) seedQuotePools();
  }

  // Helper: Draw a detailed 6-branch dendritic snowflake
  function drawSnowflake(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = `rgba(222, 245, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = Math.max(0.7, r * 0.085);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(-r * 0.26, -r * 0.68);
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(r * 0.26, -r * 0.68);
      ctx.moveTo(0, -r * 0.74);
      ctx.lineTo(-r * 0.18, -r * 0.88);
      ctx.moveTo(0, -r * 0.74);
      ctx.lineTo(r * 0.18, -r * 0.88);
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.8, r * 0.12), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Helper: Draw a 5-lobed autumn maple leaf
  function drawMapleLeaf(ctx, x, y, s, rot, scaleY, rgb, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, Math.max(0.28, scaleY));
    ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.24, -s * 0.36);
    ctx.lineTo(s * 0.88, -s * 0.44);
    ctx.lineTo(s * 0.46, -s * 0.02);
    ctx.lineTo(s * 0.78, s * 0.36);
    ctx.lineTo(s * 0.22, s * 0.28);
    ctx.lineTo(0, s * 0.65);
    ctx.lineTo(-s * 0.22, s * 0.28);
    ctx.lineTo(-s * 0.78, s * 0.36);
    ctx.lineTo(-s * 0.46, -s * 0.02);
    ctx.lineTo(-s * 0.88, -s * 0.44);
    ctx.lineTo(-s * 0.24, -s * 0.36);
    ctx.closePath();
    ctx.fill();
    // Subtle sunlit rim
    ctx.strokeStyle = `rgba(255, 224, 178, ${(alpha * 0.45).toFixed(3)})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  // Helper: Draw a 5-petal sakura blossom cluster
  function drawSakuraBlossom(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    for (let p = 0; p < 5; p++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.fillStyle = `rgba(252, 212, 220, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * 0.45, -r * 0.45, -r * 0.32, -r * 1.05, 0, -r * 0.82);
      ctx.bezierCurveTo(r * 0.32, -r * 1.05, r * 0.45, -r * 0.45, 0, 0);
      ctx.fill();
    }
    ctx.fillStyle = `rgba(255, 232, 175, ${(alpha * 0.95).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawQuoteAnimation(tSec, dt) {
    if (!qCtx) return;
    if (!qPools.seeded) seedQuotePools();
    const stepDt = Number.isFinite(dt) ? dt : 0.016;
    qCtx.clearRect(0, 0, qW, qH);

    const cfg = THEMES[currentTheme] || THEMES.winter;
    const kind = cfg.quoteAnim;
    const wide = qW > 640;
    const cx = qW * (wide ? 0.74 : 0.68);
    const cy = qH * 0.49;
    const unit = Math.min(qW, qH);

    qCtx.save();

    // -----------------------------------------------------------------------
    // 1. WINTER — Multi-curtain Aurora Borealis + 3-depth Dendritic Snowfall
    // -----------------------------------------------------------------------
    if (kind === 'winter') {
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      const curtains = [
        { yBase: qH * 0.28, amp: qH * 0.13, freq: 0.0052, speed: 0.42, h: qH * 0.56, rgbTop: '94, 234, 212', rgbMid: '125, 211, 252', alpha: 0.14 },
        { yBase: qH * 0.36, amp: qH * 0.11, freq: 0.0074, speed: -0.34, h: qH * 0.48, rgbTop: '142, 202, 230', rgbMid: '167, 139, 250', alpha: 0.11 },
      ];
      const colStep = wide ? 12 : 16;
      for (let c = 0; c < curtains.length; c++) {
        const cur = curtains[c];
        for (let x = 0; x <= qW; x += colStep) {
          const normX = x / qW;
          const env = Math.sin(normX * Math.PI) * (0.42 + 0.58 * normX);
          const wave = Math.sin(x * cur.freq + tSec * cur.speed + c * 1.7) * cur.amp
                     + Math.cos(x * cur.freq * 1.9 - tSec * 0.28) * (cur.amp * 0.38);
          const shimmer = 0.55 + 0.45 * Math.sin(x * 0.032 - tSec * 1.35 + c * 2.1);
          const topY = cur.yBase + wave - cur.h * 0.35;
          const botY = topY + cur.h * (0.75 + 0.3 * shimmer);
          const grad = qCtx.createLinearGradient(0, topY, 0, botY);
          const a = cur.alpha * env * shimmer;
          grad.addColorStop(0, `rgba(${cur.rgbTop}, 0)`);
          grad.addColorStop(0.28, `rgba(${cur.rgbTop}, ${(a * 1.1).toFixed(3)})`);
          grad.addColorStop(0.68, `rgba(${cur.rgbMid}, ${(a * 0.65).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${cur.rgbMid}, 0)`);
          qCtx.fillStyle = grad;
          qCtx.fillRect(x, topY, colStep + 2, botY - topY);
        }
      }
      qCtx.restore();

      // Luminous frost star crystal softly turning in the background right
      drawSnowflake(qCtx, cx, cy, unit * 0.36, tSec * 0.07, 0.22);
      drawSnowflake(qCtx, cx, cy, unit * 0.2, -tSec * 0.11, 0.16);

      // 3-depth parallax dendritic snowflakes
      for (let i = 0; i < qPools.snowflakes.length; i++) {
        const f = qPools.snowflakes[i];
        f.y += f.speedY * stepDt;
        f.x += (f.driftX + Math.sin(tSec * 0.9 + f.phase) * 0.015) * stepDt;
        f.rot += f.vrot * stepDt;
        if (f.y > 1.12) { f.y = -0.12; f.x = Math.random(); }
        if (f.x > 1.08) f.x = -0.08;
        if (f.x < -0.08) f.x = 1.08;
        const alpha = (0.18 + 0.34 * f.depth) * (0.7 + 0.3 * Math.sin(tSec * 2 + f.phase));
        drawSnowflake(qCtx, f.x * qW, f.y * qH, f.size, f.rot, alpha);
      }
    }

    // -----------------------------------------------------------------------
    // 2. SPRING — Moonlit Sakura Bough, Breathing Blossoms & Sweeping Petals
    // -----------------------------------------------------------------------
    else if (kind === 'spring') {
      // Soft rose-tinted spring moon glow
      const moonX = qW * (wide ? 0.82 : 0.78);
      const moonY = qH * 0.32;
      const moonR = unit * 0.24;
      const mg = qCtx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 2.8);
      mg.addColorStop(0, 'rgba(255, 232, 238, 0.28)');
      mg.addColorStop(0.35, 'rgba(229, 152, 155, 0.12)');
      mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = mg;
      qCtx.beginPath();
      qCtx.arc(moonX, moonY, moonR * 2.8, 0, Math.PI * 2);
      qCtx.fill();

      // Gently swaying dark calligraphic sakura bough from right edge
      const sway = Math.sin(tSec * 0.75) * unit * 0.025;
      qCtx.save();
      qCtx.strokeStyle = 'rgba(28, 16, 22, 0.72)';
      qCtx.lineCap = 'round';
      qCtx.lineWidth = Math.max(2.5, unit * 0.022);
      qCtx.beginPath();
      qCtx.moveTo(qW * 1.04, qH * 0.16);
      qCtx.bezierCurveTo(qW * 0.86, qH * 0.22 + sway, qW * 0.72, qH * 0.36 + sway * 1.3, qW * 0.54, qH * 0.29 + sway * 1.6);
      qCtx.stroke();

      // Secondary twigs
      qCtx.lineWidth = Math.max(1.5, unit * 0.012);
      qCtx.beginPath();
      qCtx.moveTo(qW * 0.84, qH * 0.23 + sway * 0.7);
      qCtx.quadraticCurveTo(qW * 0.78, qH * 0.44 + sway, qW * 0.68, qH * 0.56 + sway * 1.4);
      qCtx.moveTo(qW * 0.69, qH * 0.31 + sway * 1.2);
      qCtx.quadraticCurveTo(qW * 0.64, qH * 0.18 + sway, qW * 0.58, qH * 0.12 + sway * 1.3);
      qCtx.stroke();

      // Highlight rim along branch
      qCtx.strokeStyle = 'rgba(248, 215, 218, 0.18)';
      qCtx.lineWidth = 1;
      qCtx.beginPath();
      qCtx.moveTo(qW * 1.04, qH * 0.155);
      qCtx.bezierCurveTo(qW * 0.86, qH * 0.215 + sway, qW * 0.72, qH * 0.355 + sway * 1.3, qW * 0.54, qH * 0.285 + sway * 1.6);
      qCtx.stroke();

      // Clustered sakura blossoms anchored to branch
      const clusters = [
        [0.92, 0.19, 10], [0.85, 0.24, 12], [0.78, 0.31, 9.5], [0.71, 0.32, 11],
        [0.62, 0.30, 10], [0.55, 0.29, 8.5], [0.75, 0.44, 10], [0.69, 0.54, 9],
        [0.64, 0.19, 8.5], [0.59, 0.13, 7.5],
      ];
      for (let b = 0; b < clusters.length; b++) {
        const [bx, by, br] = clusters[b];
        const localSway = sway * (1.8 - bx);
        const pulse = 0.88 + 0.12 * Math.sin(tSec * 1.2 + b);
        drawSakuraBlossom(qCtx, qW * bx, qH * by + localSway, br * pulse, tSec * 0.12 + b, 0.46);
      }
      qCtx.restore();

      // 28 sweeping 3D-tumbling curved petals
      for (let i = 0; i < qPools.petals.length; i++) {
        const p = qPools.petals[i];
        p.x += (p.speedX - Math.sin(tSec * 0.8 + p.tumble) * 0.018) * stepDt;
        p.y += (p.speedY + Math.cos(tSec * 1.1 + p.tumble) * 0.015) * stepDt;
        p.rot += p.vrot * stepDt;
        p.tumble += p.vtumble * stepDt;
        if (p.x < -0.08 || p.y > 1.1) {
          p.x = 0.65 + Math.random() * 0.45;
          p.y = -0.06 + Math.random() * 0.42;
        }
        const scaleY = 0.28 + 0.72 * Math.abs(Math.sin(p.tumble));
        const px = p.x * qW;
        const py = p.y * qH;
        const edgeFade = Math.min(1, px / (qW * 0.22));
        qCtx.save();
        qCtx.translate(px, py);
        qCtx.rotate(p.rot);
        qCtx.scale(1, scaleY);
        qCtx.fillStyle = `rgba(${p.tint}, ${(0.52 * edgeFade).toFixed(3)})`;
        qCtx.beginPath();
        qCtx.moveTo(0, -p.size);
        qCtx.bezierCurveTo(p.size * 0.75, -p.size * 0.6, p.size * 0.6, p.size * 0.7, 0, p.size * 0.85);
        qCtx.bezierCurveTo(-p.size * 0.6, p.size * 0.7, -p.size * 0.75, -p.size * 0.6, 0, -p.size);
        qCtx.fill();
        qCtx.restore();
      }
    }

    // -----------------------------------------------------------------------
    // 3. SUMMER — Golden-Hour Sun, Diagonal God-Rays, Caustics & Fireflies
    // -----------------------------------------------------------------------
    else if (kind === 'summer') {
      const sunX = qW * (wide ? 0.78 : 0.74);
      const sunY = qH * 0.42;
      const sunR = unit * 0.22;

      // Warm layered sun glow
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      const sg = qCtx.createRadialGradient(sunX, sunY, sunR * 0.1, sunX, sunY, sunR * 3.4);
      sg.addColorStop(0, 'rgba(255, 236, 178, 0.48)');
      sg.addColorStop(0.24, 'rgba(224, 159, 62, 0.24)');
      sg.addColorStop(0.62, 'rgba(210, 118, 38, 0.07)');
      sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = sg;
      qCtx.beginPath();
      qCtx.arc(sunX, sunY, sunR * 3.4, 0, Math.PI * 2);
      qCtx.fill();

      // 6 diagonal sweeping atmospheric sunbeams (god-rays)
      for (let r = 0; r < 6; r++) {
        const baseAngle = 2.05 + r * 0.22 + Math.sin(tSec * 0.26 + r * 1.3) * 0.04;
        const spread = 0.065 + (r % 2) * 0.03;
        const rayLen = Math.max(qW, qH) * 0.95;
        const rayAlpha = (0.045 + 0.035 * Math.sin(tSec * 0.7 + r * 1.9));
        const rg = qCtx.createLinearGradient(sunX, sunY, sunX + Math.cos(baseAngle) * rayLen, sunY + Math.sin(baseAngle) * rayLen);
        rg.addColorStop(0, `rgba(255, 226, 160, ${(rayAlpha * 1.5).toFixed(3)})`);
        rg.addColorStop(0.65, `rgba(224, 159, 62, ${(rayAlpha * 0.45).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(224, 159, 62, 0)');
        qCtx.fillStyle = rg;
        qCtx.beginPath();
        qCtx.moveTo(sunX, sunY);
        qCtx.lineTo(sunX + Math.cos(baseAngle - spread) * rayLen, sunY + Math.sin(baseAngle - spread) * rayLen);
        qCtx.lineTo(sunX + Math.cos(baseAngle + spread) * rayLen, sunY + Math.sin(baseAngle + spread) * rayLen);
        qCtx.closePath();
        qCtx.fill();
      }

      // Shimmering horizon sea-path caustic reflections
      const horizonY = qH * 0.68;
      for (let row = 0; row < 12; row++) {
        const p = row / 11;
        const y = horizonY + p * qH * 0.3;
        const halfW = sunR * (0.45 + p * 1.9);
        const shift = Math.sin(tSec * (1.4 + p * 1.2) + row * 1.7) * (10 + p * 18);
        const shimmer = 0.45 + 0.55 * Math.sin(tSec * 2.2 + row * 2.4);
        qCtx.strokeStyle = `rgba(252, 220, 148, ${(0.28 * (1 - p * 0.55) * shimmer).toFixed(3)})`;
        qCtx.lineWidth = 1.1 + p * 1.4;
        qCtx.beginPath();
        qCtx.moveTo(sunX - halfW + shift, y);
        qCtx.lineTo(sunX + halfW + shift, y);
        qCtx.stroke();
      }
      qCtx.restore();

      // Lazily rising warm fireflies
      for (let i = 0; i < qPools.fireflies.length; i++) {
        const f = qPools.fireflies[i];
        f.y += f.speedY * stepDt;
        f.x += Math.sin(tSec * 0.7 + f.phase) * 0.012 * stepDt;
        if (f.y < 0.04) { f.y = 0.96; f.x = 0.28 + Math.random() * 0.7; }
        const glow = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(tSec * f.pulseSpeed + f.phase));
        const fx = f.x * qW;
        const fy = f.y * qH;
        const fg = qCtx.createRadialGradient(fx, fy, 0.3, fx, fy, f.r * 3.8);
        fg.addColorStop(0, `rgba(255, 240, 185, ${(0.72 * glow).toFixed(3)})`);
        fg.addColorStop(1, 'rgba(224, 159, 62, 0)');
        qCtx.fillStyle = fg;
        qCtx.beginPath();
        qCtx.arc(fx, fy, f.r * 3.8, 0, Math.PI * 2);
        qCtx.fill();
      }
    }

    // -----------------------------------------------------------------------
    // 4. AUTUMN — Backlit Sunset Haze, Windstreams & 3D Maple Leaves
    // -----------------------------------------------------------------------
    else if (kind === 'autumn') {
      // Warm twilight copper glow on the right
      const ag = qCtx.createRadialGradient(cx, cy * 1.05, 8, cx, cy, unit * 1.05);
      ag.addColorStop(0, 'rgba(218, 108, 48, 0.24)');
      ag.addColorStop(0.5, 'rgba(165, 58, 32, 0.1)');
      ag.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = ag;
      qCtx.beginPath();
      qCtx.arc(cx, cy, unit * 1.05, 0, Math.PI * 2);
      qCtx.fill();

      // Layered curved autumn windstream ribbons
      for (let s = 0; s < 4; s++) {
        const baseY = qH * (0.24 + s * 0.17);
        const grad = qCtx.createLinearGradient(0, 0, qW, 0);
        grad.addColorStop(0, 'rgba(240, 184, 143, 0)');
        grad.addColorStop(0.35, `rgba(207, 103, 60, ${(0.12 + (s % 2) * 0.06).toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(240, 184, 143, ${(0.18 - s * 0.02).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(240, 184, 143, 0)');
        qCtx.strokeStyle = grad;
        qCtx.lineWidth = 1.2 + (s % 2) * 0.9;
        qCtx.beginPath();
        for (let x = 0; x <= qW; x += 20) {
          const y = baseY + Math.sin(x * 0.0075 - tSec * (0.95 + s * 0.18) + s * 1.5) * (16 + s * 3)
                  + Math.cos(x * 0.014 - tSec * 0.55) * 7;
          if (x === 0) qCtx.moveTo(x, y); else qCtx.lineTo(x, y);
        }
        qCtx.stroke();
      }

      // 22 serrated 5-lobed maple leaves tumbling with 3D pitch
      for (let i = 0; i < qPools.mapleLeaves.length; i++) {
        const l = qPools.mapleLeaves[i];
        l.x += (l.speedX + Math.sin(tSec * 0.9 + l.flip) * 0.02) * stepDt;
        l.y += (l.speedY + Math.cos(tSec * 1.3 + l.flip) * 0.022) * stepDt;
        l.rot += l.vrot * stepDt;
        l.flip += l.vflip * stepDt;
        if (l.x > 1.12 || l.y > 1.12) {
          l.x = -0.08 + Math.random() * 0.45;
          l.y = -0.08 + Math.random() * 0.55;
        }
        const scaleY = 0.25 + 0.75 * Math.abs(Math.cos(l.flip));
        const px = l.x * qW;
        const py = l.y * qH;
        const fade = Math.sin(Math.min(1, Math.max(0, l.x)) * Math.PI) * 0.62 + 0.12;
        drawMapleLeaf(qCtx, px, py, l.size, l.rot, scaleY, l.rgb, fade);
      }
    }

    // -----------------------------------------------------------------------
    // 5. SUPERNOVA — Nebula Filaments, Twin Pulsar Jets & Expanding Shockwaves
    // -----------------------------------------------------------------------
    else if (kind === 'supernova') {
      // Twinkling deep-field star clusters
      for (let i = 0; i < qPools.stars.length; i++) {
        const st = qPools.stars[i];
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tSec * st.speed + st.phase));
        qCtx.fillStyle = st.warm
          ? `rgba(245, 224, 188, ${(0.58 * tw).toFixed(3)})`
          : `rgba(196, 218, 255, ${(0.52 * tw).toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(st.x * qW, st.y * qH, st.r, 0, Math.PI * 2);
        qCtx.fill();
      }

      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';

      // Layered drifting nebula clouds
      const clouds = [
        { ox: -unit * 0.16, oy: -unit * 0.08, r: unit * 0.62, rgb: '120, 150, 245', a: 0.16 },
        { ox: unit * 0.14, oy: unit * 0.09, r: unit * 0.54, rgb: '212, 148, 98', a: 0.17 },
        { ox: 0, oy: 0, r: unit * 0.42, rgb: '188, 128, 212', a: 0.14 },
      ];
      for (let c = 0; c < clouds.length; c++) {
        const cl = clouds[c];
        const nx = cx + cl.ox + Math.sin(tSec * 0.28 + c * 2) * 14;
        const ny = cy + cl.oy + Math.cos(tSec * 0.24 + c * 2) * 10;
        const ng = qCtx.createRadialGradient(nx, ny, 4, nx, ny, cl.r);
        ng.addColorStop(0, `rgba(${cl.rgb}, ${cl.a})`);
        ng.addColorStop(0.55, `rgba(${cl.rgb}, ${(cl.a * 0.32).toFixed(3)})`);
        ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
        qCtx.fillStyle = ng;
        qCtx.beginPath();
        qCtx.arc(nx, ny, cl.r, 0, Math.PI * 2);
        qCtx.fill();
      }

      // Twin relativistic pulsar jets gently sweeping
      const jetAngle = -0.45 + Math.sin(tSec * 0.35) * 0.18;
      const jetLen = unit * 0.92;
      for (let dir = -1; dir <= 1; dir += 2) {
        const ex = cx + Math.cos(jetAngle) * jetLen * dir;
        const ey = cy + Math.sin(jetAngle) * jetLen * dir;
        const jg = qCtx.createLinearGradient(cx, cy, ex, ey);
        jg.addColorStop(0, 'rgba(245, 236, 220, 0.42)');
        jg.addColorStop(0.35, 'rgba(186, 210, 255, 0.18)');
        jg.addColorStop(1, 'rgba(186, 210, 255, 0)');
        qCtx.strokeStyle = jg;
        qCtx.lineWidth = unit * 0.045;
        qCtx.lineCap = 'round';
        qCtx.beginPath();
        qCtx.moveTo(cx, cy);
        qCtx.lineTo(ex, ey);
        qCtx.stroke();
      }

      // Concentric expanding shockwave shells
      const R = unit * 0.48;
      for (let i = 0; i < 4; i++) {
        const p = (tSec * 0.2 + i * 0.25) % 1;
        const rad = R * (0.14 + p * 1.15);
        qCtx.strokeStyle = `rgba(${i % 2 ? '186, 210, 255' : '240, 196, 138'}, ${(0.34 * (1 - p)).toFixed(3)})`;
        qCtx.lineWidth = 1.6 * (1 - p) + 0.5;
        qCtx.beginPath();
        qCtx.ellipse(cx, cy, rad, rad * 0.86, jetAngle + Math.PI * 0.5, 0, Math.PI * 2);
        qCtx.stroke();
      }

      // Brilliant pulsar core + diffraction cross
      const flare = 0.82 + 0.18 * Math.sin(tSec * 2.1);
      const coreG = qCtx.createRadialGradient(cx, cy, 1, cx, cy, unit * 0.16);
      coreG.addColorStop(0, `rgba(255, 252, 244, ${(0.85 * flare).toFixed(3)})`);
      coreG.addColorStop(0.4, `rgba(240, 195, 135, ${(0.35 * flare).toFixed(3)})`);
      coreG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = coreG;
      qCtx.beginPath();
      qCtx.arc(cx, cy, unit * 0.16, 0, Math.PI * 2);
      qCtx.fill();

      qCtx.strokeStyle = `rgba(255, 245, 224, ${(0.5 * flare).toFixed(3)})`;
      qCtx.lineWidth = 1.1;
      qCtx.beginPath();
      qCtx.moveTo(cx - R * 0.82, cy);
      qCtx.lineTo(cx + R * 0.82, cy);
      qCtx.moveTo(cx, cy - R * 0.52);
      qCtx.lineTo(cx, cy + R * 0.52);
      qCtx.stroke();
      qCtx.restore();
    }

    // -----------------------------------------------------------------------
    // 6. INTERSTELLAR — Film-Accurate Gargantua Black Hole (Lensed Halo + Doppler Disk)
    // -----------------------------------------------------------------------
    else if (kind === 'interstellar') {
      const er = unit * (wide ? 0.24 : 0.22);
      const tilt = -0.13;

      // Subtle gravitationally warped background stars
      for (let i = 0; i < qPools.stars.length; i++) {
        const st = qPools.stars[i];
        let sx = st.x * qW;
        let sy = st.y * qH;
        const dx = sx - cx;
        const dy = sy - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < er * 1.15) continue;
        if (dist < er * 3.2) {
          const push = (er * er * 0.55) / dist;
          sx += (dx / dist) * push;
          sy += (dy / dist) * push;
        }
        const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(tSec * st.speed + st.phase));
        qCtx.fillStyle = `rgba(248, 236, 212, ${(0.45 * tw).toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(sx, sy, st.r * 0.9, 0, Math.PI * 2);
        qCtx.fill();
      }

      qCtx.save();
      qCtx.translate(cx, cy);
      qCtx.rotate(tilt);

      // Ambient warm gravitational glow
      const glow = qCtx.createRadialGradient(0, 0, er * 0.85, 0, 0, er * 3.1);
      glow.addColorStop(0, 'rgba(255, 224, 165, 0.55)');
      glow.addColorStop(0.22, 'rgba(224, 148, 58, 0.26)');
      glow.addColorStop(0.55, 'rgba(165, 86, 28, 0.08)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = glow;
      qCtx.beginPath();
      qCtx.arc(0, 0, er * 3.1, 0, Math.PI * 2);
      qCtx.fill();

      // Gravitationally lensed UPPER & LOWER Einstein-ring arches (light from back of disk bent over/under)
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      // Continuous soft luminous lensing plasma halo
      const haloGrad = qCtx.createLinearGradient(-er * 1.35, 0, er * 1.35, 0);
      haloGrad.addColorStop(0, 'rgba(255, 244, 214, 0.34)');
      haloGrad.addColorStop(0.45, 'rgba(242, 176, 86, 0.24)');
      haloGrad.addColorStop(1, 'rgba(182, 86, 28, 0.14)');
      qCtx.strokeStyle = haloGrad;
      qCtx.lineWidth = er * 0.26;
      qCtx.beginPath();
      qCtx.ellipse(0, -er * 0.04, er * 1.16, er * 1.12, 0, Math.PI * 1.03, Math.PI * 1.97);
      qCtx.stroke();
      qCtx.lineWidth = er * 0.18;
      qCtx.beginPath();
      qCtx.ellipse(0, er * 0.05, er * 1.1, er * 0.96, 0, Math.PI * 0.05, Math.PI * 0.95);
      qCtx.stroke();

      // Delicate closely-packed relativistic plasma filaments inside the lensed halo
      for (let b = 0; b < 6; b++) {
        const rArch = er * (1.01 + b * 0.055);
        const alpha = (0.44 - b * 0.062);
        const archGrad = qCtx.createLinearGradient(-rArch, 0, rArch, 0);
        archGrad.addColorStop(0, `rgba(255, 248, 226, ${(alpha * 1.25).toFixed(3)})`); // Doppler-boosted left
        archGrad.addColorStop(0.45, `rgba(244, 184, 96, ${alpha.toFixed(3)})`);
        archGrad.addColorStop(1, `rgba(196, 98, 34, ${(alpha * 0.62).toFixed(3)})`); // redshifted right
        qCtx.strokeStyle = archGrad;
        qCtx.lineWidth = Math.max(0.85, (6 - b) * 0.65);
        // Upper bent halo
        qCtx.beginPath();
        qCtx.ellipse(0, -er * 0.04, rArch * 1.05, rArch * 1.02, 0, Math.PI * 1.03, Math.PI * 1.97);
        qCtx.stroke();
        // Lower bent halo (slightly dimmer & tighter)
        qCtx.beginPath();
        qCtx.ellipse(0, er * 0.05, rArch * 1.01, rArch * 0.91, 0, Math.PI * 0.05, Math.PI * 0.95);
        qCtx.stroke();
      }

      // Back half of orbiting Keplerian plasma streaks (behind shadow)
      for (let i = 0; i < qPools.diskStreaks.length; i++) {
        const s = qPools.diskStreaks[i];
        s.angle = (s.angle + s.speed * stepDt) % (Math.PI * 2);
        if (Math.sin(s.angle) >= 0) continue; // draw back half first
        const rx = er * s.orbit;
        const ry = er * (0.21 + (s.orbit - 1.3) * 0.07);
        const doppler = 0.55 + 0.45 * (-Math.cos(s.angle)); // brighter on left
        qCtx.strokeStyle = `rgba(252, ${Math.round(165 + doppler * 75)}, ${Math.round(78 + doppler * 115)}, ${(0.38 * doppler).toFixed(3)})`;
        qCtx.lineWidth = s.width;
        qCtx.beginPath();
        qCtx.ellipse(0, s.yOffset * er, rx, ry, 0, s.angle, s.angle + s.arcLen);
        qCtx.stroke();
      }
      qCtx.restore();

      // Pitch-black Event Horizon Shadow
      qCtx.fillStyle = '#030304';
      qCtx.beginPath();
      qCtx.arc(0, 0, er * 0.95, 0, Math.PI * 2);
      qCtx.fill();

      // Razor-thin blazing photon sphere ring hugging shadow
      qCtx.strokeStyle = 'rgba(255, 240, 206, 0.72)';
      qCtx.lineWidth = 1.4;
      qCtx.beginPath();
      qCtx.arc(0, 0, er * 0.97, 0, Math.PI * 2);
      qCtx.stroke();

      // Front half of Relativistic Accretion Disk (passes IN FRONT of the black hole)
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      for (let band = 0; band < 4; band++) {
        const rx = er * (1.75 + band * 0.34);
        const ry = er * (0.22 + band * 0.055);
        const diskGrad = qCtx.createLinearGradient(-rx, 0, rx, 0);
        const a = 0.56 - band * 0.11;
        diskGrad.addColorStop(0, `rgba(255, 250, 232, ${(a * 1.25).toFixed(3)})`);
        diskGrad.addColorStop(0.35, `rgba(250, 200, 114, ${a.toFixed(3)})`);
        diskGrad.addColorStop(0.72, `rgba(218, 126, 44, ${(a * 0.75).toFixed(3)})`);
        diskGrad.addColorStop(1, `rgba(148, 64, 22, ${(a * 0.4).toFixed(3)})`);
        qCtx.strokeStyle = diskGrad;
        qCtx.lineWidth = band === 0 ? 3.8 : 2.1 - band * 0.3;
        qCtx.beginPath();
        qCtx.ellipse(0, 0, rx, ry, 0, -0.08, Math.PI + 0.08);
        qCtx.stroke();
      }

      // Front half of orbiting plasma streaks
      for (let i = 0; i < qPools.diskStreaks.length; i++) {
        const s = qPools.diskStreaks[i];
        if (Math.sin(s.angle) < 0) continue;
        const rx = er * s.orbit;
        const ry = er * (0.21 + (s.orbit - 1.3) * 0.07);
        const doppler = 0.55 + 0.45 * (-Math.cos(s.angle));
        qCtx.strokeStyle = `rgba(255, ${Math.round(178 + doppler * 70)}, ${Math.round(92 + doppler * 125)}, ${(0.56 * doppler).toFixed(3)})`;
        qCtx.lineWidth = s.width * 1.15;
        qCtx.beginPath();
        qCtx.ellipse(0, s.yOffset * er, rx, ry, 0, s.angle, s.angle + s.arcLen);
        qCtx.stroke();
      }
      qCtx.restore();
      qCtx.restore();
    }

    // -----------------------------------------------------------------------
    // 7. BERSERK — Crimson Eclipse, Solar Prominences, Subtle Brand & Cinders
    // -----------------------------------------------------------------------
    else if (kind === 'berserk') {
      const er = unit * 0.27;
      const pulse = 1 + 0.045 * Math.sin(tSec * 1.35);

      // Slow bruised crimson storm cloud bands
      for (let c = 0; c < 3; c++) {
        const cyCloud = qH * (0.24 + c * 0.26);
        const shift = (tSec * (14 + c * 7)) % (qW * 1.2);
        const cg = qCtx.createRadialGradient(qW - shift * 0.5, cyCloud, 12, qW - shift * 0.5, cyCloud, qW * 0.45);
        cg.addColorStop(0, 'rgba(90, 10, 14, 0.26)');
        cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        qCtx.fillStyle = cg;
        qCtx.fillRect(0, cyCloud - qH * 0.2, qW, qH * 0.4);
      }

      // Layered blood-crimson eclipse corona
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      const corona = qCtx.createRadialGradient(cx, cy, er * 0.85, cx, cy, er * 2.75 * pulse);
      corona.addColorStop(0, 'rgba(255, 198, 186, 0.65)');
      corona.addColorStop(0.14, 'rgba(218, 36, 36, 0.56)');
      corona.addColorStop(0.45, 'rgba(148, 18, 22, 0.18)');
      corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = corona;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 2.75 * pulse, 0, Math.PI * 2);
      qCtx.fill();

      // Dynamic undulating solar prominence flares licking off the eclipse rim
      const flares = 18;
      for (let f = 0; f < flares; f++) {
        const a = (f / flares) * Math.PI * 2 + Math.sin(tSec * 0.45 + f) * 0.08;
        const flareLen = er * (0.24 + 0.26 * (0.5 + 0.5 * Math.sin(tSec * 1.9 + f * 2.3)));
        const x0 = cx + Math.cos(a) * (er * 0.94);
        const y0 = cy + Math.sin(a) * (er * 0.94);
        const tipX = cx + Math.cos(a + Math.sin(tSec + f) * 0.12) * (er + flareLen);
        const tipY = cy + Math.sin(a + Math.sin(tSec + f) * 0.12) * (er + flareLen);
        const fg = qCtx.createLinearGradient(x0, y0, tipX, tipY);
        fg.addColorStop(0, 'rgba(240, 62, 52, 0.45)');
        fg.addColorStop(1, 'rgba(180, 18, 22, 0)');
        qCtx.strokeStyle = fg;
        qCtx.lineWidth = 3.2;
        qCtx.lineCap = 'round';
        qCtx.beginPath();
        qCtx.moveTo(x0, y0);
        qCtx.quadraticCurveTo(
          (x0 + tipX) * 0.5 + Math.cos(a + 1.4) * 8,
          (y0 + tipY) * 0.5 + Math.sin(a + 1.4) * 8,
          tipX,
          tipY
        );
        qCtx.stroke();
      }
      qCtx.restore();

      // Obsidian Black Sun core
      qCtx.fillStyle = '#060102';
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 0.93, 0, Math.PI * 2);
      qCtx.fill();

      // Subtle atmospheric Brand of Sacrifice etching glowing inside the eclipse silhouette
      qCtx.save();
      qCtx.translate(cx, cy);
      const bs = er * 0.54;
      const brandAlpha = 0.22 + 0.14 * Math.sin(tSec * 1.6);
      qCtx.strokeStyle = `rgba(220, 42, 42, ${brandAlpha.toFixed(3)})`;
      qCtx.lineWidth = 1.6;
      qCtx.lineCap = 'round';
      qCtx.lineJoin = 'round';
      qCtx.beginPath();
      // Central spine
      qCtx.moveTo(0, -bs);
      qCtx.lineTo(0, bs);
      // Upper open diamond / prongs
      qCtx.moveTo(-bs * 0.42, -bs * 0.72);
      qCtx.lineTo(0, -bs * 0.22);
      qCtx.lineTo(bs * 0.42, -bs * 0.72);
      // Mid diamond + lower crossed wings
      qCtx.moveTo(0, -bs * 0.52);
      qCtx.lineTo(bs * 0.44, -bs * 0.08);
      qCtx.lineTo(-bs * 0.44, bs * 0.46);
      qCtx.lineTo(0, bs * 0.88);
      qCtx.moveTo(0, -bs * 0.52);
      qCtx.lineTo(-bs * 0.44, -bs * 0.08);
      qCtx.lineTo(bs * 0.44, bs * 0.46);
      qCtx.lineTo(0, bs * 0.88);
      qCtx.stroke();
      qCtx.restore();

      // Razor-sharp crimson eclipse ring
      qCtx.strokeStyle = 'rgba(248, 128, 118, 0.75)';
      qCtx.lineWidth = 1.6;
      qCtx.beginPath();
      qCtx.arc(cx, cy, er * 0.95, 0, Math.PI * 2);
      qCtx.stroke();

      // 36 rising incandescent cinders & ash
      for (let i = 0; i < qPools.embers.length; i++) {
        const em = qPools.embers[i];
        em.y += em.speedY * stepDt;
        em.x += (em.driftX + Math.sin(tSec * 1.8 + em.phase) * 0.03) * stepDt;
        if (em.y < -0.06) { em.y = 1.06; em.x = 0.25 + Math.random() * 0.75; }
        const ex = em.x * qW;
        const ey = em.y * qH;
        const flick = 0.55 + 0.45 * Math.sin(tSec * 5 + em.phase);
        qCtx.fillStyle = em.hot
          ? `rgba(255, 118, 72, ${(0.72 * flick).toFixed(3)})`
          : `rgba(200, 38, 42, ${(0.55 * flick).toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(ex, ey, em.size, 0, Math.PI * 2);
        qCtx.fill();
      }
    }

    // -----------------------------------------------------------------------
    // 8. ONE PIECE — Grand Line Parallax Ocean, Sailing Silhouette & Log Pose
    // -----------------------------------------------------------------------
    else if (kind === 'onepiece') {
      // Moonlit horizon glow
      const mg = qCtx.createRadialGradient(cx, qH * 0.36, 4, cx, qH * 0.36, unit * 0.88);
      mg.addColorStop(0, 'rgba(246, 206, 122, 0.24)');
      mg.addColorStop(0.45, 'rgba(56, 142, 196, 0.12)');
      mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = mg;
      qCtx.beginPath();
      qCtx.arc(cx, qH * 0.36, unit * 0.88, 0, Math.PI * 2);
      qCtx.fill();

      // Refined golden Log Pose glass compass sphere floating in upper right
      const lpX = qW * (wide ? 0.82 : 0.78);
      const lpY = qH * 0.34;
      const lpR = unit * 0.24;
      qCtx.save();
      qCtx.translate(lpX, lpY);
      // Outer brass bezel & degree ticks
      qCtx.strokeStyle = 'rgba(224, 159, 36, 0.36)';
      qCtx.lineWidth = 1.4;
      qCtx.beginPath();
      qCtx.arc(0, 0, lpR, 0, Math.PI * 2);
      qCtx.stroke();
      qCtx.strokeStyle = 'rgba(250, 224, 160, 0.22)';
      qCtx.lineWidth = 1;
      qCtx.beginPath();
      qCtx.arc(0, 0, lpR * 0.82, 0, Math.PI * 2);
      qCtx.stroke();
      for (let d = 0; d < 12; d++) {
        const a = (d / 12) * Math.PI * 2;
        const inner = d % 3 === 0 ? 0.78 : 0.88;
        qCtx.beginPath();
        qCtx.moveTo(Math.cos(a) * lpR * inner, Math.sin(a) * lpR * inner);
        qCtx.lineTo(Math.cos(a) * lpR, Math.sin(a) * lpR);
        qCtx.stroke();
      }
      // Oscillating magnetic Log Pose needle
      qCtx.rotate(Math.sin(tSec * 0.75) * 0.36 + Math.cos(tSec * 0.31) * 0.14);
      qCtx.fillStyle = 'rgba(224, 159, 36, 0.42)';
      qCtx.beginPath();
      qCtx.moveTo(0, -lpR * 0.78);
      qCtx.lineTo(lpR * 0.13, 0);
      qCtx.lineTo(0, lpR * 0.78);
      qCtx.lineTo(-lpR * 0.13, 0);
      qCtx.closePath();
      qCtx.fill();
      qCtx.strokeStyle = 'rgba(250, 224, 160, 0.55)';
      qCtx.stroke();
      qCtx.restore();

      // Distant pirate galleon silhouette pitching gently on the mid-ocean wave
      const shipX = qW * (wide ? 0.64 : 0.56);
      const waveVal = Math.sin(shipX * 0.011 - tSec * 1.05 + 1.1) * 9;
      const waveSlope = Math.cos(shipX * 0.011 - tSec * 1.05 + 1.1) * 0.08;
      const shipY = qH * 0.65 + waveVal;
      const sh = unit * 0.17;
      qCtx.save();
      qCtx.translate(shipX, shipY);
      qCtx.rotate(waveSlope);
      qCtx.fillStyle = 'rgba(6, 16, 28, 0.78)';
      qCtx.strokeStyle = 'rgba(224, 159, 36, 0.32)';
      qCtx.lineWidth = 1;
      // Hull
      qCtx.beginPath();
      qCtx.moveTo(-sh * 0.72, -sh * 0.08);
      qCtx.lineTo(sh * 0.78, -sh * 0.14);
      qCtx.lineTo(sh * 0.52, sh * 0.18);
      qCtx.lineTo(-sh * 0.55, sh * 0.18);
      qCtx.closePath();
      qCtx.fill();
      qCtx.stroke();
      // Main mast & billowing sail
      qCtx.beginPath();
      qCtx.moveTo(0, -sh * 0.1);
      qCtx.lineTo(0, -sh * 1.05);
      qCtx.stroke();
      qCtx.fillStyle = 'rgba(235, 224, 202, 0.22)';
      qCtx.beginPath();
      qCtx.moveTo(-sh * 0.42, -sh * 0.88);
      qCtx.quadraticCurveTo(sh * 0.18, -sh * 0.58, -sh * 0.36, -sh * 0.22);
      qCtx.lineTo(sh * 0.44, -sh * 0.26);
      qCtx.quadraticCurveTo(sh * 0.64, -sh * 0.56, sh * 0.38, -sh * 0.86);
      qCtx.closePath();
      qCtx.fill();
      qCtx.stroke();
      qCtx.restore();

      // 4-layer parallax rolling Grand Line ocean swells
      const layers = [
        { y: 0.62, amp: 8, freq: 0.009, spd: 0.8, fill: 'rgba(10, 32, 54, 0.32)', crest: 'rgba(142, 202, 230, 0.24)' },
        { y: 0.70, amp: 10, freq: 0.011, spd: 1.05, fill: 'rgba(8, 26, 46, 0.42)', crest: 'rgba(224, 159, 36, 0.3)' },
        { y: 0.79, amp: 12, freq: 0.013, spd: 1.35, fill: 'rgba(6, 20, 36, 0.52)', crest: 'rgba(142, 202, 230, 0.28)' },
        { y: 0.89, amp: 14, freq: 0.015, spd: 1.65, fill: 'rgba(4, 14, 26, 0.62)', crest: 'rgba(250, 224, 160, 0.22)' },
      ];
      for (let w = 0; w < layers.length; w++) {
        const ly = layers[w];
        qCtx.beginPath();
        for (let x = 0; x <= qW; x += 18) {
          const y = qH * ly.y + Math.sin(x * ly.freq - tSec * ly.spd + w * 1.4) * ly.amp
                  + Math.cos(x * ly.freq * 1.8 + tSec * 0.6) * (ly.amp * 0.32);
          if (x === 0) qCtx.moveTo(x, y); else qCtx.lineTo(x, y);
        }
        qCtx.strokeStyle = ly.crest;
        qCtx.lineWidth = 1.4;
        qCtx.stroke();
        qCtx.lineTo(qW, qH + 8);
        qCtx.lineTo(0, qH + 8);
        qCtx.closePath();
        qCtx.fillStyle = ly.fill;
        qCtx.fill();
      }

      // Golden sea-spray sparks
      for (let i = 0; i < qPools.seaSpray.length; i++) {
        const sp = qPools.seaSpray[i];
        sp.x += sp.vx * stepDt;
        sp.y += sp.vy * stepDt;
        sp.life += stepDt * 0.45;
        if (sp.life > 1 || sp.x < 0) {
          sp.x = 0.25 + Math.random() * 0.8;
          sp.y = 0.62 + Math.random() * 0.35;
          sp.life = 0;
        }
        const a = Math.sin(sp.life * Math.PI) * 0.55;
        qCtx.fillStyle = `rgba(250, 224, 160, ${a.toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(sp.x * qW, sp.y * qH, sp.r, 0, Math.PI * 2);
        qCtx.fill();
      }
    }

    // -----------------------------------------------------------------------
    // 9. NARUTO — Swirling Azure Rasengan Vortex, Kurama Tendrils & Konoha Leaves
    // -----------------------------------------------------------------------
    else if (kind === 'naruto') {
      const R = unit * 0.3;

      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';

      // Billowing flame-orange Kurama chakra tendrils undulating outward
      for (let t = 0; t < 7; t++) {
        const baseA = (t / 7) * Math.PI * 2 + tSec * 0.22;
        const len = R * (1.7 + 0.42 * Math.sin(tSec * 1.4 + t * 1.9));
        qCtx.beginPath();
        qCtx.moveTo(cx, cy);
        const cp1x = cx + Math.cos(baseA + Math.sin(tSec * 2.1 + t) * 0.35) * len * 0.52;
        const cp1y = cy + Math.sin(baseA + Math.sin(tSec * 2.1 + t) * 0.35) * len * 0.52;
        const ex = cx + Math.cos(baseA + Math.cos(tSec * 1.6 + t) * 0.25) * len;
        const ey = cy + Math.sin(baseA + Math.cos(tSec * 1.6 + t) * 0.25) * len;
        qCtx.quadraticCurveTo(cp1x, cp1y, ex, ey);
        const tg = qCtx.createLinearGradient(cx, cy, ex, ey);
        tg.addColorStop(0, 'rgba(234, 98, 32, 0.36)');
        tg.addColorStop(0.55, 'rgba(249, 115, 22, 0.16)');
        tg.addColorStop(1, 'rgba(234, 98, 32, 0)');
        qCtx.strokeStyle = tg;
        qCtx.lineWidth = unit * 0.036;
        qCtx.lineCap = 'round';
        qCtx.stroke();
      }

      // Outer Kurama + inner Rasengan radial aura
      const aura = qCtx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R * 1.95);
      aura.addColorStop(0, 'rgba(235, 250, 255, 0.72)');
      aura.addColorStop(0.24, 'rgba(108, 206, 255, 0.46)');
      aura.addColorStop(0.56, 'rgba(234, 98, 32, 0.2)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = aura;
      qCtx.beginPath();
      qCtx.arc(cx, cy, R * 1.95, 0, Math.PI * 2);
      qCtx.fill();

      // Multi-strand high-speed rotating spherical Rasengan wind-chakra arcs
      qCtx.save();
      qCtx.translate(cx, cy);
      for (let ring = 0; ring < 7; ring++) {
        qCtx.save();
        const dir = ring % 2 === 0 ? 1 : -1;
        qCtx.rotate(tSec * (1.2 + ring * 0.32) * dir + ring * 0.9);
        const rx = R * (0.48 + (ring % 4) * 0.16);
        const ry = R * (0.2 + ((ring + 1) % 3) * 0.16);
        qCtx.strokeStyle = ring < 4
          ? `rgba(145, 225, 255, ${(0.58 - ring * 0.08).toFixed(3)})`
          : `rgba(255, 165, 92, ${(0.42 - (ring - 4) * 0.08).toFixed(3)})`;
        qCtx.lineWidth = ring < 2 ? 2.1 : 1.3;
        qCtx.beginPath();
        qCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 1.45);
        qCtx.stroke();
        qCtx.restore();
      }
      // Crisp bright chakra core
      qCtx.fillStyle = 'rgba(240, 252, 255, 0.78)';
      qCtx.beginPath();
      qCtx.arc(0, 0, R * 0.16 * (0.9 + 0.1 * Math.sin(tSec * 6)), 0, Math.PI * 2);
      qCtx.fill();
      qCtx.restore();
      qCtx.restore();

      // Drifting Konoha leaf silhouettes
      for (let i = 0; i < qPools.konohaLeaves.length; i++) {
        const lf = qPools.konohaLeaves[i];
        lf.x += lf.speedX * stepDt;
        lf.y += (lf.speedY + Math.sin(tSec * 2 + lf.phase) * 0.025) * stepDt;
        lf.rot += lf.vrot * stepDt;
        if (lf.x < -0.06) { lf.x = 1.06; lf.y = 0.12 + Math.random() * 0.76; }
        qCtx.save();
        qCtx.translate(lf.x * qW, lf.y * qH);
        qCtx.rotate(lf.rot);
        qCtx.fillStyle = 'rgba(255, 184, 120, 0.32)';
        qCtx.beginPath();
        qCtx.moveTo(-lf.size, 0);
        qCtx.quadraticCurveTo(0, -lf.size * 0.65, lf.size, 0);
        qCtx.quadraticCurveTo(0, lf.size * 0.65, -lf.size, 0);
        qCtx.fill();
        qCtx.restore();
      }
    }

    // -----------------------------------------------------------------------
    // 10. CHAINSAW MAN — Diagonal Spinning Chainsaw Blade, Ballistic Sparks & Noir Ink
    // -----------------------------------------------------------------------
    else if (kind === 'chainsawman') {
      // Subtle crimson ink-mist pulse behind the blade
      const inkPulse = 0.85 + 0.15 * Math.sin(tSec * 2.2);
      const ig = qCtx.createRadialGradient(cx, cy, 8, cx, cy, unit * 0.92);
      ig.addColorStop(0, `rgba(210, 28, 36, ${(0.28 * inkPulse).toFixed(3)})`);
      ig.addColorStop(0.55, 'rgba(120, 14, 18, 0.1)');
      ig.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = ig;
      qCtx.beginPath();
      qCtx.arc(cx, cy, unit * 0.92, 0, Math.PI * 2);
      qCtx.fill();

      // Subtle monochrome manga speed-lines along the diagonal slash axis
      qCtx.save();
      qCtx.strokeStyle = 'rgba(244, 242, 236, 0.08)';
      qCtx.lineWidth = 1;
      for (let m = 0; m < 10; m++) {
        const offset = ((tSec * 260 + m * 78) % (qW * 0.7));
        const sx = qW * 0.45 + offset * 0.6;
        const sy = qH * 0.95 - offset * 0.55;
        qCtx.beginPath();
        qCtx.moveTo(sx, sy);
        qCtx.lineTo(sx + 68, sy - 52);
        qCtx.stroke();
      }
      qCtx.restore();

      // Stark diagonal Chainsaw Blade silhouette + rapidly cycling metallic teeth
      qCtx.save();
      qCtx.translate(cx + unit * 0.04, cy + unit * 0.02);
      qCtx.rotate(-0.62);
      const bladeLen = unit * 0.98;
      const bladeH = unit * 0.16;

      // Blade steel body
      const steel = qCtx.createLinearGradient(-bladeLen * 0.5, -bladeH, bladeLen * 0.5, bladeH);
      steel.addColorStop(0, 'rgba(20, 18, 20, 0.82)');
      steel.addColorStop(0.5, 'rgba(48, 44, 46, 0.76)');
      steel.addColorStop(1, 'rgba(18, 16, 18, 0.86)');
      qCtx.fillStyle = steel;
      qCtx.strokeStyle = 'rgba(234, 179, 8, 0.42)';
      qCtx.lineWidth = 1.4;
      qCtx.beginPath();
      qCtx.roundRect(-bladeLen * 0.5, -bladeH * 0.5, bladeLen, bladeH, bladeH * 0.5);
      qCtx.fill();
      qCtx.stroke();

      // Inner guide slot
      qCtx.strokeStyle = 'rgba(220, 38, 38, 0.42)';
      qCtx.lineWidth = 2;
      qCtx.beginPath();
      qCtx.moveTo(-bladeLen * 0.34, 0);
      qCtx.lineTo(bladeLen * 0.34, 0);
      qCtx.stroke();

      // Rapidly cycling saw-chain teeth along top & bottom edges
      const toothSpacing = 14;
      const cycle = (tSec * 110) % toothSpacing;
      qCtx.fillStyle = 'rgba(234, 179, 8, 0.55)';
      for (let x = -bladeLen * 0.42 + cycle; x < bladeLen * 0.42; x += toothSpacing) {
        // Top tooth
        qCtx.beginPath();
        qCtx.moveTo(x, -bladeH * 0.5);
        qCtx.lineTo(x + 7, -bladeH * 0.5 - 7);
        qCtx.lineTo(x + 9, -bladeH * 0.5);
        qCtx.closePath();
        qCtx.fill();
      }
      for (let x = bladeLen * 0.42 - cycle; x > -bladeLen * 0.42; x -= toothSpacing) {
        // Bottom tooth (opposite direction)
        qCtx.beginPath();
        qCtx.moveTo(x, bladeH * 0.5);
        qCtx.lineTo(x - 7, bladeH * 0.5 + 7);
        qCtx.lineTo(x - 9, bladeH * 0.5);
        qCtx.closePath();
        qCtx.fill();
      }
      qCtx.restore();

      // 44 ballistic molten sparks spraying off the spinning teeth with gravity arcs
      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < qPools.sparks.length; i++) {
        const s = qPools.sparks[i];
        s.age += stepDt;
        if (s.age >= s.life) {
          resetSpark(s);
          s.age = 0;
        }
        const prevX = s.x * qW;
        const prevY = s.y * qH;
        s.vy += 0.68 * stepDt; // gravity
        s.x += s.vx * stepDt;
        s.y += s.vy * stepDt;
        const nx = s.x * qW;
        const ny = s.y * qH;
        const fade = Math.max(0, 1 - s.age / s.life);
        qCtx.strokeStyle = s.hot
          ? `rgba(255, 224, 118, ${(0.82 * fade).toFixed(3)})`
          : `rgba(235, 64, 52, ${(0.68 * fade).toFixed(3)})`;
        qCtx.lineWidth = s.hot ? 1.5 : 1.2;
        qCtx.beginPath();
        qCtx.moveTo(prevX, prevY);
        qCtx.lineTo(nx + (nx - prevX) * 1.4, ny + (ny - prevY) * 1.4);
        qCtx.stroke();
      }
      qCtx.restore();
    }

    // -----------------------------------------------------------------------
    // 11. JUJUTSU KAISEN — Limitless: Lapse Blue, Reversal Red & Hollow Purple Convergence
    // -----------------------------------------------------------------------
    else if (kind === 'jjk') {
      // Infinite Void star-horizon backdrop
      for (let i = 0; i < qPools.stars.length; i++) {
        const st = qPools.stars[i];
        const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(tSec * st.speed + st.phase));
        qCtx.fillStyle = `rgba(220, 226, 255, ${(0.38 * tw).toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(st.x * qW, st.y * qH, st.r * 0.85, 0, Math.PI * 2);
        qCtx.fill();
      }

      // Smooth 9-second convergence cycle: Blue & Red orbit, converge -> Hollow Purple pulse -> separate
      const cycle = (tSec % 9) / 9;
      // Separation factor: 1 normally, dips smoothly to 0.08 around cycle = 0.5
      const convDist = Math.abs(cycle - 0.5);
      const converge = Math.max(0, 1 - convDist / 0.16);
      const hollowStrength = converge * converge * (3 - 2 * converge); // smoothstep

      const orbitR = unit * 0.3 * (1 - hollowStrength * 0.88);
      const angle = tSec * 0.95 + hollowStrength * 2.4;
      const bx = cx + Math.cos(angle) * orbitR;
      const by = cy + Math.sin(angle) * orbitR * 0.52;
      const rx = cx - Math.cos(angle) * orbitR;
      const ry = cy - Math.sin(angle) * orbitR * 0.52;
      const orbR = unit * 0.16;

      qCtx.save();
      qCtx.globalCompositeOperation = 'lighter';

      // Drifting cursed-energy wisps
      for (let i = 0; i < qPools.voidWisps.length; i++) {
        const w = qPools.voidWisps[i];
        w.angle += w.speed * stepDt;
        const rad = unit * (0.14 + w.dist * 0.44);
        const wx = cx + Math.cos(w.angle) * rad * 1.25;
        const wy = cy + Math.sin(w.angle) * rad * 0.72;
        const rgb = hollowStrength > 0.35
          ? '192, 132, 252'
          : w.kind === 0 ? '96, 165, 250' : w.kind === 1 ? '244, 63, 94' : '226, 232, 255';
        const alpha = 0.28 + 0.3 * Math.sin(tSec * 2 + w.phase);
        qCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        qCtx.beginPath();
        qCtx.arc(wx, wy, w.size, 0, Math.PI * 2);
        qCtx.fill();
      }

      // Infinite Void orbital ribbon
      qCtx.strokeStyle = `rgba(216, 224, 255, ${(0.16 + hollowStrength * 0.2).toFixed(3)})`;
      qCtx.lineWidth = 1.1;
      qCtx.beginPath();
      qCtx.ellipse(cx, cy, Math.max(8, orbitR), Math.max(5, orbitR * 0.52), 0, 0, Math.PI * 2);
      qCtx.stroke();

      // Lapse Blue orb + inward-pulling gravity arcs
      const bg = qCtx.createRadialGradient(bx, by, 1.5, bx, by, orbR * 1.75);
      bg.addColorStop(0, 'rgba(218, 242, 255, 0.85)');
      bg.addColorStop(0.28, 'rgba(56, 162, 255, 0.56)');
      bg.addColorStop(0.68, 'rgba(37, 99, 235, 0.16)');
      bg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = bg;
      qCtx.beginPath();
      qCtx.arc(bx, by, orbR * 1.75, 0, Math.PI * 2);
      qCtx.fill();

      const bluePull = 1 - ((tSec * 0.75) % 1);
      qCtx.strokeStyle = `rgba(96, 185, 255, ${(0.42 * (1 - bluePull)).toFixed(3)})`;
      qCtx.lineWidth = 1.1;
      qCtx.beginPath();
      qCtx.arc(bx, by, orbR * (0.35 + bluePull * 1.15), 0, Math.PI * 2);
      qCtx.stroke();

      // Reversal Red orb + outward-pushing shockwave ring
      const rg = qCtx.createRadialGradient(rx, ry, 1.5, rx, ry, orbR * 1.75);
      rg.addColorStop(0, 'rgba(255, 222, 230, 0.85)');
      rg.addColorStop(0.28, 'rgba(244, 42, 82, 0.56)');
      rg.addColorStop(0.68, 'rgba(190, 18, 60, 0.16)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      qCtx.fillStyle = rg;
      qCtx.beginPath();
      qCtx.arc(rx, ry, orbR * 1.75, 0, Math.PI * 2);
      qCtx.fill();

      const redPush = (tSec * 0.75) % 1;
      qCtx.strokeStyle = `rgba(244, 63, 94, ${(0.44 * (1 - redPush)).toFixed(3)})`;
      qCtx.lineWidth = 1.1;
      qCtx.beginPath();
      qCtx.arc(rx, ry, orbR * (0.35 + redPush * 1.25), 0, Math.PI * 2);
      qCtx.stroke();

      // Hollow Purple luminous convergence bloom + violet shockwave & crackle
      if (hollowStrength > 0.02) {
        const hpR = unit * (0.32 + hollowStrength * 0.34);
        const pg = qCtx.createRadialGradient(cx, cy, 2, cx, cy, hpR);
        pg.addColorStop(0, `rgba(252, 240, 255, ${(0.92 * hollowStrength).toFixed(3)})`);
        pg.addColorStop(0.28, `rgba(192, 102, 255, ${(0.68 * hollowStrength).toFixed(3)})`);
        pg.addColorStop(0.65, `rgba(126, 34, 206, ${(0.28 * hollowStrength).toFixed(3)})`);
        pg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        qCtx.fillStyle = pg;
        qCtx.beginPath();
        qCtx.arc(cx, cy, hpR, 0, Math.PI * 2);
        qCtx.fill();

        // Expanding Hollow Purple void rings
        for (let h = 0; h < 2; h++) {
          qCtx.strokeStyle = `rgba(216, 180, 254, ${(0.55 * hollowStrength).toFixed(3)})`;
          qCtx.lineWidth = 1.6;
          qCtx.beginPath();
          qCtx.arc(cx, cy, hpR * (0.48 + h * 0.34), 0, Math.PI * 2);
          qCtx.stroke();
        }

        // Subtle violet energy arcs
        for (let z = 0; z < 4; z++) {
          const za = tSec * 4.5 + z * (Math.PI * 0.5);
          qCtx.strokeStyle = `rgba(233, 213, 255, ${(0.5 * hollowStrength).toFixed(3)})`;
          qCtx.lineWidth = 1.1;
          qCtx.beginPath();
          qCtx.moveTo(cx, cy);
          qCtx.lineTo(cx + Math.cos(za + 0.18) * hpR * 0.45, cy + Math.sin(za + 0.18) * hpR * 0.45);
          qCtx.lineTo(cx + Math.cos(za - 0.12) * hpR * 0.85, cy + Math.sin(za - 0.12) * hpR * 0.85);
          qCtx.stroke();
        }
      }
      qCtx.restore();
    }

    qCtx.restore();
  }

  // Single unified animation loop (pauses cleanly when hidden or reduced motion)
  let animRafId = null;
  let lastFrameTs = 0;

  function renderLoop(ts) {
    animRafId = null;
    if (document.hidden || prefersReducedMotion) return;
    const safeTs = Number.isFinite(ts) ? ts : performance.now();
    const dt = lastFrameTs ? Math.min(0.05, Math.max(0.001, (safeTs - lastFrameTs) / 1000)) : 0.016;
    lastFrameTs = safeTs;

    drawAmbientFrame(dt);
    drawQuoteAnimation(safeTs * 0.001, dt);

    animRafId = window.requestAnimationFrame(renderLoop);
  }

  function startAnimationLoop() {
    if (prefersReducedMotion) {
      drawAmbientFrame(0);
      drawQuoteAnimation(4.5, 0);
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
  // 5. Rotating Multi-Quote Engine & 11-Theme Switcher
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
  const quoteContentEl = document.querySelector('.quote-content');
  const nextQuoteBtn = document.getElementById('next-quote-btn');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const themeRowBtns = Array.from(document.querySelectorAll('.theme-row'));

  let quoteIndexMap = loadQuoteIndexMap();
  let quoteFadeTimer = null;

  function pickFreshQuoteIndex(themeId) {
    const cfg = THEMES[themeId] || THEMES.winter;
    const list = Array.isArray(cfg.quotes) && cfg.quotes.length ? cfg.quotes : [];
    if (list.length <= 1) return 0;

    const prevIdx = Number.isInteger(quoteIndexMap[themeId]) ? quoteIndexMap[themeId] : -1;
    // Choose randomly from all indices except the previously shown one so reloads & cycles always change
    const candidates = [];
    for (let i = 0; i < list.length; i++) {
      if (i !== prevIdx) candidates.push(i);
    }
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    quoteIndexMap[themeId] = chosen;
    saveQuoteIndexMap(quoteIndexMap);
    return chosen;
  }

  function renderQuoteForTheme(themeId, animate = false) {
    const cfg = THEMES[themeId] || THEMES.winter;
    const list = Array.isArray(cfg.quotes) && cfg.quotes.length ? cfg.quotes : [];
    if (!list.length) return;

    const idx = pickFreshQuoteIndex(themeId);
    const entry = list[idx] || list[0];

    const writeTexts = () => {
      if (themeKicker) themeKicker.textContent = cfg.kicker;
      if (themeQuote) themeQuote.textContent = entry.text;
      if (themeAttribution) themeAttribution.textContent = entry.attribution;
    };

    window.clearTimeout(quoteFadeTimer);
    if (!animate || !quoteContentEl) {
      if (quoteContentEl) quoteContentEl.classList.remove('is-fading');
      writeTexts();
      return;
    }

    quoteContentEl.classList.add('is-fading');
    quoteFadeTimer = window.setTimeout(() => {
      writeTexts();
      quoteContentEl.classList.remove('is-fading');
    }, prefersReducedMotion ? 130 : 170);
  }

  function cycleCurrentThemeQuote() {
    const cfg = THEMES[currentTheme] || THEMES.winter;
    renderQuoteForTheme(currentTheme, true);
    playTone(cfg.note * 1.12, 0.014, 0.14);
  }

  if (nextQuoteBtn) {
    nextQuoteBtn.addEventListener('click', () => {
      cycleCurrentThemeQuote();
    });
  }

  let cachedDisplayTransitionSupport;
  function canTransitionDisplay() {
    if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
    if (!window.CSS || typeof window.CSS.supports !== 'function' || !window.CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.transition = 'display 1s allow-discrete';
    probe.style.display = 'block';
    document.body.appendChild(probe);
    window.getComputedStyle(probe).display;
    probe.style.display = 'none';
    cachedDisplayTransitionSupport = window.getComputedStyle(probe).display === 'block';
    probe.remove();
    return cachedDisplayTransitionSupport;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS && typeof window.CSS.supports === 'function' && window.CSS.supports('overlay', 'auto') && canTransitionDisplay());
  }

  function isPopOpen(el) {
    if (!el) return false;
    if (typeof el.showPopover === 'function') {
      try { return el.matches(':popover-open'); } catch (_e) { return false; }
    }
    return el.classList.contains(':popover-open');
  }

  async function hidePop(el) {
    if (!el || !isPopOpen(el)) return;
    if (typeof el.hidePopover === 'function') {
      if (!supportsTopLayerExit()) {
        el.setAttribute('data-closing', '');
        const animations = typeof el.getAnimations === 'function' ? el.getAnimations({ subtree: true }) : [];
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => window.setTimeout(r, 320)),
          ]);
        }
        if (!el.hasAttribute('data-closing')) return;
        el.removeAttribute('data-closing');
      }
      try { if (el.matches(':popover-open')) el.hidePopover(); } catch (_e) { /* ignore */ }
    } else {
      el.classList.remove(':popover-open');
    }
  }

  function togglePop(el) {
    if (!el) return;
    if (isPopOpen(el)) {
      hidePop(el);
      return;
    }
    el.removeAttribute('data-closing');
    if (typeof el.showPopover === 'function') {
      try { el.showPopover(); } catch (_e) { /* ignore */ }
    } else {
      el.classList.add(':popover-open');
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
    const { persist = true, notify = true, chime = true, animateQuote = false } = options;
    const nextId = isValidTheme(themeId) ? themeId : 'winter';
    currentTheme = nextId;
    const cfg = THEMES[nextId];

    document.documentElement.dataset.theme = nextId;
    if (themeColorMeta) themeColorMeta.setAttribute('content', cfg.themeColor);
    if (activeThemeLabel) activeThemeLabel.textContent = cfg.name;
    renderQuoteForTheme(nextId, animateQuote);

    themeRowBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === nextId));
    });

    if (persist) safeStorageSet(STORAGE_THEME_KEY, nextId);
    if (!videoPlaying) paintFallbackBackdrop();
    resizeQuoteCanvas();
    if (prefersReducedMotion) drawQuoteAnimation(4.5, 0);
    if (chime) playTone(cfg.note, 0.018, 0.18);
    if (notify) showToast(`Theme: ${cfg.name}`, 1500);
  }

  themeRowBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.themeChoice;
      if (isValidTheme(chosen)) {
        applyTheme(chosen, { persist: true, notify: true, chime: true, animateQuote: true });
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
      showToast(`Opening ${name}\u2026`, 1600);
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
    '[': 'portal-13', ']': 'portal-14', '\\': 'portal-15', ';': 'portal-16', "'": 'portal-17', ',': 'portal-18', '.': 'portal-19', '`': 'portal-20',
  };

  function launchPortal(el) {
    if (!el || !isSafeHttpsUrl(el.href)) return;
    const name = el.dataset.name || 'app';
    el.classList.add('is-highlighted');
    playTone((parseFloat(el.dataset.note) || 659.25) * 1.2, 0.02, 0.18);
    // Per HTML spec, window.open with 'noopener' always returns null even when opening succeeds.
    window.open(el.href, '_blank', 'noopener,noreferrer');
    showToast(`Opening ${name}\u2026`, 1600);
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
    if (key === 'q') {
      e.preventDefault();
      cycleCurrentThemeQuote();
      return;
    }
    if (Object.prototype.hasOwnProperty.call(SHORTCUT_MAP, key)) {
      e.preventDefault();
      launchPortal(document.getElementById(SHORTCUT_MAP[key]));
    }
  });

  // =========================================================================
  // 7. Lifecycle & Resize (Width-Locked on Mobile Touch, Full on Desktop)
  // =========================================================================
  let started = false;
  function init() {
    if (started) return;
    started = true;
    paintFallbackBackdrop();
    resizeAmbientCanvas();
    seedAmbientParticles();
    resizeQuoteCanvas();
    applyTheme(currentTheme, { persist: false, notify: false, chime: false, animateQuote: false });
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
        drawQuoteAnimation(4.5, 0);
      } else {
        if (bgVideo && videoPlaying) bgVideo.play().catch(() => {});
        startAnimationLoop();
      }
    });
  }

  let lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  let lastResizeHeight = window.innerHeight || document.documentElement.clientHeight || 0;

  window.addEventListener('orientationchange', () => {
    window.setTimeout(() => {
      updateStableVh(true);
      lastResizeWidth = window.innerWidth || document.documentElement.clientWidth || 0;
      lastResizeHeight = window.innerHeight || document.documentElement.clientHeight || 0;
      paintFallbackBackdrop();
      resizeAmbientCanvas();
      seedAmbientParticles();
      resizeQuoteCanvas();
    }, 220);
  }, { passive: true });

  window.addEventListener('resize', () => {
    const curWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    const curHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    // On mobile touch, ignore height-only resizes caused by browser URL bar show/hide
    if (isCoarseTouch && Math.abs(curWidth - lastResizeWidth) <= 1) return;
    if (!isCoarseTouch && Math.abs(curWidth - lastResizeWidth) <= 1 && Math.abs(curHeight - lastResizeHeight) <= 1) return;
    lastResizeWidth = curWidth;
    lastResizeHeight = curHeight;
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
