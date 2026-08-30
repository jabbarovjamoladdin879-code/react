import { useState } from 'react'

const PRICING_PLANS = [
  {
    name: 'Solo',
    price: { m: 49, y: 39 },
    desc: 'Yakka tartibdagi tadqiqotchi va bug bounty uchun.',
    features: ['5 ta aktiv scope', 'Haftalik skanerlash', 'PDF hisobot', 'Email qo\'llab-quvvatlash'],
  },
  {
    name: 'Team',
    price: { m: 189, y: 149 },
    desc: 'Kichik va o\'rta pentest jamoalari uchun.',
    features: [
      '50 ta aktiv scope',
      'Kunlik skanerlash',
      'PoC generatsiyasi',
      'Jira / Slack integratsiya',
      'Rolga asoslangan kirish',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: null,
    desc: 'Davlat tuzilmalari va yirik infratuzilma uchun.',
    features: ['Cheksiz scope', 'On-premise deploy', 'SSO / SAML', 'Shaxsiy muhandis', 'SLA 99.9%'],
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path
        d="m5 12.5 4.2 4.2L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section className="section" id="pricing">
      <div className="shell">
        <header className="section-head">
          <span className="eyebrow">Narxlar</span>
          <h2>Jamoangiz o'lchamiga mos tarif</h2>
          <div className="toggle">
            <button
              className={!isYearly ? 'is-on' : ''}
              onClick={() => setIsYearly(false)}
            >
              Oylik
            </button>
            <button
              className={isYearly ? 'is-on' : ''}
              onClick={() => setIsYearly(true)}
            >
              Yillik <span className="save">−20%</span>
            </button>
          </div>
        </header>

        <div className="price-grid">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`card price-card ${plan.popular ? 'is-popular' : ''}`}
            >
              {plan.popular && <span className="badge">Eng ommabop</span>}
              <h3>{plan.name}</h3>
              <p className="price-desc">{plan.desc}</p>
              <div className="price">
                {plan.price ? (
                  <>
                    <b>${isYearly ? plan.price.y : plan.price.m}</b>
                    <span>/oy</span>
                  </>
                ) : (
                  <b className="custom">Kelishuv asosida</b>
                )}
              </div>
              <a
                className={`btn btn-block ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                href="#cta"
              >
                {plan.price ? 'Boshlash' : 'Bog\'lanish'}
              </a>
              <ul className="price-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
