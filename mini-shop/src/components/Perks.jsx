import Icon from './Icon.jsx'

const PERKS = [
  { icon: 'truck', title: 'Free Shipping', text: 'On orders over $50' },
  { icon: 'box', title: 'Easy Returns', text: '30 days return policy' },
  { icon: 'support', title: '24/7 Support', text: "We're here to help" },
]

export default function Perks() {
  return (
    <aside className="perks">
      {PERKS.map((perk) => (
        <div key={perk.title} className="perk">
          <div>
            <strong>{perk.title}</strong>
            <span>{perk.text}</span>
          </div>
          <Icon name={perk.icon} />
        </div>
      ))}
      <small>Demo store: sample offers only.</small>
    </aside>
  )
}
