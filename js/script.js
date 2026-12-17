const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("primaryNav");

function setMenu(isOpen) {
  nav.classList.toggle("nav--open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.contains("nav--open");
  setMenu(!isOpen);
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  const isOpen = nav.classList.contains("nav--open");

  if (event.key === "Escape" && isOpen) {
    setMenu(false);
    navToggle.focus();
  }
});

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
