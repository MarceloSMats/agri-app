/**
 * Auto-generated Agronomic Indices Database (54 crops x 6 Brazilian regions).
 * Source: scripts/build-agronomic-db.mjs (FAO-56, FAO-33, Embrapa/ZARC).
 * Do not edit manually; run: node scripts/build-agronomic-db.mjs
 */
const AGRONOMIC_DB = {
  "version": "2.0.0",
  "generatedAt": "2026-12-18T11:14:47.431Z",
  "regions": {
    "SUL": {
      "id": "SUL",
      "name": "Sul",
      "states": [
        "RS",
        "SC",
        "PR"
      ],
      "climate": "Subtropical com inverno frio e risco de geadas; chuvas distribuídas ao longo do ano."
    },
    "SUDESTE": {
      "id": "SUDESTE",
      "name": "Sudeste",
      "states": [
        "SP",
        "MG",
        "RJ",
        "ES"
      ],
      "climate": "Tropical de altitude e úmido; verão chuvoso, inverno ameno/seco e risco de geada em serras."
    },
    "CENTRO_OESTE": {
      "id": "CENTRO_OESTE",
      "name": "Centro-Oeste",
      "states": [
        "MT",
        "MS",
        "GO",
        "DF"
      ],
      "climate": "Tropical sazonal (Cerrado); verão chuvoso (out–mar) e inverno seco (mai–set)."
    },
    "MATOPIBA": {
      "id": "MATOPIBA",
      "name": "MATOPIBA",
      "states": [
        "MA",
        "TO",
        "PI (Sul)",
        "BA (Oeste)"
      ],
      "climate": "Cerrado quente de fronteira agrícola; alta ETo e janela de chuvas mais concentrada."
    },
    "NORDESTE_SEMIARIDO": {
      "id": "NORDESTE_SEMIARIDO",
      "name": "Nordeste / Semiárido",
      "states": [
        "CE",
        "RN",
        "PB",
        "PE",
        "AL",
        "SE",
        "BA (Semiárido/Litoral)",
        "PI (Norte/Leste)"
      ],
      "climate": "Semiárido e agreste/litoral; déficit hídrico elevado, alta insolação e dependência de irrigação para culturas exigentes."
    },
    "NORTE": {
      "id": "NORTE",
      "name": "Norte / Amazônia",
      "states": [
        "AM",
        "PA",
        "RO",
        "AC",
        "RR",
        "AP"
      ],
      "climate": "Equatorial quente e úmido; chuvas abundantes e elevada pressão de doenças fúngicas."
    }
  },
  "crops": {
    "SOY": {
      "cropKey": "SOY",
      "name": "Soja",
      "category": "Grãos",
      "isPerennial": false,
      "cycleDays": 120,
      "thermal": {
        "tBase": 10,
        "tOptMin": 20,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 34,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 700,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Soja / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "VE (Emergência)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 8,
          "kc": 0.45,
          "ky": 0.4,
          "tMinCritical": 12,
          "tMaxCritical": 34,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "VC (Cotilédone)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 16,
          "kc": 0.55,
          "ky": 0.45,
          "tMinCritical": 12,
          "tMaxCritical": 34,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 3,
          "name": "V1-V3 (Vegetativo Inicial)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.75,
          "ky": 0.5,
          "tMinCritical": 12,
          "tMaxCritical": 35,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 4,
          "name": "V4-Vn (Vegetativo Final)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 45,
          "kc": 0.95,
          "ky": 0.65,
          "tMinCritical": 13,
          "tMaxCritical": 35,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 5,
          "name": "R1 (Início Floração)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 55,
          "kc": 1.15,
          "ky": 1.05,
          "tMinCritical": 13,
          "tMaxCritical": 32,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 6,
          "name": "R2 (Floração Plena)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1.15,
          "ky": 1.1,
          "tMinCritical": 13,
          "tMaxCritical": 32,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 115,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 7,
          "name": "R3-R4 (Formação Vagem)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 80,
          "kc": 1.15,
          "ky": 1.05,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 8,
          "name": "R5 (Enchimento Grão)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 100,
          "kc": 1.1,
          "ky": 1.15,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 115,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 9,
          "name": "R6 (Grão Cheio)",
          "type": "REPRODUCTIVE",
          "critical": false,
          "maxDap": 112,
          "kc": 0.85,
          "ky": 0.75,
          "tMinCritical": 12,
          "tMaxCritical": 34,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 10,
          "name": "R7 (Início Maturação)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 120,
          "kc": 0.6,
          "ky": 0.35,
          "tMinCritical": 10,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 11,
          "name": "R8 (Colheita)",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.45,
          "ky": 0.2,
          "tMinCritical": 8,
          "tMaxCritical": 38,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "12-31",
            "label": "Safra Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "ALTA",
          "notes": "Ciclo alongado pelo clima ameno; atenção a frio na emergência precoce, ferrugem asiática e excesso de chuva na colheita."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "12-31",
            "label": "Safra Verão"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa janela chuvosa; observar veranicos em janeiro (R1-R5) em áreas de menor altitude."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-15",
            "end": "12-31",
            "label": "Safra Principal"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Principal polo produtor; risco moderado de veranico em R1-R5 e chuvas intensas na colheita de cultivares precoces em jan/fev."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-15",
            "end": "01-15",
            "label": "Safra Verão"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Alta demanda evaporativa (ETo); déficit hídrico no enchimento de grãos e calor acima de 34°C são os maiores riscos."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "11-01",
            "end": "01-31",
            "label": "Cultivo Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Em sequeiro o risco hídrico é severo; viável apenas com irrigação suplementar e manejo de calor."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "10-15",
            "end": "01-20",
            "label": "Safra Amazônica"
          },
          "cycleFactor": 0.93,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Umidade elevada favorece mela, antracnose e ferrugem; preferir colheita fora do pico chuvoso."
        }
      }
    },
    "CORN": {
      "cropKey": "CORN",
      "name": "Milho (1ª Safra)",
      "category": "Grãos",
      "isPerennial": false,
      "cycleDays": 130,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 34,
        "gddTotal": 1650
      },
      "water": {
        "cycleMinMm": 500,
        "cycleMaxMm": 800,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Milho e Sorgo / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "VE (Emergência)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 9,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 10,
          "tMaxCritical": 34,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "V3-V6 (Definição Produção)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.7,
          "ky": 0.55,
          "tMinCritical": 11,
          "tMaxCritical": 34,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 125,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 3,
          "name": "V10-VT (Pré-Pendoamento)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 55,
          "kc": 1.05,
          "ky": 0.9,
          "tMinCritical": 12,
          "tMaxCritical": 33,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 4,
          "name": "R1 (Pendoamento/Polinização)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 68,
          "kc": 1.2,
          "ky": 1.5,
          "tMinCritical": 13,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 5,
          "name": "R2-R3 (Grão Leitoso)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 88,
          "kc": 1.15,
          "ky": 1.1,
          "tMinCritical": 12,
          "tMaxCritical": 33,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 115,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 6,
          "name": "R4-R5 (Grão Pastoso)",
          "type": "REPRODUCTIVE",
          "critical": false,
          "maxDap": 110,
          "kc": 0.95,
          "ky": 0.75,
          "tMinCritical": 10,
          "tMaxCritical": 34,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 7,
          "name": "R6 (Maturação Fisiológica)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 130,
          "kc": 0.6,
          "ky": 0.35,
          "tMinCritical": 8,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 70,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 8,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.4,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 38,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 40,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "11-30",
            "label": "Safra Verão"
          },
          "cycleFactor": 1.1,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Plantios de agosto sofrem risco de geada tardia; excelente potencial produtivo com noites amenas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-15",
            "end": "12-15",
            "label": "Safra Verão"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Atenção a veranicos na polinização (R1) e enfezamentos."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-20",
            "end": "12-20",
            "label": "Safra Verão"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Forte disponibilidade hídrica na safra verão; calor excessivo >33°C em R1 reduz pegamento de grãos."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-15",
            "end": "01-15",
            "label": "Safra Verão"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Demanda hídrica alta no pendoamento exige evitar janelas de veranico de janeiro."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-30",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Risco climático alto em sequeiro se houver interrupção das chuvas na polinização."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "10-01",
            "end": "01-15",
            "label": "Safra Regional"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta umidade noturna favorece mancha branca e cercosporiose."
        }
      }
    },
    "CORN_SAFRINHA": {
      "cropKey": "CORN_SAFRINHA",
      "name": "Milho 2ª Safra (Safrinha)",
      "category": "Grãos",
      "isPerennial": false,
      "cycleDays": 125,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 34,
        "gddTotal": 1580
      },
      "water": {
        "cycleMinMm": 420,
        "cycleMaxMm": 650,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa / ZARC Milho 2ª Safra / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "VE (Emergência)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 8,
          "kc": 0.4,
          "ky": 0.45,
          "tMinCritical": 12,
          "tMaxCritical": 34,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "V3-V6 (Definição Produção)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 28,
          "kc": 0.7,
          "ky": 0.6,
          "tMinCritical": 12,
          "tMaxCritical": 34,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 3,
          "name": "V10-VT (Pré-Pendoamento)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 52,
          "kc": 1.05,
          "ky": 0.95,
          "tMinCritical": 12,
          "tMaxCritical": 33,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 4,
          "name": "R1 (Pendoamento/Polinização)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 64,
          "kc": 1.2,
          "ky": 1.5,
          "tMinCritical": 12,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 5,
          "name": "R2-R3 (Grão Leitoso)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 84,
          "kc": 1.15,
          "ky": 1.15,
          "tMinCritical": 11,
          "tMaxCritical": 33,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 6,
          "name": "R4-R5 (Grão Pastoso)",
          "type": "REPRODUCTIVE",
          "critical": false,
          "maxDap": 105,
          "kc": 0.9,
          "ky": 0.7,
          "tMinCritical": 9,
          "tMaxCritical": 34,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 7,
          "name": "R6 (Maturação Fisiológica)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 125,
          "kc": 0.55,
          "ky": 0.3,
          "tMinCritical": 6,
          "tMaxCritical": 35,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 8,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.38,
          "ky": 0.15,
          "tMinCritical": 4,
          "tMaxCritical": 38,
          "maxDrySpellDays": 22,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-01",
            "end": "02-28",
            "label": "Safrinha (PR/Norte)"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Alto risco de geada entre maio e julho no PR/MS sul; plantios após fevereiro têm grande risco climático."
        },
        "SUDESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-10",
            "end": "03-10",
            "label": "Safrinha"
          },
          "cycleFactor": 1.02,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "BAIXA",
          "notes": "Sucesso depende do corte das chuvas em abril/maio; risco de frio em altitudes paulistas/mineiras."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-01",
            "end": "03-05",
            "label": "Safrinha Principal"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Principal região da safrinha; janela ideal até fim de fevereiro para escapar do déficit hídrico de maio."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-15",
            "label": "Safrinha"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Estação chuvosa encerra cedo; semeadura tardia sofre déficit hídrico severo em R1-R3."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "2ª Safra / Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Baixa viabilidade em sequeiro fora do litoral/agreste; recomendado irrigação."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-20",
            "label": "Safrinha Amazônica"
          },
          "cycleFactor": 0.93,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Boa reserva hídrica até maio/junho favorece enchimento de grãos (ex: RO, PA, TO norte)."
        }
      }
    },
    "COFFEE": {
      "cropKey": "COFFEE",
      "name": "Café (Arábica)",
      "category": "Perenes e Industriais",
      "isPerennial": true,
      "cycleDays": 365,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 23,
        "tFrost": 2,
        "tHeatStress": 30,
        "gddTotal": 2800
      },
      "water": {
        "cycleMinMm": 1200,
        "cycleMaxMm": 1800,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Café / IAC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Indução Floral",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.9,
          "ky": 0.6,
          "tMinCritical": 8,
          "tMaxCritical": 29,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Florada Principal",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 60,
          "kc": 1.05,
          "ky": 1.15,
          "tMinCritical": 10,
          "tMaxCritical": 29,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 3,
          "name": "Chumbinho/Expansão",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 130,
          "kc": 1.1,
          "ky": 1.05,
          "tMinCritical": 10,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 4,
          "name": "Enchimento (Granação)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 200,
          "kc": 1.1,
          "ky": 1.1,
          "tMinCritical": 9,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 250,
          "kc": 0.95,
          "ky": 0.6,
          "tMinCritical": 6,
          "tMaxCritical": 31,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 305,
          "kc": 0.85,
          "ky": 0.3,
          "tMinCritical": 4,
          "tMaxCritical": 32,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 7,
          "name": "Repouso",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 365,
          "kc": 0.85,
          "ky": 0.4,
          "tMinCritical": 4,
          "tMaxCritical": 31,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 82
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "10-30",
            "label": "Florada (Norte PR)"
          },
          "cycleFactor": 1.03,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Restrito a áreas sem geada severa (Norte/Noroeste PR); risco elevado de geadas de inverno."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "10-31",
            "label": "Florada Principal"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Principal região do Arábica (MG/SP/ES); seca leve pré-florada ajuda na uniformidade e chuva dispara a florada."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "10-31",
            "label": "Florada (Cerrado/Irrigado)"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Calor >30°C na florada causa abortamento; cultivo comercial geralmente irrigado."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "09-15",
            "end": "11-15",
            "label": "Florada Irrigada (Oeste BA)"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável em altitude (Chapada/Oeste BA) com irrigação e manejo térmico."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "09-15",
            "end": "11-15",
            "label": "Áreas de Altitude Irrigadas"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam Arábica; restrito a serras úmidas/irrigadas (ex: Chapada Diamantina)."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "09-01",
            "end": "11-01",
            "label": "Não recomendado Arábica"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente equatorial é desfavorável ao Arábica (região mais apta para Conilon/Robusta)."
        }
      }
    },
    "BEANS": {
      "cropKey": "BEANS",
      "name": "Feijão",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 85,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 27,
        "tFrost": 4,
        "tHeatStress": 31,
        "gddTotal": 1100
      },
      "water": {
        "cycleMinMm": 300,
        "cycleMaxMm": 450,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Arroz e Feijão / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 7,
          "kc": 0.45,
          "ky": 0.4,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "V1-V4 (Vegetativo)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 24,
          "kc": 0.75,
          "ky": 0.6,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 105,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 3,
          "name": "Florescimento",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 40,
          "kc": 1.15,
          "ky": 1.15,
          "tMinCritical": 13,
          "tMaxCritical": 30,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 4,
          "name": "Formação e Enchimento de Vagens",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 62,
          "kc": 1.1,
          "ky": 1.1,
          "tMinCritical": 12,
          "tMaxCritical": 30,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 80,
          "kc": 0.65,
          "ky": 0.4,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 50,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.4,
          "ky": 0.2,
          "tMinCritical": 8,
          "tMaxCritical": 35,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 75
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "11-30",
            "label": "1ª Safra (Águas)"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "ALTA",
          "notes": "Temperaturas amenas favorecem pegamento de vagens; excesso de chuva na colheita compromete qualidade de grão."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "12-15",
            "label": "Safra Águas / Inverno Irrigado"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Sensível a calor >30°C na florada (abortamento floral) e mofo branco sob alta umidade."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "02-20",
            "label": "Águas / 3ª Safra Irrigada"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Cultivo de inverno irrigado evita chuvas na colheita e entrega grão de melhor qualidade."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "11-15",
            "end": "02-15",
            "label": "Safra das Águas"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor noturno elevado pode reduzir vingamento de vagens."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "02-01",
            "end": "05-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ciclo curto ajuda a escapar de veranicos; em seca prolongada preferir Feijão-caupi."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Transição Seca"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta umidade e calor favorecem doenças fúngicas/bacterianas no feijoeiro comum."
        }
      }
    },
    "WHEAT": {
      "cropKey": "WHEAT",
      "name": "Trigo",
      "category": "Cereais de Inverno",
      "isPerennial": false,
      "cycleDays": 135,
      "thermal": {
        "tBase": 4,
        "tOptMin": 14,
        "tOptMax": 23,
        "tFrost": -2,
        "tHeatStress": 30,
        "gddTotal": 1500
      },
      "water": {
        "cycleMinMm": 380,
        "cycleMaxMm": 550,
        "sensitivity": "MEDIUM"
      },
      "source": "Embrapa Trigo / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Germinação/Estabelecimento",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 15,
          "kc": 0.45,
          "ky": 0.4,
          "tMinCritical": 2,
          "tMaxCritical": 29,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Perfilhamento/Elongação",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 45,
          "kc": 0.78,
          "ky": 0.55,
          "tMinCritical": -1,
          "tMaxCritical": 28,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 3,
          "name": "Espigamento/Florescimento",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 70,
          "kc": 1.15,
          "ky": 1.1,
          "tMinCritical": 2,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 4,
          "name": "Granação",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1.05,
          "ky": 0.9,
          "tMinCritical": 3,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 130,
          "kc": 0.55,
          "ky": 0.3,
          "tMinCritical": 0,
          "tMaxCritical": 32,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 50,
          "humidityDiseaseRisk": 76
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.35,
          "ky": 0.15,
          "tMinCritical": -2,
          "tMaxCritical": 34,
          "maxDrySpellDays": 22,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 74
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-20",
            "label": "Inverno (Sul)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Principal região tritícola; geada no espigamento e chuva na colheita (giberela/germinação na espiga) são os riscos críticos."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-15",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente qualidade de panificação no Cerrado/SP/MG com colheita seca; atenção à brusone se chover no espigamento."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-10",
            "label": "Safrinha / Irrigado Cerrado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Trigo tropical (sequeiro precoce ou irrigado); calor excessivo na granação reduz peso de hectolitro."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-15",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Exige cultivares tropicais e irrigação em altitude para compensar altas temperaturas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "06-30",
            "label": "Restrita"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas inviabilizam cultivo comercial fora de microclimas de altitude."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "06-30",
            "label": "Inapta (Clima Equatorial)"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor e umidade constantes favorecem brusone e impedem vernalização/perfilhamento adequado."
        }
      }
    },
    "RICE": {
      "cropKey": "RICE",
      "name": "Arroz",
      "category": "Grãos",
      "isPerennial": false,
      "cycleDays": 120,
      "thermal": {
        "tBase": 10,
        "tOptMin": 20,
        "tOptMax": 32,
        "tFrost": 5,
        "tHeatStress": 35,
        "gddTotal": 1650
      },
      "water": {
        "cycleMinMm": 600,
        "cycleMaxMm": 1000,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Clima Temperado / Arroz e Feijão / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 12,
          "kc": 1.05,
          "ky": 0.5,
          "tMinCritical": 12,
          "tMaxCritical": 35,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "Perfilhamento",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 42,
          "kc": 1.1,
          "ky": 0.7,
          "tMinCritical": 13,
          "tMaxCritical": 35,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 150,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 3,
          "name": "Florescimento / Panícula",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 68,
          "kc": 1.2,
          "ky": 1.25,
          "tMinCritical": 15,
          "tMaxCritical": 34,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 4,
          "name": "Granação",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 95,
          "kc": 1.15,
          "ky": 1,
          "tMinCritical": 14,
          "tMaxCritical": 34,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 115,
          "kc": 0.85,
          "ky": 0.4,
          "tMinCritical": 11,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.65,
          "ky": 0.2,
          "tMinCritical": 10,
          "tMaxCritical": 38,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-15",
            "end": "12-10",
            "label": "Irrigado (RS/SC)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Maior polo produtor (irrigado por inundação); frio <15°C na fase reprodutiva causa esterilidade de espiguetas."
        },
        "SUDESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "10-15",
            "end": "12-31",
            "label": "Várzea / Terras Altas"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Arroz de terras altas depende de regularidade hídrica no florescimento."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-15",
            "end": "12-31",
            "label": "Terras Altas / Irrigado"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Muito sensível a veranicos no florescimento quando cultivado em sequeiro."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "01-15",
            "label": "Várzeas Irrigadas (TO)"
          },
          "cycleFactor": 0.93,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Forte em várzeas irrigadas (TO); atenção a brusone sob calor + umidade alta."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-30",
            "label": "Perímetros Irrigados / Várzea"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Elevada demanda hídrica restringe cultivo sem irrigação no semiárido."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "02-15",
            "label": "Terras Altas / Várzea"
          },
          "cycleFactor": 0.93,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Boa oferta pluvial; atenção à pressão de brusone e mancha parda."
        }
      }
    },
    "SUNFLOWER": {
      "cropKey": "SUNFLOWER",
      "name": "Girassol",
      "category": "Oleaginosas",
      "isPerennial": false,
      "cycleDays": 110,
      "thermal": {
        "tBase": 8,
        "tOptMin": 20,
        "tOptMax": 28,
        "tFrost": 2,
        "tHeatStress": 34,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 400,
        "cycleMaxMm": 550,
        "sensitivity": "MEDIUM"
      },
      "source": "Embrapa Soja (Girassol) / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência/Vegetativo",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.45,
          "ky": 0.4,
          "tMinCritical": 8,
          "tMaxCritical": 34,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Botão Floral/Floração",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1.1,
          "ky": 1,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 3,
          "name": "Enchimento/Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 0.75,
          "ky": 0.65,
          "tMinCritical": 8,
          "tMaxCritical": 34,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 4,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.35,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 36,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 75
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-01",
            "end": "10-31",
            "label": "Safra Verão"
          },
          "cycleFactor": 1.06,
          "tHeatAdjustment": -1,
          "frostRisk": "BAIXO",
          "diseasePressure": "ALTA",
          "notes": "Tolerante ao frio inicial; excesso de umidade no capítulo favorece podridão de esclerotínia."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-15",
            "label": "Safrinha / Verão"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa opção de safrinha pela maior tolerância à seca."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-15",
            "label": "2ª Safra"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Excelente adaptação em 2ª safra após soja; colheita no período seco evita doenças de capítulo."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-15",
            "label": "2ª Safra"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Risco moderado de calor >34°C reduzindo teor de óleo."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "05-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa rusticidade e sistema radicular profundo tolera veranicos moderados."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "02-01",
            "end": "04-15",
            "label": "Transição Seca"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Evitar florescimento/maturação sob chuvas intensas devido a podridões de capítulo."
        }
      }
    },
    "COTTON": {
      "cropKey": "COTTON",
      "name": "Algodão",
      "category": "Perenes e Industriais",
      "isPerennial": false,
      "cycleDays": 170,
      "thermal": {
        "tBase": 12,
        "tOptMin": 20,
        "tOptMax": 32,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 2100
      },
      "water": {
        "cycleMinMm": 600,
        "cycleMaxMm": 950,
        "sensitivity": "MEDIUM"
      },
      "source": "Embrapa Algodão / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência/Estabelecimento",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Vegetativo / Botão Floral",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 55,
          "kc": 0.75,
          "ky": 0.55,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 3,
          "name": "Florescimento / Formação de Maçã",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1.15,
          "ky": 0.95,
          "tMinCritical": 15,
          "tMaxCritical": 35,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 4,
          "name": "Abertura de Capulho",
          "type": "REPRODUCTIVE",
          "critical": false,
          "maxDap": 145,
          "kc": 0.85,
          "ky": 0.65,
          "tMinCritical": 13,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 168,
          "kc": 0.6,
          "ky": 0.35,
          "tMinCritical": 10,
          "tMaxCritical": 37,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 75
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.45,
          "ky": 0.2,
          "tMinCritical": 8,
          "tMaxCritical": 38,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 72
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "10-01",
            "end": "11-30",
            "label": "Safra Verão (Norte PR)"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "ALTA",
          "notes": "Ciclo longo sofre com frio outonal e chuvas na abertura de capulho."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-15",
            "end": "12-15",
            "label": "Safra Verão"
          },
          "cycleFactor": 1.02,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa insolação na maturação favorece qualidade de fibra."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-15",
            "end": "02-10",
            "label": "1ª / 2ª Safra Cerrado"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Principal polo nacional; seca definida a partir de maio entrega excelente qualidade de pluma na colheita."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-15",
            "end": "01-31",
            "label": "Safra Oeste BA/MA/PI"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta radiação solar e colheita seca garantem fibra de alta qualidade."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-15",
            "label": "Sequeiro / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura tolerante ao calor, mas déficit severo no florescimento derruba retenção de maçãs sem irrigação."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "12-01",
            "end": "02-15",
            "label": "Transição Seca"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Excesso de chuva na abertura de capulho deprecia qualidade da pluma e favorece ramulária."
        }
      }
    },
    "SORGHUM": {
      "cropKey": "SORGHUM",
      "name": "Sorgo",
      "category": "Grãos",
      "isPerennial": false,
      "cycleDays": 115,
      "thermal": {
        "tBase": 10,
        "tOptMin": 21,
        "tOptMax": 32,
        "tFrost": 4,
        "tHeatStress": 37,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 550,
        "sensitivity": "LOW"
      },
      "source": "Embrapa Milho e Sorgo / ZARC / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 10,
          "kc": 0.4,
          "ky": 0.35,
          "tMinCritical": 12,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "Definição de Produção",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 35,
          "kc": 0.72,
          "ky": 0.5,
          "tMinCritical": 13,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 125,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 3,
          "name": "Florescimento",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1.05,
          "ky": 0.9,
          "tMinCritical": 14,
          "tMaxCritical": 35,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 84
        },
        {
          "order": 4,
          "name": "Enchimento de Grãos",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 92,
          "kc": 0.9,
          "ky": 0.75,
          "tMinCritical": 12,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 5,
          "name": "Maturação",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 112,
          "kc": 0.55,
          "ky": 0.3,
          "tMinCritical": 10,
          "tMaxCritical": 38,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 6,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.35,
          "ky": 0.15,
          "tMinCritical": 8,
          "tMaxCritical": 40,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-15",
            "end": "12-15",
            "label": "Safra Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Menos adaptado a noites frias que o milho; evita-se plantio tardio pelo risco de frio na floração."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-31",
            "label": "2ª Safra"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Ótima opção de safrinha tardia no Triângulo Mineiro e SP pela tolerância a veranicos."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-31",
            "label": "2ª Safra"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura chave para janelas tardias após soja quando o risco de seca inviabiliza o milho."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-31",
            "label": "2ª Safra"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta tolerância ao calor e veranico torna o sorgo estratégico na fronteira agrícola."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Uma das culturas graníferas/forrageiras mais adaptadas ao semiárido."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "02-01",
            "end": "04-15",
            "label": "Transição Seca"
          },
          "cycleFactor": 0.93,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Excesso de chuva na maturação favorece fungos de panícula."
        }
      }
    },
    "POTATO": {
      "cropKey": "POTATO",
      "name": "Batata",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 105,
      "thermal": {
        "tBase": 7,
        "tOptMin": 15,
        "tOptMax": 22,
        "tFrost": 1,
        "tHeatStress": 28,
        "gddTotal": 1300
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 650,
        "sensitivity": "HIGH"
      },
      "source": "Embrapa Hortaliças / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Emergência/Estolonização",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 6,
          "tMaxCritical": 28,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 2,
          "name": "Tuberização / Enchimento (Bulking)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 75,
          "kc": 1.15,
          "ky": 1.1,
          "tMinCritical": 7,
          "tMaxCritical": 26,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 3,
          "name": "Maturação / Senescência",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 0.75,
          "ky": 0.45,
          "tMinCritical": 4,
          "tMaxCritical": 28,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 4,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.5,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 30,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 75
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-01",
            "end": "10-15",
            "label": "Safra das Águas / Outono"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Clima ameno favorece tuberização; alta pressão de requeima em períodos úmidos e risco de geada."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "06-30",
            "label": "Seca / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Polos de altitude (MG/SP) produzem o ano todo; noites <18°C maximizam tuberização."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Inverno Irrigado (GO)"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo viável em áreas de altitude (Cristalina-GO) no inverno sob irrigação."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor noturno elevado reduz formação de tubérculos; restrita a microclimas amenos irrigados."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-15",
            "label": "Altitude Irrigada (BA)"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Produção concentrada em chapadas de altitude (ex: Chapada Diamantina) com irrigação."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "07-15",
            "label": "Inapta (Calor)"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Temperaturas noturnas altas impedem tuberização satisfatória."
        }
      }
    },
    "SUGARCANE": {
      "cropKey": "SUGARCANE",
      "name": "Cana-de-açúcar",
      "category": "Perenes e Industriais",
      "isPerennial": true,
      "cycleDays": 365,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 33,
        "tFrost": 2,
        "tHeatStress": 38,
        "gddTotal": 3600
      },
      "water": {
        "cycleMinMm": 1200,
        "cycleMaxMm": 1800,
        "sensitivity": "MEDIUM"
      },
      "source": "IAC / Embrapa / FAO-56",
      "stages": [
        {
          "order": 1,
          "name": "Brotação / Estabelecimento",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.45,
          "ky": 0.5,
          "tMinCritical": 12,
          "tMaxCritical": 37,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 88
        },
        {
          "order": 2,
          "name": "Perfilhamento / Crescimento Máximo",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 240,
          "kc": 1.25,
          "ky": 1.15,
          "tMinCritical": 14,
          "tMaxCritical": 38,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 160,
          "humidityDiseaseRisk": 86
        },
        {
          "order": 3,
          "name": "Maturação (Acúmulo de Sacarose)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 315,
          "kc": 0.9,
          "ky": 0.4,
          "tMinCritical": 8,
          "tMaxCritical": 36,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 82
        },
        {
          "order": 4,
          "name": "Colheita (Safra)",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 365,
          "kc": 0.7,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 38,
          "maxDrySpellDays": 30,
          "excessRainMm7d": 40,
          "humidityDiseaseRisk": 80
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "11-30",
            "label": "Noroeste PR"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "BAIXA",
          "notes": "Restrita ao norte/noroeste do PR por risco de geadas severas que deterioram qualidade tecnológica."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-30",
            "label": "Cana de Ano / Ano-e-Meio"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Maior polo sucroenergético; inverno seco e fresco (maio–set) potencializa acúmulo de ATR."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-15",
            "label": "Cana de Ano-e-Meio"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Excelente radiação e estação seca definida para colheita mecanizada e concentração de sacarose."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "11-01",
            "end": "02-28",
            "label": "Safra Úmida / Irrigada"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Déficit hídrico prolongado no crescimento reduz TCH sem irrigação de salvamento."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-30",
            "label": "Zona da Mata / Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta aptidão na Zona da Mata litorânea e perímetros irrigados do São Francisco; restrita no semiárido seco."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "11-01",
            "end": "02-15",
            "label": "Áreas de Transição"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Falta de estação fria/seca bem definida reduz teor de sacarose (ATR) e dificulta colheita."
        }
      }
    },
    "BROCCOLI": {
      "cropKey": "BROCCOLI",
      "name": "Brócolis",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 135,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 22,
        "tFrost": -1,
        "tHeatStress": 28,
        "gddTotal": 1150
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 35,
          "kc": 0.7,
          "ky": 0.5,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 80,
          "kc": 0.88,
          "ky": 0.73,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 120,
          "kc": 1.05,
          "ky": 0.95,
          "tMinCritical": 12,
          "tMaxCritical": 26,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 135,
          "kc": 0.95,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 30,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 36,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "CABBAGE": {
      "cropKey": "CABBAGE",
      "name": "Repolho",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 165,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 22,
        "tFrost": -2,
        "tHeatStress": 29,
        "gddTotal": 1350
      },
      "water": {
        "cycleMinMm": 380,
        "cycleMaxMm": 520,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.7,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 29,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 100,
          "kc": 0.88,
          "ky": 0.7,
          "tMinCritical": 7,
          "tMaxCritical": 29,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 93,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 150,
          "kc": 1.05,
          "ky": 0.95,
          "tMinCritical": 12,
          "tMaxCritical": 29,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 165,
          "kc": 0.95,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 29,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 0,
          "tMaxCritical": 31,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 39,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "CARROT": {
      "cropKey": "CARROT",
      "name": "Cenoura",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 150,
      "thermal": {
        "tBase": 5,
        "tOptMin": 16,
        "tOptMax": 24,
        "tFrost": -1,
        "tHeatStress": 30,
        "gddTotal": 1250
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.7,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 70,
          "kc": 0.88,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 130,
          "kc": 1.05,
          "ky": 0.85,
          "tMinCritical": 13,
          "tMaxCritical": 30,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 150,
          "kc": 0.95,
          "ky": 0.35,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 32,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 36,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "CAULIFLOWER": {
      "cropKey": "CAULIFLOWER",
      "name": "Couve-flor",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 140,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 21,
        "tFrost": -1,
        "tHeatStress": 27,
        "gddTotal": 1200
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 35,
          "kc": 0.7,
          "ky": 0.5,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 85,
          "kc": 0.88,
          "ky": 0.75,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 125,
          "kc": 1.05,
          "ky": 1,
          "tMinCritical": 12,
          "tMaxCritical": 25,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 140,
          "kc": 0.95,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 29,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "CELERY": {
      "cropKey": "CELERY",
      "name": "Aipo",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 125,
      "thermal": {
        "tBase": 6,
        "tOptMin": 15,
        "tOptMax": 21,
        "tFrost": 0,
        "tHeatStress": 27,
        "gddTotal": 1150
      },
      "water": {
        "cycleMinMm": 400,
        "cycleMaxMm": 550,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.7,
          "ky": 0.5,
          "tMinCritical": 8,
          "tMaxCritical": 27,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 65,
          "kc": 0.88,
          "ky": 0.75,
          "tMinCritical": 8,
          "tMaxCritical": 27,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.05,
          "ky": 1,
          "tMinCritical": 12,
          "tMaxCritical": 27,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 125,
          "kc": 1,
          "ky": 0.45,
          "tMinCritical": 8,
          "tMaxCritical": 27,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 70,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.7,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 29,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 42,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "LETTUCE": {
      "cropKey": "LETTUCE",
      "name": "Alface",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 75,
      "thermal": {
        "tBase": 5,
        "tOptMin": 14,
        "tOptMax": 21,
        "tFrost": 0,
        "tHeatStress": 27,
        "gddTotal": 780
      },
      "water": {
        "cycleMinMm": 220,
        "cycleMaxMm": 350,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.7,
          "ky": 0.5,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 3,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.85,
          "ky": 0.75,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 3,
          "excessRainMm7d": 73,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1,
          "ky": 1,
          "tMinCritical": 11,
          "tMaxCritical": 27,
          "maxDrySpellDays": 3,
          "excessRainMm7d": 70,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 75,
          "kc": 0.95,
          "ky": 0.5,
          "tMinCritical": 7,
          "tMaxCritical": 27,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 50,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 29,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Cultivo o ano todo com cultivares de verão; picos >27°C provocam pendoamento precoce e queima de borda."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Requer irrigação frequente e sombrite/cultivares tropicais para evitar pendoamento pelo calor."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "ONION_DRY": {
      "cropKey": "ONION_DRY",
      "name": "Cebola seca",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 150,
      "thermal": {
        "tBase": 6,
        "tOptMin": 15,
        "tOptMax": 25,
        "tFrost": 0,
        "tHeatStress": 32,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 550,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 15,
          "kc": 0.7,
          "ky": 0.45,
          "tMinCritical": 8,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.88,
          "ky": 0.78,
          "tMinCritical": 8,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 83,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.05,
          "ky": 1.1,
          "tMinCritical": 12,
          "tMaxCritical": 32,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 150,
          "kc": 0.75,
          "ky": 0.3,
          "tMinCritical": 8,
          "tMaxCritical": 32,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.52,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 34,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Safra Sul (SC/RS/PR)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Maior polo produtor nacional; chuva excessiva na maturação/cura favorece bacterioses."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-01",
            "end": "10-31",
            "label": "Vale do São Francisco Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Excelente produtividade no Vale do São Francisco com irrigação localizada e clima seco na cura."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "ONION_GREEN": {
      "cropKey": "ONION_GREEN",
      "name": "Cebola verde",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 70,
      "thermal": {
        "tBase": 6,
        "tOptMin": 15,
        "tOptMax": 25,
        "tFrost": 0,
        "tHeatStress": 31,
        "gddTotal": 800
      },
      "water": {
        "cycleMinMm": 250,
        "cycleMaxMm": 380,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.7,
          "ky": 0.45,
          "tMinCritical": 8,
          "tMaxCritical": 31,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 55,
          "kc": 0.85,
          "ky": 0.68,
          "tMinCritical": 8,
          "tMaxCritical": 31,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1,
          "ky": 0.9,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 70,
          "kc": 1,
          "ky": 0.45,
          "tMinCritical": 8,
          "tMaxCritical": 31,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.7,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 33,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 39,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "SPINACH": {
      "cropKey": "SPINACH",
      "name": "Espinafre",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": false,
      "cycleDays": 60,
      "thermal": {
        "tBase": 4,
        "tOptMin": 13,
        "tOptMax": 20,
        "tFrost": -2,
        "tHeatStress": 26,
        "gddTotal": 650
      },
      "water": {
        "cycleMinMm": 200,
        "cycleMaxMm": 320,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.7,
          "ky": 0.5,
          "tMinCritical": 6,
          "tMaxCritical": 26,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.85,
          "ky": 0.73,
          "tMinCritical": 6,
          "tMaxCritical": 26,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 78,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 55,
          "kc": 1,
          "ky": 0.95,
          "tMinCritical": 10,
          "tMaxCritical": 26,
          "maxDrySpellDays": 3,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 60,
          "kc": 0.95,
          "ky": 0.45,
          "tMinCritical": 6,
          "tMaxCritical": 26,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 0,
          "tMaxCritical": 28,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "RADISH": {
      "cropKey": "RADISH",
      "name": "Rabanete",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 35,
      "thermal": {
        "tBase": 5,
        "tOptMin": 13,
        "tOptMax": 22,
        "tFrost": 0,
        "tHeatStress": 28,
        "gddTotal": 420
      },
      "water": {
        "cycleMinMm": 140,
        "cycleMaxMm": 220,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 5,
          "kc": 0.7,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 15,
          "kc": 0.8,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 30,
          "kc": 0.9,
          "ky": 0.85,
          "tMinCritical": 10,
          "tMaxCritical": 28,
          "maxDrySpellDays": 3,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 35,
          "kc": 0.85,
          "ky": 0.35,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.6,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 30,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "EGGPLANT": {
      "cropKey": "EGGPLANT",
      "name": "Berinjela",
      "category": "Solanáceas",
      "isPerennial": false,
      "cycleDays": 130,
      "thermal": {
        "tBase": 12,
        "tOptMin": 21,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 35,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 650,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.6,
          "ky": 0.45,
          "tMinCritical": 14,
          "tMaxCritical": 35,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 70,
          "kc": 0.83,
          "ky": 0.68,
          "tMinCritical": 14,
          "tMaxCritical": 35,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 98,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.05,
          "ky": 0.9,
          "tMinCritical": 18,
          "tMaxCritical": 33,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 130,
          "kc": 0.9,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 35,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.63,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 37,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 39,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "PEPPER": {
      "cropKey": "PEPPER",
      "name": "Pimentão",
      "category": "Solanáceas",
      "isPerennial": false,
      "cycleDays": 210,
      "thermal": {
        "tBase": 11,
        "tOptMin": 19,
        "tOptMax": 28,
        "tFrost": 2,
        "tHeatStress": 33,
        "gddTotal": 1900
      },
      "water": {
        "cycleMinMm": 550,
        "cycleMaxMm": 850,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.6,
          "ky": 0.45,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 70,
          "kc": 0.83,
          "ky": 0.78,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 93,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 180,
          "kc": 1.05,
          "ky": 1.1,
          "tMinCritical": 16,
          "tMaxCritical": 31,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 210,
          "kc": 0.9,
          "ky": 0.45,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.63,
          "ky": 0.2,
          "tMinCritical": 4,
          "tMaxCritical": 35,
          "maxDrySpellDays": 13,
          "excessRainMm7d": 36,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "TOMATO": {
      "cropKey": "TOMATO",
      "name": "Tomate",
      "category": "Solanáceas",
      "isPerennial": false,
      "cycleDays": 145,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 27,
        "tFrost": 2,
        "tHeatStress": 32,
        "gddTotal": 1550
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 700,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.6,
          "ky": 0.45,
          "tMinCritical": 12,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 70,
          "kc": 0.88,
          "ky": 0.78,
          "tMinCritical": 12,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 115,
          "kc": 1.15,
          "ky": 1.1,
          "tMinCritical": 15,
          "tMaxCritical": 30,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 145,
          "kc": 0.85,
          "ky": 0.4,
          "tMinCritical": 12,
          "tMaxCritical": 32,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 50,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.6,
          "ky": 0.2,
          "tMinCritical": 4,
          "tMaxCritical": 34,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "09-30",
            "label": "Safra Regional"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Atenção à requeima sob alta umidade e abortamento floral acima de 32°C."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-15",
            "end": "07-15",
            "label": "Industrial / Mesa Irrigado (GO)"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Maior polo de tomate industrial (GO); clima seco sob pivô reduz pinta-preta e requeima."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "CANTALOUPE": {
      "cropKey": "CANTALOUPE",
      "name": "Melão cantalupo",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 120,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 32,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 1350
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 550,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 30,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 75,
          "kc": 0.68,
          "ky": 0.63,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 78,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 0.85,
          "ky": 0.85,
          "tMinCritical": 19,
          "tMaxCritical": 34,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 120,
          "kc": 0.6,
          "ky": 0.3,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 40,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.42,
          "ky": 0.2,
          "tMinCritical": 6,
          "tMaxCritical": 38,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "CUCUMBER": {
      "cropKey": "CUCUMBER",
      "name": "Pepino",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 105,
      "thermal": {
        "tBase": 12,
        "tOptMin": 20,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 34,
        "gddTotal": 1100
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.6,
          "ky": 0.45,
          "tMinCritical": 14,
          "tMaxCritical": 34,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.8,
          "ky": 0.73,
          "tMinCritical": 14,
          "tMaxCritical": 34,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 90,
          "kc": 1,
          "ky": 1,
          "tMinCritical": 17,
          "tMaxCritical": 32,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 105,
          "kc": 0.75,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 34,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.52,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "PUMPKIN": {
      "cropKey": "PUMPKIN",
      "name": "Abóbora",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 100,
      "thermal": {
        "tBase": 11,
        "tOptMin": 20,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 35,
        "gddTotal": 1250
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 13,
          "tMaxCritical": 35,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.75,
          "ky": 0.63,
          "tMinCritical": 13,
          "tMaxCritical": 35,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 93,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 80,
          "kc": 1,
          "ky": 0.85,
          "tMinCritical": 17,
          "tMaxCritical": 33,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 0.8,
          "ky": 0.35,
          "tMinCritical": 13,
          "tMaxCritical": 35,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.56,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 37,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "ZUCCHINI": {
      "cropKey": "ZUCCHINI",
      "name": "Abobrinha",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 90,
      "thermal": {
        "tBase": 11,
        "tOptMin": 20,
        "tOptMax": 29,
        "tFrost": 3,
        "tHeatStress": 34,
        "gddTotal": 1050
      },
      "water": {
        "cycleMinMm": 320,
        "cycleMaxMm": 460,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 13,
          "tMaxCritical": 34,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.73,
          "ky": 0.65,
          "tMinCritical": 13,
          "tMaxCritical": 34,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 75,
          "kc": 0.95,
          "ky": 0.9,
          "tMinCritical": 17,
          "tMaxCritical": 32,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 90,
          "kc": 0.75,
          "ky": 0.35,
          "tMinCritical": 13,
          "tMaxCritical": 34,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.52,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "MELON": {
      "cropKey": "MELON",
      "name": "Melão",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 120,
      "thermal": {
        "tBase": 12,
        "tOptMin": 23,
        "tOptMax": 33,
        "tFrost": 4,
        "tHeatStress": 37,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 550,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 75,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.78,
          "ky": 0.68,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 73,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 100,
          "kc": 1.05,
          "ky": 0.95,
          "tMinCritical": 20,
          "tMaxCritical": 35,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 70,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 120,
          "kc": 0.75,
          "ky": 0.3,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.52,
          "ky": 0.2,
          "tMinCritical": 6,
          "tMaxCritical": 39,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-15",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Umidade excessiva na maturação reduz doçura (Brix) e favorece oídio."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "05-01",
            "end": "12-31",
            "label": "Polo Exportador Irrigado (RN/CE)"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Região de excelência mundial para melão irrigado: alta insolação e baixa chuva garantem Brix elevado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "WATERMELON": {
      "cropKey": "WATERMELON",
      "name": "Melancia",
      "category": "Cucurbitáceas",
      "isPerennial": false,
      "cycleDays": 110,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 32,
        "tFrost": 4,
        "tHeatStress": 37,
        "gddTotal": 1350
      },
      "water": {
        "cycleMinMm": 380,
        "cycleMaxMm": 550,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.7,
          "ky": 0.7,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 83,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 80,
          "kc": 1,
          "ky": 1,
          "tMinCritical": 19,
          "tMaxCritical": 35,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 110,
          "kc": 0.75,
          "ky": 0.35,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.52,
          "ky": 0.2,
          "tMinCritical": 6,
          "tMaxCritical": 39,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "08-31",
            "label": "Lagoa da Confusão / Irrigado (TO)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Subirrigação e clima quente na seca favorecem frutos grandes e doces."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "11-30",
            "label": "Irrigado (BA/PE/RN)"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótima qualidade de fruto no semiárido irrigado pela elevada radiação."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "BEET": {
      "cropKey": "BEET",
      "name": "Beterraba de mesa",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 70,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 24,
        "tFrost": 0,
        "tHeatStress": 30,
        "gddTotal": 950
      },
      "water": {
        "cycleMinMm": 280,
        "cycleMaxMm": 420,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 15,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.78,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 60,
          "kc": 1.05,
          "ky": 0.85,
          "tMinCritical": 12,
          "tMaxCritical": 30,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 70,
          "kc": 0.95,
          "ky": 0.35,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.66,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 32,
          "maxDrySpellDays": 13,
          "excessRainMm7d": 36,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "CASSAVA": {
      "cropKey": "CASSAVA",
      "name": "Mandioca (1º ano)",
      "category": "Raízes e Tubérculos",
      "isPerennial": true,
      "cycleDays": 365,
      "thermal": {
        "tBase": 13,
        "tOptMin": 22,
        "tOptMax": 32,
        "tFrost": 3,
        "tHeatStress": 38,
        "gddTotal": 3200
      },
      "water": {
        "cycleMinMm": 600,
        "cycleMaxMm": 1200,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.3,
          "ky": 0.4,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.55,
          "ky": 0.57,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 130,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 150,
          "kc": 0.8,
          "ky": 0.75,
          "tMinCritical": 19,
          "tMaxCritical": 38,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 210,
          "kc": 0.3,
          "ky": 0.25,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 25,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "11-15",
            "label": "Primavera (PR/SC/RS)"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Ciclo de 1 a 2 safras; atenção a podas/proteção contra geada no inverno."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Extremamente rústica; tolera longos períodos secos após os 4 primeiros meses."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "02-28",
            "label": "Início das Chuvas (PA/AM)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Principal região produtora de mandioca de mesa/farinha; evitar encharcamento prolongado (podridão radicular)."
        }
      }
    },
    "SWEET_POTATO": {
      "cropKey": "SWEET_POTATO",
      "name": "Batata-doce",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 125,
      "thermal": {
        "tBase": 12,
        "tOptMin": 21,
        "tOptMax": 30,
        "tFrost": 3,
        "tHeatStress": 36,
        "gddTotal": 1550
      },
      "water": {
        "cycleMinMm": 380,
        "cycleMaxMm": 600,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 15,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 45,
          "kc": 0.83,
          "ky": 0.63,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 95,
          "kc": 1.15,
          "ky": 0.8,
          "tMinCritical": 18,
          "tMaxCritical": 36,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 125,
          "kc": 0.65,
          "ky": 0.3,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.45,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 38,
          "maxDrySpellDays": 19,
          "excessRainMm7d": 36,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "SUGAR_BEET": {
      "cropKey": "SUGAR_BEET",
      "name": "Beterraba açucareira",
      "category": "Raízes e Tubérculos",
      "isPerennial": false,
      "cycleDays": 160,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 24,
        "tFrost": -1,
        "tHeatStress": 30,
        "gddTotal": 1600
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 650,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.35,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.77,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.2,
          "ky": 0.9,
          "tMinCritical": 12,
          "tMaxCritical": 30,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 160,
          "kc": 0.7,
          "ky": 0.3,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.49,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 32,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "GREEN_BEAN": {
      "cropKey": "GREEN_BEAN",
      "name": "Feijão-vagem",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 90,
      "thermal": {
        "tBase": 10,
        "tOptMin": 18,
        "tOptMax": 26,
        "tFrost": 3,
        "tHeatStress": 31,
        "gddTotal": 1050
      },
      "water": {
        "cycleMinMm": 300,
        "cycleMaxMm": 450,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.78,
          "ky": 0.78,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 80,
          "kc": 1.05,
          "ky": 1.1,
          "tMinCritical": 15,
          "tMaxCritical": 29,
          "maxDrySpellDays": 4,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 90,
          "kc": 0.9,
          "ky": 0.4,
          "tMinCritical": 12,
          "tMaxCritical": 31,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 55,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.63,
          "ky": 0.2,
          "tMinCritical": 5,
          "tMaxCritical": 33,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 33,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "08-15",
            "end": "01-31",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.08,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "ALTA",
          "notes": "Muito sensível a geadas; cultivar na primavera/verão com atenção a doenças fúngicas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "10-31",
            "label": "Ano Todo (Evitar Geada)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Ampla janela produtiva; inverno seco favorece sanidade sob irrigação."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "09-15",
            "label": "Seca Irrigado / Transição"
          },
          "cycleFactor": 0.95,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Período seco sob irrigação reduz pressão de doenças bacterianas e fúngicas."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-01",
            "end": "09-15",
            "label": "Estação Seca Irrigada"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Irrigação indispensável; atenção a abortamento floral em picos >34°C."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "03-01",
            "end": "10-31",
            "label": "Polos Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta insolação e baixa umidade entregam ótima qualidade quando irrigado."
        },
        "NORTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "05-01",
            "end": "09-30",
            "label": "Verão Amazônico (Menos Chuvoso)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Alta incidência de murchas e fungos durante o período chuvoso; preferir estação seca."
        }
      }
    },
    "FABA_BEAN": {
      "cropKey": "FABA_BEAN",
      "name": "Fava",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 100,
      "thermal": {
        "tBase": 8,
        "tOptMin": 16,
        "tOptMax": 27,
        "tFrost": 2,
        "tHeatStress": 33,
        "gddTotal": 1200
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.83,
          "ky": 0.7,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 93,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 85,
          "kc": 1.15,
          "ky": 0.95,
          "tMinCritical": 13,
          "tMaxCritical": 31,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 0.3,
          "ky": 0.3,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 50,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 4,
          "tMaxCritical": 35,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 30,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "COWPEA": {
      "cropKey": "COWPEA",
      "name": "Feijão-caupi",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 100,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 32,
        "tFrost": 5,
        "tHeatStress": 37,
        "gddTotal": 1250
      },
      "water": {
        "cycleMinMm": 300,
        "cycleMaxMm": 450,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.73,
          "ky": 0.63,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 98,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 80,
          "kc": 1.05,
          "ky": 0.85,
          "tMinCritical": 19,
          "tMaxCritical": 35,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 0.6,
          "ky": 0.25,
          "tMinCritical": 14,
          "tMaxCritical": 37,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.42,
          "ky": 0.2,
          "tMinCritical": 7,
          "tMaxCritical": 39,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 27,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "03-31",
            "label": "2ª Safra (MT)"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivado com sucesso em 2ª safra para exportação e mercado interno."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-31",
            "label": "2ª Safra"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Excelente opção de safrinha com baixa necessidade hídrica e boa colheita seca."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-15",
            "label": "Estação Chuvosa (Feijão-de-Corda)"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Muito adaptado ao semiárido; suporta altas temperaturas melhor que o feijão comum."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "GROUNDNUT": {
      "cropKey": "GROUNDNUT",
      "name": "Amendoim",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 130,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 31,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 1550
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 650,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.77,
          "ky": 0.63,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 98,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1.15,
          "ky": 0.85,
          "tMinCritical": 19,
          "tMaxCritical": 34,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 130,
          "kc": 0.6,
          "ky": 0.3,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 40,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.42,
          "ky": 0.2,
          "tMinCritical": 6,
          "tMaxCritical": 38,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-15",
            "end": "11-30",
            "label": "Safra Águas (SP - Renovação Cana)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Principal região produtora (SP); chuva excessiva no arranquio aumenta risco de aflatoxinas."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "LENTIL": {
      "cropKey": "LENTIL",
      "name": "Lentilha",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 150,
      "thermal": {
        "tBase": 5,
        "tOptMin": 14,
        "tOptMax": 24,
        "tFrost": 0,
        "tHeatStress": 30,
        "gddTotal": 1400
      },
      "water": {
        "cycleMinMm": 300,
        "cycleMaxMm": 450,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.4,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.75,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 83,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.1,
          "ky": 0.9,
          "tMinCritical": 11,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 150,
          "kc": 0.3,
          "ky": 0.25,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 2,
          "tMaxCritical": 32,
          "maxDrySpellDays": 19,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno (Sul)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Região mais indicada; atenção apenas a geadas tardias na fase reprodutiva."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "PEA": {
      "cropKey": "PEA",
      "name": "Ervilha",
      "category": "Leguminosas",
      "isPerennial": false,
      "cycleDays": 100,
      "thermal": {
        "tBase": 5,
        "tOptMin": 13,
        "tOptMax": 22,
        "tFrost": -1,
        "tHeatStress": 28,
        "gddTotal": 1100
      },
      "water": {
        "cycleMinMm": 320,
        "cycleMaxMm": 480,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.83,
          "ky": 0.75,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 83,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 85,
          "kc": 1.15,
          "ky": 1.05,
          "tMinCritical": 10,
          "tMaxCritical": 26,
          "maxDrySpellDays": 5,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 100,
          "kc": 1.1,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.77,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 30,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 27,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno (Sul)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Região mais indicada; atenção apenas a geadas tardias na fase reprodutiva."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "ARTICHOKE": {
      "cropKey": "ARTICHOKE",
      "name": "Alcachofra (1º ano)",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": true,
      "cycleDays": 365,
      "thermal": {
        "tBase": 5,
        "tOptMin": 13,
        "tOptMax": 22,
        "tFrost": -1,
        "tHeatStress": 28,
        "gddTotal": 2500
      },
      "water": {
        "cycleMinMm": 600,
        "cycleMaxMm": 900,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.5,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 80,
          "kc": 0.75,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 98,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 330,
          "kc": 1,
          "ky": 0.85,
          "tMinCritical": 10,
          "tMaxCritical": 26,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 360,
          "kc": 0.95,
          "ky": 0.35,
          "tMinCritical": 7,
          "tMaxCritical": 28,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "ASPARAGUS": {
      "cropKey": "ASPARAGUS",
      "name": "Aspargo",
      "category": "Hortaliças Folhosas e Brássicas",
      "isPerennial": true,
      "cycleDays": 365,
      "thermal": {
        "tBase": 8,
        "tOptMin": 16,
        "tOptMax": 26,
        "tFrost": 0,
        "tHeatStress": 33,
        "gddTotal": 2600
      },
      "water": {
        "cycleMinMm": 550,
        "cycleMaxMm": 850,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 90,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 120,
          "kc": 0.73,
          "ky": 0.6,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 320,
          "kc": 0.95,
          "ky": 0.8,
          "tMinCritical": 13,
          "tMaxCritical": 33,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 365,
          "kc": 0.3,
          "ky": 0.3,
          "tMinCritical": 10,
          "tMaxCritical": 33,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 65,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-15",
            "end": "08-31",
            "label": "Outono / Inverno / Primavera"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": -1,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Clima ameno favorece desenvolvimento, qualidade e menor pendoamento precoce."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "03-01",
            "end": "08-31",
            "label": "Outono / Inverno (Altitude)"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente desempenho em cinturões de altitude e no período outono-inverno."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "04-01",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Melhor janela no outono/inverno sob irrigação; calor de verão aumenta estresse."
        },
        "MATOPIBA": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno Irrigado"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultivo exigente em irrigação e cultivares tropicais adaptadas ao calor."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "04-15",
            "end": "08-15",
            "label": "Irrigado / Serras Úmidas"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Viável sob irrigação em áreas de altitude ou microclimas mais amenos."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "05-01",
            "end": "08-15",
            "label": "Estação Menos Chuvosa (Cultivo Protegido)"
          },
          "cycleFactor": 0.88,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Calor noturno e alta umidade exigem cultivares tropicais e manejo fitossanitário intensivo."
        }
      }
    },
    "FLAX": {
      "cropKey": "FLAX",
      "name": "Linho",
      "category": "Oleaginosas",
      "isPerennial": false,
      "cycleDays": 150,
      "thermal": {
        "tBase": 5,
        "tOptMin": 15,
        "tOptMax": 24,
        "tFrost": -1,
        "tHeatStress": 30,
        "gddTotal": 1450
      },
      "water": {
        "cycleMinMm": 380,
        "cycleMaxMm": 520,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.35,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.73,
          "ky": 0.65,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 110,
          "kc": 1.1,
          "ky": 0.9,
          "tMinCritical": 12,
          "tMaxCritical": 28,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 150,
          "kc": 0.25,
          "ky": 0.25,
          "tMinCritical": 7,
          "tMaxCritical": 30,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 1,
          "tMaxCritical": 32,
          "maxDrySpellDays": 19,
          "excessRainMm7d": 27,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno (Sul)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Região mais indicada; atenção apenas a geadas tardias na fase reprodutiva."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "CASTOR": {
      "cropKey": "CASTOR",
      "name": "Mamona",
      "category": "Oleaginosas",
      "isPerennial": false,
      "cycleDays": 180,
      "thermal": {
        "tBase": 12,
        "tOptMin": 20,
        "tOptMax": 30,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 2100
      },
      "water": {
        "cycleMinMm": 500,
        "cycleMaxMm": 800,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.35,
          "ky": 0.35,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 65,
          "kc": 0.75,
          "ky": 0.57,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 11,
          "excessRainMm7d": 105,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 130,
          "kc": 1.15,
          "ky": 0.8,
          "tMinCritical": 17,
          "tMaxCritical": 34,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 180,
          "kc": 0.55,
          "ky": 0.25,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.39,
          "ky": 0.2,
          "tMinCritical": 6,
          "tMaxCritical": 38,
          "maxDrySpellDays": 22,
          "excessRainMm7d": 27,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-15",
            "end": "03-31",
            "label": "Safra Bahia / Semiárido"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura tradicional da Bahia/Nordeste; tolera seca moderada e responde bem a boa drenagem."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "SAFFLOWER": {
      "cropKey": "SAFFLOWER",
      "name": "Cártamo",
      "category": "Oleaginosas",
      "isPerennial": false,
      "cycleDays": 125,
      "thermal": {
        "tBase": 8,
        "tOptMin": 18,
        "tOptMax": 30,
        "tFrost": 1,
        "tHeatStress": 36,
        "gddTotal": 1650
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.35,
          "ky": 0.35,
          "tMinCritical": 10,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 55,
          "kc": 0.75,
          "ky": 0.55,
          "tMinCritical": 10,
          "tMaxCritical": 36,
          "maxDrySpellDays": 11,
          "excessRainMm7d": 83,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 100,
          "kc": 1.15,
          "ky": 0.75,
          "tMinCritical": 15,
          "tMaxCritical": 34,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 80,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 125,
          "kc": 0.25,
          "ky": 0.25,
          "tMinCritical": 10,
          "tMaxCritical": 36,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 3,
          "tMaxCritical": 38,
          "maxDrySpellDays": 22,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "SESAME": {
      "cropKey": "SESAME",
      "name": "Gergelim",
      "category": "Oleaginosas",
      "isPerennial": false,
      "cycleDays": 110,
      "thermal": {
        "tBase": 13,
        "tOptMin": 24,
        "tOptMax": 33,
        "tFrost": 6,
        "tHeatStress": 38,
        "gddTotal": 1500
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.35,
          "ky": 0.35,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.73,
          "ky": 0.57,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 90,
          "kc": 1.1,
          "ky": 0.8,
          "tMinCritical": 21,
          "tMaxCritical": 36,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 110,
          "kc": 0.25,
          "ky": 0.25,
          "tMinCritical": 15,
          "tMaxCritical": 38,
          "maxDrySpellDays": 16,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 8,
          "tMaxCritical": 40,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "03-15",
            "label": "2ª Safra (MT/GO)"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Em franca expansão na 2ª safra de MT pela tolerância à seca e baixa exigência hídrica."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "04-30",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Muito rústico e adaptado ao calor do Nordeste."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "BARLEY": {
      "cropKey": "BARLEY",
      "name": "Cevada",
      "category": "Cereais de Inverno",
      "isPerennial": false,
      "cycleDays": 135,
      "thermal": {
        "tBase": 4,
        "tOptMin": 14,
        "tOptMax": 23,
        "tFrost": -2,
        "tHeatStress": 30,
        "gddTotal": 1400
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 500,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.3,
          "ky": 0.4,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 45,
          "kc": 0.73,
          "ky": 0.68,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 88,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1.15,
          "ky": 0.95,
          "tMinCritical": 11,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 135,
          "kc": 0.25,
          "ky": 0.25,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 35,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 0,
          "tMaxCritical": 32,
          "maxDrySpellDays": 19,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "05-01",
            "end": "07-15",
            "label": "Inverno (Cevada Cervejeira)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Principal região produtora; chuva na maturação deprecia poder germinativo para malteação."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "OATS": {
      "cropKey": "OATS",
      "name": "Aveia",
      "category": "Cereais de Inverno",
      "isPerennial": false,
      "cycleDays": 135,
      "thermal": {
        "tBase": 4,
        "tOptMin": 14,
        "tOptMax": 23,
        "tFrost": -2,
        "tHeatStress": 30,
        "gddTotal": 1380
      },
      "water": {
        "cycleMinMm": 350,
        "cycleMaxMm": 520,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.3,
          "ky": 0.4,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 45,
          "kc": 0.73,
          "ky": 0.68,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 90,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1.15,
          "ky": 0.95,
          "tMinCritical": 11,
          "tMaxCritical": 28,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 135,
          "kc": 0.25,
          "ky": 0.25,
          "tMinCritical": 6,
          "tMaxCritical": 30,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 40,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 0,
          "tMaxCritical": 32,
          "maxDrySpellDays": 19,
          "excessRainMm7d": 25,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-20",
            "label": "Inverno (Grão e Cobertura)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente adaptação no Sul para produção de grãos, forragem e palhada de plantio direto."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "MILLET": {
      "cropKey": "MILLET",
      "name": "Milheto",
      "category": "Cereais de Inverno",
      "isPerennial": false,
      "cycleDays": 140,
      "thermal": {
        "tBase": 10,
        "tOptMin": 22,
        "tOptMax": 33,
        "tFrost": 5,
        "tHeatStress": 38,
        "gddTotal": 1550
      },
      "water": {
        "cycleMinMm": 300,
        "cycleMaxMm": 480,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 20,
          "kc": 0.3,
          "ky": 0.35,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 14,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 50,
          "kc": 0.65,
          "ky": 0.55,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 13,
          "excessRainMm7d": 98,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 105,
          "kc": 1,
          "ky": 0.75,
          "tMinCritical": 19,
          "tMaxCritical": 36,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 95,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 140,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 20,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        },
        {
          "order": 5,
          "name": "Colheita",
          "type": "HARVEST",
          "critical": false,
          "maxDap": 999,
          "kc": 0.3,
          "ky": 0.2,
          "tMinCritical": 7,
          "tMaxCritical": 40,
          "maxDrySpellDays": 24,
          "excessRainMm7d": 27,
          "humidityDiseaseRisk": 76
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "04-15",
            "label": "2ª Safra / Cobertura"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Amplamente usado para cobertura e grão tardio no Cerrado pela extrema tolerância à seca."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "02-01",
            "end": "04-15",
            "label": "2ª Safra / Palhada"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Forma palhada vigorosa mesmo com pouca chuva no fim da estação."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "ALFALFA": {
      "cropKey": "ALFALFA",
      "name": "Alfafa (1º corte)",
      "category": "Forrageiras",
      "isPerennial": true,
      "cycleDays": 90,
      "thermal": {
        "tBase": 5,
        "tOptMin": 16,
        "tOptMax": 26,
        "tFrost": -1,
        "tHeatStress": 32,
        "gddTotal": 900
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 700,
        "sensitivity": "MEDIUM"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 10,
          "kc": 0.4,
          "ky": 0.45,
          "tMinCritical": 7,
          "tMaxCritical": 32,
          "maxDrySpellDays": 9,
          "excessRainMm7d": 105,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 40,
          "kc": 0.8,
          "ky": 0.68,
          "tMinCritical": 7,
          "tMaxCritical": 32,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 103,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 65,
          "kc": 1.2,
          "ky": 0.9,
          "tMinCritical": 13,
          "tMaxCritical": 32,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 100,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 75,
          "kc": 1.15,
          "ky": 0.4,
          "tMinCritical": 7,
          "tMaxCritical": 32,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 60,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-15",
            "end": "07-31",
            "label": "Inverno (Sul)"
          },
          "cycleFactor": 1.05,
          "tHeatAdjustment": 0,
          "frostRisk": "MODERADO",
          "diseasePressure": "MEDIA",
          "notes": "Região mais indicada; atenção apenas a geadas tardias na fase reprodutiva."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "04-01",
            "end": "06-30",
            "label": "Outono / Inverno"
          },
          "cycleFactor": 0.98,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Bom desempenho em altitude e safrinha/inverno irrigado."
        },
        "CENTRO_OESTE": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "06-15",
            "label": "Safrinha / Inverno"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "BAIXO",
          "diseasePressure": "BAIXA",
          "notes": "Uso comum para cobertura ou grão em janela pós-soja."
        },
        "MATOPIBA": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "03-01",
            "end": "05-31",
            "label": "Safrinha / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Calor elevado encurta ciclo; demanda escolha de material tropicalizado."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Altitude Irrigada"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Temperaturas elevadas limitam rendimento fora de serras amenas."
        },
        "NORTE": {
          "suitability": "RESTRITA",
          "plantingWindow": {
            "start": "04-15",
            "end": "06-30",
            "label": "Baixa Aptidão"
          },
          "cycleFactor": 0.9,
          "tHeatAdjustment": 2,
          "frostRisk": "NULO",
          "diseasePressure": "ALTA",
          "notes": "Clima quente/úmido desfavorável ao florescimento e sanidade."
        }
      }
    },
    "BERMUDA_HAY": {
      "cropKey": "BERMUDA_HAY",
      "name": "Capim-bermuda para feno",
      "category": "Forrageiras",
      "isPerennial": true,
      "cycleDays": 135,
      "thermal": {
        "tBase": 10,
        "tOptMin": 22,
        "tOptMax": 33,
        "tFrost": 2,
        "tHeatStress": 38,
        "gddTotal": 1600
      },
      "water": {
        "cycleMinMm": 450,
        "cycleMaxMm": 700,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 10,
          "kc": 0.55,
          "ky": 0.4,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 12,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 25,
          "kc": 0.78,
          "ky": 0.57,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 11,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "VEGETATIVE",
          "critical": true,
          "maxDap": 100,
          "kc": 1,
          "ky": 0.75,
          "tMinCritical": 19,
          "tMaxCritical": 38,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 135,
          "kc": 0.85,
          "ky": 0.3,
          "tMinCritical": 12,
          "tMaxCritical": 38,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 45,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-31",
            "label": "Início/Fim das Chuvas"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Elevada produtividade; garantir boa drenagem do solo no pico das chuvas."
        }
      }
    },
    "BANANA": {
      "cropKey": "BANANA",
      "name": "Banana (1º ano)",
      "category": "Frutíferas",
      "isPerennial": true,
      "cycleDays": 390,
      "thermal": {
        "tBase": 14,
        "tOptMin": 24,
        "tOptMax": 31,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 3400
      },
      "water": {
        "cycleMinMm": 1200,
        "cycleMaxMm": 1800,
        "sensitivity": "HIGH"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 120,
          "kc": 0.5,
          "ky": 0.5,
          "tMinCritical": 16,
          "tMaxCritical": 36,
          "maxDrySpellDays": 8,
          "excessRainMm7d": 140,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 210,
          "kc": 0.8,
          "ky": 0.85,
          "tMinCritical": 16,
          "tMaxCritical": 36,
          "maxDrySpellDays": 7,
          "excessRainMm7d": 145,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 330,
          "kc": 1.1,
          "ky": 1.2,
          "tMinCritical": 21,
          "tMaxCritical": 34,
          "maxDrySpellDays": 6,
          "excessRainMm7d": 150,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 390,
          "kc": 1,
          "ky": 0.6,
          "tMinCritical": 16,
          "tMaxCritical": 36,
          "maxDrySpellDays": 10,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "11-30",
            "label": "Litoral SC/PR"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Restrita ao litoral norte de SC/PR; temperaturas <12°C atrasam cacho e geadas queimam folhas."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "02-28",
            "label": "Águas / Ano Todo"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Boa adaptação térmica e pluvial em quase todo o território."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "IRRIGADA",
          "plantingWindow": {
            "start": "01-01",
            "end": "12-31",
            "label": "Perímetros Irrigados"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Alta produtividade nos perímetros irrigados (BA/PE/CE) com baixa pressão de Sigatoka-negra."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "02-28",
            "label": "Ano Todo"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Clima quente/úmido excelente; atenção contínua ao controle de Sigatoka-negra."
        }
      }
    },
    "PINEAPPLE": {
      "cropKey": "PINEAPPLE",
      "name": "Abacaxi",
      "category": "Frutíferas",
      "isPerennial": true,
      "cycleDays": 790,
      "thermal": {
        "tBase": 12,
        "tOptMin": 22,
        "tOptMax": 31,
        "tFrost": 4,
        "tHeatStress": 36,
        "gddTotal": 4500
      },
      "water": {
        "cycleMinMm": 900,
        "cycleMaxMm": 1500,
        "sensitivity": "LOW"
      },
      "source": "FAO-56 / FAO-33 / Calibração Regional Brasil",
      "stages": [
        {
          "order": 1,
          "name": "Fase inicial (Lini)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 60,
          "kc": 0.5,
          "ky": 0.4,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 15,
          "excessRainMm7d": 110,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 2,
          "name": "Desenvolvimento da cultura (Ldev)",
          "type": "VEGETATIVE",
          "critical": false,
          "maxDap": 180,
          "kc": 0.4,
          "ky": 0.55,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 17,
          "excessRainMm7d": 115,
          "humidityDiseaseRisk": 85
        },
        {
          "order": 3,
          "name": "Meio de estação (Lmid)",
          "type": "REPRODUCTIVE",
          "critical": true,
          "maxDap": 780,
          "kc": 0.3,
          "ky": 0.7,
          "tMinCritical": 19,
          "tMaxCritical": 34,
          "maxDrySpellDays": 18,
          "excessRainMm7d": 120,
          "humidityDiseaseRisk": 80
        },
        {
          "order": 4,
          "name": "Final de estação (Llate)",
          "type": "MATURATION",
          "critical": false,
          "maxDap": 790,
          "kc": 0.3,
          "ky": 0.3,
          "tMinCritical": 14,
          "tMaxCritical": 36,
          "maxDrySpellDays": 22,
          "excessRainMm7d": 85,
          "humidityDiseaseRisk": 78
        }
      ],
      "regional": {
        "SUL": {
          "suitability": "MEDIA",
          "plantingWindow": {
            "start": "09-01",
            "end": "12-15",
            "label": "Primavera / Verão"
          },
          "cycleFactor": 1.12,
          "tHeatAdjustment": -1,
          "frostRisk": "ALTO",
          "diseasePressure": "MEDIA",
          "notes": "Desenvolvimento desacelera no frio; geada danifica parte aérea e exige proteção."
        },
        "SUDESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "09-01",
            "end": "01-31",
            "label": "Triângulo MG / Norte RJ"
          },
          "cycleFactor": 1,
          "tHeatAdjustment": 0,
          "frostRisk": "BAIXO",
          "diseasePressure": "MEDIA",
          "notes": "Forte polo comercial (MG/RJ); atenção à fusariose em períodos chuvosos."
        },
        "CENTRO_OESTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.96,
          "tHeatAdjustment": 0,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Ótimo desempenho em solos bem drenados; tolera períodos secos após estabelecimento."
        },
        "MATOPIBA": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "11-01",
            "end": "03-15",
            "label": "Estação Chuvosa"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Cultura rústica adaptada ao calor regional; estabelecer durante as chuvas."
        },
        "NORDESTE_SEMIARIDO": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "01-15",
            "end": "05-31",
            "label": "Estação Chuvosa / Irrigado"
          },
          "cycleFactor": 0.92,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "BAIXA",
          "notes": "Boa tolerância a calor e veranicos curtos; excelente alternativa para a região."
        },
        "NORTE": {
          "suitability": "ALTA",
          "plantingWindow": {
            "start": "10-01",
            "end": "02-28",
            "label": "PA/TO (Alta Produtividade)"
          },
          "cycleFactor": 0.94,
          "tHeatAdjustment": 1,
          "frostRisk": "NULO",
          "diseasePressure": "MEDIA",
          "notes": "Excelente adaptação em PA e TO; evitar encharcamento para prevenir fusariose/podridão."
        }
      }
    }
  }
};

if (typeof window !== 'undefined') {
    window.AGRONOMIC_DB = AGRONOMIC_DB;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AGRONOMIC_DB };
}
