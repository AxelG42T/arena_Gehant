
export class GameHud extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();

    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const template = document.querySelector<HTMLTemplateElement>(
      '#game-hud-template'
    );

    if (!template) {
      console.error('Template game-hud introuvable');
      return;
    }

    this.shadow.appendChild(template.content.cloneNode(true));

    const message = this.shadow.querySelector<HTMLElement>('.game-over');
    const restartButton = this.shadow.querySelector<HTMLButtonElement>(
      '[part="restart"]'
    );

    if (message) message.hidden = true;
    if (restartButton) restartButton.hidden = true;

    document.addEventListener('game:over', this.handleGameOver);

    restartButton?.addEventListener('click', this.handleRestart);
  }

  disconnectedCallback() {
    document.removeEventListener('game:over', this.handleGameOver);
  }

  private handleGameOver = () => {
    const message = this.shadow.querySelector<HTMLElement>('.game-over');
    const restartButton = this.shadow.querySelector<HTMLButtonElement>(
      '[part="restart"]'
    );

    if (message) message.hidden = false;
    if (restartButton) restartButton.hidden = false;
  };

  private handleRestart = () => {
    this.dispatchEvent(
      new CustomEvent('hud:restart', {
        bubbles: true,
        composed: true
      })
    );

    const message = this.shadow.querySelector<HTMLElement>('.game-over');
    const restartButton = this.shadow.querySelector<HTMLButtonElement>(
      '[part="restart"]'
    );

    if (message) message.hidden = true;
    if (restartButton) restartButton.hidden = true;
  };
}

if (!customElements.get('game-hud')) {
  customElements.define('game-hud', GameHud);
}
