/*  Terraform Mars - main.js
    - Updated: bots require their own resource to purchase
    - Slower bot production rates (10× slower)
    - Menu open/close behavior ensures buttons remain clickable and panels fully collapse
*/

/* ---------- UI / Menu Controls ---------- */
function setOpenButtonsDisplay(value) {
  // devOpen only exists when the page is loaded with ?dev
  ['buyMenuOpen', 'milestonesOpen', 'devOpen'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = value;
  });
}
function hideOpenButtons() { setOpenButtonsDisplay('none'); }
function showOpenButtons() { setOpenButtonsDisplay('block'); }

function openBuyMenu() {
  const panel = document.getElementById('BotStructureTrackerPanel');
  panel.style.width = '420px';
  panel.classList.add('open');
  panel.style.zIndex = '400'; // above buttons while open
  hideOpenButtons();
}
function closeBuyMenu() {
  const panel = document.getElementById('BotStructureTrackerPanel');
  panel.style.width = '0';
  panel.classList.remove('open');
  panel.style.zIndex = '100';
  showOpenButtons();
}

function openMilestones() {
  const panel = document.getElementById('MilestonesPanel');
  panel.style.width = '420px';
  panel.classList.add('open');
  panel.style.zIndex = '400';
  hideOpenButtons();
}
function closeMilestones() {
  const panel = document.getElementById('MilestonesPanel');
  panel.style.width = '0';
  panel.classList.remove('open');
  panel.style.zIndex = '100';
  showOpenButtons();
}

/* ---------- Resource variables ---------- */
let iron = 0;
let titanium = 0;
let copper = 0;
let hydrogen = 0;
let silicon = 0;
let waterIce = 0;
let nitrogen = 0;

/* Income per second from bots (10x slower) */
let ironPS = 0;      // Iron bots: 0.05 / sec each
let titaniumPS = 0;  // Titanium bots: 0.03 / sec each
let copperPS = 0;    // Copper bots: 0.02 / sec each
let hydrogenPS = 0;  // Hydrogen bots: 0.015 / sec each
let siliconPS = 0;   // Silicon bots: 0.01 / sec each
let waterPS = 0;     // Water bots: 0.008 / sec each
let nitrogenPS = 0;  // Nitrogen bots: 0.005 / sec each

/* Bot counts */
let ironBots = 0;
let titaniumBots = 0;
let copperBots = 0;
let hydrogenBots = 0;
let siliconBots = 0;
let waterBots = 0;
let nitrogenBots = 0;

/* Terraform stages / milestones */
const milestones = [
  { id: 0, name: 'Temperature Regulation Facility', purchased: false },
  { id: 1, name: 'Atmospheric Mixer & Pressurizer', purchased: false },
  { id: 2, name: 'Cloud Seeder & Water Cycle Initiator', purchased: false },
  { id: 3, name: 'Renewable Energy Grid', purchased: false },
  { id: 4, name: 'Biodiversity Introduction Dome', purchased: false },
  { id: 5, name: 'Human Habitation Colony', purchased: false }
];
let terraformStage = 0; // 0 = not started
let completionShown = false; // true once the victory screen has been shown

/* ---------- UI refs ---------- */
const ironCount = document.getElementById('iron-count');
const titaniumCount = document.getElementById('titanium-count');
const copperCount = document.getElementById('copper-count');
const hydrogenCount = document.getElementById('hydrogen-count');
const siliconCount = document.getElementById('silicon-count');
const waterCount = document.getElementById('water-count');
const nitrogenCount = document.getElementById('nitrogen-count');

const mineIronBtn = document.getElementById('mineIron-btn');
const mineTitaniumBtn = document.getElementById('mineTitanium-btn');
const mineCopperBtn = document.getElementById('mineCopper-btn');
const mineHydrogenBtn = document.getElementById('mineHydrogen-btn');
const mineSiliconBtn = document.getElementById('mineSilicon-btn');
const mineWaterBtn = document.getElementById('mineWater-btn');
const mineNitrogenBtn = document.getElementById('mineNitrogen-btn');

