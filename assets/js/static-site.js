document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach((field) => {
      field.classList.remove('error');
      const oldError = field.parentElement.querySelector('.error-message');
      if (oldError) oldError.remove();
      if (!field.value.trim() || (field.type === 'email' && !field.validity.valid)) {
        valid = false;
        field.classList.add('error');
        const error = document.createElement('span');
        error.className = 'error-message';
        error.textContent = field.type === 'email' ? 'Ingresa un correo electrónico válido.' : 'Este campo es obligatorio.';
        field.parentElement.append(error);
      }
    });
    if (!valid) return;

    const data = new FormData(form);
    const message = [
      'Hola, quiero contactar a ALCRET.',
      `Nombre: ${data.get('nombre')}`,
      `Empresa: ${data.get('empresa') || 'No indicada'}`,
      `Teléfono: ${data.get('telefono')}`,
      `Correo: ${data.get('email')}`,
      `Asunto: ${data.get('asunto')}`,
      `Mensaje: ${data.get('mensaje')}`,
    ].join('\n');
    document.querySelector('#form-success').classList.add('visible');
    window.open(`https://wa.me/522821604770?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
});
