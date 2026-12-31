# Portfólio Técnico — João Vitor Bagatin

Portfólio profissional de **João Vitor Bagatin** (Engenheiro Ambiental Pleno — CREA-PR 175.971), desenvolvido com HTML5 semântico, CSS3 moderno (design system técnico com variáveis CSS) e JavaScript puro, sem necessidade de build step — pronto para hospedagem estática na **Vercel**, **Netlify** ou **GitHub Pages**.

## Estrutura de Pastas

```text
portfolio-joao-bagatin/
├── index.html                  # Página principal com as 9 seções obrigatórias
├── css/
│   └── styles.css              # Identidade visual, grid responsivo, timeline e lightbox
├── js/
│   ├── data.js                 # Dados de KPIs, galeria cartográfica, pranchas EIV, artigos e depoimentos
│   └── main.js                 # Filtros de categoria, carrossel EIV, lightbox e navegação mobile
├── assets/                     # Arquivos de imagem, GIF, pranchas QGIS e PDFs
│   └── README.md               # Checklist dos arquivos de mídia esperados
└── README.md                   # Instruções de uso e deploy
```

## Como Usar Localmente

1. Copie suas imagens, GIF e PDFs para a pasta `assets/` seguindo exatamente os nomes listados em `assets/README.md`.
2. Abra o arquivo `index.html` diretamente no navegador **ou** sirva a pasta localmente:
   ```bash
   npx serve .
   ```
   *(Funciona tanto via servidor local quanto via `file://`, pois os scripts não dependem de bundler ou CORS de ES Modules.)*

## Deploy Rápido

- **GitHub Pages:** Suba o repositório para o GitHub e ative *Settings → Pages → Deploy from a branch (`main` / root)*.
- **Netlify:** Arraste a pasta `portfolio-joao-bagatin` para o Netlify Drop ou conecte o repositório (sem comando de build).
- **Vercel:** Importe o repositório na Vercel com *Framework Preset: Other* e *Output Directory: `.`*.

## Paleta e acessibilidade (dark mode)

| Token CSS | Cor | Uso |
|---|---|---|
| `--bg-page` | #29332E | Fundo global, blocos rebaixados dentro de cards |
| `--bg-surface` | #253D31 | Cards, painéis, seções alternadas |
| `--surface-hover` | #2D7050 | Hover e tags |
| `--green-active` | #21A364 | Estados ativos, badges, bordas de destaque (nunca texto pequeno) |
| `--green-accent` | #00D66E | CTAs, métricas, links, status |
| `--text-strong` / `--text-primary` | #FFFFFF / #E2E8F0 | Títulos e texto principal |
| `--text-muted` | #A3B3AA | Texto secundário e legendas |
| `--text-on-accent` | #0F1A14 | Texto sobre #00D66E e #21A364 |
| `--border` | rgba(255,255,255,0.08) | Borda padrão |
| `--warn` | #F2C46D | Único tom fora da paleta: valores de restrição na matriz de alternativas e avisos de simulação |

Contraste (WCAG 2.1, mínimo AA 4,5:1 para texto normal):

| Combinação | Razão | Resultado |
|---|---|---|
| #FFFFFF sobre #29332E / #253D31 | 13,1 / 11,7 | Passa |
| #E2E8F0 sobre #253D31 | 9,5 | Passa |
| #A3B3AA sobre #29332E / #253D31 | 6,0 / 5,4 | Passa |
| #00D66E sobre #29332E / #253D31 | 6,8 / 6,1 | Passa |
| #0F1A14 sobre #00D66E | 9,2 | Passa |
| #0F1A14 sobre #21A364 | 5,5 | Passa |
| #FFFFFF / #E2E8F0 sobre #2D7050 | 5,9 / 4,8 | Passa |
| #21A364 como texto sobre #253D31 | 3,6 | Reprova: por isso não é usado como texto |
| #FFFFFF sobre #21A364 | 3,2 | Reprova: por isso badges #21A364 usam texto #0F1A14 |
| #A3B3AA ou #00D66E sobre #2D7050 | 2,7 / 3,1 | Reprova: tags #2D7050 usam texto branco |
