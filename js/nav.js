const menuToggle = document.getElementById("menu-toggle");
const menuContainer = document.getElementById("menu-container");

menuToggle.addEventListener("click", () => {
    menuContainer.classList.toggle("show");
    menuToggle.classList.toggle("active");
});

document.querySelectorAll(".dropdown > a").forEach(dropLink => {
    dropLink.addEventListener("click", (e) => {
        if (window.innerWidth <= 991) {
            e.preventDefault();
            dropLink.parentElement.classList.toggle("open");
        }
    });
});