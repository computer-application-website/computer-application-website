const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isExpanded = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isExpanded);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        const linkPath = new URL(link.href).pathname;
        if (linkPath === window.location.pathname ||
            (window.location.pathname.endsWith("/") && linkPath.endsWith("/index.html"))) {
            link.classList.add("active");
        }

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}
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
const eventResultsCount = document.getElementById("event-results-count");
const noEvents = document.getElementById("no-events");

if (eventSearch && eventResultsCount && noEvents) {
    eventSearch.addEventListener("input", function() {
        const searchText = eventSearch.value.trim().toLowerCase();
        let visibleCount = 0;

        eventCards.forEach(function(card) {
            const eventName = card.textContent.toLowerCase();
            const matchesSearch = eventName.includes(searchText);

            card.hidden = !matchesSearch;
            if (matchesSearch) {
                visibleCount += 1;
            }
        });

        eventResultsCount.textContent = visibleCount + (visibleCount === 1 ? " event" : " events");
        noEvents.hidden = visibleCount !== 0;
    });
}