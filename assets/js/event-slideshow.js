document.querySelectorAll("[data-event-slideshow]").forEach(slideshow => {
    const slides = Array.from(slideshow.querySelectorAll(".event-slide"));
    const previousButton = slideshow.querySelector("[data-slide-previous]");
    const nextButton = slideshow.querySelector("[data-slide-next]");
    const dotsContainer = slideshow.querySelector("[data-slide-dots]");
    const status = slideshow.querySelector("[data-slide-status]");
    let currentSlide = 0;

    if (!slides.length || !previousButton || !nextButton || !dotsContainer) return;

    const dots = slides.map((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slideshow-dot";
        dot.setAttribute("aria-label", `Show photograph ${index + 1}`);
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);
        return dot;
    });

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === currentSlide;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });
        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === currentSlide;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-current", isActive ? "true" : "false");
        });
        if (status) status.textContent = `Photograph ${currentSlide + 1} of ${slides.length}`;
    }

    previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
    nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
    slideshow.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
        if (event.key === "ArrowRight") showSlide(currentSlide + 1);
    });

    showSlide(0);
});
