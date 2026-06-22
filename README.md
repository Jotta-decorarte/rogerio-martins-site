# Professor Rogério Martins — Site de Campanha 2026

**Stack:** Next.js 14 · CSS Modules · Static Export

## Estrutura

```
public/
  images/
    foto-candidato.jpg        ← foto do candidato
    logo-rogerio-martins.jpg  ← logo da campanha
    logo-avante-70.jpg        ← logo do partido
app/
  page.tsx                    ← landing page principal
  page.module.css
  layout.tsx
  globals.css
  projetos/[slug]/
    page.tsx                  ← página dinâmica dos 4 PLs
    projeto.module.css
```

## Slugs disponíveis

- `/projetos/pl-tecnologo-prf-pf`
- `/projetos/pl-tecnologo-forcas-armadas`
- `/projetos/pl-rio-ativo-60`
- `/projetos/pl-primeiro-emprego`

## Deploy

```bash
npm install
npm run build   # gera pasta /out com static export
```

No Vercel: importe o repo, framework **Next.js**, deploy automático.

## Pendente

- [ ] Substituir `https://formspree.io/f/SEUID_AQUI` pelo ID real do Formspree
- [ ] Adicionar `public/images/og-image.jpg` (1200×630px para Open Graph)
- [ ] Número de urna definitivo
- [ ] CNPJ do comitê
