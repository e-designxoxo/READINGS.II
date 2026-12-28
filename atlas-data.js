/* Curated thematic study connections, not bibliographic citations. */
const ATLAS_TOPICS = {
  "Classical economics": {
    "ids": [
      "E01",
      "E02",
      "E04",
      "E05",
      "E06",
      "E07",
      "E09",
      "E12",
      "E40",
      "E41",
      "E42"
    ],
    "aliases": "économie classique"
  },
  "Markets & prices": {
    "ids": [
      "E01",
      "E03",
      "E04",
      "E05",
      "E09",
      "E12",
      "E36",
      "E37",
      "E39"
    ],
    "aliases": "marchés prix"
  },
  "Comparative advantage": {
    "ids": [
      "E06",
      "E34",
      "E38",
      "E66",
      "E85",
      "E86"
    ],
    "aliases": "avantage comparatif"
  },
  "Free trade & protectionism": {
    "ids": [
      "E04",
      "E06",
      "E08",
      "E26",
      "E29",
      "E34",
      "E38",
      "E65",
      "E66",
      "E67",
      "E70",
      "E72",
      "E85",
      "E86",
      "E95",
      "E96"
    ],
    "aliases": "libre échange protectionnisme commerce international"
  },
  "Globalisation": {
    "ids": [
      "E08",
      "E26",
      "E29",
      "E34",
      "E38",
      "E65",
      "E85",
      "E86",
      "E87",
      "E92",
      "E95",
      "E96"
    ],
    "aliases": "mondialisation globalisation"
  },
  "Market access & non-discrimination": {
    "ids": [
      "E34",
      "E38",
      "E66",
      "E67",
      "E68",
      "E70",
      "E71",
      "E86",
      "E96"
    ],
    "aliases": "accès aux marchés nation la plus favorisée NPF MFN traitement national"
  },
  "Public policy": {
    "ids": [
      "E13",
      "E17",
      "E18",
      "E21",
      "E25",
      "E35",
      "E70",
      "E71",
      "E72"
    ],
    "aliases": "politique publique"
  },
  "Money & banking": {
    "ids": [
      "E11",
      "E13",
      "E19",
      "E20",
      "E22",
      "E27",
      "E35",
      "E76",
      "E87"
    ],
    "aliases": "monnaie banque crédits liquidité"
  },
  "Financial crises": {
    "ids": [
      "E11",
      "E19",
      "E20",
      "E22",
      "E26",
      "E27",
      "E35"
    ],
    "aliases": "crises financières"
  },
  "Public finance & taxation": {
    "ids": [
      "E06",
      "E17",
      "E21",
      "E30",
      "E31",
      "E33"
    ],
    "aliases": "finances publiques fiscalité impôt"
  },
  "Capital & inequality": {
    "ids": [
      "E10",
      "E21",
      "E25",
      "E27",
      "E30",
      "E31",
      "E32",
      "E33"
    ],
    "aliases": "capital inégalités"
  },
  "Property & institutions": {
    "ids": [
      "E04",
      "E10",
      "E16",
      "E23",
      "E24",
      "E28",
      "E30",
      "E32",
      "E37",
      "E68",
      "E87",
      "E98"
    ],
    "aliases": "propriété institutions"
  },
  "Rights & liberties": {
    "ids": [
      "E03",
      "E09",
      "E15",
      "E18",
      "E25",
      "E43",
      "E44",
      "E45",
      "E46",
      "E47",
      "E48",
      "E58",
      "E59",
      "E60",
      "E61",
      "E88",
      "E90",
      "E91",
      "E98"
    ],
    "aliases": "droits libertés"
  },
  "Political ideologies": {
    "ids": [
      "E14",
      "E15",
      "E16",
      "E18",
      "E43",
      "E44",
      "E45",
      "E46",
      "E47",
      "E98"
    ],
    "aliases": "idéologies politiques"
  },
  "Development & growth": {
    "ids": [
      "E08",
      "E23",
      "E24",
      "E25",
      "E26",
      "E28",
      "E35",
      "E39"
    ],
    "aliases": "développement croissance"
  },
  "Sovereignty & jurisdiction": {
    "ids": [
      "E46",
      "E47",
      "E48",
      "E49",
      "E51",
      "E52",
      "E54",
      "E55",
      "E56",
      "E57",
      "E61",
      "E64",
      "E78",
      "E82",
      "E88",
      "E90",
      "E91",
      "E93",
      "E97",
      "E98"
    ],
    "aliases": "souveraineté compétence juridiction"
  },
  "Sources of international law": {
    "ids": [
      "E48",
      "E49",
      "E50",
      "E53",
      "E55",
      "E58",
      "E65",
      "E88",
      "E90",
      "E91",
      "E97"
    ],
    "aliases": "sources du droit international"
  },
  "Treaty interpretation": {
    "ids": [
      "E49",
      "E50",
      "E65",
      "E69",
      "E73",
      "E77",
      "E78",
      "E88",
      "E90",
      "E91",
      "E97"
    ],
    "aliases": "interprétation des traités"
  },
  "State responsibility": {
    "ids": [
      "E48",
      "E49",
      "E53",
      "E57",
      "E62",
      "E63",
      "E88",
      "E90",
      "E91"
    ],
    "aliases": "responsabilité de l’État"
  },
  "Diplomatic relations": {
    "ids": [
      "E48",
      "E51",
      "E52",
      "E55",
      "E88",
      "E90",
      "E91"
    ],
    "aliases": "relations diplomatiques"
  },
  "International spaces": {
    "ids": [
      "E54",
      "E56",
      "E57",
      "E88",
      "E90",
      "E91"
    ],
    "aliases": "espaces internationaux droit de la mer"
  },
  "Human rights": {
    "ids": [
      "E25",
      "E58",
      "E59",
      "E60",
      "E61",
      "E88",
      "E90",
      "E91"
    ],
    "aliases": "droits humains droits de l’homme"
  },
  "Humanitarian law & international justice": {
    "ids": [
      "E62",
      "E63",
      "E64",
      "E88",
      "E90",
      "E91"
    ],
    "aliases": "droit humanitaire justice internationale"
  },
  "WTO dispute settlement": {
    "ids": [
      "E65",
      "E66",
      "E67",
      "E69",
      "E85",
      "E86",
      "E96"
    ],
    "aliases": "OMC règlement des différends"
  },
  "International sales & contracts": {
    "ids": [
      "E73",
      "E74",
      "E75",
      "E76",
      "E80",
      "E87",
      "E92"
    ],
    "aliases": "vente internationale contrat CVIM"
  },
  "International payments": {
    "ids": [
      "E27",
      "E75",
      "E76",
      "E87",
      "E92"
    ],
    "aliases": "paiements internationaux crédit documentaire"
  },
  "Arbitration & investment": {
    "ids": [
      "E77",
      "E78",
      "E79",
      "E87",
      "E89",
      "E92",
      "E94"
    ],
    "aliases": "arbitrage investissement"
  },
  "Recognition & enforcement": {
    "ids": [
      "E77",
      "E78",
      "E79",
      "E82",
      "E83",
      "E84",
      "E89",
      "E93",
      "E94"
    ],
    "aliases": "reconnaissance exécution"
  },
  "Conflict of laws": {
    "ids": [
      "E73",
      "E74",
      "E80",
      "E81",
      "E82",
      "E83",
      "E84",
      "E87",
      "E92",
      "E93"
    ],
    "aliases": "conflits de lois droit international privé"
  },
  "Intellectual property": {
    "ids": [
      "E32",
      "E68",
      "E85",
      "E86",
      "E96"
    ],
    "aliases": "propriété intellectuelle ADPIC"
  },
  "International legal research": {
    "ids": [
      "E85",
      "E86",
      "E88",
      "E90",
      "E91",
      "E95",
      "E96",
      "E97"
    ],
    "aliases": "recherche juridique juridique"
  },
  "Contractual autonomy": {
    "ids": [
      "E37",
      "E73",
      "E74",
      "E77",
      "E79",
      "E80",
      "E83",
      "E87",
      "E89",
      "E92",
      "E93",
      "E94"
    ],
    "aliases": "autonomie contractuelle liberté contractuelle"
  },
  "Legitimacy & political authority": {
    "ids": [
      "E43",
      "E45",
      "E46",
      "E47",
      "E48",
      "E98"
    ],
    "aliases": "légitimité autorité politique volonté générale contrat social souveraineté consentement"
  },
  "Power & political strategy": {
    "ids": [
      "E46",
      "E47",
      "E98",
      "E99"
    ],
    "aliases": "pouvoir stratégie politique influence rhétorique éthique power strategy manipulation comparaison critique"
  }
};
