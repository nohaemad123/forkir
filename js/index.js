window.addEventListener("scroll", function () {
  let navbar = document.getElementById("navbar_example");
  if (window.scrollY > 250) {
    navbar.classList.add("scrolled");
    navbar.classList.remove("default");
  } else {
    navbar.classList.add("default");
    navbar.classList.remove("scrolled");
  }
});
