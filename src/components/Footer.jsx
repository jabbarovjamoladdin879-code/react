const FOOTER_COLUMNS = [
  { title: 'Mahsulot', links: ['Imkoniyatlar', 'Narxlar', 'Integratsiyalar', 'Changelog'] },
  { title: 'Resurslar', links: ['Hujjatlar', 'API', 'Blog', 'Xavfsizlik'] },
  { title: 'Kompaniya', links: ['Biz haqimizda', 'Vakansiyalar', 'Aloqa', 'Media'] },
]

const SOCIAL_LABELS = ['GH', 'X', 'IN', 'TG']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <span className="brand-name">Sentinel<b>Sec</b></span>
          <p>Pentest jamoalari uchun hujum sirtini boshqarish platformasi.</p>
          <div className="socials">
            {SOCIAL_LABELS.map((label) => (
              <a key={label} href="#top" className="mono">{label}</a>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} className="footer-col">
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link}><a href="#top">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="shell footer-bottom">
        <span>© 2026 SentinelSec. Barcha huquqlar himoyalangan.</span>
        <span className="mono dim">status: all systems operational</span>
      </div>
    </footer>
  )
}
