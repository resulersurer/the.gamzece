const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.post-card')];
const status = document.querySelector('#filtre-sonucu');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button');

  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let count = 0;
  for (const card of cards) {
    card.hidden = Boolean(selected.dataset.filter) && card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) count += 1;
  }

  status.textContent = `${count} yazı gösteriliyor.`;
});
