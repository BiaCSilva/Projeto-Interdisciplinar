const carousel = document.querySelector(".carousel");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updateCarousel() {
    carousel.style.transform = `translateX(${-index * 100}%)`;

    // Atualiza os pontinhos
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

document.querySelector(".next").addEventListener("click", () => {
    index = (index + 1) % 3;
    updateCarousel();
});

document.querySelector(".prev").addEventListener("click", () => {
    index = (index - 1 + 3) % 3;
    updateCarousel();
});

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        index = i;
        updateCarousel();
    });
});

// Autoplay
setInterval(() => {
    index = (index + 1) % 3;
    updateCarousel();
}, 4000);
