const STORAGE_KEY = 'nourish_' + new Date().toDateString();

const meals = ['breakfast', 'lunch', 'dinner'];

const tips = [
  "Include a protein, a complex carb, and a veggie in every meal.",
  "Skipping meals can lead to energy crashes — eat regularly.",
  "Colorful plates mean more nutrients. Eat the rainbow!",
  "Drink a glass of water before each meal to stay hydrated.",
  "Whole foods over processed — your body knows the difference.",
  "Small, consistent meals keep your metabolism steady.",
  "Chew slowly — it helps digestion and prevents overeating."
];

let done = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// Show a random tip
document.getElementById('tipText').textContent = tips[Math.floor(Math.random() * tips.length)];

function updateUI() {
  meals.forEach(id => {
    const item = document.querySelector(`[data-id="${id}"]`);
    item.classList.toggle('done', done.includes(id));
  });

  const count = done.length;
  document.getElementById('progressFill').style.width = (count / meals.length * 100) + '%';
  document.getElementById('progressLabel').textContent = `${count} / ${meals.length} meals`;
  document.getElementById('completeMsg').classList.toggle('visible', count === meals.length);
}

document.getElementById('mealList').addEventListener('click', e => {
  const item = e.target.closest('.meal-item');
  if (!item) return;
  const id = item.dataset.id;
  done = done.includes(id) ? done.filter(d => d !== id) : [...done, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  updateUI();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  done = [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  updateUI();
});

updateUI();
