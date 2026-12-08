/* Chalk & Talk Quest — Stage 1: shell, save system, game loop, food timer */
'use strict';

const SAVE_KEY = 'ctq6';
const W = 960, H = 540;

/* ---------------- save system ---------------- */
function defaultState() {
  return {
    char: null,
    player: '',
    pet: 'Biscuit',
    food: 3,
    away: false,
    done: { diff: false, int: false, seq: false, bin: false },
    pend: { store1: 0, store2: 0 },
    st: {
      diff: mk(), int: mk(), seq: mk(), bin: mk(), quad: mk()
    },
    theory: { att: 0, wrong: 0, crashes: 0, runs: 0 },
    log: [],
    demo: true,
    owned: ['leeho'],
    started: false,
    last: Date.now()
  };
}
function mk() {
  return [0, 1, 2].map(() => ({ heli: null, att: 0, wrong: 0, first: null }));
}

function loadState() {
  let s = defaultState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') s = Object.assign(s, parsed);
    }
  } catch (e) {
    // broken save: reset instead of crashing
    s = defaultState();
  }
  // fill in missing fields from defaults
  const d = defaultState();
  for (const k of Object.keys(d)) if (s[k] === undefined) s[k] = d[k];
  if (!Array.isArray(s.owned) || !s.owned.length) s.owned = ['leeho'];
  if (!Array.isArray(s.log)) s.log = [];
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) { /* storage may be unavailable */ }
  return s;
}

function saveState() {
  S.last = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
}

const S = loadState();

function logEvent(msg) {
  S.log.push({ t: Date.now(), msg });
  saveState();
}

/* ---------------- food timer ---------------- */
const TEST_HOURS_PER_DAY = 2, REAL_HOURS_PER_DAY = 24;
let testMode = false;

function foodTick(now) {
  const hoursPerDay = testMode ? TEST_HOURS_PER_DAY : REAL_HOURS_PER_DAY;
  const hours = (now - S.last) / 3600000;
  if (hours > 0 && !noDrain()) {
    const days = hours / hoursPerDay;
    if (days > 0) {
      S.food = Math.max(0, S.food - days);
      if (S.food === 0 && !S.away) {
        S.away = true;
        logEvent('Pet ran out of food; went home. Rescue mission needed.');
      }
    }
  }
  S.last = now;
  saveState();
}

// food does not drain on character / pet / intro screens
function noDrain() { return ['char', 'pet', 'intro'].includes(Game.sceneName); }

function updateHUD() {
  const days = S.food;
  document.getElementById('hud-days').textContent = days.toFixed(1) + ' days of food';
  document.getElementById('food-fill').style.width =
    Math.max(0, Math.min(100, (days / 10) * 100)) + '%';
  document.getElementById('hud-pet-name').textContent = S.away ? S.pet + ' (away)' : S.pet;
}

/* ---------------- canvas sharpness ---------------- */
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dispScale = rect.width / W;
  let scale = (window.devicePixelRatio || 1) * dispScale;
  scale = Math.min(2.5, Math.max(1, Math.ceil(scale * 4) / 4)); // steps of 0.25, cap 2.5
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingQuality = 'high';
  Game.redraw();
}
window.addEventListener('resize', fitCanvas);

/* ---------------- scene manager ---------------- */
const Game = {
  sceneName: '',
  scene: null,
  register(name, obj) { Game.scenes[name] = obj; },
  scenes: {},
  go(name) {
    Game.sceneName = name;
    Game.scene = Game.scenes[name] || null;
    if (Game.scene && Game.scene.enter) Game.scene.enter();
    Game.redraw();
  },
  redraw() { if (Game.scene && Game.scene.draw) Game.scene.draw(ctx); },
  update(dt) { if (Game.scene && Game.scene.update) Game.scene.update(dt); }
};

/* placeholder character-select scene (full build in Stage 3) */
Game.register('char', {
  enter() {},
  update() {},
  draw(c) {
    // chalkboard background
    c.fillStyle = '#2e4a3a';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 60; i++) {
      c.beginPath();
      c.moveTo(Math.random() * W, Math.random() * H);
      c.lineTo(Math.random() * W, Math.random() * H);
      c.stroke();
    }
    c.strokeStyle = '#7a5230';
    c.lineWidth = 14;
    c.strokeRect(7, 7, W - 14, H - 14);
    // title
    c.fillStyle = '#fdf6df';
    c.font = '48px Caveat, cursive';
    c.textAlign = 'center';
    c.fillText('Choose your character', W / 2, 110);
    // chalk underline
    c.strokeStyle = '#fdf6df';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(W / 2 - 220, 130);
    c.quadraticCurveTo(W / 2, 140, W / 2 + 220, 128);
    c.stroke();
    c.textAlign = 'left';
  }
});

/* ---------------- main loop ---------------- */
let lastFrame = performance.now();
function frame(now) {
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (dt > 0.05) dt = 0.05;
  Game.update(dt);
  Game.redraw();
  requestAnimationFrame(frame);
}

/* ---------------- boot ---------------- */
const testToggle = document.getElementById('test-toggle');
testToggle.checked = testMode;
testToggle.addEventListener('change', () => {
  testMode = testToggle.checked;
  S.last = Date.now(); // avoid a jump when switching modes
  saveState();
  logEvent('Test mode ' + (testMode ? 'on' : 'off'));
});

setInterval(updateHUD, 1000); // keep the days counter ticking

foodTick(Date.now());  // apply time passed since "last" while away
updateHUD();
fitCanvas();
Game.go('char');
requestAnimationFrame(frame);
