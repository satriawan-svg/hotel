// Menunggu seluruh dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");

    // 1. EFEK NAVBAR TRANSMUTASI (TRANSPARAN -> SOLID GELAP)
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
    });

    // 2. ANIMASI SENTUHAN LEMBUT PADA TOMBOL WA (OPTIONAL)
    const buttons = document.querySelectorAll(".btn-wa, .btn-primary");
    buttons.forEach(button => {
        button.addEventListener("mousedown", () => {
            button.style.transform = "scale(0.95)";
        });
        button.addEventListener("mouseup", () => {
            button.style.transform = "scale(1)";
        });
    });
});