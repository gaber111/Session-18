/* Task 18 — small behaviours on top of MDB's own JavaScript */

document.addEventListener("DOMContentLoaded", function () {
  // On phones the menu is collapsed: close it after a link is tapped
  // so the page scrolls to the section instead of staying covered.
  var menu = document.getElementById("mainNav");
  var toggler = document.querySelector(".navbar-toggler");

  if (menu && toggler) {
    menu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          toggler.click();
        }
      });
    });
  }
});
