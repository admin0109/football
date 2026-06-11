const playerButtons = document.querySelectorAll('.pitch-player');
const playerTitle = document.getElementById('playerTitle');
const playerText = document.getElementById('playerText');
const galleryCards = document.querySelectorAll('.gallery-card');
const modal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');

playerButtons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const number = button.dataset.number;
    const position = button.dataset.position;
    const desc = button.dataset.desc;

    playerTitle.textContent = `${name} — #${number} · ${position}`;
    playerText.textContent = desc;
  });
});

galleryCards.forEach(card => {
  card.addEventListener('click', () => {
    const src = card.dataset.image;
    modalImage.src = src;
    modal.classList.add('open');
  });
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('open');
  modalImage.src = '';
});

modal.addEventListener('click', event => {
  if (event.target === modal) {
    modal.classList.remove('open');
    modalImage.src = '';
  }
});

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach(el => observer.observe(el));
