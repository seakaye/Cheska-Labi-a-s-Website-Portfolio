const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll("nav a");

function highlightNav() {
  let current = sections[0].id;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  });

  // At the very bottom of the page, select the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }

  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", highlightNav);
highlightNav();