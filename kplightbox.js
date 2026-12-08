// JavaScript Document

document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".portrait-grid img");

    if (images.length === 0) return;

    let currentIndex = 0;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous">&#10094;</button>
        <img class="lightbox-image" src="" alt="">
        <button class="lightbox-next" aria-label="Next">&#10095;</button>
    `;

    document.body.appendChild(lightbox);

    const expandedImage = lightbox.querySelector(".lightbox-image");

    function showImage(index) {
        currentIndex = (index + images.length) % images.length;
        expandedImage.src = images[currentIndex].src;
        expandedImage.alt = images[currentIndex].alt;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    images.forEach(function (image, index) {
        image.addEventListener("click", function () {
            showImage(index);
        });
    });

    lightbox.querySelector(".lightbox-close").onclick = closeLightbox;

    lightbox.querySelector(".lightbox-prev").onclick = function () {
        showImage(currentIndex - 1);
    };

    lightbox.querySelector(".lightbox-next").onclick = function () {
        showImage(currentIndex + 1);
    };

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
});
