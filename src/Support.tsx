import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Landmark } from 'lucide-react'
import { siMercadopago } from 'simple-icons'
import { donationAccount, instagramUrl, sponsors } from './content'
import { media, routes } from './routes'

export function Sponsors() {
  return (
    <section className="support-page sponsors-page section-pad" aria-labelledby="sponsors-title">
      <div className="wrap">
        <div className="support-intro">
          <div data-reveal>
            <h1 id="sponsors-title">Patrocinadores</h1>
            <p className="support-lead">Gracias a las personas y negocios que apoyaron la película.</p>
            <a className="button primary sponsor-cta" href={instagramUrl} target="_blank" rel="noreferrer">
              Quiero ser patrocinador <ArrowUpRight size={17} />
            </a>
          </div>
          <aside className="sponsor-thanks" data-reveal aria-label="Agradecimiento especial">
            <p className="eyebrow section-label">Agradecimiento especial</p>
            <p>Dr. Jesús Coxca y química Jazmín García</p>
          </aside>
        </div>
        <ul className="sponsor-grid" aria-label="Patrocinadores de la película">
          {sponsors.map(({ name, logo }) => (
            <li key={logo} data-reveal className={logo === 'tecsm' ? 'sponsor-tecsm' : undefined}>
              {logo === 'tecsm'
                ? <span className="tecsm-logo" role="img" aria-label={name}
                    style={{
                      maskImage: `url("${media('sponsors/tecsm.webp')}")`,
                      WebkitMaskImage: `url("${media('sponsors/tecsm.webp')}")`,
                    }} />
                : <img src={media(`sponsors/${logo}.webp`)} alt={name} />}
            </li>
          ))}
        </ul>
        <div className="support-links" data-reveal>
          <a className="inline-link" href={routes.donations}>Conoce cómo apoyar <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}

export function Donations() {
  const { beneficiary, bank, clabe } = donationAccount
  const accountAvailable = beneficiary && bank && clabe
  const [copied, setCopied] = useState(false)

  function copyClabe() {
    if (!navigator.clipboard) return
    void navigator.clipboard.writeText(clabe).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    }).catch(() => {})
  }

  return (
    <section className="support-page donations-page section-pad" aria-labelledby="donations-title">
      <div className="wrap donations-layout">
        <div>
          <div data-reveal>
            <h1 id="donations-title">Donativos</h1>
            <p className="support-lead">Apoya el cine independiente hecho en Xicotepec de Juárez.</p>
          </div>
          <figure className="donations-photo" data-reveal>
            <img src={media('rodaje-1200.webp')} srcSet={`${media('rodaje-640.webp')} 640w, ${media('rodaje-1200.webp')} 1200w`}
              sizes="(max-width: 820px) 90vw, 54vw" width="1200" height="800"
              alt="Parte del equipo de la película prepara una escena durante el rodaje." />
            <figcaption>Archivo del rodaje</figcaption>
          </figure>
        </div>
        <div className="donation donation-panel" data-reveal>
          <span className="grain" />
          <div className="donation-header">
            <Landmark className="donation-icon" aria-hidden="true" size={30} strokeWidth={1.5} />
            <span className="donation-brand" aria-label="Mercado Pago">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                <path d={siMercadopago.path} />
              </svg>
              <span>Mercado Pago</span>
            </span>
          </div>
          <h2>Transferencia bancaria</h2>
          {accountAvailable ? (
            <>
              <dl className="bank-details">
                <div><dt>Beneficiario</dt><dd>{beneficiary}</dd></div>
                <div><dt>Institución</dt><dd>{bank}</dd></div>
                <div>
                  <dt>CLABE</dt>
                  <dd className="bank-clabe">
                    <code>{clabe}</code>
                    <button type="button" className="copy-clabe" onClick={copyClabe}>
                      {copied ? <><Check size={14} /> Copiada</> : <><Copy size={14} /> Copiar</>}
                    </button>
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p>Los datos de la cuenta bancaria para transferencias están pendientes. Publicaremos aquí el titular, el banco y la CLABE cuando estén disponibles.</p>
              <a className="inline-link" href="#redes">Ver redes oficiales <ArrowDown size={17} /></a>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
