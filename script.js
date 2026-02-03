// AmparoFamiliar Logic

document.addEventListener('DOMContentLoaded', () => {

    // Testimonial Carousel
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    function showCard(index) {
        cards.forEach(card => card.classList.remove('active'));
        cards[index].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : cards.length - 1;
            showCard(currentIndex);
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex < cards.length - 1) ? currentIndex + 1 : 0;
            showCard(currentIndex);
        });
    }

    // Auto Advance Testimonials
    setInterval(() => {
        if (nextBtn) nextBtn.click();
    }, 7000);

    // Mobile Menu
    const toggle = document.querySelector('.menu-toogle');
    const nav = document.querySelector('.nav-menu');

    if (toggle) {
        toggle.addEventListener('click', () => {
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = 'white';
                nav.style.padding = '20px';
                nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            }
        });
    }
});
