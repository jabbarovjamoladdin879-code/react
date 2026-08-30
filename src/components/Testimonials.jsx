const CLIENT_QUOTES = [
  {
    text: 'Hisobot tayyorlashga ketadigan ikki kunlik ish endi yarim soatga tushdi. Jamoa faqat tahlilga fokus qiladi.',
    name: 'Dilshod Rahimov',
    role: 'Xavfsizlik bo\'limi boshlig\'i',
    org: 'Milliy Bank',
  },
  {
    text: 'False positive filtri kutganimdan kuchli chiqdi. Tasdiqlangan topilmalar ro\'yxati bilan darhol ishlash mumkin.',
    name: 'Kamola Yusupova',
    role: 'Senior pentester',
    org: 'DataPark',
  },
  {
    text: 'On-premise deploy va SSO bo\'lgani uchun ichki regulyatsiya talablariga to\'liq mos keldi.',
    name: 'Sardor Ergashev',
    role: 'CISO',
    org: 'UZINFOCOM',
  },
]

export default function Testimonials() {
  return (
    <section className="section section-alt">
      <div className="shell">
        <header className="section-head">
          <span className="eyebrow">Mijozlar</span>
          <h2>Jamoalar nima deydi</h2>
        </header>

        <div className="quote-grid">
          {CLIENT_QUOTES.map((quote) => (
            <figure key={quote.name} className="card quote-card">
              <div className="stars" aria-label="5 ball">
                {'★★★★★'}
              </div>
              <blockquote>{quote.text}</blockquote>
              <figcaption>
                <span className="avatar">{quote.name.charAt(0)}</span>
                <span>
                  <b>{quote.name}</b>
                  <small>{quote.role} · {quote.org}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
