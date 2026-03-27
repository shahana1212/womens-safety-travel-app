const STEPS = [
  {
    id: 'prep',
    emoji: '🥦',
    name: 'Step 1: Preparation',
    duration: '10–15 mins',
    seconds: 12 * 60,
    substeps: [
      'Wash vegetables thoroughly',
      'Measure all ingredients',
      'Keep everything ready before starting'
    ]
  },
  {
    id: 'heat',
    emoji: '🔥',
    name: 'Step 2: Heating & Base Cooking',
    duration: '5 mins',
    seconds: 5 * 60,
    substeps: [
      'Heat the pan on medium flame',
      'Add oil and let it reach the right temperature'
    ]
  },
  {
    id: 'main',
    emoji: '🍳',
    name: 'Step 3: Main Cooking',
    duration: '15–25 mins',
    seconds: 20 * 60,
    substeps: [
      'Add spices and stir for 1–2 minutes',
      'Add vegetables or main ingredients',
      'Cook on medium flame, stirring every 3–5 minutes'
    ]
  },
  {
    id: 'simmer',
    emoji: '🫕',
    name: 'Step 4: Simmer & Check',
    duration: '5–10 mins',
    seconds: 7 * 60,
    substeps: [
      'Let the food cook slowly on low flame',
      'Check texture, taste, and doneness'
    ]
  },
  {
    id: 'final',
    emoji: '✨',
    name: 'Step 5: Final Touch',
    duration: '2–5 mins',
    seconds: 3 * 60,
    substeps: [
      'Add garnishing',
      'Adjust salt and spices',
      'Turn off the stove on time'
    ]
  },
  {
    id: 'serve',
    emoji: '🍽️',
    name: 'Step 6: Clean & Serve',
    duration: '10 mins',
    seconds: 10 * 60,
    substeps: [
      'Clean as you go',
      'Serve food fresh and warm'
    ]
  }
];

// State per step: { remaining, running, done }
const state = STEPS.map(s => ({ remaining: s.seconds, running: false, done: false }));
const intervals = new Array(STEPS.length).fill(null);

function fmt(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function updateProgress() {
  const doneCount = state.filter(s => s.done).length;
  document.getElementById('progressFill').style.width = (doneCount / STEPS.length * 100) + '%';
  document.getElementById('progressLabel').textContent = `Step ${doneCount} / ${STEPS.length}`;
  document.getElementById('completeMsg').classList.toggle('visible', doneCount === STEPS.length);
}

function renderTimer(i) {
  const s = state[i];
  const display = document.getElementById(`timer-${i}`);
  const btnStart = document.getElementById(`btn-start-${i}`);
  const btnPause = document.getElementById(`btn-pause-${i}`);
  const btnReset = document.getElementById(`btn-reset-${i}`);

  display.textContent = fmt(s.remaining);
  display.className = 'timer-display' + (s.running ? ' running' : '') + (s.done ? ' done-time' : '');

  btnStart.style.display = (!s.running && !s.done) ? 'inline-block' : 'none';
  btnPause.style.display = s.running ? 'inline-block' : 'none';
  btnReset.style.display = (!s.running && s.remaining !== STEPS[i].seconds) ? 'inline-block' : 'none';
}

function startTimer(i) {
  if (state[i].running || state[i].done) return;
  state[i].running = true;
  renderTimer(i);
  intervals[i] = setInterval(() => {
    state[i].remaining--;
    renderTimer(i);
    if (state[i].remaining <= 0) {
      clearInterval(intervals[i]);
      state[i].running = false;
      state[i].remaining = 0;
      renderTimer(i);
      // Play a soft beep via Web Audio
      beep();
    }
  }, 1000);
}

function pauseTimer(i) {
  clearInterval(intervals[i]);
  state[i].running = false;
  renderTimer(i);
}

function resetTimer(i) {
  clearInterval(intervals[i]);
  state[i].running = false;
  state[i].remaining = STEPS[i].seconds;
  renderTimer(i);
}

function markDone(i) {
  clearInterval(intervals[i]);
  state[i].running = false;
  state[i].done = true;
  const item = document.getElementById(`step-${i}`);
  item.classList.remove('active');
  item.classList.add('done');
  renderTimer(i);
  document.getElementById(`btn-done-${i}`).style.display = 'none';
  // Activate next step
  if (i + 1 < STEPS.length) {
    document.getElementById(`step-${i + 1}`).classList.add('active');
  }
  updateProgress();
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.8);
  } catch(e) {}
}

function buildUI() {
  const list = document.getElementById('stepList');
  list.innerHTML = '';
  STEPS.forEach((step, i) => {
    const li = document.createElement('li');
    li.className = 'step-item' + (i === 0 ? ' active' : '');
    li.id = `step-${i}`;

    const substepsHTML = step.substeps.map(s => `<div class="substep">${s}</div>`).join('');

    li.innerHTML = `
      <div class="step-header">
        <span class="step-emoji">${step.emoji}</span>
        <div class="step-meta">
          <div class="step-name">${step.name}</div>
          <div class="step-duration">⏱ ${step.duration}</div>
        </div>
        <span class="done-badge">✅</span>
      </div>
      <div class="substeps">${substepsHTML}</div>
      <div class="timer-row">
        <span class="timer-display" id="timer-${i}">${fmt(step.seconds)}</span>
        <button class="btn-timer btn-start"  id="btn-start-${i}"  onclick="startTimer(${i})">▶ Start</button>
        <button class="btn-timer btn-pause"  id="btn-pause-${i}"  onclick="pauseTimer(${i})" style="display:none">⏸ Pause</button>
        <button class="btn-timer btn-reset-t" id="btn-reset-${i}" onclick="resetTimer(${i})" style="display:none">↺ Reset</button>
        <button class="btn-timer btn-done"   id="btn-done-${i}"  onclick="markDone(${i})">✔ Done</button>
      </div>
    `;
    list.appendChild(li);
  });
  updateProgress();
}

document.getElementById('resetBtn').addEventListener('click', () => {
  intervals.forEach((_, i) => { clearInterval(intervals[i]); intervals[i] = null; });
  STEPS.forEach((s, i) => { state[i] = { remaining: s.seconds, running: false, done: false }; });
  buildUI();
});

buildUI();
