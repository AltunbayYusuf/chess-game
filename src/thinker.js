// Stelt vragen aan de bot in een worker. Na cancel() komt er geen antwoord meer op een oude vraag,
// bijvoorbeeld als je intussen een zet terugneemt of naar het menu gaat.
export class Thinker {
  #worker = null;
  #question = 0;

  // Er loopt steeds één vraag tegelijk: een nieuwe vraag vervangt de vorige.
  ask(request) {
    const id = ++this.#question;
    return new Promise((resolve) => {
      const done = (result) => { if (id === this.#question) resolve(result); };
      // Lukt een worker niet in deze browser, dan rekent de pagina zelf.
      const onPage = async () => {
        this.#worker = null;
        const { answer } = await import('./bot.js');
        setTimeout(() => { if (id === this.#question) done(answer(request)); });
      };
      try {
        this.#worker ??= new Worker(new URL('./bot-worker.js', import.meta.url), { type: 'module' });
        this.#worker.onmessage = ({ data }) => { if (data.id === id) done(data.result); };
        this.#worker.onerror = onPage;
        this.#worker.postMessage({ id, ...request });
      } catch {
        onPage();
      }
    });
  }

  cancel() {
    this.#question++;
    this.#worker?.terminate(); // ook een lopende berekening stopt meteen
    this.#worker = null;
  }
}
