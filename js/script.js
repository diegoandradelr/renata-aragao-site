const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("primaryNav");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav--open");
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (link) {
    nav.classList.remove("nav--open");
    navToggle.setAttribute("aria-expanded", false);
    navToggle.setAttribute("aria-label", "Abrir menu");
  }
});
