import { useState } from 'react'
import { Button } from './components/Button/Button'
import { Card } from './components/Card/Card'
import { sprinkles } from './styles/sprinkles.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className={sprinkles({ padding: 'large', display: 'flex', flexDirection: 'column', gap: 'large', alignItems: 'flex-start', background: 'backgroundSecondary' })}>
      <h1 className={sprinkles({ color: 'brand', fontSize: 'xlarge', marginBottom: 'large' })}>Vanilla Extract Design System</h1>
      
      <Card title="Button Variants">
        <div className={sprinkles({ display: 'flex', gap: 'medium', alignItems: 'center', flexWrap: 'wrap' })}>
          <Button onClick={() => console.log('Primary')}>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </Card>

      <Card title="Button Sizes">
        <div className={sprinkles({ display: 'flex', gap: 'medium', alignItems: 'center', flexWrap: 'wrap' })}>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
      </Card>

      <Card title="Sprinkles Overrides">
        <div className={sprinkles({ display: 'flex', flexDirection: 'column', gap: 'medium' })}>
          <p>Buttons with custom sprinkles props:</p>
          <div className={sprinkles({ display: 'flex', gap: 'medium', alignItems: 'center', flexWrap: 'wrap' })}>
            <Button padding="xlarge" variant="danger" size="small" onClick={() => alert('Danger!')}>
              Extra Padding (xlarge)
            </Button>
            <Button marginTop="large" variant="primary">
              Margin Top
            </Button>
            <Button borderRadius="full" variant="secondary">
              Pill Shape
            </Button>
          </div>
        </div>
      </Card>

      <Card title="Interactive State">
        <div className={sprinkles({ display: 'flex', gap: 'medium', alignItems: 'center' })}>
          <Button onClick={() => setCount((count) => count + 1)}>
            Count is {count}
          </Button>
          <Button variant="secondary" onClick={() => setCount(0)}>
            Reset
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default App
