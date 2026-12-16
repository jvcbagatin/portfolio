# Portfólio Técnico — João Vitor Bagatin

Portfólio profissional de **João Vitor Bagatin** (Engenheiro Ambiental Pleno — CREA-PR 175.971), desenvolvido com HTML5 semântico, CSS3 moderno (design system técnico com variáveis CSS) e JavaScript puro, sem necessidade de build step — pronto para hospedagem estática na **Vercel**, **Netlify** ou **GitHub Pages**.

## Estrutura de Pastas

```text
portfolio-joao-bagatin/
├── index.html                  # Página principal com as 8 seções obrigatórias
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
