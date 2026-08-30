import { useEffect, useState } from 'react'

const SCAN_FINDINGS = [
  { sev: 'critical', code: 'CVE-2024-3094', title: 'SSH backdoor — xz-utils', host: 'api.prod-01' },
  { sev: 'high', code: 'SQLi', title: 'Blind injection /v2/orders', host: 'shop.internal' },
  { sev: 'high', code: 'IDOR', title: "Boshqa foydalanuvchi hujjatlari", host: 'cabinet.gov' },
  { sev: 'medium', code: 'CORS', title: 'Wildcard origin + credentials', host: 'cdn.edge-3' },
  { sev: 'low', code: 'TLS', title: 'Eskirgan cipher suite', host: 'mail.relay' },
]

const TARGET_HOST_COUNT = 18420
const COUNTER_DURATION_MS = 1400

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export default function Hero() {
  const [hostCount, setHostCount] = useState(0)

  useEffect(() => {
    let frameId
    const startTime = performance.now()

    const step = (now) => {
      const progress = Math.min((now - startTime) / COUNTER_DURATION_MS, 1)
      setHostCount(Math.round(TARGET_HOST_COUNT * easeOutCubic(progress)))
      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <i className="dot" /> Yangi — avtomatik PoC generatsiyasi
          </span>
          <h1>
            Infratuzilmangizdagi zaifliklarni
            <span className="grad"> hujumchidan oldin</span> toping
          </h1>
          <p className="lead">
            SentinelSec — pentest jamoalari uchun yagona platforma. Recon, zaiflik
            tahlili, ekspluatatsiya isboti va tayyor hisobot — bitta oynada.
          </p>

          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href="#cta">
              Bepul skanerlashni boshlash
            </a>
            <a className="btn btn-outline btn-lg" href="#workflow">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
              </svg>
              Qanday ishlaydi
            </a>
          </div>

          <ul className="hero-meta">
            <li><b>{hostCount.toLocaleString('ru-RU')}</b> host skanerlandi</li>
            <li><b>SOC 2</b> Type II</li>
            <li><b>24/7</b> monitoring</li>
          </ul>
        </div>

        <div className="hero-panel">
          <div className="panel">
            <div className="panel-bar">
              <span className="tl red" />
              <span className="tl amber" />
              <span className="tl green" />
              <span className="panel-title">scan — target.gov.uz</span>
              <span className="panel-status">LIVE</span>
            </div>
            <div className="panel-body">
              <div className="scan-line">
                <span className="mono dim">$</span>
                <span className="mono">sentinel scan --deep target.gov.uz</span>
              </div>
              <div className="progress">
                <div className="progress-fill" />
              </div>
              <ul className="findings">
                {SCAN_FINDINGS.map((finding) => (
                  <li key={finding.code} className="finding">
                    <span className={`sev sev-${finding.sev}`}>{finding.sev}</span>
                    <div className="finding-main">
                      <span className="finding-title">{finding.title}</span>
                      <span className="mono dim finding-host">{finding.host}</span>
                    </div>
                    <span className="mono finding-code">{finding.code}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="float-card">
            <span className="mono dim">Risk score</span>
            <b>7.9 / 10</b>
            <span className="trend">↓ 21% oxirgi oyda</span>
          </div>
        </div>
      </div>
    </section>
  )
}
