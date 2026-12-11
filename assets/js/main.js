// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  function setOpen(open) {
    navList.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Navigation schließen' : 'Navigation öffnen');
  }

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      setOpen(!navList.classList.contains('open'));
    });

    // Close on link click (mobile)
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    // Close with Escape and return focus to the toggle
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navList.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }
});
