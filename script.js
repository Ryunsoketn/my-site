// Simple interactivity: mobile nav toggle, smooth scrolling, current year
document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  toggle && toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // close mobile nav
        if (nav.classList.contains('show')) nav.classList.remove('show');
      }
    });
  });
});