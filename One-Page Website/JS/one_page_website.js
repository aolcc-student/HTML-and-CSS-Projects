const images = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeLightbox = document.getElementById("close-lightbox");

// Open the lightbox when a picture is clicked.
images.forEach(image => {
image.addEventListener("click", function () {
lightboxImage.src = image.src;
lightboxImage.alt = image.alt;
lightbox.style.display = "flex";
});
});

// Close the lightbox using the X button.
closeLightbox.addEventListener("click", function () {
lightbox.style.display = "none";
});

// Close the lightbox when clicking the dark background.
lightbox.addEventListener("click", function (event) {
if (event.target === lightbox) {
lightbox.style.display = "none";
}
});
