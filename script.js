// ===================== STATE =====================
let selectedMood = 'cool';
let rageLevel = 0;
let predictionHistory = [];
let changeCount = 0;
let isAnimating = false;

// ===================== CINEMATIC INTRO =====================
window.addEventListener('load', () => {
  const intro = document.getElementById('cinematic-intro');
  setTimeout(() => {
    intro.style.transition = 'opacity 1s ease';
    intro.style.opacity = '0';
    setTimeout(() => {
      intro.style.display = 'none';
      document.getElementById('app').classList.remove('hidden');
      startEyeTracking();
    }, 1000);
  }, 7000);
});

function skipIntro() {
  const intro = document.getElementById('cinematic-intro');
  intro.style.transition = 'opacity 0.5s ease';
  intro.style.opacity = '0';
  setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
    startEyeTracking();
  }, 500);
}

// ===================== EVIL EYE TRACKING =====================
function startEyeTracking() {
  document.addEventListener('mousemove', (e) => {
    const inner = document.getElementById('eye-inner');
    const eyeOuter = document.getElementById('eye-outer');
    if (!eyeOuter) return;
    const rect = eyeOuter.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(6, Math.hypot(dx, dy) / 10);
    inner.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`;
  });

  // Periodic blink
  setInterval(() => {
    const wrapper = document.getElementById('evil-eye-wrapper');
    wrapper.classList.add('blink');
    setTimeout(() => wrapper.classList.remove('blink'), 400);
  }, 4000 + Math.random() * 3000);
}

// ===================== MOOD SELECTOR =====================
function selectMood(btn) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedMood = btn.dataset.mood;
}

// ===================== DYNAMIC BACKGROUND =====================
function updateBackground(color) {
  const colorMap = {
    red: ['#3b0a0a','#7f1d1d'], blue: ['#0a1628','#1e3a5f'],
    green: ['#0a1f0a','#14532d'], yellow: ['#2a1f00','#78350f'],
    purple: ['#1a0533','#3b0764'], pink: ['#2d0a1e','#831843'],
    orange: ['#2a0f00','#7c2d12'], black: ['#0a0a0a','#1a1a1a'],
    white: ['#1a1a2e','#16213e'], gold: ['#1a1200','#78350f'],
    cyan: ['#001a2e','#0e4166'], teal: ['#001a1a','#134e4a'],
    grey: ['#111827','#1f2937'], gray: ['#111827','#1f2937'],
    brown: ['#1c0f00','#431407'], violet: ['#150520','#2e1065'],
  };
  const key = color.toLowerCase().trim();
  const found = Object.keys(colorMap).find(k => key.includes(k));
  if (found) {
    const [c1, c2] = colorMap[found];
    document.body.style.background = `radial-gradient(ellipse at top, ${c2} 0%, ${c1} 60%)`;
  }
}

// ===================== INPUT VALIDATION =====================
function validateInputs() {
  const name = document.getElementById('name').value.trim();
  const color = document.getElementById('color').value.trim();
  const hobby = document.getElementById('hobby').value.trim();
  const err = document.getElementById('error-msg');
  if (!name || !color || !hobby) {
    err.classList.remove('hidden');
    setTimeout(() => err.classList.add('hidden'), 3000);
    return false;
  }
  err.classList.add('hidden');
  return true;
}

// ===================== PREDICTIONS =====================
const moodPredictions = {
  cool: (n, c, h, y) => [
    `${n}, in ${y} you'll invent a ${c}-colored ${h} suit. NASA will beg for it. You'll say "nah."`,
    `By ${y}, ${n}'s ${h} skills will be so elite that other humans form a religion around you. ${c} becomes sacred.`,
    `${n}'s ${c} aesthetic and ${h} obsession will merge into a billion-dollar brand in ${y}. Your exes will cry.`,
    `In ${y}, ${n} opens a ${h} academy for robots. They graduate. You don't give diplomas. You give ${c} hats.`,
    `${n}, the United Nations in ${y} will ask you to solve world peace through ${h}. You'll do it in 20 minutes and leave.`,
  ],
  lazy: (n, c, h, y) => [
    `${n}, in ${y} you'll accidentally invent a ${c} ${h}-bot because you were too lazy to do it yourself. It wins a Nobel Prize. You're napping.`,
    `By ${y}, ${n} will set the world record for doing ${h} while asleep. The ${c} medals just pile up. You won't collect them.`,
    `${n}'s backup plan in ${y}: sell ${c} ${h} courses online. You record one video in pajamas. It makes millions. You go back to sleep.`,
    `In ${y}, ${n} accidentally becomes a ${h} guru because one lazy ${c}-colored post went viral. You still don't know how.`,
    `${n}, scientists in ${y} will study how someone this lazy at ${h} somehow became this iconic in ${c} spaces. No conclusions found.`,
  ],
  chaotic: (n, c, h, y) => [
    `${n}, in ${y} you'll attempt ${h} while skydiving in a ${c} suit and accidentally discover a new country. It smells weird.`,
    `By ${y}, ${n} starts a ${c} cult dedicated to extreme ${h}. It accidentally becomes a legitimate government. You resign on day 2.`,
    `In ${y}, ${n} yells "${h}!!" at a UN summit. The resulting chaos accidentally solves 3 global crises. ${c} flags go up everywhere.`,
    `${n}, in ${y} you microwave your ${c} ${h} equipment at 3am and accidentally open a portal. Something comes through. It waves.`,
    `Scientists in ${y} blame ${n}'s chaotic ${h} experiments for the mysterious ${c} cloud over Antarctica. No comment. Eyebrows raised.`,
  ],
  iconic: (n, c, h, y) => [
    `${n}, in ${y} TIME Magazine names you "The ${c} Icon of the Century" for your legendary ${h} journey. The cover is stunning. Obviously.`,
    `By ${y}, the word "${h}" is officially replaced by "${n}" in the dictionary. ${c} is renamed too. Linguists weep. You glow.`,
    `${n}, in ${y} your ${h} skills earn you 3 Oscars, a Grammy, and a constellation named after you. It glows ${c}.`,
    `In ${y}, ${n} is invited to redesign the moon. You make it ${c}. Everyone agrees it's better. No one voted. No one needed to.`,
    `${n}, future civilizations in ${y} will worship a ${c} statue of you doing ${h}. It is your best angle. Obviously.`,
  ],
};

const roasts = (n, c, h) => [
  `${n}, your favorite color is ${c}?? That tells me EVERYTHING. No wonder your ${h} looks like that. Bless your heart.`,
  `Okay ${n}, let's be real — ${h} as a hobby?? In ${c}?? The audacity. The AUDACITY. We're not saying it's embarrassing. We're just saying... it is.`,
  `${n}, the fact that you typed "${c}" as your favorite color with that energy while doing ${h} in your free time... 💀 We need to talk.`,
  `${n}? ${c}? ${h}?? This is a cry for help. A very colorful, very confused cry for help. The Oracle is concerned.`,
  `Listen ${n}, your ${h} phase will end. The ${c} obsession will fade. But this moment? This will live in the Oracle's memory forever as a warning.`,
  `${n}, your ${h} skills are impressive... for someone whose favorite color is ${c}. The bar was underground. You found a way lower.`,
];

function getRarity() {
  const r = Math.random();
  if (r < 0.35) return { label: 'COMMON', cls: 'rarity-common' };
  if (r < 0.65) return { label: 'RARE', cls: 'rarity-rare' };
  if (r < 0.85) return { label: 'LEGENDARY ✨', cls: 'rarity-legendary' };
  return { label: '☠️ ULTRA CURSED ☠️', cls: 'rarity-cursed' };
}

// ===================== PREDICT FUTURE =====================
async function predictFuture() {
  if (isAnimating) return;
  if (!validateInputs()) return;

  const name = document.getElementById('name').value.trim();
  const color = document.getElementById('color').value.trim();
  const hobby = document.getElementById('hobby').value.trim();

  updateBackground(color);
  activateEye();
  resetChangeSection();
  isAnimating = true;

  const year = 2025 + Math.floor(Math.random() * 20);
  const pool = moodPredictions[selectedMood](name, color, hobby, year);
  const prediction = pool[Math.floor(Math.random() * pool.length)];
  const rarity = getRarity();

  // Show crystal ball
  document.getElementById('crystal-ball-wrapper').classList.remove('hidden');
  document.getElementById('card-wrapper').classList.add('hidden');
  document.getElementById('reaction-section').classList.add('hidden');
  document.getElementById('change-section').classList.add('hidden');

  // Oracle status messages
  const statusMessages = [
    "Consulting the cosmos...",
    "Reading your chaotic energy...",
    "The stars are judging you...",
    "Processing your life choices...",
    "The Oracle is... concerned...",
    "Almost ready to expose you...",
  ];
  let si = 0;
  const statusEl = document.getElementById('oracle-status');
  const statusInterval = setInterval(() => {
    statusEl.textContent = statusMessages[si++ % statusMessages.length];
  }, 600);

  // Slot machine fake predictions
  const fakePreds = [
    "You will become a meme...",
    "Aliens are watching...",
    "Your future is... odd...",
    "The universe is buffering...",
    "Loading your destiny...",
    "ERROR 404: Normal life not found...",
  ];
  const ballText = document.getElementById('ball-text');
  let fi = 0;
  const slotInterval = setInterval(() => {
    ballText.style.opacity = '0';
    setTimeout(() => {
      ballText.textContent = ['🌀','⚡','🔮','✨','💫','🌌'][fi % 6];
      ballText.style.opacity = '1';
    }, 150);
    fi++;
  }, 300);

  await sleep(3200);
  clearInterval(statusInterval);
  clearInterval(slotInterval);

  // Lightning!
  triggerLightning();

  await sleep(400);

  // Hide crystal ball, show card
  document.getElementById('crystal-ball-wrapper').classList.add('hidden');

  // Set card content
  const rarityBadge = document.getElementById('rarity-badge');
  rarityBadge.textContent = rarity.label;
  rarityBadge.className = `${rarity.cls}`;

  document.getElementById('prediction-text').textContent = '';
  document.getElementById('fortune-card').classList.remove('flipped');
  document.getElementById('card-wrapper').classList.remove('hidden');

  // Typewriter after flip
  await sleep(300);
  document.getElementById('fortune-card').classList.add('flipped');

  await sleep(900);
  typeWriter(document.getElementById('prediction-text'), '🔮 ' + prediction, 28);

  // Confetti for legendary/cursed
  if (rarity.cls.includes('legendary') || rarity.cls.includes('cursed')) {
    await sleep(500);
    launchConfetti();
  }

  await sleep(500);
  document.getElementById('reaction-section').classList.remove('hidden');
  document.getElementById('change-section').classList.remove('hidden');
  document.getElementById('history-section').classList.remove('hidden');

  addToHistory(prediction, rarity.label);
  isAnimating = false;
}

// ===================== ROAST MODE =====================
async function roastMode() {
  if (isAnimating) return;
  if (!validateInputs()) return;

  const name = document.getElementById('name').value.trim();
  const color = document.getElementById('color').value.trim();
  const hobby = document.getElementById('hobby').value.trim();

  updateBackground(color);
  activateEye();
  isAnimating = true;

  const roastPool = roasts(name, color, hobby);
  const roast = roastPool[Math.floor(Math.random() * roastPool.length)];
  const rarity = { label: '🔥 ROASTED 🔥', cls: 'rarity-cursed' };

  document.getElementById('crystal-ball-wrapper').classList.remove('hidden');
  document.getElementById('card-wrapper').classList.add('hidden');
  document.getElementById('reaction-section').classList.add('hidden');
  document.getElementById('change-section').classList.add('hidden');

  const statusEl = document.getElementById('oracle-status');
  const roastStatuses = [
    "Analyzing your life choices...",
    "Oh no. Oh no no no...",
    "This is going to hurt...",
    "Preparing the roast...",
    "Zero chill loading...",
  ];
  let ri = 0;
  const si = setInterval(() => { statusEl.textContent = roastStatuses[ri++ % roastStatuses.length]; }, 600);
  document.getElementById('ball-text').textContent = '🔥';

  await sleep(2800);
  clearInterval(si);
  triggerLightning();
  await sleep(400);

  document.getElementById('crystal-ball-wrapper').classList.add('hidden');

  const rarityBadge = document.getElementById('rarity-badge');
  rarityBadge.textContent = rarity.label;
  rarityBadge.className = rarity.cls;
  document.getElementById('prediction-text').textContent = '';
  document.getElementById('fortune-card').classList.remove('flipped');
  document.getElementById('card-wrapper').classList.remove('hidden');

  await sleep(300);
  document.getElementById('fortune-card').classList.add('flipped');
  await sleep(900);
  typeWriter(document.getElementById('prediction-text'), '🎤 ' + roast, 28);

  launchConfetti();
  await sleep(500);
  document.getElementById('reaction-section').classList.remove('hidden');
  document.getElementById('change-section').classList.remove('hidden');
  document.getElementById('history-section').classList.remove('hidden');
  addToHistory(roast, '🔥 ROASTED');
  isAnimating = false;
}

// ===================== REACTIONS =====================
const reactionResponses = {
  dead: [
    "💀 As you should be. The Oracle has spoken.",
    "RIP. The future is non-negotiable.",
    "Your tombstone will say '${name} tried to escape. They did not.'",
    "Flatline confirmed. Accept it. Embrace it.",
  ],
  whyme: [
    "😭 Why you? The Oracle asked the same thing. No answers were found.",
    "The universe chose you specifically. Take that personally.",
    "Why you? Because karma has a memory and apparently a grudge.",
    "We asked 'why not you?' The universe said 'exactly.' Sorry.",
  ],
  knew: [
    "👑 Of course you knew. The iconic always do.",
    "Your destiny was always this embarrassingly legendary. Accept the crown.",
    "You KNEW. That's either wisdom or trauma. Both are valid.",
    "The Oracle is unsurprised. You were always this chaotic.",
  ],
};

function react(type) {
  const responses = reactionResponses[type];
  const msg = responses[Math.floor(Math.random() * responses.length)];
  const el = document.getElementById('reaction-response');
  el.textContent = msg;
  el.style.animation = 'none';
  setTimeout(() => el.style.animation = 'fadeIn 0.4s ease', 10);
}

// ===================== CHANGE FUTURE / RAGE =====================
const scoldMessages = [
  "🚫 THE UNIVERSE SAYS NO.",
  "😤 Nice try. SIT DOWN.",
  "🌌 YOUR FATE IS SEALED. STOP.",
  "☠️ THE ORACLE IS GETTING ANNOYED.",
  "🔒 DESTINY IS NOT A SUGGESTION BOX.",
  "😡 STOP. CLICKING. THIS. BUTTON.",
  "🌋 THE UNIVERSE IS LOSING ITS PATIENCE.",
  "💀 YOUR FUTURE IS BOLTED SHUT. GOODBYE.",
  "⚠️ ONE MORE CLICK AND THE ORACLE QUITS.",
  "🤬 FINE. YOUR NEW FUTURE: ETERNAL EMBARRASSMENT. HAPPY?",
];

function changeFuture() {
  changeCount++;
  rageLevel = Math.min(100, rageLevel + 12);

  document.getElementById('rage-bar').style.width = rageLevel + '%';
  document.getElementById('rage-percent').textContent = rageLevel + '%';

  const idx = Math.min(changeCount - 1, scoldMessages.length - 1);
  const scold = document.getElementById('scold-msg');
  scold.textContent = scoldMessages[idx];
  scold.style.animation = 'none';
  setTimeout(() => scold.style.animation = 'fadeIn 0.3s ease', 10);

  // Screen flash
  document.getElementById('rage-screen').classList.add('active');
  setTimeout(() => document.getElementById('rage-screen').classList.remove('active'), 1000);

  // At 100% - UNIVERSE ANGRY
  if (rageLevel >= 100) {
    setTimeout(() => {
      const overlay = document.getElementById('universe-angry');
      overlay.classList.add('show');
    }, 600);
  }

  // Shake the button
  const btn = document.getElementById('change-btn');
  btn.style.animation = 'shake 0.4s ease';
  setTimeout(() => btn.style.animation = '', 500);
}

function resetChangeSection() {
  changeCount = 0;
  rageLevel = 0;
  document.getElementById('rage-bar').style.width = '0%';
  document.getElementById('rage-percent').textContent = '0%';
  document.getElementById('scold-msg').textContent = '';
}

// ===================== HISTORY =====================
function addToHistory(text, rarity) {
  predictionHistory.unshift({ text, rarity });
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('history-list');
  list.innerHTML = predictionHistory.map(item =>
    `<div class="history-item"><span style="opacity:0.5;font-size:0.7rem">${item.rarity}</span><br>${item.text}</div>`
  ).join('');
}

function clearHistory() {
  predictionHistory = [];
  document.getElementById('history-list').innerHTML = '';
}

// ===================== TYPEWRITER =====================
function typeWriter(el, text, speed = 30) {
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

// ===================== EYE ACTIVATE =====================
function activateEye() {
  const wrapper = document.getElementById('evil-eye-wrapper');
  wrapper.classList.add('activated');
  setTimeout(() => wrapper.classList.remove('activated'), 4000);
}

// ===================== LIGHTNING =====================
function triggerLightning() {
  const canvas = document.getElementById('lightning-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let flashes = 0;
  const maxFlashes = 4;

  function drawBolt(x1, y1, x2, y2, roughness, ctx) {
    if (Math.hypot(x2 - x1, y2 - y1) < 5) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      return;
    }
    const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * roughness;
    const my = (y1 + y2) / 2 + (Math.random() - 0.5) * roughness;
    drawBolt(x1, y1, mx, my, roughness / 2, ctx);
    drawBolt(mx, my, x2, y2, roughness / 2, ctx);
  }

  function flash() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = `rgba(168, 85, 247, ${0.8 + Math.random() * 0.2})`;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = '#a855f7';
    ctx.shadowBlur = 15;

    for (let i = 0; i < 3; i++) {
      const startX = Math.random() * canvas.width;
      drawBolt(startX, 0, startX + (Math.random() - 0.5) * 200, canvas.height * 0.6, 120, ctx);
    }

    flashes++;
    if (flashes < maxFlashes) {
      setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setTimeout(flash, 100 + Math.random() * 100);
      }, 80);
    } else {
      setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 150);
    }
  }

  flash();
}

