// Gerado pelo 6.publicar_site.py: não edite aqui, edite o texto.md da semana
window.AVALIACAO = {
  "estatisticas": {
    "semana": "2026-S50",
    "regiao": "domínio inteiro (60°W–35°W, 38°S–13°S)",
    "modelo": "MONAN",
    "grade": "0,1° (regrid conservativo do que for mais fino)",
    "fonte_obs": "IMERG",
    "pontos": 62250,
    "total": {
      "bias": 3.277986606709425,
      "rmse": 31.55457605171419,
      "media_prev": 17.830071501898317,
      "media_obs": 14.552083969116211,
      "percentis": [
        {
          "p": 50,
          "prev": 4.870892048996328,
          "obs": 4.715000152587891
        },
        {
          "p": 75,
          "prev": 17.736368832651213,
          "obs": 16.910001277923584
        },
        {
          "p": 90,
          "prev": 49.50462048554386,
          "obs": 41.96650352478025
        },
        {
          "p": 95,
          "prev": 80.05762954411688,
          "obs": 67.0999984741211
        },
        {
          "p": 99,
          "prev": 190.74487132755388,
          "obs": 117.35795204162606
        }
      ]
    },
    "contingencia_6h": [
      {
        "limiar": 1,
        "acertos": 46581,
        "alarmes": 74191,
        "perdas": 62549,
        "negativos": 563679,
        "eventos_obs": 109130,
        "csi": 0.2540952755003518,
        "fbias": 1.1066801062952443,
        "gss": 0.17466059063173245,
        "pod": 0.4268395491615504,
        "far": 0.6143062961613619,
        "pouco_confiavel": false
      },
      {
        "limiar": 5,
        "acertos": 13017,
        "alarmes": 37969,
        "perdas": 33515,
        "negativos": 662499,
        "eventos_obs": 46532,
        "csi": 0.15404551425426918,
        "fbias": 1.0957190750451302,
        "gss": 0.12100817629138419,
        "pod": 0.27974297257801084,
        "far": 0.7446946220531127,
        "pouco_confiavel": false
      },
      {
        "limiar": 10,
        "acertos": 5500,
        "alarmes": 23774,
        "perdas": 20534,
        "negativos": 697192,
        "eventos_obs": 26034,
        "csi": 0.11042402826855123,
        "fbias": 1.1244526388568794,
        "gss": 0.09182139036988696,
        "pod": 0.2112621955903818,
        "far": 0.8121199699391952,
        "pouco_confiavel": false
      },
      {
        "limiar": 20,
        "acertos": 1609,
        "alarmes": 12287,
        "perdas": 9560,
        "negativos": 723544,
        "eventos_obs": 11169,
        "csi": 0.06859652114597545,
        "fbias": 1.2441579371474618,
        "gss": 0.0602725328176614,
        "pod": 0.14405945026412392,
        "far": 0.8842112838226828,
        "pouco_confiavel": false
      }
    ],
    "contingencia_total": [
      {
        "limiar": 10,
        "acertos": 14377,
        "alarmes": 7811,
        "perdas": 7880,
        "negativos": 32182,
        "eventos_obs": 22257,
        "csi": 0.47814952773712915,
        "fbias": 0.9968998517320393,
        "gss": 0.29111799229497576,
        "pod": 0.6459540818618862,
        "far": 0.35203713719127455,
        "pouco_confiavel": false
      },
      {
        "limiar": 25,
        "acertos": 5775,
        "alarmes": 6153,
        "perdas": 5268,
        "negativos": 45054,
        "eventos_obs": 11043,
        "csi": 0.33583391486392183,
        "fbias": 1.0801412659603369,
        "gss": 0.24263933474654467,
        "pod": 0.5229557185547405,
        "far": 0.5158450704225352,
        "pouco_confiavel": false
      },
      {
        "limiar": 50,
        "acertos": 2294,
        "alarmes": 3866,
        "perdas": 2660,
        "negativos": 53430,
        "eventos_obs": 4954,
        "csi": 0.2600907029478458,
        "fbias": 1.2434396447315301,
        "gss": 0.21654526282805442,
        "pod": 0.46306015341138473,
        "far": 0.6275974025974026,
        "pouco_confiavel": false
      },
      {
        "limiar": 75,
        "acertos": 1022,
        "alarmes": 2453,
        "perdas": 1472,
        "negativos": 57303,
        "eventos_obs": 2494,
        "csi": 0.20658985243581968,
        "fbias": 1.3933440256615879,
        "gss": 0.18361433166680086,
        "pod": 0.40978348035284684,
        "far": 0.7058992805755395,
        "pouco_confiavel": false
      },
      {
        "limiar": 100,
        "acertos": 521,
        "alarmes": 1596,
        "perdas": 549,
        "negativos": 59584,
        "eventos_obs": 1070,
        "csi": 0.195423855963991,
        "fbias": 1.9785046728971962,
        "gss": 0.18429012156941538,
        "pod": 0.4869158878504673,
        "far": 0.7538970240906944,
        "pouco_confiavel": false
      }
    ],
    "mode_total": {
      "limiar": 75,
      "raio_pontos": 6,
      "raio_km": 66.6,
      "n_prev": 4,
      "n_obs": 3,
      "pares": [
        {
          "par": "F002_O002",
          "interesse": 0.92135,
          "distancia_km": 154.212855,
          "direcao": "S",
          "razao_area": 2.57932,
          "angulo": 7.62798,
          "area_prev_km2": 356569.74,
          "area_obs_km2": 138241.62,
          "p90_prev": 241.3632,
          "p90_obs": 178.358,
          "dif_p90": 63.0052
        },
        {
          "par": "F004_O003",
          "interesse": 0.81948,
          "distancia_km": 336.878451,
          "direcao": "SO",
          "razao_area": 0.10658,
          "angulo": 33.58949,
          "area_prev_km2": 14169.15,
          "area_obs_km2": 132943.59,
          "p90_prev": 109.48743,
          "p90_obs": 115.78799,
          "dif_p90": -6.30055999999999
        }
      ],
      "cts_raw": {
        "csi": 0.20659,
        "gss": 0.18361,
        "fbias": 1.39334,
        "pod": 0.40978,
        "far": 0.7059
      }
    },
    "fig_dif": "avaliacao/dif_total.webp",
    "fig_mode": "avaliacao/mode_total.webp",
    "fig_desempenho_total": "avaliacao/desempenho_total.webp"
  },
  "semana": "2026-S50",
  "rodada": "2026-12-11T00:00Z",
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
