import './shadowCounterElement'

export function ShadowCounter() {
  return (
    <div data-testid="shadow-counter-host">
      <agentbench-counter data-testid="shadow-counter" />
    </div>
  )
}
