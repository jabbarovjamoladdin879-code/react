import { useState } from 'react'

function isValidEmail(value) {
  return value.includes('@')
}

export default function Cta() {
  const [emailValue, setEmailValue] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValidEmail(emailValue)) return
    setIsSubmitted(true)
  }

  return (
    <section className="cta" id="cta">
      <div className="shell">
        <div className="cta-box">
          <h2>Hujum sirtingizni bugun ko'rib chiqing</h2>
          <p>14 kunlik bepul sinov. Karta kerak emas, istalgan vaqtda bekor qilinadi.</p>

          {isSubmitted ? (
            <div className="cta-done">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="m5 12.5 4.2 4.2L19 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Rahmat! Kirish havolasi <b>{emailValue}</b> manziliga yuborildi.
            </div>
          ) : (
            <form className="cta-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="ish@kompaniya.uz"
                value={emailValue}
                onChange={(event) => setEmailValue(event.target.value)}
                required
              />
              <button className="btn btn-primary btn-lg" type="submit">
                Sinovni boshlash
              </button>
            </form>
          )}

          <ul className="cta-notes">
            <li>SOC 2 Type II</li>
            <li>GDPR mos</li>
            <li>On-premise imkoniyati</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
