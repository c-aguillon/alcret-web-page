/**
 * ALCRET - Animaciones
 * Intersection Observer para animaciones al hacer scroll
 */

document.addEventListener('DOMContentLoaded', function() {
  // Configuración del Intersection Observer
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  // Callback cuando un elemento entra en el viewport
  function handleIntersection(entries, observer) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Agregar delay escalonado si el elemento tiene data-stagger
        const element = entry.target;
        const stagger = element.getAttribute('data-stagger');
        
        if (stagger) {
          const delay = parseInt(stagger) * 100; // 100ms por índice
          setTimeout(() => {
            element.classList.add('visible');
          }, delay);
        } else {
          element.classList.add('visible');
        }
        
        // Dejar de observar el elemento después de animarlo
        observer.unobserve(element);
      }
    });
  }
  
  // Crear el observer
  const observer = new IntersectionObserver(handleIntersection, observerOptions);
  
  // Observar todos los elementos con data-animate
  const animatedElements = document.querySelectorAll('[data-animate]');
  animatedElements.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
  });
  
  // Animación específica para tarjetas de servicios con stagger
  const serviceCards = document.querySelectorAll('.service-card, .stat-card, .service-detail-card');
  serviceCards.forEach((card, index) => {
    card.setAttribute('data-animate', 'fade-in');
    card.setAttribute('data-stagger', index);
    card.classList.add('fade-in');
    observer.observe(card);
  });
});
