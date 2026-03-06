// ===================================
// CLASE CARRUSEL — CSS/JS PURO
// ===================================
class Carrusel {
    constructor() {
        this.track    = document.getElementById('carruselTrack');
        this.slides   = this.track ? Array.from(this.track.children) : [];
        this.dotsContainer = document.getElementById('carruselDots');
        this.prevBtn  = document.getElementById('carruselPrev');
        this.nextBtn  = document.getElementById('carruselNext');
        this.current  = 0;
        this.total    = this.slides.length;
        this.autoplay = null;
        if (this.track && this.total > 0) this.init();
    }

    init() {
        this.buildDots();
        this.goTo(0);
        this.setupControls();
        this.startAutoplay();
        this.setupSwipe();
    }

    buildDots() {
        this.slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'carrusel-dot';
            dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
            dot.addEventListener('click', () => {
                this.goTo(i);
                this.resetAutoplay();
            });
            this.dotsContainer.appendChild(dot);
        });
    }

    goTo(index) {
        this.current = (index + this.total) % this.total;
        this.track.style.transform = `translateX(-${this.current * 100}%)`;

        // Actualizar dots
        Array.from(this.dotsContainer.children).forEach((dot, i) => {
            dot.classList.toggle('active', i === this.current);
        });
    }

    setupControls() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.goTo(this.current - 1);
                this.resetAutoplay();
            });
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.goTo(this.current + 1);
                this.resetAutoplay();
            });
        }

        // Teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft')  { this.goTo(this.current - 1); this.resetAutoplay(); }
            if (e.key === 'ArrowRight') { this.goTo(this.current + 1); this.resetAutoplay(); }
        });
    }

    startAutoplay() {
        this.autoplay = setInterval(() => this.goTo(this.current + 1), 5000);
    }

    resetAutoplay() {
        clearInterval(this.autoplay);
        this.startAutoplay();
    }

    setupSwipe() {
        let startX = 0;
        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        this.track.addEventListener('touchend', (e) => {
            const diff = startX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? this.goTo(this.current + 1) : this.goTo(this.current - 1);
                this.resetAutoplay();
            }
        }, { passive: true });
    }
}
