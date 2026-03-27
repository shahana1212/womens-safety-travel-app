const STORAGE_KEY = 'morning_energy_' + new Date().toDateString();

const habits = ['water', 'stretch', 'breathe'];
let done = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

// Set date
document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

function updateUI() {
  habits.forEach(id => {
    const item = document.querySelector(`[data-id="${id}"]`);
    if (done.includes(id)) {
      item.classList.add('done');
    } else {
      item.classList.remove('done');
    }
  });

  const count = done.length;
  const pct = (count / habits.length) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressLabel').textContent = `${count} / ${habits.length} done`;

  const msg = document.getElementById('completeMsg');
  if (count === habits.length) {
    msg.classList.add('visible');
  } else {
    msg.classList.remove('visible');
  }
}

document.getElementById('habitList').addEventListener('click', e => {
  const item = e.target.closest('.habit-item');
  if (!item) return;
  const id = item.dataset.id;
  if (done.includes(id)) {
    done = done.filter(d => d !== id);
  } else {
    done.push(id);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  updateUI();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  done = [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  updateUI();
});

updateUI();
