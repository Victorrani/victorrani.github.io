// Gerado pelo 6.publicar_site.py: não edite aqui, edite o texto.md da semana
window.AVALIACAO = {
  "estatisticas": {
    "semana": "2026-S52",
    "regiao": "domínio inteiro (60°W–35°W, 38°S–13°S)",
    "modelo": "MONAN",
    "grade": "0,1° (regrid conservativo do que for mais fino)",
    "fonte_obs": "IMERG",
    "pontos": 62250,
    "total": {
      "bias": -1.815526543078535,
      "rmse": 20.89037694231697,
      "media_prev": 13.812499216299143,
      "media_obs": 15.628026962280273,
      "percentis": [
        {
          "p": 50,
          "prev": 3.544671580197388,
          "obs": 3.7649998664855957
        },
        {
          "p": 75,
          "prev": 16.654240621915456,
          "obs": 20.0
        },
        {
          "p": 90,
          "prev": 38.317193271484484,
          "obs": 44.60499572753906
        },
        {
          "p": 95,
          "prev": 66.69447319627533,
          "obs": 73.55274734497068
        },
        {
          "p": 99,
          "prev": 120.85748679927354,
          "obs": 129.14774917602543
        }
      ]
    },
    "contingencia_6h": [
      {
        "limiar": 1,
        "acertos": 43342,
        "alarmes": 35911,
        "perdas": 44635,
        "negativos": 623112,
        "eventos_obs": 87977,
        "csi": 0.3498482500322872,
        "fbias": 0.9008377189492708,
        "gss": 0.2968735572904412,
        "pod": 0.4926514884572104,
        "far": 0.45311849393713804,
        "pouco_confiavel": false
      },
      {
        "limiar": 5,
        "acertos": 20252,
        "alarmes": 19385,
        "perdas": 26673,
        "negativos": 680690,
        "eventos_obs": 46925,
        "csi": 0.30541396471120497,
        "fbias": 0.8446883324453915,
        "gss": 0.2783149735778497,
        "pod": 0.4315823122003197,
        "far": 0.4890632489845346,
        "pouco_confiavel": false
      },
      {
        "limiar": 10,
        "acertos": 11683,
        "alarmes": 12367,
        "perdas": 18120,
        "negativos": 704830,
        "eventos_obs": 29803,
        "csi": 0.27704529286222435,
        "fbias": 0.8069657417038553,
        "gss": 0.26021243375120096,
        "pod": 0.392007516021877,
        "far": 0.5142203742203743,
        "pouco_confiavel": false
      },
      {
        "limiar": 20,
        "acertos": 4945,
        "alarmes": 6658,
        "perdas": 9698,
        "negativos": 725699,
        "eventos_obs": 14643,
        "csi": 0.2321487254119525,
        "fbias": 0.7923922693437138,
        "gss": 0.22386131028884265,
        "pod": 0.3377040223997815,
        "far": 0.5738171162630354,
        "pouco_confiavel": false
      }
    ],
    "contingencia_total": [
      {
        "limiar": 10,
        "acertos": 15470,
        "alarmes": 5944,
        "perdas": 7653,
        "negativos": 33183,
        "eventos_obs": 23123,
        "csi": 0.5322186672171191,
        "fbias": 0.9260909051593651,
        "gss": 0.3559796838754023,
        "pod": 0.6690308350992519,
        "far": 0.27757541795087326,
        "pouco_confiavel": false
      },
      {
        "limiar": 25,
        "acertos": 6053,
        "alarmes": 4405,
        "perdas": 6756,
        "negativos": 45036,
        "eventos_obs": 12809,
        "csi": 0.3516323922388753,
        "fbias": 0.8164571785463346,
        "gss": 0.2590004785525088,
        "pod": 0.47255835740494967,
        "far": 0.42120864410021036,
        "pouco_confiavel": false
      },
      {
        "limiar": 50,
        "acertos": 2884,
        "alarmes": 1754,
        "perdas": 2521,
        "negativos": 55091,
        "eventos_obs": 5405,
        "csi": 0.40284955999441263,
        "fbias": 0.8580943570767807,
        "gss": 0.3672567526851531,
        "pod": 0.5335800185013876,
        "far": 0.3781802501078051,
        "pouco_confiavel": false
      },
      {
        "limiar": 75,
        "acertos": 1430,
        "alarmes": 1088,
        "perdas": 1584,
        "negativos": 58148,
        "eventos_obs": 3014,
        "csi": 0.348610433934666,
        "fbias": 0.8354346383543464,
        "gss": 0.32865743660379293,
        "pod": 0.4744525547445255,
        "far": 0.43208895949166004,
        "pouco_confiavel": false
      },
      {
        "limiar": 100,
        "acertos": 445,
        "alarmes": 876,
        "perdas": 1230,
        "negativos": 59699,
        "eventos_obs": 1675,
        "csi": 0.17444139553116425,
        "fbias": 0.7886567164179105,
        "gss": 0.1627757271792707,
        "pod": 0.2656716417910448,
        "far": 0.6631339894019682,
        "pouco_confiavel": false
      }
    ],
    "mode_total": {
      "limiar": 75,
      "raio_pontos": 6,
      "raio_km": 66.6,
      "n_prev": 1,
      "n_obs": 1,
      "pares": [
        {
          "par": "F001_O001",
          "interesse": 0.98728,
          "distancia_km": 100.61706,
          "direcao": "S",
          "razao_area": 0.80872,
          "angulo": 1.38948,
          "area_prev_km2": 294841.52999999997,
          "area_obs_km2": 364578.39,
          "p90_prev": 138.70052,
          "p90_obs": 145.933,
          "dif_p90": -7.232479999999981
        }
      ],
      "cts_raw": {
        "csi": 0.34861,
        "gss": 0.32866,
        "fbias": 0.83543,
        "pod": 0.47445,
        "far": 0.43209
      }
    },
    "fig_dif": "avaliacao/dif_total.webp",
    "fig_mode": "avaliacao/mode_total.webp",
    "fig_desempenho_total": "avaliacao/desempenho_total.webp"
  },
  "semana": "2026-S52",
  "rodada": "2026-12-25T00:00Z",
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
        "swd": "avaliacao/sat_swd_030.webp",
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
        "true_color": "avaliacao/sat_true_color_042.webp",
        "swd": "avaliacao/sat_swd_042.webp",
        "cpd": "avaliacao/sat_cpd_042.webp",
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
        "true_color": "avaliacao/sat_true_color_060.webp",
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
        "airmass": "avaliacao/sat_airmass_072.webp",
        "simplewv": "avaliacao/sat_simplewv_072.webp",
        "swd": "avaliacao/sat_swd_072.webp",
        "cpd": "avaliacao/sat_cpd_072.webp",
        "wvd": "avaliacao/sat_wvd_072.webp",
        "sod": "avaliacao/sat_sod_072.webp",
        "swvd": "avaliacao/sat_swvd_072.webp"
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
