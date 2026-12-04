// Mengambil elemen HTML
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Membuka dan menutup menu navigasi
menuToggle.addEventListener("click", function() {

    const menuTerbuka = navMenu.classList.toggle("aktif");

    menuToggle.setAttribute(
        "aria-expanded",
        menuTerbuka
    );

    menuToggle.setAttribute(
        "aria-label",
        menuTerbuka
            ? "Tutup menu navigasi"
            : "Buka menu navigasi"
    );

});

// Menutup menu setelah tautan dipilih
const semuaLink = navMenu.querySelectorAll("a");

semuaLink.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("aktif");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Buka menu navigasi"
        );

    });

});