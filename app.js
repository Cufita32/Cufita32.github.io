const btnContinuar = document.getElementById('btnContinuar');
const btnVolver = document.getElementById('btnVolver');
const btnFelicidades= document.getElementById('btnFelicidades')
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaSaludo = document.getElementById('pantalla-saludo');

const textoFelicidades ='🎄✨ ¡Felices Fiestas! Espero que pases unas hermosas fiestas, rodeada de buena gente, descanso y alegría. 🥂🥳';

btnContinuar.addEventListener('click', () => {
  pantallaInicio.classList.add('oculto');
  pantallaSaludo.classList.remove('oculto');
});

btnVolver.addEventListener('click', () => {
  pantallaSaludo.classList.add('oculto');
  pantallaInicio.classList.remove('oculto');
});

btnFelicidades.addEventListener('click', async () => {
  const textoOriginal = btnFelicidades.textContent;

  try {
    // Si el navegador soporta compartir nativo (muy común en móviles)
    if (navigator.share) {
      await navigator.share({
        title: '¡Felices Fiestas!',
        text: textoFelicidades,
        url: window.location.href
      });
      return;
    }

    // Si no, copiamos el mensaje al portapapeles
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textoFelicidades);
      btnFelicidades.textContent = '¡Copiado! 📋';
    } else {
      // Respaldo clásico si abren el archivo local sin HTTPS/Clipboard API
      const tempInput = document.createElement('textarea');
      tempInput.value = textoFelicidades;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      btnFelicidades.textContent = '¡Copiado! 📋';
    }
  } catch (error) {
    // Si el usuario cancela el menú de compartir, no mostramos un error molesto
    if (error.name !== 'AbortError') {
      console.error('No se pudo compartir:', error);
      btnFelicidades.textContent = 'No se pudo copiar';
    }
  }

  setTimeout(() => {
    btnFelicidades.textContent = textoOriginal;
  }, 2000);
});