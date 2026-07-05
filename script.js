// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Project card expand/collapse
document.querySelectorAll('.project-expand-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.project-card');
    const details = card.querySelector('.project-details');
    const label = btn.querySelector('.expand-label');
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';

    if (isExpanded) {
      details.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      card.classList.remove('is-expanded');
      label.textContent = 'Read more';
    } else {
      details.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      card.classList.add('is-expanded');
      label.textContent = 'Show less';
    }
  });
});
