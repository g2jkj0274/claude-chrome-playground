const TEMPLATE = `
  <style>
    .wrap {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 8px 12px;
      border: 1px solid #d4d4d4;
      border-radius: 8px;
      background: white;
    }
    button {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      border: 1px solid #a3a3a3;
      background: #f5f5f5;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
    }
    button:hover {
      background: #e5e5e5;
    }
    span {
      min-width: 24px;
      text-align: center;
      font-weight: 600;
      font-size: 15px;
    }
  </style>
  <div class="wrap">
    <button type="button" data-action="decrement" data-testid="shadow-counter-decrement">−</button>
    <span data-testid="shadow-counter-value">0</span>
    <button type="button" data-action="increment" data-testid="shadow-counter-increment">+</button>
  </div>
`

class AgentBenchCounterElement extends HTMLElement {
  private count = 0

  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' })
    shadow.innerHTML = TEMPLATE

    const valueEl = shadow.querySelector('[data-testid="shadow-counter-value"]')!
    shadow.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        this.count += button.getAttribute('data-action') === 'increment' ? 1 : -1
        valueEl.textContent = String(this.count)
      })
    })
  }
}

if (!customElements.get('agentbench-counter')) {
  customElements.define('agentbench-counter', AgentBenchCounterElement)
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'agentbench-counter': DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}

export {}
