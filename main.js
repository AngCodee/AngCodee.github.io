// Envío del formulario de contacto
function enviarMensaje() {
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !email || !mensaje) {
    alert('Por favor, rellena todos los campos antes de enviar.');
    return;
  }

  alert('¡Mensaje enviado, ' + nombre + '! (Esta es una demo estática 😊)');

  document.getElementById('nombre').value = '';
  document.getElementById('email').value = '';
  document.getElementById('mensaje').value = '';
}

// Resaltar enlace de navegación activo al hacer scroll
const secciones = document.querySelectorAll('section[id]');
const enlaces = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let actual = '';
  secciones.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      actual = sec.getAttribute('id');
    }
  });
  enlaces.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + actual
      ? 'var(--text)'
      : '';
  });
});
