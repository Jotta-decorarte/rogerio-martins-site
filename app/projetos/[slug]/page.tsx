import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import styles from './projeto.module.css'

const projetos: Record<string, {
  area: string; numero: string; titulo: string; span: string;
  resumo: string; cor: string; waMsg: string;
  artigos: { num: string; texto: string }[];
  justificacao: string[];
  impactos: string[];
  sidebar: { label: string; value: string }[];
}> = {
  'pl-tecnologo-prf-pf': {
    area: '🛡️ Segurança Pública', numero: 'PL nº XXXX/2025',
    titulo: 'Tecnólogo em Radiologia na', span: 'PRF e PF', cor: 'orange',
    resumo: 'Cria cargos efetivos de Tecnólogo em Radiologia nos quadros da Polícia Rodoviária Federal e da Polícia Federal, com ingresso por concurso público específico, garantindo segurança radiológica nas inspeções de fronteira.',
    waMsg: 'Olá! Quero saber mais sobre o PL do Tecnólogo em Radiologia na PRF e PF.',
    artigos: [
      { num: '1º', texto: 'Fica o Poder Executivo autorizado a criar cargos efetivos de Tecnólogo em Radiologia nos quadros da Polícia Rodoviária Federal e da Polícia Federal.' },
      { num: '2º', texto: 'Os cargos criados por esta Lei destinam-se exclusivamente às atividades que envolvam a operação, monitoramento e manipulação de fontes de radiação ionizante, em conformidade com as normas da Comissão Nacional de Energia Nuclear – CNEN.' },
      { num: '3º', texto: 'O provimento dos cargos será realizado mediante concurso público, com editais que deverão prever vagas específicas para a carreira de Tecnólogo em Radiologia.' },
      { num: '4º', texto: 'O Poder Executivo regulamentará esta Lei no prazo de 180 (cento e oitenta) dias, fixando o quantitativo inicial de vagas e os critérios de lotação.' },
      { num: '5º', texto: 'Esta Lei entra em vigor na data de sua publicação.' },
    ],
    justificacao: [
      'O presente Projeto de Lei tem por finalidade incluir os Tecnólogos em Radiologia nos quadros da Polícia Rodoviária Federal e da Polícia Federal, assegurando a realização de concursos públicos específicos para a carreira.',
      'Essas instituições utilizam equipamentos de inspeção baseados em radiação ionizante, em atividades de fronteira, portos, aeroportos e rodovias. A presença de profissionais devidamente qualificados garantirá maior segurança radiológica, eficiência nas operações e proteção da saúde dos servidores e da população.',
    ],
    impactos: [
      'Maior eficiência operacional nas inspeções de cargas e passageiros',
      'Redução de riscos ocupacionais relacionados à exposição radiológica',
      'Valorização profissional de categoria estratégica para o Estado',
      'Fortalecimento da segurança pública no combate ao contrabando e tráfico',
    ],
    sidebar: [
      { label: 'Número', value: 'PL nº XXXX/2025' },
      { label: 'Área', value: 'Segurança Pública' },
      { label: 'Órgãos', value: 'PRF · Polícia Federal' },
      { label: 'Norma técnica', value: 'CNEN' },
      { label: 'Prazo regulamentação', value: '180 dias' },
    ],
  },
  'pl-tecnologo-forcas-armadas': {
    area: '🛡️ Defesa Nacional', numero: 'PL nº [●]/2025',
    titulo: 'Tecnólogo em Radiologia nas', span: 'Forças Armadas', cor: 'teal',
    resumo: 'Autoriza a admissão de Tecnólogos em Radiologia como Oficiais Técnicos nas Forças Armadas e Forças Auxiliares, em conformidade com a RDC 611/2022 da ANVISA, valorizando profissionais com formação superior em proteção radiológica.',
    waMsg: 'Olá! Quero saber mais sobre o PL do Tecnólogo nas Forças Armadas.',
    artigos: [
      { num: '1º', texto: 'Fica o Poder Executivo autorizado a admitir Tecnólogos em Radiologia como Oficiais Técnicos nos quadros das Forças Armadas — Exército, Marinha e Aeronáutica — e das Forças Auxiliares estaduais.' },
      { num: '2º', texto: 'Os profissionais admitidos exercerão atividades de operação, monitoramento e controle de equipamentos que empregam radiação ionizante, em conformidade com as exigências da RDC nº 611/2022 da ANVISA e das normas da CNEN.' },
      { num: '3º', texto: 'O ingresso dar-se-á mediante processo seletivo específico, com formação acadêmica de nível superior em Tecnologia em Radiologia, devidamente registrada no Conselho Regional de Técnicos em Radiologia – CRTR.' },
      { num: '4º', texto: 'O Poder Executivo regulamentará esta Lei no prazo de 180 (cento e oitenta) dias.' },
      { num: '5º', texto: 'Esta Lei entra em vigor na data de sua publicação.' },
    ],
    justificacao: [
      'As Forças Armadas e Forças Auxiliares utilizam equipamentos com radiação ionizante em operações hospitalares militares, controle de fronteiras e missões especiais.',
      'A ausência de profissionais habilitados cria lacuna técnica e risco radiológico. Os Tecnólogos em Radiologia possuem formação superior específica e registro nos CRTRs, estando plenamente aptos a exercer essas funções com segurança.',
    ],
    impactos: [
      'Segurança radiológica nas unidades hospitalares militares',
      'Adequação às exigências da RDC 611/2022 da ANVISA',
      'Valorização de profissionais de nível superior em carreira estratégica',
      'Redução de riscos ocupacionais para militares expostos à radiação',
    ],
    sidebar: [
      { label: 'Número', value: 'PL nº [●]/2025' },
      { label: 'Área', value: 'Defesa Nacional' },
      { label: 'Órgãos', value: 'Exército · Marinha · Aeronáutica' },
      { label: 'Norma técnica', value: 'RDC 611/2022 ANVISA' },
      { label: 'Prazo regulamentação', value: '180 dias' },
    ],
  },
  'pl-rio-ativo-60': {
    area: '🏥 Saúde Pública', numero: 'PL nº ____/2026',
    titulo: 'Rio Ativo', span: '60+', cor: 'orange',
    resumo: 'Institui programa estadual de saúde preventiva para idosos no Rio de Janeiro, com Vale Academia 60+, Cartão Saúde Ativa, Mente Ativa 60+ e Fila Zero Preventiva.',
    waMsg: 'Olá! Quero saber mais sobre o programa Rio Ativo 60+.',
    artigos: [
      { num: '1º', texto: 'Fica instituído, no Estado do Rio de Janeiro, o Programa Rio Ativo 60+, com o objetivo de promover a saúde preventiva e a qualidade de vida dos cidadãos com 60 (sessenta) anos ou mais.' },
      { num: '2º', texto: 'O Programa será composto por: I – Vale Academia 60+; II – Cartão Saúde Ativa; III – Mente Ativa 60+; IV – Fila Zero Preventiva para consultas de rastreamento oncológico e cardiológico.' },
      { num: '3º', texto: 'Têm direito aos benefícios os residentes no Estado do Rio de Janeiro com 60 anos ou mais, independentemente de renda.' },
      { num: '4º', texto: 'O Poder Executivo regulamentará esta Lei no prazo de 90 (noventa) dias.' },
      { num: '5º', texto: 'Esta Lei entra em vigor na data de sua publicação.' },
    ],
    justificacao: [
      'O envelhecimento populacional demanda políticas públicas preventivas que reduzam a sobrecarga do SUS e garantam dignidade aos idosos fluminenses.',
      'Doenças crônicas como hipertensão, diabetes e depressão são evitáveis com acompanhamento contínuo. O programa integra atividade física, saúde mental e rastreamento em ação coordenada.',
    ],
    impactos: [
      'Redução de internações por doenças crônicas preveníveis',
      'Combate ao isolamento social e à depressão em idosos',
      'Acesso prioritário a consultas preventivas na rede pública',
      'Economia para o SUS com prevenção em vez de tratamento',
    ],
    sidebar: [
      { label: 'Número', value: 'PL nº ____/2026' },
      { label: 'Área', value: 'Saúde Pública' },
      { label: 'Público-alvo', value: 'Idosos 60+ no RJ' },
      { label: 'Prazo regulamentação', value: '90 dias' },
      { label: 'Iniciativas', value: '4 ações integradas' },
    ],
  },
  'pl-primeiro-emprego': {
    area: '💼 Trabalho e Renda', numero: 'PL nº ___/2025',
    titulo: 'Lei do', span: 'Primeiro Emprego', cor: 'teal',
    resumo: 'Obriga empresas privadas e públicas a reservar no mínimo 10% das vagas para trabalhadores sem experiência registrada em CTPS, combatendo o paradoxo do primeiro emprego.',
    waMsg: 'Olá! Quero saber mais sobre a Lei do Primeiro Emprego.',
    artigos: [
      { num: '1º', texto: 'As empresas com mais de 20 empregados ficam obrigadas a reservar no mínimo 10% das vagas em processos seletivos para trabalhadores sem experiência formal registrada em CTPS.' },
      { num: '2º', texto: 'Considera-se trabalhador sem experiência formal aquele que não possua nenhum registro de vínculo empregatício em CTPS, independentemente da faixa etária.' },
      { num: '3º', texto: 'O descumprimento sujeitará o empregador à multa de 1 salário-mínimo por vaga não preenchida conforme a reserva, revertida ao Fundo de Amparo ao Trabalhador – FAT.' },
      { num: '4º', texto: 'Ficam excluídos os processos para cargos que exijam habilitação técnica ou profissional regulamentada por lei específica.' },
      { num: '5º', texto: 'O Poder Executivo regulamentará esta Lei no prazo de 60 (sessenta) dias.' },
      { num: '6º', texto: 'Esta Lei entra em vigor na data de sua publicação.' },
    ],
    justificacao: [
      'O paradoxo do primeiro emprego é real: para conseguir emprego, exige-se experiência; para ter experiência, é preciso ser contratado.',
      'A reserva de 10% das vagas quebra esse ciclo sem onerar as empresas de forma desproporcional, garantindo oportunidade de primeiro registro em CTPS e acesso ao mercado formal.',
    ],
    impactos: [
      'Quebra do paradoxo da exigência de experiência para o primeiro emprego',
      'Inclusão de jovens e adultos no mercado de trabalho formal',
      'Redução da informalidade e aumento de contribuições ao INSS',
      'Multa revertida ao FAT em caso de descumprimento',
    ],
    sidebar: [
      { label: 'Número', value: 'PL nº ___/2025' },
      { label: 'Área', value: 'Trabalho e Renda' },
      { label: 'Reserva de vagas', value: '10% por seleção' },
      { label: 'Aplicação', value: 'Empresas 20+ empregados' },
      { label: 'Prazo regulamentação', value: '60 dias' },
    ],
  },
}

