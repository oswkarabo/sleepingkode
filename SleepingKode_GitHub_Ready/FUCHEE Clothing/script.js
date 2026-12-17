// FUCHEE demo interactions: mobile navigation and shopping-bag counter.
const menuButton = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

let bagCount = 0;
const bagCountElement = document.getElementById('bagCount');
const toast = document.getElementById('toast');

document.querySelectorAll('.add-btn').forEach((button) => {
  button.addEventListener('click', () => {
    bagCount += 1;
    if (bagCountElement) bagCountElement.textContent = String(bagCount);

    if (toast) {
      toast.textContent = `${button.dataset.product || 'Item'} added to your demo bag`;
      toast.classList.add('show');
      window.clearTimeout(window.fucheeToastTimer);
      window.fucheeToastTimer = window.setTimeout(() => {
        toast.classList.remove('show');
      }, 2200);
    }
  });
});
