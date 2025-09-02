// Fecha de inicio
const startDate = new Date('2025-04-19T00:00:00');

function updateTimeCounter() {
  const now = new Date();
  let diff = Math.floor((now - startDate) / 1000);
  if (diff < 0) diff = 0;

  const days = Math.floor(diff / 86400);
  diff %= 86400;
  const hours = Math.floor(diff / 3600);
  diff %= 3600;
  const minutes = Math.floor(diff / 60);
  const seconds = diff % 60;

  document.getElementById('time-counter').textContent =
    `${days} días, ${hours}h ${minutes}m ${seconds}s`;
}

function createPetal() {
  const container = document.getElementById('petals-container');
  const colors = ['#ff69b4', '#ff1493', '#ff85a2', '#ffb6c1'];
  const petal = document.createElement('div');
  petal.className = 'petal';
  const left = Math.random() * 100;
  const delay = Math.random() * 5;
  const size = 10 + Math.random() * 15;
  const color = colors[Math.floor(Math.random() * colors.length)];
  petal.style.left = left + 'vw';
  petal.style.width = size + 'px';
  petal.style.height = size + 'px';
  petal.style.background = `linear-gradient(45deg, ${color}, ${color}dd)`;
  petal.style.animationDuration = 6 + Math.random() * 4 + 's';
  petal.style.animationDelay = delay + 's';
  container.appendChild(petal);
  petal.addEventListener('animationend', () => {
    petal.remove();
    createPetal();
  });
}

function startPetals() {
  for (let i = 0; i < 20; i++) createPetal();
}

window.addEventListener('load', () => {
  updateTimeCounter();
  setInterval(updateTimeCounter, 1000);
  startPetals();
});
