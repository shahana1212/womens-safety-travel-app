const prompts = [
  "What does safety mean to a woman in her daily life?",
  "Why should women have to adjust instead of society changing?",
  "How can communities create safer spaces for women?",
  "What small actions can make a big difference in women's safety?"
];

let current = 0;

const promptText  = document.getElementById('promptText');
const promptCount = document.getElementById('promptCount');
const prevBtn     = document.getElementById('prevBtn');
const nextBtn     = document.getElementById('nextBtn');
const dotsEl      = document.getElementById('dots');
const copyBtn     = document.getElementById('copyBtn');
const copyConfirm = document.getElementById('copyConfirm');
const card        = document.getElementById('promptCard');

// Build dots
prompts.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Prompt ${i + 1}`);
  dotsEl.appendChild(dot);
});

function updateDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}

function showPrompt(index, direction = 1) {
  card.classList.add('fade');
  setTimeout(() => {
    current = index;
    promptText.textContent = `"${prompts[current]}"`;
    promptCount.textContent = `${current + 1} of ${prompts.length}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === prompts.length - 1;
    updateDots();
    card.classList.remove('fade');
  }, 250);
}

prevBtn.addEventListener('click', () => { if (current > 0) showPrompt(current - 1, -1); });
nextBtn.addEventListener('click', () => { if (current < prompts.length - 1) showPrompt(current + 1, 1); });

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(prompts[current]).then(() => {
    copyConfirm.classList.add('show');
    setTimeout(() => copyConfirm.classList.remove('show'), 2000);
  });
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' && current > 0) showPrompt(current - 1, -1);
  if (e.key === 'ArrowRight' && current < prompts.length - 1) showPrompt(current + 1, 1);
});

showPrompt(0);
