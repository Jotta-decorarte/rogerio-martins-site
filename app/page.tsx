'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import styles from './page.module.css'
import Eventos from '../components/Eventos'

const WA_SVG = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const projetos = [
  {
    slug: 'pl-tecnologo-prf-pf',
    area: 'Segurança Pública',
    numero: 'PL nº XXXX/2025',
    titulo: 'Tecnólogo em Radiologia na PRF e PF',
    resumo: 'Cria cargos efetivos de Tecnólogo em Radiologia nos quadros da PRF e da Polícia Federal, com ingresso por concurso público específico.',
    accent: 'orange',
  },
  {
    slug: 'pl-tecnologo-forcas-armadas',
    area: 'Defesa Nacional',
    numero: 'PL nº [●]/2025',
    titulo: 'Tecnólogo em Radiologia nas Forças Armadas',
    resumo: 'Autoriza a admissão de tecnólogos em Radiologia como Oficiais Técnicos nas Forças Armadas, conforme RDC 611/2022 da ANVISA.',
    accent: 'teal',
  },
  {
    slug: 'pl-rio-ativo-60',
    area: 'Saúde Pública',
    numero: 'PL nº ____/2026',
    titulo: 'Rio Ativo 60+',
    resumo: 'Institui programa estadual de saúde preventiva para idosos: Vale Academia 60+, Cartão Saúde Ativa, Mente Ativa 60+ e Fila Zero Preventiva.',
    accent: 'orange',
  },
  {
    slug: 'pl-primeiro-emprego',
    area: 'Trabalho e Renda',
    numero: 'PL nº ___/2025',
    titulo: 'Lei do Primeiro Emprego',
    resumo: 'Obriga empresas a reservar 10% das vagas para trabalhadores sem experiência registrada em CTPS, quebrando o paradoxo do primeiro emprego.',
    accent: 'teal',
  },
]

