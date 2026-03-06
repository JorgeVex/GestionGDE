// ===================================
// CLASE PRINCIPAL DE LA APLICACIÓN
// ===================================
class GDEWebsite {
    constructor() {
        this.navigation     = null;
        this.mobileMenu     = null;
        this.modalCotiza    = null;
        this.animations     = null;
        this.uiInteractions = null;
        this.init();
    }

    init() {
        // El loader en index.html garantiza que todo el HTML
        // ya está en el DOM cuando se instancia esta clase.
        this.initializeComponents();
    }

    initializeComponents() {
        this.navigation     = new Navigation();
        this.mobileMenu     = new MobileMenu();
        this.modalCotiza    = new ModalCotiza();
        this.animations     = new Animations();
        this.uiInteractions = new UIInteractions();
        this.carrusel       = new Carrusel();

        this.addAnimationStyles();

        console.log('GDE Website initialized successfully');
    }

    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from { transform: translate(-50%, -100%); opacity: 0; }
                to   { transform: translate(-50%, 0);    opacity: 1; }
            }

            @keyframes slideUp {
                from { transform: translate(-50%, 0);    opacity: 1; }
                to   { transform: translate(-50%, -100%); opacity: 0; }
            }

            .fade-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// GDEWebsite se instancia desde index.html
// una vez que todos los parciales HTML están cargados en el DOM.
