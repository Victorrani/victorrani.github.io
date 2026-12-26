// Gerado pelo 6.publicar_site.py: não edite aqui, edite o texto.md da semana
window.AVALIACAO = {
  "estatisticas": {
    "semana": "2026-NATAL",
    "regiao": "domínio inteiro (60°W–35°W, 38°S–13°S)",
    "modelo": "MONAN",
    "grade": "0,1° (regrid conservativo do que for mais fino)",
    "fonte_obs": "IMERG",
    "pontos": 62250,
    "total": {
      "bias": -0.9130630869537945,
      "rmse": 15.661199258431848,
      "media_prev": 9.230732111030255,
      "media_obs": 10.143794059753418,
      "percentis": [
        {
          "p": 50,
          "prev": 0.15694203434330503,
          "obs": 0.1599999964237213
        },
        {
          "p": 75,
          "prev": 4.173649260854745,
          "obs": 5.00499963760376
        },
        {
          "p": 90,
          "prev": 25.048056014017913,
          "obs": 23.69050045013427
        },
        {
          "p": 95,
          "prev": 52.0003914253959,
          "obs": 66.94374694824208
        },
        {
          "p": 99,
          "prev": 139.9488197230282,
          "obs": 153.087643737793
        }
      ]
    },
    "contingencia_6h": [
      {
        "limiar": 1,
        "acertos": 27302,
        "alarmes": 20999,
        "perdas": 26362,
        "negativos": 423337,
        "eventos_obs": 53664,
        "csi": 0.36566974271057956,
        "fbias": 0.9000633571854502,
        "gss": 0.31813598411309263,
        "pod": 0.508758199165176,
        "far": 0.43475290366659075,
        "pouco_confiavel": false
      },
      {
        "limiar": 5,
        "acertos": 13597,
        "alarmes": 12153,
        "perdas": 14723,
        "negativos": 457527,
        "eventos_obs": 28320,
        "csi": 0.335952363303931,
        "fbias": 0.9092514124293786,
        "gss": 0.31102482951732374,
        "pod": 0.48012005649717515,
        "far": 0.4719611650485437,
        "pouco_confiavel": false
      },
      {
        "limiar": 10,
        "acertos": 7726,
        "alarmes": 8428,
        "perdas": 10610,
        "negativos": 471236,
        "eventos_obs": 18336,
        "csi": 0.2886713495740547,
        "fbias": 0.8809991273996509,
        "gss": 0.272504148642611,
        "pod": 0.4213568935427574,
        "far": 0.5217283644917667,
        "pouco_confiavel": false
      },
      {
        "limiar": 20,
        "acertos": 3474,
        "alarmes": 4411,
        "perdas": 6380,
        "negativos": 483735,
        "eventos_obs": 9854,
        "csi": 0.24353312302839117,
        "fbias": 0.8001826669372843,
        "gss": 0.23516786651336793,
        "pod": 0.35254718895879844,
        "far": 0.5594166138237159,
        "pouco_confiavel": false
      }
    ],
    "contingencia_total": [
      {
        "limiar": 10,
        "acertos": 7331,
        "alarmes": 3589,
        "perdas": 4117,
        "negativos": 47213,
        "eventos_obs": 11448,
        "csi": 0.48753075746491986,
        "fbias": 0.9538784067085954,
        "gss": 0.4085398311940028,
        "pod": 0.6403738644304682,
        "far": 0.32866300366300366,
        "pouco_confiavel": false
      },
      {
        "limiar": 25,
        "acertos": 3962,
        "alarmes": 2268,
        "perdas": 2052,
        "negativos": 53968,
        "eventos_obs": 6014,
        "csi": 0.47838686307655154,
        "fbias": 1.0359161955437313,
        "gss": 0.43750856538161814,
        "pod": 0.6587961423345527,
        "far": 0.36404494382022473,
        "pouco_confiavel": false
      },
      {
        "limiar": 50,
        "acertos": 2558,
        "alarmes": 672,
        "perdas": 1351,
        "negativos": 57669,
        "eventos_obs": 3909,
        "csi": 0.5583933638943462,
        "fbias": 0.8262982860066513,
        "gss": 0.5379349645437068,
        "pod": 0.6543873113328217,
        "far": 0.20804953560371517,
        "pouco_confiavel": false
      },
      {
        "limiar": 75,
        "acertos": 1970,
        "alarmes": 318,
        "perdas": 812,
        "negativos": 59150,
        "eventos_obs": 2782,
        "csi": 0.635483870967742,
        "fbias": 0.822429906542056,
        "gss": 0.6230503112312696,
        "pod": 0.7081236520488857,
        "far": 0.13898601398601398,
        "pouco_confiavel": false
      },
      {
        "limiar": 100,
        "acertos": 1162,
        "alarmes": 437,
        "perdas": 706,
        "negativos": 59945,
        "eventos_obs": 1868,
        "csi": 0.5041214750542299,
        "fbias": 0.8559957173447538,
        "gss": 0.4935793923213207,
        "pod": 0.6220556745182013,
        "far": 0.27329580988117574,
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
          "interesse": 1.0,
          "distancia_km": 34.298667,
          "direcao": "SO",
          "razao_area": 0.80242,
          "angulo": 3.1806,
          "area_prev_km2": 277715.33999999997,
          "area_obs_km2": 346096.88999999996,
          "p90_prev": 168.89509,
          "p90_obs": 177.249,
          "dif_p90": -8.353909999999985
        }
      ],
      "cts_raw": {
        "csi": 0.63548,
        "gss": 0.62305,
        "fbias": 0.82243,
        "pod": 0.70812,
        "far": 0.13899
      }
    },
    "fig_dif": "avaliacao/dif_total.webp",
    "fig_mode": "avaliacao/mode_total.webp",
    "fig_desempenho_total": "avaliacao/desempenho_total.webp"
  },
  "semana": "2026-NATAL",
  "rodada": "2026-12-24T00:00Z",
  "intervalo": 6,
  "alcance": 48,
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