// ===================== CONFETTI =====================
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -10 - Math.random() * 100,
    w: 6 + Math.random() * 8,
    h: 10 + Math.random() * 6,
    color: ['#a855f7','#fbbf24','#ef4444','#3b82f6','#10b981','#f97316'][Math.floor(Math.random()*6)],
    speed: 2 + Math.random() * 4,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 6,
    drift: (Math.random() - 0.5) * 2,
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x + p.w/2, p.y + p.h/2);
      ctx.rotate(p.angle * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
      p.y += p.speed; p.x += p.drift; p.angle += p.spin;
    });
    frame++;
    if (frame < 160) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

// ===================== FLIP CARD =====================
function flipCard() {
  document.getElementById('fortune-card').classList.toggle('flipped');
}

// ===================== UNIVERSE ANGRY CLOSE =====================
function closeAngry() {
  document.getElementById('universe-angry').classList.remove('show');
  rageLevel = 0;
  changeCount = 0;
  document.getElementById('rage-bar').style.width = '0%';
  document.getElementById('rage-percent').textContent = '0%';
}

// ===================== HELPERS =====================
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

document.addEventListener('DOMContentLoaded', () => {
  const div = document.createElement('div');
  div.id = 'universe-angry';
  div.innerHTML = `
    <h2>🌋 THE UNIVERSE IS FURIOUS 🌋</h2>
    <p>You have angered the cosmic order.<br>Your future is now EXTRA cursed. Congratulations.</p>
    <button onclick="closeAngry()">I accept my fate 💀</button>
  `;
  document.body.appendChild(div);

  const rageScreen = document.createElement('div');
  rageScreen.id = 'rage-screen';
  document.body.appendChild(rageScreen);
});