const buyIronBotBtn = document.getElementById('buyIronBot-btn');
const buyTitaniumBotBtn = document.getElementById('buyTitaniumBot-btn');
const buyCopperBotBtn = document.getElementById('buyCopperBot-btn');
const buyHydrogenBotBtn = document.getElementById('buyHydrogenBot-btn');
const buySiliconBotBtn = document.getElementById('buySiliconBot-btn');
const buyWaterBotBtn = document.getElementById('buyWaterBot-btn');
const buyNitrogenBotBtn = document.getElementById('buyNitrogenBot-btn');


const stageLabel = document.getElementById('stage-label');

/* ---------- Manual mining handlers ---------- */
mineIronBtn.addEventListener('click', () => { iron += 1; updateDisplay(); });

mineTitaniumBtn.addEventListener('click', () => { titanium += 1; updateDisplay(); });
mineCopperBtn.addEventListener('click', () => { copper += 1; updateDisplay(); });
mineHydrogenBtn.addEventListener('click', () => { hydrogen += 1; updateDisplay(); });
mineSiliconBtn.addEventListener('click', () => { silicon += 1; updateDisplay(); });
mineWaterBtn.addEventListener('click', () => { waterIce += 1; updateDisplay(); });
mineNitrogenBtn.addEventListener('click', () => { nitrogen += 1; updateDisplay(); });

/* ---------- Bot purchase handlers (costs include own resource) ---------- */

/* Iron Bot:
   Cost: 10 Iron
   Production: +0.05 iron/sec per bot */
