let nav = document.querySelector(".header-nav")
let burger = document.querySelector(".header-burger");
let menu = document.querySelector(".header-menu");
burger.addEventListener("click", () => {
    nav.classList.toggle("open")
})
menu.addEventListener("click", () => {
    nav.classList.toggle("open")
})