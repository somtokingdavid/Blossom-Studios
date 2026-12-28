// Staggered timing
const timings = {
  wedding: 6000,
  birthday: 8000,
  portrait: 10000,
  baby: 12000,
  graduation: 14000,
  andmanymore: 4000
};

document.querySelectorAll('.card').forEach(card => {
  const category = card.dataset.category;
  const speed = timings[category] || 8000;
  const imgs = card.querySelectorAll('.slider img');
  let index = 0;
  let paused = false;

  if (imgs.length > 0) imgs[0].classList.add('show');

  card.addEventListener('mouseenter', () => paused = true);
  card.addEventListener('mouseleave', () => paused = false);
  card.addEventListener('touchstart', () => paused = true);
  card.addEventListener('touchend', () => paused = false);

  setInterval(() => {
    if (paused || imgs.length < 2) return;
    imgs[index].classList.remove('show');
    index = (index + 1) % imgs.length;
    imgs[index].classList.add('show');
  }, speed);
});