buyIronBotBtn.addEventListener('click', () => {
  const cost = { iron: 10 };
  if (iron >= cost.iron) {
    iron -= cost.iron;
    ironBots += 1;
    ironPS += 0.05;
    if (ironBots === 1) {
      // unlock Titanium manual mining and Titanium bot purchase
      mineTitaniumBtn.disabled = false;
      buyTitaniumBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Titanium Bot:
   Cost: 50 Iron + 5 Titanium
   Production: +0.03 titanium/sec per bot */
buyTitaniumBotBtn.addEventListener('click', () => {
  const cost = { iron: 50, titanium: 5 };
  if (iron >= cost.iron && titanium >= cost.titanium) {
    iron -= cost.iron;
    titanium -= cost.titanium;
    titaniumBots += 1;
    titaniumPS += 0.03;
    if (titaniumBots === 1) {
      mineCopperBtn.disabled = false;
      buyCopperBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Copper Bot:
   Cost: 100 Titanium + 10 Copper
   Production: +0.02 copper/sec per bot */
buyCopperBotBtn.addEventListener('click', () => {
  const cost = { titanium: 100, copper: 10 };
  if (titanium >= cost.titanium && copper >= cost.copper) {
    titanium -= cost.titanium;
    copper -= cost.copper;
    copperBots += 1;
    copperPS += 0.02;
    if (copperBots === 1) {
      mineHydrogenBtn.disabled = false;
      buyHydrogenBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Hydrogen Bot:
   Cost: 250 Copper + 25 Hydrogen
   Production: +0.015 hydrogen/sec per bot */
buyHydrogenBotBtn.addEventListener('click', () => {
  const cost = { copper: 250, hydrogen: 25 };
  if (copper >= cost.copper && hydrogen >= cost.hydrogen) {
    copper -= cost.copper;
    hydrogen -= cost.hydrogen;
    hydrogenBots += 1;
    hydrogenPS += 0.015;
    if (hydrogenBots === 1) {
      mineSiliconBtn.disabled = false;
      buySiliconBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Silicon Bot:
   Cost: 500 Hydrogen + 50 Silicon
   Production: +0.01 silicon/sec per bot */
buySiliconBotBtn.addEventListener('click', () => {
  const cost = { hydrogen: 500, silicon: 50 };
  if (hydrogen >= cost.hydrogen && silicon >= cost.silicon) {
    hydrogen -= cost.hydrogen;
    silicon -= cost.silicon;
    siliconBots += 1;
    siliconPS += 0.01;
    if (siliconBots === 1) {
      mineWaterBtn.disabled = false;
      buyWaterBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Water/Ice Bot:
   Cost: 1000 Silicon + 100 Water/Ice
   Production: +0.008 water/sec per bot */
buyWaterBotBtn.addEventListener('click', () => {
  const cost = { silicon: 1000, waterIce: 100 };
  if (silicon >= cost.silicon && waterIce >= cost.waterIce) {
    silicon -= cost.silicon;
    waterIce -= cost.waterIce;
    waterBots += 1;
    waterPS += 0.008;
    if (waterBots === 1) {
      mineNitrogenBtn.disabled = false;
      buyNitrogenBotBtn.disabled = false;
    }
    updateDisplay();
  }
});

/* Nitrogen Bot:
   Cost: 2000 Water/Ice + 250 Nitrogen
   Production: +0.005 nitrogen/sec per bot */
buyNitrogenBotBtn.addEventListener('click', () => {
  const cost = { waterIce: 2000, nitrogen: 250 };
  if (waterIce >= cost.waterIce && nitrogen >= cost.nitrogen) {
    waterIce -= cost.waterIce;
    nitrogen -= cost.nitrogen;
    nitrogenBots += 1;
    nitrogenPS += 0.005;
    updateDisplay();
  }
});

/* ---------- Milestone costs (mixed resources) ---------- */
const milestoneCosts = [
  { iron: 5000, titanium: 1000, copper: 500, hydrogen: 0, silicon: 0, waterIce: 0, nitrogen: 0 },
  { iron: 25000, titanium: 5000, copper: 3000, hydrogen: 1000, silicon: 0, waterIce: 0, nitrogen: 0 },
  { iron: 80000, titanium: 15000, copper: 0, hydrogen: 5000, silicon: 0, waterIce: 5000, nitrogen: 0 },
  { iron: 200000, titanium: 0, copper: 30000, hydrogen: 0, silicon: 50000, waterIce: 0, nitrogen: 0 },
  { iron: 500000, titanium: 0, copper: 0, hydrogen: 0, silicon: 120000, waterIce: 100000, nitrogen: 20000 },
  { iron: 2000000, titanium: 0, copper: 0, hydrogen: 0, silicon: 400000, waterIce: 500000, nitrogen: 200000 }
];

/* ---------- Milestone purchase handler ---------- */
const milestoneButtons = document.querySelectorAll('.milestone-btn');
milestoneButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const idx = parseInt(btn.getAttribute('data-index'), 10);
    attemptPurchaseMilestone(idx);
  });
});

function attemptPurchaseMilestone(idx) {
  if (idx > 0 && !milestones[idx - 1].purchased) return;

  const cost = milestoneCosts[idx];
  if (
    iron >= (cost.iron || 0) &&
    titanium >= (cost.titanium || 0) &&
    copper >= (cost.copper || 0) &&
    hydrogen >= (cost.hydrogen || 0) &&
    silicon >= (cost.silicon || 0) &&
    waterIce >= (cost.waterIce || 0) &&
    nitrogen >= (cost.nitrogen || 0)
  ) {
    iron -= cost.iron || 0;
    titanium -= cost.titanium || 0;
    copper -= cost.copper || 0;
    hydrogen -= cost.hydrogen || 0;
    silicon -= cost.silicon || 0;
    waterIce -= cost.waterIce || 0;
    nitrogen -= cost.nitrogen || 0;

    milestones[idx].purchased = true;
    terraformStage = idx + 1;

    updateDisplay();
    refreshMilestoneUI();
  } else {
    // could add flash/feedback here
  }
}

/* ---------- Main game loop (resource production) ---------- */
setInterval(() => {
  iron += ironPS;
  titanium += titaniumPS;
  copper += copperPS;
  hydrogen += hydrogenPS;
  silicon += siliconPS;
  waterIce += waterPS;
  nitrogen += nitrogenPS;

  updateDisplay();
}, 1000);

/* ---------- UI helpers ---------- */
function refreshMilestoneUI() {
  for (let i = 0; i < milestones.length; i++) {
    const node = document.getElementById(`milestone-${i}`);
    const btn = node.querySelector('.milestone-btn');

    if (i > 0 && !milestones[i - 1].purchased) {
      node.classList.add('locked');
      btn.disabled = true;
      btn.textContent = 'Locked';
      node.setAttribute('title', `Requires: ${milestones[i - 1].name}`);
      continue;
    }

    if (milestones[i].purchased) {
      node.classList.remove('locked');
      btn.disabled = true;
      btn.textContent = 'Completed';
      node.removeAttribute('title');
      continue;
    }

    const cost = milestoneCosts[i];
    const affordable =
      iron >= (cost.iron || 0) &&
      titanium >= (cost.titanium || 0) &&
      copper >= (cost.copper || 0) &&
      hydrogen >= (cost.hydrogen || 0) &&
      silicon >= (cost.silicon || 0) &&
      waterIce >= (cost.waterIce || 0) &&
      nitrogen >= (cost.nitrogen || 0);

    node.classList.remove('locked');
    btn.disabled = !affordable;
    btn.textContent = affordable ? 'Purchase' : 'Insufficient resources';
    node.removeAttribute('title');
  }

  const stageName = terraformStage === 0 ? 'Not started' : milestones[terraformStage - 1].name;
  const gameComplete = milestones.every(m => m.purchased);
  stageLabel.textContent = `Stage ${terraformStage} / ${milestones.length} - ${stageName}` + (gameComplete ? ' ✓ COMPLETE' : '');
  checkGameComplete(gameComplete);
  updatePlanetVisual();
}

/* ---------- Game completion ---------- */
function checkGameComplete(isComplete) {
  if (!isComplete || completionShown) return;
  completionShown = true;
  saveGame(); // remember the screen was shown so it doesn't pop up on every reload
  setTimeout(showVictoryScreen, 1500); // let the final planet image fade in first
}

function showVictoryScreen() {
  if (document.getElementById('victory-overlay')) return;
  const totalBots = ironBots + titaniumBots + copperBots + hydrogenBots +
                    siliconBots + waterBots + nitrogenBots;

  const overlay = document.createElement('div');
  overlay.id = 'victory-overlay';
  overlay.className = 'victory-overlay';
  overlay.innerHTML = `
    <div class="victory-box">
      <h2>🌍 Mars Terraformed!</h2>
      <p>All ${milestones.length} milestones are complete. The Red Planet is now home to a thriving human colony.</p>
      <p class="victory-stats">Mining bots deployed: <strong>${totalBots}</strong></p>
      <div class="victory-buttons">
        <button id="victory-continue">Keep Playing</button>
        <button id="victory-restart">Start Over</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('victory-continue').addEventListener('click', () => overlay.remove());
  document.getElementById('victory-restart').addEventListener('click', resetGame);
}

/* ---------- Number formatting ---------- */
const NUMBER_SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Q'];

/* 12.35 / 34.5K / 1.2M / 3.4B / 5.6T / 7.8Q */
function formatNumber(n) {
  if (!Number.isFinite(n)) return '0.00';
  if (n < 999.995) return n.toFixed(2);
  const maxTier = NUMBER_SUFFIXES.length - 1;
  let tier = Math.min(Math.floor(Math.log10(n) / 3), maxTier);
  let scaled = n / Math.pow(1000, tier);
  // rounding can push e.g. 999.999K up to "1000K": move to the next tier instead
  if (Number(scaled.toFixed(2)) >= 1000 && tier < maxTier) {
    tier += 1;
    scaled /= 1000;
  }
  if (scaled >= 1000) {
    return scaled.toLocaleString(undefined, { maximumFractionDigits: 0 }) + NUMBER_SUFFIXES[tier];
  }
  return String(parseFloat(scaled.toFixed(2))) + NUMBER_SUFFIXES[tier]; // drops trailing zeros
}

/* Per-second rates: small values need extra decimals (e.g. 0.005) */
function formatRate(n) {
  if (!Number.isFinite(n) || n <= 0) return '0';
  if (n >= 1000) return formatNumber(n);
  if (n >= 10) return n.toFixed(1);
  if (n >= 1) return n.toFixed(2);
  return n.toFixed(3);
}

/* Fills the "Producing: X/sec (Y per bot)" label in the buy menu */
function setRateLabel(prefix, totalPerSec, perBot) {
  const total = document.getElementById(`${prefix}-rate`);
  const each = document.getElementById(`${prefix}-each`);
  if (total) total.textContent = formatRate(totalPerSec);
  if (each) each.textContent = String(perBot);
}

function updateDisplay() {
  ironCount.textContent = formatNumber(Math.max(0, iron));
  titaniumCount.textContent = formatNumber(Math.max(0, titanium));
  copperCount.textContent = formatNumber(Math.max(0, copper));
  hydrogenCount.textContent = formatNumber(Math.max(0, hydrogen));
  siliconCount.textContent = formatNumber(Math.max(0, silicon));
  waterCount.textContent = formatNumber(Math.max(0, waterIce));
  nitrogenCount.textContent = formatNumber(Math.max(0, nitrogen));


  setRateLabel('ironBot', ironPS, BOT_RATES.iron);
  setRateLabel('titaniumBot', titaniumPS, BOT_RATES.titanium);
  setRateLabel('copperBot', copperPS, BOT_RATES.copper);
  setRateLabel('hydrogenBot', hydrogenPS, BOT_RATES.hydrogen);
  setRateLabel('siliconBot', siliconPS, BOT_RATES.silicon);
  setRateLabel('waterBot', waterPS, BOT_RATES.water);
  setRateLabel('nitrogenBot', nitrogenPS, BOT_RATES.nitrogen);

  const botStatNodes = document.querySelectorAll('.stats-row div');
  if (botStatNodes && botStatNodes.length >= 7) {
    botStatNodes[0].innerText = `Iron Bots: ${ironBots}`;
    botStatNodes[1].innerText = `Titanium Bots: ${titaniumBots}`;
    botStatNodes[2].innerText = `Copper Bots: ${copperBots}`;
    botStatNodes[3].innerText = `Hydrogen Bots: ${hydrogenBots}`;
    botStatNodes[4].innerText = `Silicon Bots: ${siliconBots}`;
    botStatNodes[5].innerText = `Water Bots: ${waterBots}`;
    botStatNodes[6].innerText = `Nitrogen Bots: ${nitrogenBots}`;
  }

  refreshMilestoneUI();
}
/* ---------------------------
   Planet visual / stage sync
   ---------------------------
   Expects images in: images/mars0.png ... images/mars6.png
   Image index = terraformStage (0..6). If terraformStage > 6, clamps to 6.
   --------------------------- */

/* Preload planet images */
const marsImages = [];
for (let i = 0; i <= 6; i++) {
  const img = new Image();
  img.src = `images/mars${i}.png`;
  marsImages.push(img);
}

/* Planet DOM ref */
const planetEl = document.getElementById('planet');

/* Helper: update planet visual to match terraformStage */
function updatePlanetVisual() {
  // clamp stage to available image indices
  const idx = Math.max(0, Math.min(terraformStage, 6));
  const newSrc = `images/mars${idx}.png`;

  // if same src already set, do nothing
  if (planetEl.getAttribute('src') === newSrc) return;

  // fade out, swap src, fade in
  planetEl.classList.add('fade-out');

  // Wait for fade-out transition (match CSS 1s)
  setTimeout(() => {
    planetEl.setAttribute('src', newSrc);
    // force reflow then fade in
    requestAnimationFrame(() => {
      planetEl.classList.remove('fade-out');
      planetEl.classList.add('fade-in');
      // remove the fade-in class after transition to keep classes tidy
      setTimeout(() => planetEl.classList.remove('fade-in'), 1100);
    });
  }, 600); // slightly shorter than full fade to make transition smooth
}

/* ---------------------------
   Save / Load / Reset
   --------------------------- */
const SAVE_KEY = 'terraformMarsSave';
const SAVE_VERSION = 1;
const AUTOSAVE_MS = 5000;
const MAX_OFFLINE_SECONDS = 8 * 60 * 60; // cap offline progress at 8 hours
let resetting = false; // blocks any save after a reset has been triggered

/* Per-bot production rates (keep in sync with the purchase handlers above) */
const BOT_RATES = {
  iron: 0.05, titanium: 0.03, copper: 0.02, hydrogen: 0.015,
  silicon: 0.01, water: 0.008, nitrogen: 0.005
};

function recomputeRates() {
  ironPS = ironBots * BOT_RATES.iron;
  titaniumPS = titaniumBots * BOT_RATES.titanium;
  copperPS = copperBots * BOT_RATES.copper;
  hydrogenPS = hydrogenBots * BOT_RATES.hydrogen;
  siliconPS = siliconBots * BOT_RATES.silicon;
  waterPS = waterBots * BOT_RATES.water;
  nitrogenPS = nitrogenBots * BOT_RATES.nitrogen;
}

/* Re-enable the manual-mine and buy buttons that earlier purchases unlock */
function applyUnlocks() {
  mineTitaniumBtn.disabled = buyTitaniumBotBtn.disabled = ironBots < 1;
  mineCopperBtn.disabled = buyCopperBotBtn.disabled = titaniumBots < 1;
  mineHydrogenBtn.disabled = buyHydrogenBotBtn.disabled = copperBots < 1;
  mineSiliconBtn.disabled = buySiliconBotBtn.disabled = hydrogenBots < 1;
  mineWaterBtn.disabled = buyWaterBotBtn.disabled = siliconBots < 1;
  mineNitrogenBtn.disabled = buyNitrogenBotBtn.disabled = waterBots < 1;
}

function saveGame() {
  if (resetting) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      version: SAVE_VERSION,
      savedAt: Date.now(),
      resources: { iron, titanium, copper, hydrogen, silicon, waterIce, nitrogen },
      bots: { ironBots, titaniumBots, copperBots, hydrogenBots, siliconBots, waterBots, nitrogenBots },
      milestones: milestones.map(m => m.purchased),
      completionShown
    }));
  } catch (e) {
    console.warn('Could not save game:', e);
  }
}

/* Returns the number of offline seconds that were credited (0 if no save) */
function loadGame() {
  let data;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return 0;
    data = JSON.parse(raw);
  } catch (e) {
    console.warn('Could not read save:', e);
    return 0;
  }
  if (!data || data.version !== SAVE_VERSION) return 0;

  const num = (v) => (Number.isFinite(v) && v >= 0 ? v : 0);
  const r = data.resources || {};
  const b = data.bots || {};

  iron = num(r.iron);
  titanium = num(r.titanium);
  copper = num(r.copper);
  hydrogen = num(r.hydrogen);
  silicon = num(r.silicon);
  waterIce = num(r.waterIce);
  nitrogen = num(r.nitrogen);

  ironBots = Math.floor(num(b.ironBots));
  titaniumBots = Math.floor(num(b.titaniumBots));
  copperBots = Math.floor(num(b.copperBots));
  hydrogenBots = Math.floor(num(b.hydrogenBots));
  siliconBots = Math.floor(num(b.siliconBots));
  waterBots = Math.floor(num(b.waterBots));
  nitrogenBots = Math.floor(num(b.nitrogenBots));

  (data.milestones || []).forEach((p, i) => {
    if (milestones[i]) milestones[i].purchased = !!p;
  });
  terraformStage = milestones.filter(m => m.purchased).length;
  completionShown = data.completionShown === true;

  recomputeRates();
  applyUnlocks();

  // Offline progress: credit what the bots produced while the page was closed
  const elapsed = Number.isFinite(data.savedAt)
    ? Math.min(Math.max((Date.now() - data.savedAt) / 1000, 0), MAX_OFFLINE_SECONDS)
    : 0;
  iron += ironPS * elapsed;
  titanium += titaniumPS * elapsed;
  copper += copperPS * elapsed;
  hydrogen += hydrogenPS * elapsed;
  silicon += siliconPS * elapsed;
  waterIce += waterPS * elapsed;
  nitrogen += nitrogenPS * elapsed;
  return elapsed;
}

/* Dev/testing: wipes the save and restarts. Also callable from the console: resetGame() */
function resetGame() {
  if (!confirm('Reset all progress? This cannot be undone.')) return;
  resetting = true;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  location.reload();
}
window.resetGame = resetGame;

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `${Math.floor(seconds)}s`;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('hide'), 4000);
  setTimeout(() => toast.remove(), 5000);
}

/* Initialize UI from save (if any) */
const offlineSeconds = loadGame();
planetEl.setAttribute('src', `images/mars${Math.min(terraformStage, 6)}.png`); // no fade on load
updateDisplay();
if (offlineSeconds >= 30) {
  showToast(`Welcome back! Your bots kept working for ${formatDuration(offlineSeconds)}.`);
}

/* Autosave */
setInterval(saveGame, AUTOSAVE_MS);
window.addEventListener('beforeunload', saveGame);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveGame(); });

/* ---------------------------
   Dev Tools menu (only when the URL has ?dev, e.g. index.html?dev)
   To add a tool, add one entry to DEV_ACTIONS below.
   --------------------------- */
if (new URLSearchParams(location.search).has('dev')) {
  function addToAll(n) {
    iron += n; titanium += n; copper += n; hydrogen += n;
    silicon += n; waterIce += n; nitrogen += n;
    updateDisplay();
  }

  const DEV_ACTIONS = [
    { label: 'Reset Game', desc: 'Wipe the save and restart from zero.', run: resetGame },
    { label: '+1,000 of every resource', run: () => addToAll(1000) },
    { label: '+100,000 of every resource', run: () => addToAll(100000) },
    {
      label: '+10 of every bot',
      desc: 'Also unlocks the mining/buy buttons they gate.',
      run: () => {
        ironBots += 10; titaniumBots += 10; copperBots += 10; hydrogenBots += 10;
        siliconBots += 10; waterBots += 10; nitrogenBots += 10;
        recomputeRates(); applyUnlocks(); updateDisplay();
      }
    },
    {
      label: 'Skip ahead 1 hour',
      desc: 'Credits one hour of current bot production.',
      run: () => {
        const t = 3600;
        iron += ironPS * t; titanium += titaniumPS * t; copper += copperPS * t;
        hydrogen += hydrogenPS * t; silicon += siliconPS * t;
        waterIce += waterPS * t; nitrogen += nitrogenPS * t;
        updateDisplay();
      }
    },
    {
      label: 'Complete next milestone',
      desc: 'Free. Advances the planet to the next stage.',
      run: () => {
        const next = milestones.find(m => !m.purchased);
        if (!next) return;
        next.purchased = true;
        terraformStage = milestones.filter(m => m.purchased).length;
        updateDisplay();
      }
    },
    { label: 'Save now', desc: 'Force an immediate save.', run: saveGame }
  ];

  const devPanel = document.createElement('div');
  devPanel.id = 'DevPanel';
  devPanel.className = 'devpanel';

  const devClose = document.createElement('button');
  devClose.className = 'closebtn';
  devClose.textContent = '✕';
  devClose.addEventListener('click', closeDevMenu);
  devPanel.appendChild(devClose);

  const devTitle = document.createElement('h3');
  devTitle.className = 'panel-title';
  devTitle.textContent = 'Dev Tools';
  devPanel.appendChild(devTitle);

  DEV_ACTIONS.forEach(action => {
    const row = document.createElement('div');
    row.className = 'dev-action';
    const btn = document.createElement('button');
    btn.textContent = action.label;
    btn.addEventListener('click', action.run);
    row.appendChild(btn);
    if (action.desc) {
      const d = document.createElement('p');
      d.textContent = action.desc;
      row.appendChild(d);
    }
    devPanel.appendChild(row);
  });
  document.body.appendChild(devPanel);

  const devOpenBtn = document.createElement('button');
  devOpenBtn.id = 'devOpen';
  devOpenBtn.className = 'openbtn dev';
  devOpenBtn.textContent = '🛠 Dev Tools';
  devOpenBtn.addEventListener('click', openDevMenu);
  document.body.appendChild(devOpenBtn);

  function openDevMenu() {
    devPanel.style.width = '420px';
    devPanel.classList.add('open');
    devPanel.style.zIndex = '400';
    hideOpenButtons();
  }
  function closeDevMenu() {
    devPanel.style.width = '0';
    devPanel.classList.remove('open');
    devPanel.style.zIndex = '100';
    showOpenButtons();
  }
}

/* ---------------------------
   Starfield background
   --------------------------- */
(function createStarfield() {
  const field = document.createElement('div');
  field.id = 'starfield';
  document.body.prepend(field);

  const STAR_COUNT = 150;
  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() < 0.85 ? 1 + Math.random() : 2 + Math.random() * 1.5; // mostly small, a few bright
    const baseOpacity = 0.4 + Math.random() * 0.6;
    star.style.width = star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--base-opacity', baseOpacity.toFixed(2));
    star.style.animationDuration = `${3 + Math.random() * 5}s`;
    star.style.animationDelay = `${-Math.random() * 8}s`;
    field.appendChild(star);
  }
})();