const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isExpanded);
});
// Contact Form Functionality
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        document.getElementById("form-message").textContent =
            "Thank you, " + name + "! Your message has been submitted.";

        contactForm.reset();
    });
}
// Gallery Lightbox Functionality
const galleryImages = document.querySelectorAll(".gallery-card img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.getElementById("close-lightbox");

if (lightbox && lightboxImg && closeLightbox) {

    galleryImages.forEach(function(image) {
        image.addEventListener("click", function() {
            lightbox.style.display = "flex";
            lightboxImg.src = image.src;
        });
    });

    closeLightbox.addEventListener("click", function() {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

}
// Event Search Functionality
const eventSearch = document.getElementById("event-search");
const eventCards = document.querySelectorAll(".event-card");

if (eventSearch) {
    eventSearch.addEventListener("input", function() {
        const searchText = eventSearch.value.toLowerCase();

        eventCards.forEach(function(card) {
            const eventName = card.textContent.toLowerCase();

            if (eventName.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}