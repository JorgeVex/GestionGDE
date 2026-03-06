// ===================================
// CLASE DE NAVEGACIÓN
// ===================================
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.logo = document.getElementById('logo');
        this.sections = document.querySelectorAll('section[id]');
        this.init();
    }

    init() {
        this.setupSmoothScroll();
        this.setupLogoClick();
        this.setupScrollSpy();
        this.setBackgroundImages();
        this.setActivePage();
    }

    setActivePage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        this.navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Si es un link a otra página (no ancla), dejar navegar normalmente
                if (!href || !href.startsWith('#')) return;

                e.preventDefault();
                const targetId = href.replace('#', '');
                const targetSection = document.getElementById(targetId);
                if (targetSection) this.scrollToElement(targetSection);
            });
        });

        // Manejar los botones de CTA que van a contacto
        const ctaButtons = document.querySelectorAll('a[href="#contacto"]');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contacto');
                if (contactSection) this.scrollToElement(contactSection);
            });
        });
    }

    scrollToElement(element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }

    setupLogoClick() {
        if (this.logo) {
            this.logo.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    setupScrollSpy() {
        window.addEventListener('scroll', () => {
            let current = '';
            const headerHeight = document.querySelector('.header').offsetHeight;
            
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    setBackgroundImages() {
        const sections = document.querySelectorAll('[data-background]');
        sections.forEach(section => {
            const bgImage = section.getAttribute('data-background');
            section.style.backgroundImage = `url('IMG/${bgImage}')`;
        });
    }
}
