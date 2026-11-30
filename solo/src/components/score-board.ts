
export class ScoreBoard extends HTMLElement {
  // Attributs surveillés par le composant
  static get observedAttributes() {
    return ['value', 'label'];
  }

  get value(): number {
    return Number(this.getAttribute('value')) || 0;
  }

  set value(newValue: number) {
    this.setAttribute('value', String(newValue));
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(
    oldValue: string | null,
    newValue: string | null
  ) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  private render() {
    const label = this.getAttribute('label') || 'Score';

    this.textContent = `${label} : ${this.value}`;
  }
}

if (!customElements.get('score-board')) {
  customElements.define('score-board', ScoreBoard);
}