const todosOsPls = [
  { slug: 'pl-tecnologo-prf-pf', titulo: 'Tecnólogo em Radiologia na PRF e PF', area: 'Segurança Pública', numero: 'PL nº XXXX/2025', cor: 'orange' },
  { slug: 'pl-tecnologo-forcas-armadas', titulo: 'Tecnólogo em Radiologia nas Forças Armadas', area: 'Defesa Nacional', numero: 'PL nº [●]/2025', cor: 'teal' },
  { slug: 'pl-rio-ativo-60', titulo: 'Rio Ativo 60+', area: 'Saúde Pública', numero: 'PL nº ____/2026', cor: 'orange' },
  { slug: 'pl-primeiro-emprego', titulo: 'Lei do Primeiro Emprego', area: 'Trabalho e Renda', numero: 'PL nº ___/2025', cor: 'teal' },
]

export function generateStaticParams() {
  return Object.keys(projetos).map(slug => ({ slug }))
}

export default function ProjetoPage({ params }: { params: { slug: string } }) {
  const pl = projetos[params.slug]
  if (!pl) notFound()

  const outros = todosOsPls.filter(p => p.slug !== params.slug)

  return (
    <>
      {/* TOP BAR */}
      <div className={styles.topbar}>
        <div className={styles.topbarLeft}>
          <Link href="/" className={styles.topbarBack}>← Voltar ao site</Link>
          <Image src="/images/logo-rogerio-martins.jpg" alt="Professor Rogério Martins" width={120} height={36}
            style={{ objectFit: 'contain', mixBlendMode: 'screen', filter: 'brightness(1.2)', opacity: 0.9 }} />
        </div>
        <span className={styles.topbarBadge}>Pré-candidato Deputado Estadual RJ · Avante 70</span>
      </div>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <div className={styles.areaBadge}>{pl.area}</div>
            <p className={styles.plNumero}>{pl.numero}</p>
            <h1 className={styles.plTitulo}>{pl.titulo}<br /><span>{pl.span}</span></h1>
            <p className={styles.plResumo}>{pl.resumo}</p>
            <div className={styles.heroActions}>
              <a href="#texto" className={`${styles.btnPrimary}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Ler texto integral
              </a>
              <a href={`https://wa.me/5521988639058?text=${encodeURIComponent(pl.waMsg)}`} target="_blank" rel="noopener" className={styles.btnWa}>
                Falar com o Comitê
              </a>
            </div>
          </div>
          <div className={styles.candidatoFoto}>
            <Image src="/images/foto-candidato.jpg" alt="Professor Rogério Martins" width={220} height={320}
              style={{ objectFit: 'cover', objectPosition: 'center top', borderRadius: '0.75rem 0.75rem 0 0', display: 'block', width: '100%', height: 'auto' }} />
            <div className={styles.nomeCard}>
              <strong>Prof. Rogério Martins</strong>
              <span>Avante 70 · RJ 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}
      <div className={styles.content} id="texto">
        <main className={styles.body}>
          <section className={styles.section}>
            <p className={styles.sectionLabel}>Artigos</p>
            <h2>Texto do Projeto de Lei</h2>
            {pl.artigos.map((a, i) => (
              <div key={i} className={styles.artigo}>
                <div className={styles.artigoNum}>Art. {a.num}</div>
                <p>{a.texto}</p>
              </div>
            ))}
          </section>
          <hr className={styles.divider} />
          <section className={styles.section}>
            <p className={styles.sectionLabel}>Justificação</p>
            <h2>Por que este projeto é necessário</h2>
            <div className={styles.justificacao}>
              {pl.justificacao.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>
          <hr className={styles.divider} />
          <section className={styles.section}>
            <p className={styles.sectionLabel}>Impactos</p>
            <h2>O que este PL garante na prática</h2>
            <ul className={styles.lista}>
              {pl.impactos.map((item, i) => (
                <li key={i}><span>{i + 1}.</span> {item}</li>
              ))}
            </ul>
          </section>
        </main>

        <aside className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3>Dados do Projeto</h3>
            {pl.sidebar.map((row, i) => (
              <div key={i} className={styles.sideRow}>
                <span className={styles.sideLabel}>{row.label}</span>
                <span className={styles.sideValue}>{row.value}</span>
              </div>
            ))}
          </div>
          <div className={styles.sideCard}>
            <h3>O Proponente</h3>
            <div className={styles.proponenteRow}>
              <Image src="/images/foto-candidato.jpg" alt="Prof. Rogério Martins" width={52} height={52}
                style={{ borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top', border: '2px solid var(--teal)', flexShrink: 0 }} />
              <div>
                <div className={styles.proponenteNome}>Prof. Rogério Martins</div>
                <div className={styles.proponenteSub}>Pré-candidato · Avante 70 · RJ</div>
              </div>
            </div>
            <p className={styles.proponenteBio}>Formado em Radiologia pela UFRJ, Professor e Militar do CBMERJ. Projetos concretos, não promessas.</p>
          </div>
          <div className={styles.outrosPls}>
            <h3>Outros Projetos</h3>
            {outros.map(p => (
              <Link key={p.slug} href={`/projetos/${p.slug}`} className={styles.outroPlItem}>
                <div className={`${styles.dot} ${p.cor === 'orange' ? styles.dotOrange : styles.dotTeal}`} />
                <div>
                  <div className={styles.outroPlTitle}>{p.titulo}</div>
                  <div className={styles.outroPlArea}>{p.area} · {p.numero}</div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.sideWa}>
            <p>Quer apoiar ou saber mais sobre este projeto?</p>
            <a href={`https://wa.me/5521988639058?text=${encodeURIComponent(pl.waMsg)}`} target="_blank" rel="noopener">
              Apoiar este projeto
            </a>
          </div>
        </aside>
      </div>

      <div className={styles.bottomBack}>
        <Link href="/" className={styles.bottomBackBtn}>
          ← Voltar ao site principal
        </Link>
      </div>

      <footer className={styles.footer}>
        <p>© 2026 — <Link href="/">Professor Rogério Martins</Link> | Pré-candidato a Deputado Estadual · Avante 70 · RJ</p>
        <p style={{ marginTop: '0.4rem' }}>Material produzido e financiado pelo comitê financeiro da campanha.</p>
      </footer>
    </>
  )
}
