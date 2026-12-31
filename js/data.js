/**
 * Dados estruturados da Galeria Cartográfica, Pranchas EIV e Recomendações.
 * Mantido separado para facilitar atualizações futuras sem mexer no HTML.
 */

window.PORTFOLIO_DATA = {
  eivPlates: [
    {
      id: "eiv-01",
      code: "Prancha 01/08",
      shortTitle: "Localização",
      title: "Prancha 01 — Localização do Empreendimento",
      thumbSrc: "assets/Mapas/web/01_localizacao_previa.webp",
      src: "assets/Mapas/web/01_localizacao_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Bases Oficiais Municipais",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Contextualização territorial do empreendimento na malha urbana e rodoviária, delimitação da gleba de estudo e referenciamento cartográfico para instrução do Estudo de Impacto de Vizinhança."
    },
    {
      id: "eiv-02",
      code: "Prancha 02/08",
      shortTitle: "Áreas de Influência",
      title: "Prancha 02 — Áreas de Influência (AID / AII)",
      thumbSrc: "assets/Mapas/web/02_areas_de_influencia_previa.webp",
      src: "assets/Mapas/web/02_areas_de_influencia_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Análise de Buffer e Redes",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Delimitação espacial da Área Diretamente Afetada (ADA), Área de Influência Direta (AID) e Área de Influência Indireta (AII) considerando raios normativos e eixos de mobilidade urbana."
    },
    {
      id: "eiv-03",
      code: "Prancha 03/08",
      shortTitle: "Zoneamento",
      title: "Prancha 03 — Zoneamento Urbano e Ambiental",
      thumbSrc: "assets/Mapas/web/03_zoneamento_previa.webp",
      src: "assets/Mapas/web/03_zoneamento_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Plano Diretor e Lei de Uso do Solo",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Sobreposição do perímetro do empreendimento às zonas de uso e ocupação do solo municipal, verificando compatibilidade urbanística, parâmetros de adensamento e diretrizes ambientais."
    },
    {
      id: "eiv-04",
      code: "Prancha 04/08",
      shortTitle: "APP",
      title: "Prancha 04 — Áreas de Preservação Permanente (APP)",
      thumbSrc: "assets/Mapas/web/04_app_previa.webp",
      src: "assets/Mapas/web/04_app_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Código Florestal (Lei 12.651/2012)",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Mapeamento da hidrografia, nascentes e faixas marginais de APP em conformidade com o Código Florestal, delimitando restrições de ocupação e áreas de proteção prioritária no entorno."
    },
    {
      id: "eiv-05",
      code: "Prancha 05/08",
      shortTitle: "Imóveis Lindeiros",
      title: "Prancha 05 — Imóveis Lindeiros",
      thumbSrc: "assets/Mapas/web/05_imoveis_lindeiros_previa.webp",
      src: "assets/Mapas/web/05_imoveis_lindeiros_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Cadastro Imobiliário Urbano",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Identificação cadastral e caracterização de uso dos lotes confrontantes imediatos (residenciais, comerciais, institucionais ou vazios urbanos) para avaliação de impactos de vizinhança."
    },
    {
      id: "eiv-06",
      code: "Prancha 06/08",
      shortTitle: "Saúde",
      title: "Prancha 06 — Equipamentos de Saúde no Entorno",
      thumbSrc: "assets/Mapas/web/06_saude_previa.webp",
      src: "assets/Mapas/web/06_saude_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Análise de Cobertura de Serviços",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Geolocalização das UBS, UPAs e unidades hospitalares inseridas nas áreas de influência, avaliando a capacidade de atendimento e eventual incremento de demanda decorrente do projeto."
    },
    {
      id: "eiv-07",
      code: "Prancha 07/08",
      shortTitle: "Educação",
      title: "Prancha 07 — Equipamentos de Educação no Entorno",
      thumbSrc: "assets/Mapas/web/07_educacao_previa.webp",
      src: "assets/Mapas/web/07_educacao_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Infraestrutura Comunitária",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Mapeamento de CMEIs, escolas municipais, estaduais e instituições de ensino na AID/AII com cálculo de distâncias e análise de pressão sobre vagas e fluxo viário escolar."
    },
    {
      id: "eiv-08",
      code: "Prancha 08/08",
      shortTitle: "Lazer e Públicos",
      title: "Prancha 08 — Áreas de Lazer e Equipamentos Públicos",
      thumbSrc: "assets/Mapas/web/08_lazer_previa.webp",
      src: "assets/Mapas/web/08_lazer_alta.webp",
      crs: "SIRGAS 2000 / UTM 22S",
      tools: "QGIS | Espaços Livres e Equipamentos",
      scope: "EIV / Diagnóstico Urbano",
      description:
        "Levantamento de praças, parques urbanos, áreas verdes e equipamentos comunitários públicos existentes na área de influência para diagnóstico de qualidade urbana e medidas mitigadoras."
    }
  ],

  standaloneMaps: {
    mapbiomas: {
      id: "mapbiomas",
      title: "Série Histórica de Uso do Solo — MapBiomas no Google Earth Engine (1985–2025)",
      src: "assets/Mapas/Post_7_uso_do_solo_1985_2025.gif",
      pdfSrc: "assets/Mapas/Post_7_MapBiomas_GEE_final.pdf",
      crs: "Guarapuava/PR | 488 ha | Coleção 11",
      tools: "Google Earth Engine (JS) + MapBiomas Col. 11",
      scope: "Geoprocessamento & GEE",
      description:
        "Análise multitemporal de 40 anos em área de 488 ha (Guarapuava/PR) usando MapBiomas Coleção 11 no Google Earth Engine, script automatizado para matriz de transição e verificação de marco do Código Florestal (2008) e Lei da Mata Atlântica (art. 5º)."
    },
    restricoes: {
      id: "restricoes",
      title: "Mapa de Restrições Socioambientais — Alternativas Locacionais",
      src: "assets/Mapas/web/restricoes_a3_alta.webp",
      thumbSrc: "assets/Mapas/web/restricoes_previa.webp",
      pdfSrc: "assets/LinkedIn/Post_6_Dados_Socioambientais/mapa/mapa_restricoes_socioambientais_A3.pdf",
      crs: "SIRGAS 2000 / UTM 22S | Base .gpkg + A3",
      tools: "QGIS 3.44 + PyQGIS/GDAL + GeoPackage (.gpkg)",
      scope: "Restrições Socioambientais",
      description:
        "Estudo demonstrativo: a linha de transmissão e os traçados são hipotéticos; as bases cartográficas são oficiais. Estruturação de base cartográfica em GeoPackage (base_socioambiental.gpkg) padronizada em SIRGAS 2000 / UTM 22S, integrando 13 camadas oficiais (IAT/geoPR, CNUC/MMA, FUNAI, CECAV, CNSA/IPHAN, DER, COPEL) e MDE Copernicus 30 m. O script PyQGIS gera automaticamente a matriz quantitativa comparativa entre Alternativa A (20,9 km; 2,3 km em UC Proteção Integral; 1 sítio IPHAN) e Alternativa B (28,0 km; 0,0 km em UC PI; 0 sítio)."
    },
    iaCondicionantes: {
      id: "iaCondicionantes",
      title: "Automação de Condicionantes com IA e Python (Lei 15.190/2025)",
      src: "assets/LinkedIn/Post_8_IA_Licenciamento/Post_8_prazos_condicionantes.png",
      pdfSrc: "assets/LinkedIn/Post_8_IA_Licenciamento/Post_8_IA_Licenciamento.pdf",
      crs: "LO Fictícia 30 MWp | 14 Condicionantes",
      tools: "Python (pandas/openpyxl) + Claude API (JSON)",
      scope: "IA, Python & Automação",
      description:
        "Estudo demonstrativo: a licença, a usina e os números são fictícios. Pipeline reprodutível para gestão de condicionantes: a IA (Claude via API) extrai e estrutura o texto literal das condicionantes do PDF da licença em JSON validado com triagem de nexo causal; em seguida, o script Python calcula prazos auditáveis da Lei 15.190/2025 (30 dias para revisão e 120 dias para renovação), classifica na matriz 90/60/30 dias e exporta planilha Excel e calendário .ics."
    },
    posAsv: {
      id: "posAsv",
      title: "Planejamento Espacial de Plantio Compensatório Pós-ASV (CAR + QGIS)",
      src: "assets/Mapas/web/pos_asv_alta.webp",
      pdfSrc: "assets/LinkedIn/Post_10_ASV_não_encerra_o_trabalho/Planejamento_de_Plantio_Compensatório_pós_ASV.pdf",
      crs: "QGIS + Bases do CAR | Mata Atlântica",
      tools: "QGIS | Triagem CAR (APP, RL e Vegetação)",
      scope: "Geoprocessamento & GEE",
      description:
        "Metodologia de triagem espacial em QGIS antes da vistoria de campo: cruzamento das bases do CAR (APP, Reserva Legal e remanescentes de vegetação nativa) para excluir sobreposições legalmente impedidas, delimitar polígonos tecnicamente viáveis de compensação e otimizar a execução de plantios compensatórios e PRADs."
    }
  }

  /*
   * =========================================================================
   * TEMPLATE PARA ADICIONAR AS OUTRAS 4 RECOMENDAÇÕES DO LINKEDIN:
   * Basta copiar os blocos abaixo no HTML (#testimonials-grid) ou renderizá-los
   * dinamicamente caso queira manter os depoimentos centralizados em JS.
   *
   * {
   *   author: "Nome do Colega / Gestor",
   *   role: "Cargo / Empresa (Opcional)",
   *   quote: "Texto integral da recomendação no LinkedIn..."
   * }
   * =========================================================================
   */
};
