import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Professor Rogério Martins — Deputado Estadual RJ 2026 | Avante 70',
  description: 'Conheça os projetos de lei e a trajetória do Professor Rogério Martins, pré-candidato a Deputado Estadual pelo Rio de Janeiro — Avante 70.',
  openGraph: {
    title: 'Professor Rogério Martins — Deputado Estadual RJ 2026',
    description: 'Projetos concretos para o RJ: saúde, segurança, emprego e valorização profissional.',
    images: ['/images/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
