const shareButton = document.querySelector('#shareButton');
const toast = document.querySelector('#toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 1800);
}

shareButton.addEventListener('click', async () => {
  const shareData = {
    title: 'Andre Favio | Enlaces profesionales',
    text: 'Conoce mi perfil profesional, proyectos y experiencia.',
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard.writeText(window.location.href);
    showToast('Enlace copiado');
  } catch (error) {
    if (error.name !== 'AbortError') showToast('No se pudo compartir');
  }
});

