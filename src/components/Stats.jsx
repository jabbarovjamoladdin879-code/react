const STAT_ITEMS = [
  { v: '2.4M+', l: 'Yiliga skanerlanadigan aktiv' },
  { v: '96%', l: 'Tasdiqlangan topilma aniqligi' },
  { v: '11 daq', l: 'O\'rtacha hisobot tayyorlash vaqti' },
  { v: '120+', l: 'Faol xavfsizlik jamoasi' },
]

export default function Stats() {
  return (
    <section className="stats">
      <div className="shell stats-grid">
        {STAT_ITEMS.map((stat) => (
          <div key={stat.l} className="stat">
            <b>{stat.v}</b>
            <span>{stat.l}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
