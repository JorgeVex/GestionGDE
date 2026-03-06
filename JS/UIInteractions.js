// ===================================
// CLASE PARA INTERACCIONES DE UI
// ===================================
class UIInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupServiceCards();
        this.setupHeaderScroll();
    }

    setupServiceCards() {
        const serviceCards = document.querySelectorAll('.servicio-card');

        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviciosSection = document.getElementById('servicios');
                if (serviciosSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = serviciosSection.offsetTop - headerHeight;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            });
        });
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header');
        if (!header) return;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            header.style.boxShadow = currentScroll > 100
                ? '0 4px 20px rgba(0, 0, 0, 0.15)'
                : '0 2px 10px rgba(0, 0, 0, 0.1)';
        });
    }
}
