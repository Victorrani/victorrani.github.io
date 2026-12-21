// Gerado pelo 6.publicar_site.py: não edite aqui, edite o texto.md da semana
window.AVALIACAO = {
  "estatisticas": {
    "semana": "2026-S51",
    "regiao": "domínio inteiro (60°W–35°W, 38°S–13°S)",
    "modelo": "MONAN",
    "grade": "0,1° (regrid conservativo do que for mais fino)",
    "fonte_obs": "IMERG",
    "pontos": 62250,
    "total": {
      "bias": -0.2270545576486062,
      "rmse": 21.756489981834182,
      "media_prev": 16.8979604675623,
      "media_obs": 17.125015258789062,
      "percentis": [
        {
          "p": 50,
          "prev": 7.072223381524673,
          "obs": 6.964999437332153
        },
        {
          "p": 75,
          "prev": 21.169172591933826,
          "obs": 21.079999446868896
        },
        {
          "p": 90,
          "prev": 45.878364715048654,
          "obs": 49.37549629211425
        },
        {
          "p": 95,
          "prev": 66.22631457494715,
          "obs": 74.93374900817861
        },
        {
          "p": 99,
          "prev": 126.33124381107095,
          "obs": 120.5150955963135
        }
      ]
    },
    "contingencia_6h": [
      {
        "limiar": 1,
        "acertos": 54971,
        "alarmes": 67258,
        "perdas": 59411,
        "negativos": 565360,
        "eventos_obs": 114382,
        "csi": 0.3026370843426558,
        "fbias": 1.0686034515920337,
        "gss": 0.22252741613348237,
        "pod": 0.48059135178612017,
        "far": 0.5502622127318394,
        "pouco_confiavel": false
      },
      {
        "limiar": 5,
        "acertos": 19397,
        "alarmes": 30490,
        "perdas": 32181,
        "negativos": 664932,
        "eventos_obs": 51578,
        "csi": 0.23635278062094847,
        "fbias": 0.9672147039435418,
        "gss": 0.20289694289052984,
        "pod": 0.3760711931443639,
        "far": 0.611181269669453,
        "pouco_confiavel": false
      },
      {
        "limiar": 10,
        "acertos": 10251,
        "alarmes": 16751,
        "perdas": 19107,
        "negativos": 700891,
        "eventos_obs": 29358,
        "csi": 0.22232102192630507,
        "fbias": 0.9197493017235506,
        "gss": 0.20400088658082957,
        "pod": 0.34917228694052727,
        "far": 0.6203614547070587,
        "pouco_confiavel": false
      },
      {
        "limiar": 20,
        "acertos": 4459,
        "alarmes": 7640,
        "perdas": 9196,
        "negativos": 725705,
        "eventos_obs": 13655,
        "csi": 0.20939187602723644,
        "fbias": 0.8860490662760894,
        "gss": 0.20109454684059702,
        "pod": 0.3265470523617722,
        "far": 0.6314571452186131,
        "pouco_confiavel": false
      }
    ],
    "contingencia_total": [
      {
        "limiar": 10,
        "acertos": 18171,
        "alarmes": 7998,
        "perdas": 8117,
        "negativos": 27964,
        "eventos_obs": 26288,
        "csi": 0.5299830834743043,
        "fbias": 0.9954732197200243,
        "gss": 0.3064314189397922,
        "pod": 0.6912279367011565,
        "far": 0.3056287974320761,
        "pouco_confiavel": false
      },
      {
        "limiar": 25,
        "acertos": 7486,
        "alarmes": 5813,
        "perdas": 5888,
        "negativos": 43063,
        "eventos_obs": 13374,
        "csi": 0.39016000416948976,
        "fbias": 0.9943921040825482,
        "gss": 0.28345714887189094,
        "pod": 0.5597427845072529,
        "far": 0.4371005338747274,
        "pouco_confiavel": false
      },
      {
        "limiar": 50,
        "acertos": 3061,
        "alarmes": 2344,
        "perdas": 3030,
        "negativos": 53815,
        "eventos_obs": 6091,
        "csi": 0.3628927089508002,
        "fbias": 0.8873748153012642,
        "gss": 0.32027468598199765,
        "pod": 0.5025447381382367,
        "far": 0.43367252543940793,
        "pouco_confiavel": false
      },
      {
        "limiar": 75,
        "acertos": 1199,
        "alarmes": 1179,
        "perdas": 1904,
        "negativos": 57968,
        "eventos_obs": 3103,
        "csi": 0.28000934142923867,
        "fbias": 0.7663551401869159,
        "gss": 0.25951063612223385,
        "pod": 0.38640025781501774,
        "far": 0.49579478553406225,
        "pouco_confiavel": false
      },
      {
        "limiar": 100,
        "acertos": 461,
        "alarmes": 794,
        "perdas": 957,
        "negativos": 60038,
        "eventos_obs": 1418,
        "csi": 0.20840867992766726,
        "fbias": 0.885049365303244,
        "gss": 0.1980442387770632,
        "pod": 0.3251057827926657,
        "far": 0.6326693227091633,
        "pouco_confiavel": false
      }
    ],
    "mode_total": {
      "limiar": 75,
      "raio_pontos": 6,
      "raio_km": 66.6,
      "n_prev": 5,
      "n_obs": 3,
      "pares": [
        {
          "par": "F001_O001",
          "interesse": 0.98413,
          "distancia_km": 83.75061,
          "direcao": "S",
          "razao_area": 0.84175,
          "angulo": 40.16811,
          "area_prev_km2": 197259.21,
          "area_obs_km2": 234345.42,
          "p90_prev": 163.82327,
          "p90_obs": 136.90101,
          "dif_p90": 26.922259999999994
        },
        {
          "par": "F002_O003",
          "interesse": 0.98216,
          "distancia_km": 31.093986,
          "direcao": "SO",
          "razao_area": 0.66949,
          "angulo": 10.38489,
          "area_prev_km2": 48667.95,
          "area_obs_km2": 72693.9,
          "p90_prev": 141.20917,
          "p90_obs": 141.905,
          "dif_p90": -0.6958300000000008
        },
        {
          "par": "F003_O002",
          "interesse": 0.63822,
          "distancia_km": 241.74601199999998,
          "direcao": "SE",
          "razao_area": 0.2924,
          "angulo": 1.69709,
          "area_prev_km2": 12321.0,
          "area_obs_km2": 42137.82,
          "p90_prev": 196.98961,
          "p90_obs": 117.468,
          "dif_p90": 79.52161
        },
        {
          "par": "F004_O002",
          "interesse": 0.52704,
          "distancia_km": 163.871964,
          "direcao": "S",
          "razao_area": 0.040936,
          "angulo": 83.21145,
          "area_prev_km2": 1724.94,
          "area_obs_km2": 42137.82,
          "p90_prev": 167.85002,
          "p90_obs": 117.468,
          "dif_p90": 50.38202
        }
      ],
      "cts_raw": {
        "csi": 0.28001,
        "gss": 0.25951,
        "fbias": 0.76636,
        "pod": 0.3864,
        "far": 0.49579
      }
    },
    "fig_dif": "avaliacao/dif_total.webp",
    "fig_mode": "avaliacao/mode_total.webp",
    "fig_desempenho_total": "avaliacao/desempenho_total.webp"
  },
  "semana": "2026-S51",
  "rodada": "2026-12-18T00:00Z",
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