export default function Home() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerLogo}>
          <Link href="/">
            <Image src="/images/logo-rogerio-martins.jpg" alt="Professor Rogério Martins" width={160} height={52} style={{ objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.2)' }} />
          </Link>
        </div>
        <nav className={`${styles.nav} ${navOpen ? styles.navOpen : ''}`}>
          {['#hero','#sobre','#projetos','#eventos','#comite'].map((href, i) => (
            <a key={i} href={href} onClick={() => setNavOpen(false)}>
              {['Início','Quem Sou','Projetos','Eventos','Comitê'][i]}
            </a>
          ))}
        </nav>
        <a href="https://wa.me/5521988639058?text=Quero%20apoiar%20a%20campanha%20do%20Rog%C3%A9rio%20Martins&utm_source=site&utm_medium=whatsapp&utm_campaign=apoio" target="_blank" rel="noopener" className={styles.btnWaHeader}>
          <WA_SVG /> WhatsApp
        </a>
        <button className={styles.hamburger} onClick={() => setNavOpen(v => !v)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </header>

      {/* HERO */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.heroPrecandidato}>⚡ Pré-candidato</div>
          <div className={styles.heroEyebrow}><span /> Avante 70 · Deputado Estadual RJ 2026</div>
          <h1 className={styles.heroTitle}>
            <span className={styles.professor}>Professor</span>
            <span className={styles.rogerio}>ROGÉRIO</span>
            <span className={styles.martins}>MARTINS</span>
          </h1>
          <p className={styles.heroSlogan}>
            "Experiência para ensinar, <strong>coragem</strong> para mudar."
          </p>
          <div className={styles.heroCtas}>
            <a href="#projetos" className={styles.btnPrimary}>Conheça os Projetos</a>
            <a href="https://wa.me/5521988639058?text=Quero%20apoiar%20a%20campanha%20do%20Rog%C3%A9rio%20Martins&utm_source=site&utm_medium=whatsapp&utm_campaign=apoio" target="_blank" rel="noopener" className={styles.btnWa}>
              <WA_SVG /> Fale com o Comitê
            </a>
          </div>
          <div className={styles.heroAvante}>
            <Image src="/images/logo-avante-70.jpg" alt="Avante 70" width={120} height={38}
              style={{ objectFit: 'contain', filter: 'brightness(10) saturate(0)', opacity: 0.85 }} />
          </div>
        </div>
        <div className={styles.heroPhotoWrap}>
          <Image src="/images/foto-candidato.jpg" alt="Professor Rogério Martins" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} priority />
          <div className={styles.heroPhotoBadge}>
            <p>Pré-candidato a</p>
            <strong>Deputado Estadual · RJ 2026</strong>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className={styles.sobre}>
        <div className={styles.sobreInner}>
          <div>
            <p className={styles.sobreLabel}>Conheça o candidato</p>
            <h2 className={styles.sobreTitulo}>Quem é o<br /><span>Professor</span><br />Rogério Martins?</h2>
            <div className={styles.sobreDivider} />
            <p className={styles.sobreText}>Rogério Gomes Martins nasceu em 30 de abril de 1977, no Rio de Janeiro. Formado em Radiologia pela UFRJ, construiu uma trajetória que une sala de aula, caserna e empreendedorismo. É professor, empresário e militar do Corpo de Bombeiros Militar do Estado do Rio de Janeiro (CBMERJ).</p>
            <p className={styles.sobreText} style={{ marginTop: '1rem' }}>Sua formação técnica na área de saúde e radiologia, combinada com a experiência em gestão pública e militar, fundamenta sua atuação política: defender os direitos das classes trabalhadoras, dos profissionais de saúde e dos servidores públicos — com projetos concretos, não promessas.</p>
          </div>
          <div className={styles.highlightsGrid}>
            {[
              { icon: '🎓', label: 'Professor', detail: 'UFRJ — Radiologia' },
              { icon: '🚒', label: 'Militar', detail: 'CBMERJ' },
              { icon: '💼', label: 'Empresário', detail: 'Setor privado' },
              { icon: '⚖️', label: 'Defensor', detail: 'Das classes trabalhadoras' },
            ].map((h, i) => (
              <div key={i} className={styles.highlightCard}>
                <div className={styles.hcIcon}>{h.icon}</div>
                <div className={styles.hcLabel}>{h.label}</div>
                <div className={styles.hcDetail}>{h.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className={styles.projetos}>
        <div className={styles.projetosInner}>
          <p className={styles.sectionLabelLight}>Mandato em pauta</p>
          <h2 className={styles.sectionTitleLight}>Projetos que já apresentamos</h2>
          <p className={styles.sectionSubtitleLight}>Propostas com texto de lei. Não promessas.</p>
          <div className={styles.projetosGrid}>
            {projetos.map(p => (
              <div key={p.slug} className={`${styles.projetoCard} ${p.accent === 'orange' ? styles.orange : styles.teal}`}>
                <span className={styles.pcArea}>{p.area}</span>
                <p className={styles.pcNumero}>{p.numero}</p>
                <h3 className={styles.pcTitulo}>{p.titulo}</h3>
                <p className={styles.pcResumo}>{p.resumo}</p>
                <Link href={`/projetos/${p.slug}`} className={styles.pcBtn}>Ver projeto completo →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Eventos />

      {/* COMITE */}
      <section id="comite" className={styles.comite}>
        <div className={styles.comiteInner}>
          <div>
            <p className={styles.sobreLabel}>Entre em contato</p>
            <h2 className={styles.sobreTitulo}>Fale com<br />o <span>Comitê</span></h2>
            <div className={styles.sobreDivider} />
            <div className={styles.contactBlock}>
              <div className={styles.contactItem}>
                <span>📱</span>
                <div>
                  <div className={styles.ciLabel}>WhatsApp</div>
                  <div className={styles.ciValue}>+55 21 98863-9058</div>
                </div>
              </div>
              <div className={styles.contactItem}>
                <span>📍</span>
                <div>
                  <div className={styles.ciLabel}>Endereço</div>
                  <div className={styles.ciValue}>Rio de Janeiro, RJ</div>
                </div>
              </div>
            </div>
            <a href="https://wa.me/5521988639058?text=Quero%20apoiar%20a%20campanha%20do%20Rog%C3%A9rio%20Martins&utm_source=site&utm_medium=whatsapp&utm_campaign=apoio" target="_blank" rel="noopener" className={styles.btnWaBig}>
              <WA_SVG /> Falar pelo WhatsApp agora
            </a>
          </div>
          <div className={styles.formWrap}>
            <h3>Envie uma mensagem</h3>
            <form action="https://formspree.io/f/SEUID_AQUI" method="POST">
              <div className={styles.formGroup}>
                <label>Nome completo *</label>
                <input name="nome" placeholder="Seu nome" required />
              </div>
              <div className={styles.formGroup}>
                <label>WhatsApp *</label>
                <input name="whatsapp" placeholder="(21) 99999-9999" required />
              </div>
              <div className={styles.formGroup}>
                <label>Mensagem</label>
                <textarea name="mensagem" rows={4} placeholder="Como podemos ajudar?" />
              </div>
              <button type="submit" className={styles.formSubmit}>Enviar mensagem</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <Image src="/images/logo-rogerio-martins.jpg" alt="Professor Rogério Martins" width={140} height={44}
              style={{ objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.2)', opacity: 0.85 }} />
            <nav className={styles.footerNav}>
              {['#hero','#sobre','#projetos','#comite'].map((href, i) => (
                <a key={i} href={href}>{['Início','Quem Sou','Projetos','Comitê'][i]}</a>
              ))}
            </nav>
          </div>
          <div className={styles.footerBottom}>
            <p><strong>© 2026 — Professor Rogério Martins</strong> | Pré-candidato a Deputado Estadual pelo Rio de Janeiro</p>
            <p>Partido Avante — Número 70</p>
            <p className={styles.footerDisclaimer}>Material produzido e financiado pelo comitê financeiro da campanha.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
