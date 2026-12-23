// Mobile menu and footer year
const btn = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
if (btn && links) {
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
