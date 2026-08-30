import { useState } from 'react'

const WORKFLOW_STEPS = [
  {
    n: '01',
    title: 'Scope belgilash',
    text: 'Domen, IP diapazon va ruxsat berilgan aktivlarni kiritasiz. Platforma scope tashqarisiga chiqmaydi.',
    lines: ['sentinel scope add *.target.gov.uz', 'sentinel scope exclude 10.0.0.0/8', '✓ 34 aktiv tasdiqlandi'],
  },
  {
    n: '02',
    title: 'Recon va inventarizatsiya',
    text: 'Subdomen, xizmat, texnologiya steki va ochiq portlar xaritasi avtomatik yig\'iladi.',
    lines: ['sentinel recon --passive --active', '→ 128 subdomen, 412 xizmat', '→ 9 ta eskirgan komponent'],
  },
  {
    n: '03',
    title: 'Zaiflik va ekspluatatsiya',
    text: 'Topilmalar tasdiqlanadi, false positive filtrlanadi va PoC avtomatik shakllanadi.',
    lines: ['sentinel exploit --confirm', '✓ 12 tasdiqlangan topilma', '✗ 47 false positive olib tashlandi'],
  },
  {
    n: '04',
    title: 'Hisobot va retest',
    text: 'Executive summary va texnik qism bilan hisobot generatsiya qilinadi, tuzatishdan keyin retest qilinadi.',
    lines: ['sentinel report --format pdf', '✓ report-2026-08.pdf', 'retest: 8/12 yopildi'],
  },
]

export default function Workflow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = WORKFLOW_STEPS[activeIndex]

  return (
    <section className="section section-alt" id="workflow">
      <div className="shell">
        <header className="section-head">
          <span className="eyebrow">Jarayon</span>
          <h2>To'rt qadamda tugallangan engagement</h2>
        </header>

        <div className="workflow">
          <ol className="steps">
            {WORKFLOW_STEPS.map((step, index) => (
              <li key={step.n}>
                <button
                  className={`step ${index === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="mono step-n">{step.n}</span>
                  <span className="step-body">
                    <span className="step-title">{step.title}</span>
                    <span className="step-text">{step.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="panel workflow-panel">
            <div className="panel-bar">
              <span className="tl red" />
              <span className="tl amber" />
              <span className="tl green" />
              <span className="panel-title">step {activeStep.n}</span>
            </div>
            <div className="panel-body terminal">
              {activeStep.lines.map((line) => (
                <div key={line} className="term-line mono">
                  <span className="dim">›</span> {line}
                </div>
              ))}
              <div className="caret mono">_</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
