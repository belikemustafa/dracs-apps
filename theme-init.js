(function () {
  'use strict';
  var VALID = {
    winter: 1,
    spring: 1,
    summer: 1,
    autumn: 1,
    supernova: 1,
    interstellar: 1,
    berserk: 1,
    onepiece: 1,
    naruto: 1,
    chainsawman: 1,
    jjk: 1,
  };
  var theme = 'winter';
  try {
    var saved = window.localStorage.getItem('dracs_apps_theme_v1');
    if (saved && Object.prototype.hasOwnProperty.call(VALID, saved)) {
      theme = saved;
    }
  } catch (_err) {
    // Ignore storage access errors
  }
  document.documentElement.dataset.theme = theme;
})();
