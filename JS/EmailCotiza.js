// ===================================
// CLASE PARA ENVÍO DE COTIZACIONES
// Usa EmailJS + SweetAlert2
// ===================================
class EmailCotiza {

    constructor() {
        this.serviceId  = 'service_e3filtu';
        this.templateId = 'template_udvhc3d';
        this.publicKey  = '0QNsI7GorbemiW_K9'; // ← Reemplaza con tu Public Key de EmailJS
        this.toEmail    = 'jorgehvelasco0511nov@gmail.com';
        this.fromEmail  = 'jorgehvelasco0511nov@gmail.com';

        emailjs.init(this.publicKey);

        // Forzar que SweetAlert2 siempre esté por encima del modal (z-index: 9999)
        const style = document.createElement('style');
        style.textContent = `
            .swal2-container { z-index: 99999 !important; }
            .swal2-popup      { font-family: 'Inter', sans-serif !important; }
            .swal2-title      { font-family: 'Poppins', sans-serif !important; color: #2E4A7D !important; }
        `;
        document.head.appendChild(style);
    }

    async enviar(formData, submitBtn) {

        // 1. Advertencia — campos vacíos
        const requeridos = ['nombre', 'empresa', 'email', 'servicio'];
        const vacios = requeridos.filter(c => !formData[c] || formData[c].trim() === '');

        if (vacios.length > 0) {
            await Swal.fire({
                icon: 'warning',
                title: '¡Campos incompletos!',
                html: `
                    <p style="color:#5F6673;font-size:15px;margin-bottom:10px;">
                        Llena todos los campos para el válido envío de tu solicitud.
                    </p>
                    <p style="font-size:13px;font-weight:600;color:#2E4A7D;">
                        Campos pendientes:<br>
                        <span style="color:#e74c3c;">${this._nombrarCampos(vacios)}</span>
                    </p>
                `,
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#2E4A7D',
            });
            return false;
        }

        // 2. Bloquear botón para evitar múltiples envíos
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            submitBtn.style.opacity = '0.7';
            submitBtn.style.cursor = 'not-allowed';
        }

        // 3. Animación de carga
        Swal.fire({
            title: 'Enviando cotización...',
            html: `<p style="color:#5F6673;font-size:14px;margin-top:6px;">Por favor espera un momento</p>`,
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton: false,
            didOpen: () => Swal.showLoading(),
        });

        // 4. Parámetros del template
        const templateParams = {
            nombre:   formData.nombre,
            empresa:  formData.empresa,
            email:    formData.email,
            telefono: formData.telefono || 'No proporcionado',
            servicio: this._nombreServicio(formData.servicio),
            mensaje:  formData.mensaje  || 'Sin mensaje adicional',
            to_email: this.toEmail,
        };

        // 5. Envío
        try {
            await emailjs.send(this.serviceId, this.templateId, templateParams);

            await Swal.fire({
                icon: 'success',
                title: '¡Cotización enviada!',
                html: `
                    <p style="color:#5F6673;font-size:15px;line-height:1.7;">
                        Hemos recibido tu solicitud.<br>
                        Nos pondremos en contacto contigo a la brevedad.
                    </p>
                `,
                confirmButtonText: 'Cerrar',
                confirmButtonColor: '#2E4A7D',
                timer: 5000,
                timerProgressBar: true,
            });

            return true;

        } catch (error) {
            const esRedError = !navigator.onLine || error.status === 0;

            await Swal.fire({
                icon: 'error',
                title: esRedError ? '😓 Sin conexión a internet' : '⚠️ Error al enviar',
                html: esRedError
                    ? `<p style="color:#5F6673;font-size:15px;line-height:1.7;">
                            No pudimos enviar tu solicitud.<br>
                            <strong style="color:#2E4A7D;">Verifica tu conexión e intenta nuevamente.</strong>
                       </p>`
                    : `<p style="color:#5F6673;font-size:15px;line-height:1.7;">
                            Ocurrió un error en el servidor.<br>
                            <strong style="color:#2E4A7D;">Código: ${error.status || 'desconocido'}</strong><br>
                            <span style="font-size:13px;color:#e74c3c;">${error.text || 'Por favor intenta más tarde.'}</span>
                       </p>`,
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#2E4A7D',
            });

            return false;

        } finally {
            // Restaurar botón siempre — haya éxito o error
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar solicitud';
                submitBtn.style.opacity = '';
                submitBtn.style.cursor = '';
            }
        }
    }

    _nombreServicio(value) {
        const servicios = {
            'sistemas-gestion':   'Consultoría en Sistemas de Gestión Integrados',
            'evaluaciones':       'Evaluaciones Diagnósticas e Inspecciones Técnicas',
            'auditorias':         'Auditorías Internas y Evaluación de Conformidad',
            'formacion':          'Formación Especializada y Desarrollo de Capacidades',
            'talento-humano':     'Desarrollo del Talento Humano',
            'cumplimiento-legal': 'Cumplimiento Legal y Gestión del Riesgo Corporativo',
            'otro':               'Otro',
        };
        return servicios[value] || value;
    }

    _nombrarCampos(campos) {
        const nombres = {
            nombre:   'Nombre completo',
            empresa:  'Empresa',
            email:    'Correo electrónico',
            servicio: 'Servicio de interés',
        };
        return campos.map(c => nombres[c] || c).join(', ');
    }
}
