// ===================================
// CLASE PARA EL FORMULARIO DE CONTACTO
// Extiende FormValidator (FormValidator.js)
// Usa EmailJS + SweetAlert2
// ===================================
class ContactForm extends FormValidator {
    constructor(formId) {
        super();
        this.form      = document.getElementById(formId);
        this.serviceId  = 'service_e3filtu';
        this.templateId = 'template_udvhc3d';
        this.init();
    }

    init() {
        if (!this.form) return;
        this.setupFormSubmit();
        this.setupRealTimeValidation(this.form);
    }

    setupFormSubmit() {
        const submitBtn = this.form.querySelector('button[type="submit"]');

        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!this.validateForm(this.form)) return;

            const formData = Object.fromEntries(new FormData(this.form).entries());

            // Bloquear botón
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando...';
                submitBtn.style.opacity = '0.7';
                submitBtn.style.cursor = 'not-allowed';
            }

            // Spinner de carga
            Swal.fire({
                title: 'Enviando mensaje...',
                html: `<p style="color:#5F6673;font-size:14px;margin-top:6px;">Por favor espera un momento</p>`,
                allowOutsideClick: false,
                allowEscapeKey: false,
                showConfirmButton: false,
                didOpen: () => Swal.showLoading(),
            });

            const templateParams = {
                nombre:   formData.nombre,
                empresa:  formData.empresa   || 'No especificada',
                email:    formData.email,
                telefono: formData.telefono  || 'No proporcionado',
                servicio: formData.servicio  || 'No especificado',
                mensaje:  formData.mensaje   || 'Sin mensaje adicional',
                to_email: 'jorgehvelasco0511nov@gmail.com',
            };

            try {
                await emailjs.send(this.serviceId, this.templateId, templateParams);

                await Swal.fire({
                    icon: 'success',
                    title: '¡Mensaje enviado!',
                    html: `<p style="color:#5F6673;font-size:15px;line-height:1.7;">
                                Hemos recibido tu mensaje.<br>
                                Nos pondremos en contacto contigo a la brevedad.
                           </p>`,
                    confirmButtonText: 'Cerrar',
                    confirmButtonColor: '#2E4A7D',
                    timer: 5000,
                    timerProgressBar: true,
                });

                this.form.reset();

            } catch (error) {
                const esRedError = !navigator.onLine || error.status === 0;

                await Swal.fire({
                    icon: 'error',
                    title: esRedError ? '😓 Sin conexión a internet' : '⚠️ Error al enviar',
                    html: esRedError
                        ? `<p style="color:#5F6673;font-size:15px;line-height:1.7;">
                                Verifica tu conexión e intenta nuevamente.
                           </p>`
                        : `<p style="color:#5F6673;font-size:15px;line-height:1.7;">
                                Error en el servidor.<br>
                                <strong style="color:#2E4A7D;">Código: ${error.status || 'desconocido'}</strong><br>
                                <span style="font-size:13px;color:#e74c3c;">${error.text || 'Por favor intenta más tarde.'}</span>
                           </p>`,
                    confirmButtonText: 'Entendido',
                    confirmButtonColor: '#2E4A7D',
                });

            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Enviar mensaje';
                    submitBtn.style.opacity = '';
                    submitBtn.style.cursor = '';
                }
            }
        });
    }
}
