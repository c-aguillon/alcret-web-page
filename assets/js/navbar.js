/**
 * ALCRET - Navbar JavaScript
 * Manejo del navbar fijo y menú móvil
 */

document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  
  // Agregar clase 'scrolled' al navbar cuando se hace scroll
  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  // Escuchar evento de scroll
  window.addEventListener('scroll', handleScroll);
  
  // Ejecutar al cargar la página
  handleScroll();
  
  // Menú móvil - Toggle
  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', function() {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
      
      // Prevenir scroll del body cuando el menú está abierto
      document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Cerrar menú al hacer click en un link
    const navbarLinks = navbarMenu.querySelectorAll('.navbar-link');
    navbarLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (navbarMenu.classList.contains('active')) {
          navbarToggle.classList.remove('active');
          navbarMenu.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
    
    // Cerrar menú al hacer click fuera
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navbar.contains(event.target);
      if (!isClickInsideNav && navbarMenu.classList.contains('active')) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Marcar link activo según la página actual
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-link');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath === linkPath || (linkPath !== '/' && currentPath.startsWith(linkPath))) {
      link.classList.add('active');
    }
  });
});
