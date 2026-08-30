const PARTNER_NAMES = ['UZINFOCOM', 'Milliy Bank', 'DataPark', 'EPAM', 'Humo', 'Uzum Tech']

export default function Logos() {
  return (
    <section className="logos">
      <div className="shell">
        <p className="logos-label">120+ jamoa SentinelSec bilan ishlaydi</p>
        <div className="logos-row">
          {PARTNER_NAMES.map((name) => (
            <span key={name} className="logo-item">{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
