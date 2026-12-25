// Het spel als app op je gsm: op je beginscherm, zonder adresbalk en ook zonder internet.
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// Alleen op de eigen website; op je eigen computer zou het bewaren in de weg zitten bij het bouwen.
export function setUpApp(button, help) {
  if (!location.hostname.endsWith('.github.io')) return;
  navigator.serviceWorker?.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  if (installed()) return;
  let question = null; // Chrome op Android en computer kan het zelf vragen
  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    question = event;
    button.hidden = false;
  });
  addEventListener('appinstalled', () => { button.hidden = help.hidden = true; });
  if (isApple()) button.hidden = false;
  button.addEventListener('click', () => {
    if (question) {
      question.prompt();
      question = null;
      button.hidden = true;
    } else {
      help.hidden = !help.hidden;
    }
  });
}
