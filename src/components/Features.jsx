const FEATURE_LIST = [
  {
    icon: 'M12 3 4 6.2v5.4c0 4.4 3.2 8.5 8 9.9 4.8-1.4 8-5.5 8-9.9V6.2L12 3Z',
    title: 'Uzluksiz recon',
    text: 'Subdomen, port, texnologiya va sizib chiqqan hisob ma\'lumotlari avtomatik kuzatiladi.',
    tag: 'ASM',
  },
  {
    icon: 'M4 6h16M4 12h10M4 18h7',
    title: 'Zaiflik tahlili',
    text: 'OWASP Top 10, CVE bazasi va xatti-harakatga asoslangan tekshiruvlar bir joyda.',
    tag: 'SCAN',
  },
  {
    icon: 'm8 6-5 6 5 6M16 6l5 6-5 6',
    title: 'PoC generatsiyasi',
    text: 'Har bir topilma uchun takrorlanadigan ekspluatatsiya qadamlari va request namunasi.',
    tag: 'EXPLOIT',
  },
  {
    icon: 'M6 3h9l5 5v13H6V3Zm9 0v5h5',
    title: 'Avtomatik hisobot',
    text: 'PDF va DOCX formatida, mijoz brendiga moslashadigan tayyor pentest reporti.',
    tag: 'REPORT',
  },
  {
    icon: 'M12 4v16m8-8H4',
    title: 'Integratsiyalar',
    text: 'Jira, Slack, GitHub va SIEM tizimlariga topilmalarni bir klikda uzatish.',
    tag: 'API',
  },
  {
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Zm9-5v5l3 2',
    title: 'Retest tarixi',
    text: 'Har bir zaiflikning yopilish vaqti, qayta ochilishi va SLA statistikasi.',
    tag: 'TRACK',
  },
]

function FeatureIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="shell">
        <header className="section-head">
          <span className="eyebrow">Imkoniyatlar</span>
          <h2>Bitta platforma — butun hujum sirti</h2>
          <p className="section-sub">
            Skriptlar to'plamini almashtiring. Recon'dan hisobotgacha bo'lgan
            zanjir bir joyda va takrorlanadigan tarzda ishlaydi.
          </p>
        </header>

        <div className="feature-grid">
          {FEATURE_LIST.map((feature) => (
            <article key={feature.title} className="card feature-card">
              <div className="feature-top">
                <span className="icon-box">
                  <FeatureIcon path={feature.icon} />
                </span>
                <span className="mono tag">{feature.tag}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
