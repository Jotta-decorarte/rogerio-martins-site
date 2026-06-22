'use client'
import { useEffect, useState } from 'react'
import styles from './Eventos.module.css'

interface Evento {
  id: number
  instagram_post: string
  link_evento: string
}

function extrairCodigo(url: string) {
  const match = url.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/)
  return match ? match[2] : null
}

export default function Eventos() {
  const [eventos, setEventos] = useState<Evento[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    fetch('/eventos.json')
      .then(r => r.json())
      .then(data => { setEventos(data); setLoaded(true) })
      .catch(() => setLoaded(true))
  }, [])

  useEffect(() => {
    if (loaded && eventos.length > 0) {
      const existing = document.querySelector('script[src*="instagram.com/embed"]')
      if (existing) {
        if ((window as any).instgrm) (window as any).instgrm.Embeds.process()
        return
      }
      const script = document.createElement('script')
      script.src = 'https://www.instagram.com/embed.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [loaded, eventos])

  if (!loaded) return null

  if (eventos.length === 0) {
    return (
      <section id="eventos" className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.label}>Agenda da campanha</p>
          <h2 className={styles.titulo}>Próximos <span>Eventos</span></h2>
          <div className={styles.divider} />
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📅</div>
            <p>Fique por dentro da agenda no Instagram.</p>
            <a href="https://www.instagram.com/professorrogeriomartins/" target="_blank" rel="noopener" className={styles.btnInsta}>
              @professorrogeriomartins
            </a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="eventos" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>Agenda da campanha</p>
        <h2 className={styles.titulo}>Próximos <span>Eventos</span></h2>
        <div className={styles.divider} />
        <div className={styles.grid}>
          {eventos.map(ev => {
            const codigo = extrairCodigo(ev.instagram_post)
            if (!codigo) return null
            return (
              <div key={ev.id} className={styles.card}>
                <blockquote
                  className="instagram-media"
                  data-instgrm-captioned
                  data-instgrm-permalink={`https://www.instagram.com/p/${codigo}/?utm_source=ig_embed`}
                  data-instgrm-version="14"
                  style={{ background:'#FFF', border:0, borderRadius:'0 0 0.75rem 0.75rem', margin:0, maxWidth:'100%', width:'100%' }}
                />
                {ev.link_evento && (
                  <a href={ev.link_evento} target="_blank" rel="noopener" className={styles.btnEvento}>
                    🔗 Mais informações sobre o evento
                  </a>
                )}
              </div>
            )
          })}
        </div>
        <div className={styles.cta}>
          <a href="https://www.instagram.com/professorrogeriomartins/" target="_blank" rel="noopener" className={styles.btnInsta}>
            Ver todos os posts no Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
