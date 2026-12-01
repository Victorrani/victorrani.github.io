// Gerado pelo 6.publicar_site.py: não edite aqui, edite o texto.md da semana
window.AVALIACAO = {
  "estatisticas": {
    "semana": "2026-S48",
    "regiao": "domínio inteiro (60°W–35°W, 38°S–13°S)",
    "modelo": "MONAN",
    "grade": "0,1° (regrid conservativo do que for mais fino)",
    "fonte_obs": "IMERG",
    "pontos": 62250,
    "total": {
      "bias": 2.931598558531178,
      "rmse": 17.012149641300162,
      "media_prev": 12.404574088140299,
      "media_obs": 9.47297477722168,
      "percentis": [
        {
          "p": 50,
          "prev": 2.9054129678615874,
          "obs": 2.68500018119812
        },
        {
          "p": 75,
          "prev": 18.715536417109103,
          "obs": 12.374999761581421
        },
        {
          "p": 90,
          "prev": 36.34082492489016,
          "obs": 28.620498847961418
        },
        {
          "p": 95,
          "prev": 50.91402366342638,
          "obs": 41.11775054931638
        },
        {
          "p": 99,
          "prev": 84.2211855295111,
          "obs": 70.09069625854507
        }
      ]
    },
    "contingencia_6h": [
      {
        "limiar": 1,
        "acertos": 48046,
        "alarmes": 64416,
        "perdas": 43754,
        "negativos": 590784,
        "eventos_obs": 91800,
        "csi": 0.30756132534439495,
        "fbias": 1.2250762527233114,
        "gss": 0.2403545072655165,
        "pod": 0.5233769063180828,
        "far": 0.5727801390691967,
        "pouco_confiavel": false
      },
      {
        "limiar": 5,
        "acertos": 12815,
        "alarmes": 30810,
        "perdas": 22065,
        "negativos": 681310,
        "eventos_obs": 34880,
        "csi": 0.19508296544375095,
        "fbias": 1.250716743119266,
        "gss": 0.1693242877473854,
        "pod": 0.3674025229357798,
        "far": 0.7062464183381089,
        "pouco_confiavel": false
      },
      {
        "limiar": 10,
        "acertos": 4112,
        "alarmes": 16608,
        "perdas": 11505,
        "negativos": 714775,
        "eventos_obs": 15617,
        "csi": 0.12760279286268425,
        "fbias": 1.3267593007619902,
        "gss": 0.115715974870649,
        "pod": 0.26330281103925207,
        "far": 0.8015444015444015,
        "pouco_confiavel": false
      },
      {
        "limiar": 20,
        "acertos": 554,
        "alarmes": 5906,
        "perdas": 4246,
        "negativos": 736294,
        "eventos_obs": 4800,
        "csi": 0.0517466841023725,
        "fbias": 1.3458333333333334,
        "gss": 0.04805574029037552,
        "pod": 0.11541666666666667,
        "far": 0.9142414860681115,
        "pouco_confiavel": false
      }
    ],
    "contingencia_total": [
      {
        "limiar": 10,
        "acertos": 14348,
        "alarmes": 9110,
        "perdas": 3786,
        "negativos": 35006,
        "eventos_obs": 18134,
        "csi": 0.5266480692996623,
        "fbias": 1.293592147347524,
        "gss": 0.3681673516379139,
        "pod": 0.7912209109959193,
        "far": 0.38835365333788047,
        "pouco_confiavel": false
      },
      {
        "limiar": 25,
        "acertos": 3910,
        "alarmes": 7277,
        "perdas": 3752,
        "negativos": 47311,
        "eventos_obs": 7662,
        "csi": 0.2617310395608809,
        "fbias": 1.4600626468285043,
        "gss": 0.1867751916143415,
        "pod": 0.5103106238580005,
        "far": 0.6504871726110664,
        "pouco_confiavel": false
      },
      {
        "limiar": 50,
        "acertos": 744,
        "alarmes": 2509,
        "perdas": 1284,
        "negativos": 57713,
        "eventos_obs": 2028,
        "csi": 0.16398501212254793,
        "fbias": 1.6040433925049309,
        "gss": 0.14398995072224724,
        "pod": 0.3668639053254438,
        "far": 0.7712880418075623,
        "pouco_confiavel": false
      },
      {
        "limiar": 75,
        "acertos": 72,
        "alarmes": 914,
        "perdas": 426,
        "negativos": 60838,
        "eventos_obs": 498,
        "csi": 0.05099150141643059,
        "fbias": 1.9799196787148594,
        "gss": 0.04566017525667467,
        "pod": 0.14457831325301204,
        "far": 0.9269776876267748,
        "pouco_confiavel": false
      },
      {
        "limiar": 100,
        "acertos": 0,
        "alarmes": 294,
        "perdas": 148,
        "negativos": 61808,
        "eventos_obs": 148,
        "csi": 0.0,
        "fbias": 1.9864864864864864,
        "gss": -0.0015839255581197153,
        "pod": 0.0,
        "far": 1.0,
        "pouco_confiavel": false
      }
    ],
    "mode_total": {
      "limiar": 75,
      "raio_pontos": 6,
      "raio_km": 66.6,
      "n_prev": 3,
      "n_obs": 1,
      "pares": [
        {
          "par": "F002_O001",
          "interesse": 0.96874,
          "distancia_km": 81.632952,
          "direcao": "S",
          "razao_area": 0.93069,
          "angulo": 2.32609,
          "area_prev_km2": 46326.95999999999,
          "area_obs_km2": 49776.84,
          "p90_prev": 130.37576,
          "p90_obs": 118.17049,
          "dif_p90": 12.205270000000013
        }
      ],
      "cts_raw": {
        "csi": 0.050992,
        "gss": 0.04566,
        "fbias": 1.97992,
        "pod": 0.14458,
        "far": 0.92698
      }
    },
    "fig_dif": "avaliacao/dif_total.webp",
    "fig_mode": "avaliacao/mode_total.webp",
    "fig_desempenho_total": "avaliacao/desempenho_total.webp"
  },
  "semana": "2026-S48",
  "rodada": "2026-11-27T00:00Z",
  "intervalo": 6,
  "alcance": 72,
  "total": {
    "prev": "previsao/total.webp",
    "obs": "avaliacao/obs_total.webp"
  },
  "janelas": [
    {
      "lead": 6,
      "prev": "previsao/chuva6h_006.webp",
      "obs": "avaliacao/obs_006.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_006.webp",
        "airmass": "avaliacao/sat_airmass_006.webp",
        "simplewv": "avaliacao/sat_simplewv_006.webp",
        "swd": "avaliacao/sat_swd_006.webp",
        "cpd": "avaliacao/sat_cpd_006.webp",
        "wvd": "avaliacao/sat_wvd_006.webp",
        "sod": "avaliacao/sat_sod_006.webp",
        "swvd": "avaliacao/sat_swvd_006.webp"
      }
    },
    {
      "lead": 12,
      "prev": "previsao/chuva6h_012.webp",
      "obs": "avaliacao/obs_012.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_012.webp",
        "airmass": "avaliacao/sat_airmass_012.webp",
        "simplewv": "avaliacao/sat_simplewv_012.webp",
        "true_color": "avaliacao/sat_true_color_012.webp",
        "swd": "avaliacao/sat_swd_012.webp",
        "cpd": "avaliacao/sat_cpd_012.webp",
        "wvd": "avaliacao/sat_wvd_012.webp",
        "sod": "avaliacao/sat_sod_012.webp",
        "swvd": "avaliacao/sat_swvd_012.webp"
      }
    },
    {
      "lead": 18,
      "prev": "previsao/chuva6h_018.webp",
      "obs": "avaliacao/obs_018.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_018.webp",
        "airmass": "avaliacao/sat_airmass_018.webp",
        "simplewv": "avaliacao/sat_simplewv_018.webp",
        "true_color": "avaliacao/sat_true_color_018.webp",
        "swd": "avaliacao/sat_swd_018.webp",
        "cpd": "avaliacao/sat_cpd_018.webp",
        "wvd": "avaliacao/sat_wvd_018.webp",
        "sod": "avaliacao/sat_sod_018.webp",
        "swvd": "avaliacao/sat_swvd_018.webp"
      }
    },
    {
      "lead": 24,
      "prev": "previsao/chuva6h_024.webp",
      "obs": "avaliacao/obs_024.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_024.webp",
        "airmass": "avaliacao/sat_airmass_024.webp",
        "simplewv": "avaliacao/sat_simplewv_024.webp",
        "swd": "avaliacao/sat_swd_024.webp",
        "cpd": "avaliacao/sat_cpd_024.webp",
        "wvd": "avaliacao/sat_wvd_024.webp",
        "sod": "avaliacao/sat_sod_024.webp",
        "swvd": "avaliacao/sat_swvd_024.webp"
      }
    },
    {
      "lead": 30,
      "prev": "previsao/chuva6h_030.webp",
      "obs": "avaliacao/obs_030.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_030.webp",
        "airmass": "avaliacao/sat_airmass_030.webp",
        "simplewv": "avaliacao/sat_simplewv_030.webp",
        "cpd": "avaliacao/sat_cpd_030.webp",
        "wvd": "avaliacao/sat_wvd_030.webp",
        "sod": "avaliacao/sat_sod_030.webp",
        "swvd": "avaliacao/sat_swvd_030.webp"
      }
    },
    {
      "lead": 36,
      "prev": "previsao/chuva6h_036.webp",
      "obs": "avaliacao/obs_036.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_036.webp",
        "airmass": "avaliacao/sat_airmass_036.webp",
        "simplewv": "avaliacao/sat_simplewv_036.webp",
        "true_color": "avaliacao/sat_true_color_036.webp",
        "swd": "avaliacao/sat_swd_036.webp",
        "cpd": "avaliacao/sat_cpd_036.webp",
        "wvd": "avaliacao/sat_wvd_036.webp",
        "sod": "avaliacao/sat_sod_036.webp",
        "swvd": "avaliacao/sat_swvd_036.webp"
      }
    },
    {
      "lead": 42,
      "prev": "previsao/chuva6h_042.webp",
      "obs": "avaliacao/obs_042.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_042.webp",
        "airmass": "avaliacao/sat_airmass_042.webp",
        "simplewv": "avaliacao/sat_simplewv_042.webp",
        "swd": "avaliacao/sat_swd_042.webp",
        "wvd": "avaliacao/sat_wvd_042.webp",
        "sod": "avaliacao/sat_sod_042.webp",
        "swvd": "avaliacao/sat_swvd_042.webp"
      }
    },
    {
      "lead": 48,
      "prev": "previsao/chuva6h_048.webp",
      "obs": "avaliacao/obs_048.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_048.webp",
        "airmass": "avaliacao/sat_airmass_048.webp",
        "simplewv": "avaliacao/sat_simplewv_048.webp",
        "swd": "avaliacao/sat_swd_048.webp",
        "cpd": "avaliacao/sat_cpd_048.webp",
        "wvd": "avaliacao/sat_wvd_048.webp",
        "sod": "avaliacao/sat_sod_048.webp",
        "swvd": "avaliacao/sat_swvd_048.webp"
      }
    },
    {
      "lead": 54,
      "prev": "previsao/chuva6h_054.webp",
      "obs": "avaliacao/obs_054.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_054.webp",
        "airmass": "avaliacao/sat_airmass_054.webp",
        "simplewv": "avaliacao/sat_simplewv_054.webp",
        "swd": "avaliacao/sat_swd_054.webp",
        "cpd": "avaliacao/sat_cpd_054.webp",
        "wvd": "avaliacao/sat_wvd_054.webp",
        "sod": "avaliacao/sat_sod_054.webp",
        "swvd": "avaliacao/sat_swvd_054.webp"
      }
    },
    {
      "lead": 60,
      "prev": "previsao/chuva6h_060.webp",
      "obs": "avaliacao/obs_060.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_060.webp",
        "airmass": "avaliacao/sat_airmass_060.webp",
        "simplewv": "avaliacao/sat_simplewv_060.webp",
        "swd": "avaliacao/sat_swd_060.webp",
        "cpd": "avaliacao/sat_cpd_060.webp",
        "wvd": "avaliacao/sat_wvd_060.webp",
        "sod": "avaliacao/sat_sod_060.webp",
        "swvd": "avaliacao/sat_swvd_060.webp"
      }
    },
    {
      "lead": 66,
      "prev": "previsao/chuva6h_066.webp",
      "obs": "avaliacao/obs_066.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_066.webp",
        "airmass": "avaliacao/sat_airmass_066.webp",
        "simplewv": "avaliacao/sat_simplewv_066.webp",
        "true_color": "avaliacao/sat_true_color_066.webp",
        "swd": "avaliacao/sat_swd_066.webp",
        "cpd": "avaliacao/sat_cpd_066.webp",
        "wvd": "avaliacao/sat_wvd_066.webp",
        "sod": "avaliacao/sat_sod_066.webp",
        "swvd": "avaliacao/sat_swvd_066.webp"
      }
    },
    {
      "lead": 72,
      "prev": "previsao/chuva6h_072.webp",
      "obs": "avaliacao/obs_072.webp",
      "sat": {
        "ch13_noaa": "avaliacao/sat_ch13_noaa_072.webp",
        "swd": "avaliacao/sat_swd_072.webp",
        "cpd": "avaliacao/sat_cpd_072.webp",
        "wvd": "avaliacao/sat_wvd_072.webp",
        "sod": "avaliacao/sat_sod_072.webp"
      }
    }
  ],
  "produtos": [
    {
      "id": "ch13_noaa",
      "nome": "Infravermelho (canal 13)",
      "diurno": false
    },
    {
      "id": "airmass",
      "nome": "AirMass RGB",
      "diurno": false
    },
    {
      "id": "simplewv",
      "nome": "Vapor d'água (Simple WV)",
      "diurno": false
    },
    {
      "id": "true_color",
      "nome": "Cor real (True Color)",
      "diurno": true
    },
    {
      "id": "swd",
      "nome": "SWD (Split Window)",
      "diurno": false
    },
    {
      "id": "cpd",
      "nome": "CPD (fase da nuvem)",
      "diurno": false
    },
    {
      "id": "wvd",
      "nome": "WVD (topos de nuvem)",
      "diurno": false
    },
    {
      "id": "sod",
      "nome": "SOD (Split Ozone)",
      "diurno": false
    },
    {
      "id": "swvd",
      "nome": "SWVD (Split Water Vapor)",
      "diurno": false
    }
  ],
  "texto": [],
  "destaques": []
};
