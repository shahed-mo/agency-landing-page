const menu = document.querySelector('.menu')
const navList = document.querySelector('nav ul')

menu.addEventListener('click',()=>{
    menu.classList.toggle('bx-x')
    navList.classList.toggle('active');

})
window.addEventListener("resize", () => {
    if (window.innerWidth > 375) {
        navList.classList.remove("active");
    }
});