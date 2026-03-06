// ===================================
// CLASE PARA ANIMACIONES
// ===================================
class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
        this.setupParallax();
    }

    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll(
            '.enfoque-item, .servicio-card, .proceso-step, .servicio-detalle, .nosotros-block'
        );

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupParallax() {
        const sections = document.querySelectorAll('[data-background]');

        window.addEventListener('scroll', () => {
            sections.forEach(section => {
                const scrollPosition = window.pageYOffset;
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop - window.innerHeight &&
                    scrollPosition <= sectionTop + sectionHeight) {
                    const parallaxSpeed = 0.5;
                    const yPos = (scrollPosition - sectionTop) * parallaxSpeed;
                    section.style.backgroundPosition = `center ${yPos}px`;
                }
            });
        });
    }
}
