const spotlight = document.getElementById('spotlight');

document.addEventListener('mousemove', (e) => {
  if (!spotlight) return;
  spotlight.style.left = ${e.clientX}px;
  spotlight.style.top = ${e.clientY}px;
});