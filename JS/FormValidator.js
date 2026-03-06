// ===================================
// UTILIDAD COMPARTIDA: VALIDACIÓN DE FORMULARIOS
// Usada por ContactForm y ModalCotiza
// ===================================
class FormValidator {
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        this.removeError(field);

        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            this.showError(field, 'Este campo es requerido');
        } else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                this.showError(field, 'Por favor ingresa un correo electrónico válido');
            }
        }

        return isValid;
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    showError(field, message) {
        field.classList.add('error');
        field.style.borderColor = '#e74c3c';

        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '14px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;

        field.parentElement.appendChild(errorDiv);
    }

    removeError(field) {
        field.classList.remove('error');
        field.style.borderColor = '';

        const errorMessage = field.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    setupRealTimeValidation(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }
}
