// ===================================
// CLASE PARA EL MODAL DE COTIZACIÓN
// ===================================
class ModalCotiza extends FormValidator {
    constructor() {
        super();
        this.modal    = document.getElementById('modalCotiza');
        this.closeBtn = document.querySelector('.modal-close');
        this.form     = document.getElementById('cotizaForm');
        this.emailSvc = new EmailCotiza();
        this.init();
    }

    init() {
        if (!this.modal) return;
        this.setupTriggers();
        this.setupClose();
        this.setupFormSubmit();
    }

    setupTriggers() {
        // Delegación de eventos en document — funciona aunque el botón
        // se haya inyectado dinámicamente vía fetch
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.btn-cotiza, a[href="#cotiza"]');
            if (trigger) {
                e.preventDefault();
                this.openModal();
            }
        });
    }

    setupClose() {
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.closeModal());
        }
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    setupFormSubmit() {
        if (!this.form) return;

        const submitBtn = this.form.querySelector('button[type="submit"]');

        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!this.validateForm(this.form)) return;

            const formData = Object.fromEntries(new FormData(this.form).entries());
            const enviado  = await this.emailSvc.enviar(formData, submitBtn);

            if (enviado) {
                this.form.reset();
                this.limpiarErrores();
                this.closeModal();
            }
        });

        this.setupRealTimeValidation(this.form);
    }

    limpiarErrores() {
        this.form.querySelectorAll('.error-message').forEach(el => el.remove());
        this.form.querySelectorAll('.error').forEach(field => {
            field.classList.remove('error');
            field.style.borderColor = '';
        });
    }

    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.limpiarErrores();
    }
}
