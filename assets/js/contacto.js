/**
 * ALCRET - Contacto
 * Validación del formulario de contacto
 */

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('#contact-form');
  
  if (!contactForm) return;
  
  // Validación en tiempo real
  const inputs = contactForm.querySelectorAll('input, select, textarea');
  
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
  
  // Validar campo individual
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remover error previo
    removeError(field);
    
    // Validar campo requerido
    if (field.hasAttribute('required') && value === '') {
      isValid = false;
      errorMessage = 'Este campo es obligatorio';
    }
    
    // Validar email
    if (field.type === 'email' && value !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Ingresa un correo electrónico válido';
      }
    }
    
    // Validar teléfono
    if (field.type === 'tel' && value !== '') {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value) || value.length < 10) {
        isValid = false;
        errorMessage = 'Ingresa un teléfono válido (mínimo 10 dígitos)';
      }
    }
    
    // Validar select
    if (field.tagName === 'SELECT' && value === '') {
      isValid = false;
      errorMessage = 'Selecciona una opción';
    }
    
    if (!isValid) {
      showError(field, errorMessage);
    }
    
    return isValid;
  }
  
  // Mostrar error
  function showError(field, message) {
    field.classList.add('error');
    
    // Crear elemento de error si no existe
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('span');
      errorElement.className = 'error-message';
      field.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  }
  
  // Remover error
  function removeError(field) {
    field.classList.remove('error');
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }
  
  // Validar formulario completo al enviar
  contactForm.addEventListener('submit', function(e) {
    let isFormValid = true;
    
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });
    
    if (!isFormValid) {
      e.preventDefault();
      
      // Scroll al primer error
      const firstError = contactForm.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
  
  // Estilos CSS dinámicos para errores
  const style = document.createElement('style');
  style.textContent = `
    .form-input.error,
    .form-select.error,
    .form-textarea.error {
      border-color: #dc3545;
    }
    
    .error-message {
      display: block;
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
  `;
  document.head.appendChild(style);
});
