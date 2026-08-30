import { useState } from 'react'

const FAQ_ITEMS = [
  {
    q: 'Skanerlash faqat ruxsat berilgan aktivlarda ishlaydimi?',
    a: 'Ha. Har bir scope qo\'shilganda domen egaligi DNS yoki fayl orqali tasdiqlanadi. Tasdiqlanmagan aktivga hech qanday so\'rov yuborilmaydi.',
  },
  {
    q: 'Ma\'lumotlar qayerda saqlanadi?',
    a: 'Standart holatda EU regionidagi shifrlangan omborda. Enterprise tarifda butun platformani o\'z serveringizga o\'rnatish mumkin.',
  },
  {
    q: 'Hisobot shablonini o\'zgartira olamanmi?',
    a: 'Ha, logotip, ranglar, bo\'limlar tartibi va til sozlanadi. Shablonni Markdown ko\'rinishida eksport qilib, o\'zingiz tahrirlashingiz ham mumkin.',
  },
  {
    q: 'Mavjud asboblarim bilan birga ishlaydimi?',
    a: 'Nmap, Burp, Nuclei natijalarini import qilish va REST API orqali o\'z pipeline\'ingizga ulash qo\'llab-quvvatlanadi.',
  },
  {
    q: 'Sinov muddati bormi?',
    a: '14 kun — karta talab qilinmaydi. Sinov davrida barcha Team funksiyalari ochiq bo\'ladi.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <section className="section" id="faq">
      <div className="shell faq-wrap">
        <header className="section-head faq-head">
          <span className="eyebrow">Savollar</span>
          <h2>Ko'p so'raladigan savollar</h2>
          <p className="section-sub">
            Javobini topmadingizmi? <a className="link" href="#cta">Bizga yozing</a>.
          </p>
        </header>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <div key={item.q} className={`faq-item ${openIndex === index ? 'is-open' : ''}`}>
              <button
                className="faq-q"
                onClick={() => handleToggle(index)}
                aria-expanded={openIndex === index}
              >
                <span>{item.q}</span>
                <i className="plus" />
              </button>
              <div className="faq-a">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
