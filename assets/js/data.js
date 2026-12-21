/* ============================================================
   Du'Brick Automóveis — dados do site
   ------------------------------------------------------------
   Arquivo gerenciado pelo painel local (admin/servidor.mjs).
   Última gravação pelo painel: 2026-12-19

   Também pode ser editado manualmente. Depois de adicionar, remover
   ou alterar veículos, rode:  node scripts/build.mjs
   (o painel já faz isso automaticamente ao salvar).
   ============================================================ */

globalThis.DUBRICK = {
  "config": {
    "marca": "Du'Brick",
    "nome": "Du'Brick Automóveis",
    "cidade": "Palhoça/SC",
    "whatsapp": "5548996094351",
    "whatsapp2": "5548999690905",
    "telefone": "(48) 99609-4351",
    "telefone2": "(48) 99969-0905",
    "endereco": "Av. Rio Grande, 552 — Rio Grande, Palhoça/SC",
    "cep": "88131-600",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Av.%20Rio%20Grande%2C%20552%20-%20Rio%20Grande%2C%20Palho%C3%A7a%20-%20SC%2C%2088131-600",
    "instagram": "https://www.instagram.com/dubrickautomoveis/",
    "instagramHandle": "@dubrickautomoveis",
    "bancosParceiros": 15,
    "carrosVendidos": "1.000+",
    "financiamento": {
      "entradaPadrao": 0.2,
      "prazos": [
        24,
        36,
        48,
        60
      ],
      "prazoPadrao": 48,
      "taxas": [
        {
          "aPartirDe": 2022,
          "taxaMensal": 0.0159,
          "rotulo": "1,59% a.m."
        },
        {
          "aPartirDe": 2018,
          "taxaMensal": 0.0189,
          "rotulo": "1,89% a.m."
        },
        {
          "aPartirDe": 0,
          "taxaMensal": 0.0219,
          "rotulo": "2,19% a.m."
        }
      ]
    }
  },
  "veiculos": [
    {
      "slug": "honda-hrv-ex-2017",
      "marca": "Honda",
      "modelo": "HR-V",
      "versao": "EX 1.8 Flex Aut.",
      "ano": 2017,
      "km": 100000,
      "preco": 86990,
      "cambio": "Automático",
      "combustivel": "Flex",
      "carroceria": "SUV",
      "cor": "Branca",
      "destaque": true,
      "selo": "Destaque",
      "condicao": null,
      "financiamentoNota": "Financia com pequena entrada ou até sem entrada.",
      "descricao": "Honda HR-V EX 1.8 Flex automático, completo e bem cuidado: bancos de couro, ar-condicionado, direção hidráulica, volante multifuncional, vidros e travas elétricas. Carro acima da média, sem detalhes, pronto para rodar. Aceita troca a ser avaliada.",
      "destaques": [
        "Bancos de couro",
        "Ar-condicionado",
        "Câmbio automático",
        "Volante multifuncional",
        "Financiamento facilitado"
      ],
      "opcionais": [
        "Airbag do motorista",
        "Airbag do passageiro",
        "Ar-condicionado",
        "Ar-quente",
        "Bancos de couro",
        "Direção hidráulica",
        "Para-choque na cor",
        "Porta-copos",
        "Retrovisores elétricos",
        "Travas elétricas",
        "Vidros elétricos",
        "Volante multifuncional"
      ],
      "especificos": [],
      "foto": "assets/img/carros/honda-hrv-ex-2017-1.webp",
      "fotos": [
        "assets/img/carros/honda-hrv-ex-2017-2.webp",
        "assets/img/carros/honda-hrv-ex-2017-3.webp",
        "assets/img/carros/honda-hrv-ex-2017-4.webp",
        "assets/img/carros/honda-hrv-ex-2017-5.webp"
      ]
    },
    {
      "slug": "renault-kwid-zen-2019",
      "marca": "Renault",
      "modelo": "Kwid",
      "versao": "Zen 1.0",
      "ano": 2019,
      "km": 130000,
      "preco": 31900,
      "cambio": "Manual",
      "combustivel": "Flex",
      "carroceria": "Hatch",
      "cor": "Branca",
      "destaque": true,
      "selo": "Oportunidade",
      "condicao": "Repasse — sem garantia da loja",
      "financiamentoNota": "Financia sem entrada.",
      "descricao": "Renault Kwid Zen 1.0 completo, econômico e esperto para o dia a dia — ótimo também para quem trabalha com aplicativo. Pneus novos, motor e suspensão em boa condição. Aceita troca a ser avaliada.",
      "destaques": [
        "Financia sem entrada",
        "Pneus novos",
        "Econômico",
        "Ideal para app",
        "Aceita troca"
      ],
      "opcionais": [
        "Ar-condicionado",
        "Ar-quente",
        "Direção hidráulica",
        "Para-choque na cor",
        "Pneus novos",
        "Som original",
        "Vidros elétricos"
      ],
      "especificos": [],
      "foto": "assets/img/carros/renault-kwid-zen-2019-1.webp",
      "fotos": [
        "assets/img/carros/renault-kwid-zen-2019-2.webp",
        "assets/img/carros/renault-kwid-zen-2019-3.webp",
        "assets/img/carros/renault-kwid-zen-2019-4.webp",
        "assets/img/carros/renault-kwid-zen-2019-5.webp"
      ]
    },
    {
      "slug": "jeep-renegade-longitude-2017",
      "marca": "Jeep",
      "modelo": "Renegade",
      "versao": "Longitude 1.8 Flex 5p Aut.",
      "ano": 2017,
      "km": 120000,
      "preco": 59990,
      "cambio": "Automático",
      "combustivel": "Flex",
      "carroceria": "SUV",
      "cor": "Vermelha",
      "destaque": true,
      "selo": "Top de linha",
      "condicao": "Repasse — com garantia da loja por R$ 67.990",
      "financiamentoNota": "Financia sem entrada.",
      "descricao": "Jeep Renegade Longitude 1.8 Flex automático, top de linha e completo: bancos de couro, central multimídia, ar-condicionado, direção elétrica, freios ABS e airbags. Financia sem entrada e aceita troca a ser avaliada.",
      "destaques": [
        "Bancos de couro",
        "Central multimídia",
        "Direção elétrica",
        "Freios ABS",
        "Financia sem entrada"
      ],
      "opcionais": [
        "Airbag do motorista",
        "Airbag do passageiro",
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Bancos de couro",
        "Central multimídia",
        "Computador de bordo",
        "Controle de som no volante",
        "Desembaçador traseiro",
        "Direção elétrica",
        "Encosto de cabeça traseiro",
        "Faróis com refletores duplos",
        "Freios ABS",
        "Para-choque na cor",
        "Travas elétricas",
        "Vidros elétricos"
      ],
      "especificos": [],
      "foto": "assets/img/carros/jeep-renegade-longitude-2017-1.webp",
      "fotos": [
        "assets/img/carros/jeep-renegade-longitude-2017-2.webp",
        "assets/img/carros/jeep-renegade-longitude-2017-3.webp",
        "assets/img/carros/jeep-renegade-longitude-2017-4.webp",
        "assets/img/carros/jeep-renegade-longitude-2017-5.webp"
      ]
    },
    {
      "slug": "kia-sportage-ex-2015",
      "marca": "Kia",
      "modelo": "Sportage",
      "versao": "EX 2.0 Flex 5p Aut.",
      "ano": 2015,
      "km": 124000,
      "preco": 81990,
      "cambio": "Automático",
      "combustivel": "Flex",
      "carroceria": "SUV",
      "cor": "Preta",
      "destaque": true,
      "selo": "Teto solar",
      "condicao": null,
      "financiamentoNota": null,
      "descricao": "Kia Sportage EX 2.0 Flex automático com teto solar, central multimídia Bluetooth e rodas de liga leve. Carro completo, sem detalhes, acima da média. Pegamos seu usado na troca.",
      "destaques": [
        "Teto solar",
        "Multimídia Bluetooth",
        "Rodas de liga leve",
        "Câmbio automático",
        "Aceita troca"
      ],
      "opcionais": [
        "Airbag do motorista",
        "Airbag do passageiro",
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Computador de bordo",
        "Controle de som no volante",
        "Desembaçador traseiro",
        "Direção hidráulica",
        "Encosto de cabeça traseiro",
        "Faróis com refletores duplos",
        "Freios ABS",
        "Multimídia Bluetooth",
        "Para-choque na cor",
        "Rodas de liga leve",
        "Teto solar"
      ],
      "especificos": [],
      "foto": "assets/img/carros/kia-sportage-ex-2015-1.webp",
      "fotos": [
        "assets/img/carros/kia-sportage-ex-2015-2.webp",
        "assets/img/carros/kia-sportage-ex-2015-3.webp",
        "assets/img/carros/kia-sportage-ex-2015-4.webp",
        "assets/img/carros/kia-sportage-ex-2015-5.webp"
      ]
    },
    {
      "slug": "hyundai-i30-2011",
      "marca": "Hyundai",
      "modelo": "i30",
      "versao": "2.0 16V 145cv 5p Aut.",
      "ano": 2011,
      "km": null,
      "preco": 46990,
      "cambio": "Automático",
      "combustivel": "Flex",
      "carroceria": "Hatch",
      "cor": "Prata",
      "destaque": true,
      "selo": "Bancos de couro",
      "condicao": null,
      "financiamentoNota": "Entrada a partir de R$ 7.990 e parcelas a partir de R$ 1.299.",
      "descricao": "Hyundai i30 2.0 16V automático, 145 cv, com bancos de couro, ar-condicionado, rodas de liga leve e volante multifuncional. Completo e confortável para o dia a dia. Entrada a partir de R$ 7.990 e parcelas a partir de R$ 1.299 — consulte as condições. Aceita troca a ser avaliada.",
      "destaques": [
        "Bancos de couro",
        "Câmbio automático",
        "Rodas de liga leve",
        "Volante multifuncional",
        "Entrada facilitada"
      ],
      "opcionais": [
        "Airbag do motorista",
        "Airbag do passageiro",
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Banco do motorista com regulagem de altura",
        "Banco traseiro bipartido",
        "Banco traseiro rebatível",
        "Bancos de couro",
        "CD player",
        "Computador de bordo",
        "Controle de som no volante",
        "Desembaçador traseiro",
        "Destravamento remoto do porta-malas",
        "Direção hidráulica",
        "Faróis com refletores duplos",
        "Faróis de neblina dianteiros",
        "Freios ABS",
        "Limpador traseiro",
        "Para-choque na cor",
        "Porta-copos",
        "Regulagem de altura dos faróis",
        "Regulagem de volante",
        "Retrovisores elétricos",
        "Rodas de liga leve",
        "Trava central das portas",
        "Travas elétricas",
        "Vidros elétricos",
        "Volante multifuncional"
      ],
      "especificos": [
        [
          "Potência",
          "145 cv"
        ],
        [
          "Portas",
          "5"
        ]
      ],
      "foto": "assets/img/carros/hyundai-i30-2011-1.webp",
      "fotos": [
        "assets/img/carros/hyundai-i30-2011-2.webp",
        "assets/img/carros/hyundai-i30-2011-3.webp",
        "assets/img/carros/hyundai-i30-2011-4.webp",
        "assets/img/carros/hyundai-i30-2011-5.webp"
      ]
    },
    {
      "slug": "fiat-doblo-essence-2015",
      "marca": "Fiat",
      "modelo": "Doblò",
      "versao": "Essence 1.8 Flex 7 lugares",
      "ano": 2015,
      "km": 115000,
      "preco": 56990,
      "cambio": "Manual",
      "combustivel": "Flex",
      "carroceria": "Minivan",
      "cor": "Prata",
      "destaque": false,
      "selo": "7 lugares",
      "condicao": "Com garantia da loja",
      "financiamentoNota": "Entrada a partir de R$ 9.999 e parcelas a partir de R$ 1.499.",
      "descricao": "Fiat Doblò Essence 1.8 Flex, 7 lugares, manual. Espaçosa e completa: ar-condicionado, direção hidráulica, freios ABS, airbags, farol de milha e pneus novos. Entrada a partir de R$ 9.999 e parcelas a partir de R$ 1.499 — consulte as condições. Aceita troca a ser avaliada.",
      "destaques": [
        "7 lugares",
        "Ar-condicionado",
        "Pneus novos",
        "Freios ABS",
        "Com garantia"
      ],
      "opcionais": [
        "Airbag do motorista",
        "Airbag do passageiro",
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Computador de bordo",
        "Direção hidráulica",
        "Encosto de cabeça traseiro",
        "Farol de milha",
        "Faróis com refletores duplos",
        "Freios ABS",
        "Pneus novos",
        "Vidros elétricos"
      ],
      "especificos": [
        [
          "Lugares",
          "7"
        ]
      ],
      "foto": "assets/img/carros/fiat-doblo-essence-2015-1.webp",
      "fotos": [
        "assets/img/carros/fiat-doblo-essence-2015-2.webp",
        "assets/img/carros/fiat-doblo-essence-2015-3.webp",
        "assets/img/carros/fiat-doblo-essence-2015-4.webp",
        "assets/img/carros/fiat-doblo-essence-2015-5.webp"
      ]
    },
    {
      "slug": "nissan-xterra-se-2006",
      "marca": "Nissan",
      "modelo": "Xterra",
      "versao": "SE 2.8 TB Intercooler Diesel 4x4",
      "ano": 2006,
      "km": null,
      "preco": 76990,
      "cambio": "Manual",
      "combustivel": "Diesel",
      "carroceria": "SUV",
      "cor": "Preta",
      "destaque": true,
      "selo": "4x4 Diesel",
      "condicao": null,
      "financiamentoNota": "Possibilidade de financiamento — consulte.",
      "descricao": "Nissan Xterra SE 2.8 turbodiesel intercooler 4x4, manual. Valente para qualquer terreno: ar-condicionado, ar-quente, direção hidráulica, rodas de liga leve, vidros e travas elétricas. Pneus novos e possibilidade de financiamento. Aceita troca a ser avaliada.",
      "destaques": [
        "4x4 com reduzida",
        "Motor 2.8 turbodiesel",
        "Pneus novos",
        "Rodas de liga leve",
        "Possibilidade de financiamento"
      ],
      "opcionais": [
        "Ar-condicionado",
        "Ar-quente",
        "Direção hidráulica",
        "Encosto de cabeça traseiro",
        "Faróis com refletores duplos",
        "Retrovisores elétricos",
        "Rodas de liga leve",
        "Travas elétricas",
        "Vidros elétricos"
      ],
      "especificos": [
        [
          "Tração",
          "4x4"
        ]
      ],
      "foto": "assets/img/carros/nissan-xterra-se-2006-1.webp",
      "fotos": [
        "assets/img/carros/nissan-xterra-se-2006-2.webp",
        "assets/img/carros/nissan-xterra-se-2006-3.webp",
        "assets/img/carros/nissan-xterra-se-2006-4.webp",
        "assets/img/carros/nissan-xterra-se-2006-5.webp"
      ]
    },
    {
      "slug": "fiat-strada-working-2014",
      "marca": "Fiat",
      "modelo": "Strada",
      "versao": "Working 1.4 CS",
      "ano": 2014,
      "km": 160000,
      "preco": 44990,
      "cambio": "Manual",
      "combustivel": "Flex",
      "carroceria": "Picape",
      "cor": "Branca",
      "destaque": false,
      "selo": "De trabalho",
      "condicao": "Repasse — com garantia da loja por R$ 47.990",
      "financiamentoNota": null,
      "descricao": "Fiat Strada Working 1.4 CS, cabine simples, manual. Ar-condicionado, direção hidráulica, freios ABS e pneus novos — boa de trabalho e de estrada. Aceita troca a ser avaliada.",
      "destaques": [
        "Ar-condicionado",
        "Freios ABS",
        "Pneus novos",
        "Picape de trabalho",
        "Aceita troca"
      ],
      "opcionais": [
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Direção hidráulica",
        "Freios ABS",
        "Pneus novos",
        "Trava elétrica"
      ],
      "especificos": [
        [
          "Cabine",
          "Simples"
        ]
      ],
      "foto": "assets/img/carros/fiat-strada-working-2014-1.webp",
      "fotos": [
        "assets/img/carros/fiat-strada-working-2014-2.webp",
        "assets/img/carros/fiat-strada-working-2014-3.webp",
        "assets/img/carros/fiat-strada-working-2014-4.webp",
        "assets/img/carros/fiat-strada-working-2014-5.webp"
      ]
    },
    {
      "slug": "chevrolet-montana-conquest-2009",
      "marca": "Chevrolet",
      "modelo": "Montana",
      "versao": "Conquest 1.4",
      "ano": 2009,
      "km": null,
      "preco": 29990,
      "cambio": "Manual",
      "combustivel": "Flex",
      "carroceria": "Picape",
      "cor": "Branca",
      "destaque": false,
      "selo": "Entrada facilitada",
      "condicao": "Repasse — com garantia da loja por R$ 32.990",
      "financiamentoNota": "Entrada a partir de R$ 1.999 e parcelas a partir de R$ 899.",
      "descricao": "Chevrolet Montana Conquest 1.4, picape de trabalho com ar-condicionado, direção hidráulica, IPVA pago e kit GNV. Financiamento com entrada a partir de R$ 1.999 e parcelas a partir de R$ 899 — consulte as condições. Aceita troca a ser avaliada.",
      "destaques": [
        "Kit GNV",
        "IPVA pago",
        "Ar-condicionado",
        "Entrada facilitada",
        "Aceita troca"
      ],
      "opcionais": [
        "Alarme",
        "Ar-condicionado",
        "Ar-quente",
        "Direção hidráulica",
        "IPVA pago",
        "Kit GNV",
        "Para-choque na cor"
      ],
      "especificos": [],
      "foto": "assets/img/carros/chevrolet-montana-conquest-2009-1.webp",
      "fotos": [
        "assets/img/carros/chevrolet-montana-conquest-2009-2.webp",
        "assets/img/carros/chevrolet-montana-conquest-2009-3.webp",
        "assets/img/carros/chevrolet-montana-conquest-2009-4.webp",
        "assets/img/carros/chevrolet-montana-conquest-2009-5.webp"
      ]
    }
  ]
};
