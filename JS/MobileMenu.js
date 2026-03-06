// ===================================
// CLASE PARA EL MENÚ HAMBURGUESA (MÓVIL)
// ===================================
class MobileMenu {
    constructor() {
        this.menuToggle = document.getElementById('menuToggle');
        this.navClose   = document.getElementById('navClose');
        this.navList    = document.querySelector('.nav-list');
        this.navLinks   = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        if (!this.menuToggle) return;
        this.setupToggle();
        this.setupCloseButton();
        this.setupLinkClicks();
    }

    setupToggle() {
        this.menuToggle.addEventListener('click', () => this.toggleMenu());
    }

    setupCloseButton() {
        if (this.navClose) {
            this.navClose.addEventListener('click', () => this.closeMenu());
        }
    }

    setupLinkClicks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) this.closeMenu();
            });
        });

        const btnCotiza = document.querySelector('.btn-cotiza');
        if (btnCotiza) {
            btnCotiza.addEventListener('click', () => {
                if (window.innerWidth <= 768) this.closeMenu();
            });
        }
    }

    toggleMenu() {
        this.menuToggle.classList.toggle('active');
        this.navList.classList.toggle('active');

        document.body.style.overflow = this.navList.classList.contains('active') ? 'hidden' : '';
    }

    closeMenu() {
        this.menuToggle.classList.remove('active');
        this.navList.classList.remove('active');
        document.body.style.overflow = '';
    }
}
