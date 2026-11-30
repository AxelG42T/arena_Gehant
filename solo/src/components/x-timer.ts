
export class XTimer extends HTMLElement {
  // Temps écoulé en secondes
  private seconds: number = 0;

  // Identifiant de l'intervalle
  private intervalId: number | undefined;

  // Appelé lorsque le composant est ajouté à la page
  connectedCallback() {
    this.render();
  }

  // Appelé lorsque le composant est retiré de la page
  disconnectedCallback() {
    this.stop();
  }

  // Démarre le chronomètre
  start() {
    // Évite de démarrer plusieurs intervalles
    if (this.intervalId !== undefined) {
      return;
    }

    this.intervalId = window.setInterval(() => {
      this.seconds++;
      this.render();
    }, 1000);
  }

  // Arrête le chronomètre
  stop() {
    if (this.intervalId !== undefined) {
      window.clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  // Remet le chronomètre à zéro
  reset() {
    this.stop();
    this.seconds = 0;
    this.render();
  }

  // Actualise l'affichage
  private render() {
    const minutes = Math.floor(this.seconds / 60);
    const seconds = this.seconds % 60;

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    this.textContent = `${formattedMinutes}:${formattedSeconds}`;
  }
}

// Enregistrement du Web Component
if (!customElements.get('x-timer')) {
  customElements.define('x-timer', XTimer);
}
