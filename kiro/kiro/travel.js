const STORAGE_KEY = 'travel_safety_checklist';

const STEPS = [
  {
    id: 'route',
    emoji: '🛣️',
    name: 'Step 1: Plan My Route',
    desc: 'Use Google Maps to choose well-lit, busy, and frequently used routes.',
    chips: ['Well-lit roads', 'Busy areas', 'Avoid isolated paths'],
    links: [
      { label: '🗺️ Open Google Maps', url: 'https://maps.google.com' }
    ]
  },
  {
    id: 'stops',
    emoji: '📍',
    name: 'Step 2: Identify Safe Stops',
    desc: 'Search for top-rated restaurants, safe cafes, family-friendly restrooms, and hotels with 4+ ratings.',
    chips: ['4⭐ and above', 'Good reviews', 'Active customer presence'],
    links: [
      { label: '🍽️ Restaurants nearby', url: 'https://www.google.com/maps/search/top+rated+restaurants+near+me' },
      { label: '☕ Safe cafes', url: 'https://www.google.com/maps/search/safe+cafes+near+me' },
      { label: '🚻 Restrooms', url: 'https://www.google.com/maps/search/family+friendly+restrooms+near+me' },
      { label: '🏨 Hotels 4+', url: 'https://www.google.com/maps/search/hotels+with+4+star+rating+near+me' }
    ]
  },
  {
    id: 'reviews',
    emoji: '⭐',
    name: 'Step 3: Check Reviews Carefully',
    desc: 'Read recent reviews to ensure the place is safe, hygienic, and suitable for women travelers.',
    chips: ['Recent reviews', 'Safety mentions', 'Hygiene ratings'],
    links: []
  },
  {
    id: 'location',
    emoji: '📡',
    name: 'Step 4: Share My Location',
    desc: 'Enable live location sharing with trusted contacts while traveling.',
    chips: ['Live location on', 'Trusted contacts notified'],
    links: [
      { label: '📲 Share via Google Maps', url: 'https://maps.google.com' }
    ]
  },
  {
    id: 'stay',
    emoji: '🏨',
    name: 'Step 5: Choose Safe Stay Options',
    desc: 'Prefer reputed hotels in busy areas with 24/7 reception and security.',
    chips: ['Verified stays', 'Busy location', '24/7 security'],
    links: [
      { label: '🔍 Find safe hotels', url: 'https://www.google.com/maps/search/safe+hotels+near+me' }
    ]
  },
  {
    id: 'travel',
    emoji: '🚗',
    name: 'Step 6: During Travel',
    desc: 'Stop only at verified places found on Google Maps — not random or isolated spots.',
    chips: ['Verified stops only', 'Stay on planned route'],
    links: [
      { label: '🗺️ Navigate now', url: 'https://maps.google.com' }
    ]
  },
  {
    id: 'emergency',
    emoji: '🆘',
    name: 'Step 7: Emergency Readiness',
    desc: 'Keep emergency contacts saved. Use Google Maps to quickly locate nearby police stations or hospitals.',
    chips: ['Emergency contacts saved', 'Police stations', 'Hospitals nearby'],
    links: [
      { label: '🚔 Police stations', url: 'https://www.google.com/maps/search/police+station+near+me' },
      { label: '🏥 Hospitals', url: 'https://www.google.com/maps/search/hospital+near+me' }
    ]
  }
];

let done = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(done)); }

function updateProgress() {
  const count = done.length;
  document.getElementById('progressFill').style.width = (count / STEPS.length * 100) + '%';
  document.getElementById('progressLabel').textContent = `${count} / ${STEPS.length} steps`;
  document.getElementById('completeMsg').classList.toggle('visible', count === STEPS.length);
}

function toggle(id) {
  done = done.includes(id) ? done.filter(d => d !== id) : [...done, id];
  save();
  const item = document.getElementById(`step-${id}`);
  const btn  = document.getElementById(`check-${id}`);
  item.classList.toggle('done', done.includes(id));
  btn.textContent = done.includes(id) ? '✅ Done' : '○ Mark Done';
  updateProgress();
}

function buildUI() {
  const list = document.getElementById('stepList');
  list.innerHTML = '';

  STEPS.forEach(step => {
    const isDone = done.includes(step.id);
    const li = document.createElement('li');
    li.className = 'step-item' + (isDone ? ' done' : '');
    li.id = `step-${step.id}`;

    const chipsHTML = step.chips.map(c => `<span class="chip">${c}</span>`).join('');
    const linksHTML = step.links.map(l =>
      `<a class="map-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
    ).join('');

    li.innerHTML = `
      <div class="step-header">
        <span class="step-emoji">${step.emoji}</span>
        <div class="step-meta">
          <div class="step-name">${step.name}</div>
          <div class="step-desc">${step.desc}</div>
        </div>
      </div>
      ${chipsHTML ? `<div class="chips">${chipsHTML}</div>` : ''}
      ${linksHTML ? `<div class="map-links">${linksHTML}</div>` : ''}
      <div class="done-row">
        <button class="check-btn" id="check-${step.id}" onclick="toggle('${step.id}')">
          ${isDone ? '✅ Done' : '○ Mark Done'}
        </button>
      </div>
    `;
    list.appendChild(li);
  });

  updateProgress();
}

document.getElementById('resetBtn').addEventListener('click', () => {
  done = [];
  save();
  buildUI();
});

buildUI();
