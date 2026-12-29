// MONO CAFE — small interactions
document.addEventListener('DOMContentLoaded', () => {
  // Close the mobile navigation after selecting a section.
  const nav = document.querySelector('.navbar-collapse');
  const links = document.querySelectorAll('.navbar-collapse .nav-link');

  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && nav.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
});
