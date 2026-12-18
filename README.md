# 🌱 AgriInsight — Monitoramento Agrometeorológico

Aplicação web leve para **análise de favorabilidade climática de lavouras**, cruzando histórico meteorológico observado e previsão estendida de 16 dias com a **fenologia** e os **índices agronômicos regionalizados** de 54 culturas nas 6 macrorregiões agroclimáticas do Brasil.

[![Demo Online](https://img.shields.io/badge/Demo%20Online-GitHub%20Pages-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://marcelosmats.github.io/agri-app/)
![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)
![Open-Meteo API](https://img.shields.io/badge/Open--Meteo-ERA5%20%2B%20GFS-0288D1?style=for-the-badge)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4.7-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Culturas](https://img.shields.io/badge/Base%20Agron%C3%B4mica-54%20Culturas%20%C3%97%206%20Regi%C3%B5es-386A20?style=for-the-badge)
![Node Tests](https://img.shields.io/badge/Testes-node%3A%3Atest-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue?style=for-the-badge)

> 🌐 **Acesse a aplicação online:** https://marcelosmats.github.io/agri-app/

---

## 📌 Visão Geral

O **AgriInsight** foi projetado para responder rapidamente a uma pergunta prática de campo: **"O clima passado e previsto dos próximos dias é favorável ou desfavorável para o estágio atual da minha lavoura?"**

Em vez de apenas exibir temperatura e chuva isoladas, o motor agrometeorológico cruza:
- **Clima observado (Archive ERA5 + últimos 7 dias)** e **previsão de 16 dias (Forecast GFS)** via Open-Meteo (sem necessidade de chave de API);
- **Estágio fenológico atual** (calculado por DAP ajustado pela região, ciclo anual para culturas perenes e acúmulo de Graus-Dia);
- **Limiares fisiológicos da cultura e da fase** ($K_c$, $K_y$, temperaturas críticas de calor e frio/geada, tolerância a veranico, excesso de chuva e risco fitossanitário);
- **Calibração regional** (janelas ZARC, fator de ciclo, ajuste térmico, aptidão e pressão de doenças).

---

## ✨ Funcionalidades Principais

- **Índice de Favorabilidade (0–100):** classificação automática em **Favorável**, **Atenção** ou **Desfavorável** com alertas priorizados e justificativas numéricas.
- **Balanço Hídrico e Veranico:** cálculo de evapotranspiração da cultura ($ET_c = ET_0 \times K_c$), saldo hídrico em 14 dias (últimos 7d + próximos 7d) e detecção de sequências secas contínuas.
- **Riscos Térmicos e Operacionais:** alertas de geada ($T_{\min} \le T_{\text{frost}}$), frio crítico, estresse por calor em fases reprodutivas sensíveis, excesso de chuva na colheita/maturação e pressão de doenças fúngicas/bacterianas.
- **Desempenho Histórico por Fase:** resumo de todas as fases já percorridas desde o plantio (chuva acumulada, $ET_c$, saldo hídrico, dias de estresse térmico e status).
- **Culturas Monitoradas por Município + Clique Único:** adicione a cultura consultada no Painel ao monitoramento com um clique; cada cultura monitorada fica travada para cultura, data de plantio e município (independente das consultas no Painel) e exibe a análise para o clima do respectivo município no `localStorage`.
- **Gráfico Interativo Histórico & Previsão:** chuva observada vs. prevista, temperaturas máxima/mínima, faixas coloridas das fases fenológicas, linha de temperatura máxima crítica, marcador de hoje, tooltip fenológico (DAP, estágio e $ET_0$) e atalhos de período (`30 dias`, `Safra`, `Ano todo`, `Resetar Zoom`).
- **Previsão Estendida (16 dias):** tabela diária cruzando condição do tempo, mín/máx, precipitação + probabilidade, $ET_0$, umidade média e estágio previsto da lavoura ativa.
- **Zero Dependências de Runtime / Build:** roda diretamente abrindo `index.html` (`file://`) ou via servidor HTTP estático, com layout responsivo para desktop e mobile.

---

## 🧭 Arquitetura e Fluxo de Dados

```mermaid
flowchart LR
    OM1["Open-Meteo Geocoding API<br/>(Cidade / UF / Lat-Lon)"] --> LOC["js/location.js"]
    OM2["Open-Meteo Archive + Forecast<br/>(Tmax, Tmin, Chuva, ET0, Umidade)"] --> WTH["js/weather.js<br/>(Costura + Cache 15min)"]
    DB["js/data/agronomicIndices.js<br/>(54 Culturas × 6 Regiões)"] --> ZARC["js/zarc.js<br/>(Região + Janela ZARC)"]
    DB --> PHEN["js/phenology.js<br/>(DAP Regional + Perenes + GDD)"]
    LOC --> ZARC
    ZARC --> ANA["js/analysis.js<br/>(Motor Agrometeorológico)"]
    PHEN --> ANA
    WTH --> ANA
    ANA --> UI["js/app.js + Chart.js<br/>(Painel / Culturas / Clima 16d)"]
```

---

## 🗺️ Regionalização e Catálogo Agronômico

A região agroclimática é detectada automaticamente pela UF retornada na busca de cidades (`admin1`) ou por fallback geográfico a partir de latitude/longitude (inclusive para regiões próximas à Linha do Equador, `lat = 0`).

| Região | Abrangência (UFs) | Características consideradas nos índices |
| :--- | :--- | :--- |
| **Sul** | `RS`, `SC`, `PR` | Subtropical, ciclo alongado pelo frio, maior risco de geada e atenção a doenças fúngicas/chuva na colheita |
| **Sudeste** | `SP`, `MG`, `RJ`, `ES` | Tropical de altitude e úmido; estação seca de outono/inverno e risco de geada em áreas altas |
| **Centro-Oeste** | `MT`, `MS`, `GO`, `DF` | Tropical sazonal (Cerrado); verão chuvoso, safrinha concentrada e inverno seco definido |
| **MATOPIBA** | `MA`, `TO`, `PI (Sul)`, `BA (Oeste)` | Cerrado quente de fronteira agrícola; alta $ET_0$, janela chuvosa concentrada e maior sensibilidade a veranicos |
| **Nordeste / Semiárido** | `CE`, `RN`, `PB`, `PE`, `AL`, `SE`, interior `BA`/`PI` | Alta radiação e déficit hídrico severo; sinaliza necessidade de irrigação para culturas exigentes |
| **Norte / Amazônia** | `AM`, `PA`, `RO`, `AC`, `RR`, `AP` | Equatorial quente e úmido; elevada pressão fitossanitária e colheita planejada fora dos picos de chuva |

### Culturas Suportadas (54 culturas em 11 categorias)
Base calibrada a partir de referências **FAO-56**, **FAO-33** e **Embrapa/ZARC**, gerada pelo script `scripts/build-agronomic-db.mjs`:
- **Grãos:** Soja, Milho (1ª Safra), Milho 2ª Safra (Safrinha), Arroz, Sorgo.
- **Perenes e Industriais:** Café (Arábica), Algodão, Cana-de-açúcar.
- **Cereais de Inverno:** Trigo, Cevada, Aveia, Milheto.
- **Leguminosas:** Feijão, Feijão-vagem, Fava, Feijão-caupi, Amendoim, Lentilha, Ervilha.
- **Oleaginosas:** Girassol, Linho, Mamona, Cártamo, Gergelim.
- **Raízes e Tubérculos:** Batata, Mandioca (1º ano), Batata-doce, Cenoura, Beterraba de mesa, Beterraba açucareira, Cebola seca, Rabanete.
- **Hortaliças Folhosas e Brássicas:** Alface, Brócolis, Repolho, Couve-flor, Aipo, Cebola verde, Espinafre, Alcachofra (1º ano), Aspargo.
- **Solanáceas:** Tomate, Pimentão, Berinjela.
- **Cucurbitáceas:** Melão, Melão cantalupo, Melancia, Pepino, Abóbora, Abobrinha.
- **Forrageiras e Frutíferas:** Alfafa (1º corte), Capim-bermuda para feno, Banana (1º ano), Abacaxi.

---

## 🧮 Metodologia de Cálculo

1. **Estágio Fenológico & Ciclos:**
   - Diferença de dias calculada em UTC (`diffDaysUTC`) para evitar desvios de fuso horário ou horário de verão;
   - Duração das fases ajustada pelo `cycleFactor` da região (`SUL` alonga o ciclo; `MATOPIBA`/`NORDESTE` encurta);
   - Culturas perenes ciclam via `dap % effectiveCycleDays` exibindo o número do ciclo;
   - Soma térmica diária:

$$GDD = \sum \max\left(0,\ \frac{T_{\max} + T_{\min}}{2} - T_{\text{base}}\right)$$

2. **Balanço Hídrico Simplificado:**
   - Evapotranspiração da cultura diária usando a $ET_0$ FAO retornada pelo Open-Meteo e o coeficiente $K_c$ da fase atual:

$$ET_c = ET_0 \times K_{c,\text{fase}}, \qquad \Delta H = \sum P - \sum ET_c$$

3. **Classificação de Favorabilidade (`0–100`):**
   - Parte de `100` pontos e aplica penalidades ponderadas pela criticidade da fase (`critical`), sensibilidade hídrica ($K_y$), geada/frio crítico, estresse térmico por calor (ajustado por região), veranico (dias consecutivos com chuva $< 2\text{ mm}$), excesso de chuva na colheita/maturação, pressão fitossanitária (umidade alta + chuva) e aderência ao ZARC/aptidão regional:
     - **75–100:** `Favorável`
     - **45–74:** `Atenção`
     - **0–44:** `Desfavorável`

---

## 📁 Estrutura do Projeto

```text
agri-app/
├── .github/
│   └── workflows/
│       └── ci.yml                  # Pipeline CI (build:db + testes em Node 22)
├── css/
│   ├── styles.css                  # Tema, layout principal e responsividade
│   └── components.css              # Cards, semáforo, KPIs, histórico e tabelas
├── data/
│   ├── agronomic-indices.json      # Base canônica (54 culturas × 6 regiões)
│   └── phenology.CSV               # Tabela fenológica saneada em UTF-8
├── js/
│   ├── data/
│   │   └── agronomicIndices.js     # Bundle global gerado para uso sem bundler
│   ├── analysis.js                 # Motor puro de análise agrometeorológica
│   ├── app.js                      # Estado, persistência, UI e Chart.js
│   ├── location.js                 # Geocoding via Open-Meteo
│   ├── monitoring.js               # Estado isolado de consulta e culturas travadas
│   ├── phenology.js                # Cálculo de DAP, ciclos perenes e GDD
│   ├── weather.js                  # Costura Archive + Forecast, cache e WMO
│   └── zarc.js                     # Detecção regional e janelas ZARC
├── scripts/
│   └── build-agronomic-db.mjs      # Gerador e validador da base agronômica
├── tests/
│   └── agronomy.test.mjs           # Suíte automatizada (node --test)
├── .gitattributes
├── .gitignore
├── .nojekyll
├── index.html
├── LICENSE
└── package.json
```

---

## 🚀 Como Executar e Testar

### Demo Online (GitHub Pages)
Acesse diretamente pelo navegador: **https://marcelosmats.github.io/agri-app/**

### Opção 1: Abrir diretamente no navegador
Basta abrir o arquivo `index.html` diretamente no navegador (`file://`). Todos os dados agronômicos ficam disponíveis localmente via `js/data/agronomicIndices.js` e o clima é consultado diretamente na API pública Open-Meteo.

### Opção 2: Rodar com servidor HTTP local
```bash
# Usando Python 3 (porta 8765)
npm run dev
# ou: python -m http.server 8765
```
Depois acesse `http://localhost:8765`.

### Regenerar a base de índices e rodar os testes (Node.js >= 20)
```bash
# Valida e regenera data/agronomic-indices.json, js/data/agronomicIndices.js e data/phenology.CSV
npm run build:db

# Executa a suíte de testes automatizados (sem dependências externas)
npm test
```

---

## 📚 Fontes e Referências

- **Dados Meteorológicos e Geocoding:** [Open-Meteo API](https://open-meteo.com/) (Archive ERA5 + Forecast NOAA GFS).
- **Coeficientes de Cultura e Produtividade:** FAO Irrigation and Drainage Paper No. 56 ($ET_0$, $K_c$) e FAO Paper No. 33 ($K_y$).
- **Calendários e Zoneamento Agrícola:** Referências gerais de fenologia Embrapa e janelas ZARC por macrorregião brasileira.

---

## 📄 Licença

Este projeto está sob a licença **MIT** — consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
