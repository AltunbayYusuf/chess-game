// Laat de bot nadenken naast de pagina, zodat het bord en de klok niet haperen.
import { answer } from './bot.js';

self.onmessage = ({ data: { id, ...request } }) => {
  self.postMessage({ id, result: answer(request) });
};
