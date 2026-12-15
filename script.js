const spotlight = document.getElementById('spotlight');
const particlesContainer = document.getElementById('particles');

// تحريك السبوتلايت مع حركة الماوس أو اللمس
function updateSpotlight(x, y) {
  spotlight.style.setProperty('--x', `${x}px`);
  spotlight.style.setProperty('--y', `${y}px`);
}

window.addEventListener('mousemove', (e) => {
  updateSpotlight(e.clientX, e.clientY);
});

window.addEventListener('touchmove', (e) => {
  if (e.touches.length > 0) {
    updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
  }
});

// إنشاء جزيئات ضوئية خفيفة في الخلفية
for (let i = 0; i < 18; i++) {
  const particle = document.createElement('span');
  particle.className = 'particle';
  const size = Math.random() * 4 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.top = `${Math.random() * 100 + 20}%`;
  particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
  particle.style.animationDelay = `${Math.random() * 6}s`;
  particlesContainer.appendChild(particle);
}
