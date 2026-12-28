/**
 * Données éditoriales — sélection du 16 décembre 2026.
 * Les identifiants E/A et le contenu du projet d’origine sont conservés.
 * Un objet par entrée : les champs nommés remplacent les indices de tableaux.
 * Ne jamais modifier les identifiants E : ils servent aux sauvegardes.
 */
"use strict";

const READING_DATA = {
  "domains": {
    "F": {
      "label": "Fondements",
      "color": "var(--d-F)"
    },
    "G": {
      "label": "Guides Smith",
      "color": "var(--d-G)"
    },
    "C": {
      "label": "Commerce international",
      "color": "var(--d-C)"
    },
    "M": {
      "label": "Macro et action publique",
      "color": "var(--d-M)"
    },
    "I": {
      "label": "Institutions et développement",
      "color": "var(--d-I)"
    },
    "X": {
      "label": "Finance et crises",
      "color": "var(--d-X)"
    },
    "K": {
      "label": "Capital et fiscalité",
      "color": "var(--d-K)"
    },
    "T": {
      "label": "Manuels et méthodes",
      "color": "var(--d-T)"
    },
    "P": {
      "label": "Théorie et idéologies politiques",
      "color": "#53647f"
    }
  },
  "priorities": {
    "1": {
      "label": "Fondamental",
      "color": "var(--p1)"
    },
    "2": {
      "label": "Approfondissement",
      "color": "var(--p2)"
    },
    "3": {
      "label": "Référence",
      "color": "var(--p3)"
    }
  },
  "books": [
    {
      "id": "E01",
      "domain": "F",
      "priority": 1,
      "author": "Quesnay",
      "title": "Tableau économique",
      "reading": "Analyse du Tableau (1766)"
    },
    {
      "id": "E02",
      "domain": "F",
      "priority": 1,
      "author": "Hume",
      "title": "Discours politiques",
      "reading": "Of Money ; Balance of Trade ; Jealousy of Trade"
    },
    {
      "id": "E03",
      "domain": "F",
      "priority": 1,
      "author": "Smith",
      "title": "Théorie des sentiments moraux",
      "reading": "Parties I à III"
    },
    {
      "id": "E04",
      "domain": "F",
      "priority": 1,
      "author": "Smith",
      "title": "Richesse des nations",
      "reading": "Livres I, II, IV, V — division du travail, monnaie et capital, commerce, finances publiques. Édition Cannan : vol. I (livres I–III et IV, ch. I–III), vol. II (IV, ch. IV–IX et V). Édition intégrale ElecBook : livres I–V."
    },
    {
      "id": "E05",
      "domain": "F",
      "priority": 2,
      "author": "Say",
      "title": "Traité d’économie politique",
      "reading": "Livres I et II"
    },
    {
      "id": "E07",
      "domain": "F",
      "priority": 2,
      "author": "Malthus",
      "title": "Principes d’économie politique",
      "reading": "Accumulation et causes de la richesse"
    },
    {
      "id": "E09",
      "domain": "F",
      "priority": 2,
      "author": "Mill",
      "title": "Principes d’économie politique",
      "reading": "Livres II, III, IV"
    },
    {
      "id": "E12",
      "domain": "F",
      "priority": 2,
      "author": "Walras",
      "title": "Éléments d’économie politique pure",
      "reading": "Échange et production ; texte non vérifié, notice BnF"
    },
    {
      "id": "E42",
      "domain": "G",
      "priority": 3,
      "author": "Joyce",
      "title": "Abrégé de La Richesse des nations",
      "reading": "Index de lecture seulement"
    },
    {
      "id": "E40",
      "domain": "G",
      "priority": 2,
      "author": "Berry, Paganelli, Smith",
      "title": "Oxford Handbook of Adam Smith",
      "reading": "Chapitres sur philosophie morale, économie politique, jurisprudence"
    },
    {
      "id": "E41",
      "domain": "G",
      "priority": 2,
      "author": "Evensky",
      "title": "Reader’s Guide, Wealth of Nations",
      "reading": "Introduction, puis l’ordre des livres"
    },
    {
      "id": "E06",
      "domain": "C",
      "priority": 1,
      "author": "Ricardo",
      "title": "Principes de l’économie politique et de l’impôt",
      "reading": "Ch. 1, 2, 7"
    },
    {
      "id": "E08",
      "domain": "C",
      "priority": 1,
      "author": "List",
      "title": "Système national d’économie politique",
      "reading": "Livre II, forces productives"
    },
    {
      "id": "E26",
      "domain": "C",
      "priority": 2,
      "author": "Stiglitz",
      "title": "La Grande Désillusion",
      "reading": "Ch. 1 à 4 et conclusion"
    },
    {
      "id": "E29",
      "domain": "C",
      "priority": 1,
      "author": "Rodrik",
      "title": "Le paradoxe de la mondialisation",
      "reading": "Trilemme et mondialisation maîtrisée"
    },
    {
      "id": "E13",
      "domain": "M",
      "priority": 1,
      "author": "Keynes",
      "title": "Théorie générale",
      "reading": "Ch. 2, 3, 10, 12, 13, 24"
    },
    {
      "id": "E17",
      "domain": "M",
      "priority": 1,
      "author": "Musgrave",
      "title": "Théorie des finances publiques",
      "reading": "Les trois branches"
    },
    {
      "id": "E18",
      "domain": "M",
      "priority": 1,
      "author": "Friedman",
      "title": "Capitalisme et liberté",
      "reading": "Ch. I, II, III, XII"
    },
    {
      "id": "E19",
      "domain": "M",
      "priority": 2,
      "author": "Friedman, Schwartz",
      "title": "Monetary History of the US",
      "reading": "Ch. 7, The Great Contraction"
    },
    {
      "id": "E21",
      "domain": "M",
      "priority": 3,
      "author": "Atkinson, Stiglitz",
      "title": "Lectures on Public Economics",
      "reading": "Fiscalité directe et indirecte"
    },
    {
      "id": "E14",
      "domain": "I",
      "priority": 1,
      "author": "Schumpeter",
      "title": "Capitalisme, socialisme et démocratie",
      "reading": "Partie II, ch. VII–VIII"
    },
    {
      "id": "E15",
      "domain": "I",
      "priority": 1,
      "author": "Hayek",
      "title": "La Route de la servitude",
      "reading": "Avec The Use of Knowledge (1945)"
    },
    {
      "id": "E16",
      "domain": "I",
      "priority": 1,
      "author": "Polanyi",
      "title": "La Grande Transformation",
      "reading": "Ch. 6 et 11 à 18"
    },
    {
      "id": "E23",
      "domain": "I",
      "priority": 1,
      "author": "North",
      "title": "Institutions et performance économique",
      "reading": "Ch. 1, 5, 9 à 12"
    },
    {
      "id": "E24",
      "domain": "I",
      "priority": 1,
      "author": "Ostrom",
      "title": "Gouvernance des biens communs",
      "reading": "Ch. 1, 3, 5, principes de conception"
    },
    {
      "id": "E25",
      "domain": "I",
      "priority": 1,
      "author": "Sen",
      "title": "Un nouveau modèle économique",
      "reading": "Introduction, ch. 1–3, 6"
    },
    {
      "id": "E28",
      "domain": "I",
      "priority": 3,
      "author": "Acemoglu",
      "title": "Modern Economic Growth",
      "reading": "Solow, technologie, institutions"
    },
    {
      "id": "E11",
      "domain": "X",
      "priority": 1,
      "author": "Bagehot",
      "title": "Lombard Street",
      "reading": "Ch. II, IV, VII"
    },
    {
      "id": "E20",
      "domain": "X",
      "priority": 1,
      "author": "Kindleberger, Aliber, McCauley",
      "title": "Manias, Panics, and Crashes",
      "reading": "Premiers chapitres ; contagion et liquidité"
    },
    {
      "id": "E22",
      "domain": "X",
      "priority": 1,
      "author": "Minsky",
      "title": "Stabiliser une économie instable",
      "reading": "Avec le WP 74 (1992)"
    },
    {
      "id": "E27",
      "domain": "X",
      "priority": 3,
      "author": "Tirole",
      "title": "Theory of Corporate Finance",
      "reading": "Introduction, financement externe, gouvernance"
    },
    {
      "id": "E10",
      "domain": "K",
      "priority": 1,
      "author": "Marx",
      "title": "Le Capital, livre I",
      "reading": "Ch. 1, 4 à 9, accumulation primitive"
    },
    {
      "id": "E30",
      "domain": "K",
      "priority": 1,
      "author": "Piketty",
      "title": "Le Capital au XXIe siècle",
      "reading": "Introduction, parties II à IV"
    },
    {
      "id": "E31",
      "domain": "K",
      "priority": 1,
      "author": "Zucman",
      "title": "La Richesse cachée des nations",
      "reading": "Ch. 1, méthodologie, propositions"
    },
    {
      "id": "E32",
      "domain": "K",
      "priority": 1,
      "author": "Pistor",
      "title": "Le Code du capital",
      "reading": "Ch. 1 à 4, dette et droit global"
    },
    {
      "id": "E33",
      "domain": "K",
      "priority": 2,
      "author": "Saez, Zucman",
      "title": "Le Triomphe de l’injustice",
      "reading": "Ch. 6, à confronter aux critiques"
    },
    {
      "id": "E34",
      "domain": "T",
      "priority": 1,
      "author": "Krugman, Obstfeld, Melitz",
      "title": "Économie internationale",
      "reading": "Ch. 3 à 10, finance internationale"
    },
    {
      "id": "E37",
      "domain": "T",
      "priority": 1,
      "author": "Cooter, Ulen",
      "title": "Law and Economics",
      "reading": "Contrats, propriété, responsabilité"
    },
    {
      "id": "E35",
      "domain": "T",
      "priority": 1,
      "author": "Blanchard",
      "title": "Macroéconomie",
      "reading": "Court et moyen terme, politiques"
    },
    {
      "id": "E38",
      "domain": "T",
      "priority": 1,
      "author": "OMC, CNUCED",
      "title": "Guide d’analyse des politiques commerciales",
      "reading": "Indicateurs et gravité"
    },
    {
      "id": "E39",
      "domain": "T",
      "priority": 1,
      "author": "CORE Econ",
      "title": "The Economy 2.0",
      "reading": "Institutions, marchés, chômage, macro"
    },
    {
      "id": "E36",
      "domain": "T",
      "priority": 3,
      "author": "Varian, Melitz",
      "title": "Intermediate Microeconomics",
      "reading": "Choix, firme, monopole, externalités"
    },
    {
      "id": "E43",
      "domain": "P",
      "priority": 1,
      "author": "Heywood",
      "title": "Political Ideologies: An Introduction",
      "reading": "7e éd. (2021). Chap. 1, puis chaque famille doctrinale ; comparer valeurs, variantes internes et institutions."
    },
    {
      "id": "E44",
      "domain": "P",
      "priority": 1,
      "author": "Freeden",
      "title": "Ideology: A Very Short Introduction",
      "reading": "2e éd. (2026). Introduction, définition de l’idéologie, familles et formes contemporaines ; distinguer idéologie et doctrine."
    },
    {
      "id": "E45",
      "domain": "P",
      "priority": 1,
      "author": "Freeden",
      "title": "Ideologies and Political Theory: A Conceptual Approach",
      "reading": "1996 ; édition OUP 1998. Étudier la morphologie conceptuelle, les concepts centraux, adjacents et périphériques, puis comparer deux familles."
    },
    {
      "id": "E46",
      "domain": "P",
      "priority": 2,
      "author": "Skinner",
      "title": "The Foundations of Modern Political Thought — Vol. I: The Renaissance",
      "reading": "1978. Contextualiser les textes de la Renaissance ; relier vocabulaire, institutions et interventions politiques."
    },
    {
      "id": "E47",
      "domain": "P",
      "priority": 2,
      "author": "Skinner",
      "title": "The Foundations of Modern Political Thought — Vol. II: The Age of Reformation",
      "reading": "1978. Étudier les controverses sur la résistance, l’autorité politique et la Réforme ; comparer les contextes confessionnels."
    }
  ],
  "weeks": [
    {
      "title": "Semaine 1",
      "color": "var(--d-F)",
      "text": "Étapes 1 à 3 : Smith, circuit et répartition, commerce et protection. Ricardo, List, Smith en priorité."
    },
    {
      "title": "Semaine 2",
      "color": "var(--d-M)",
      "text": "Étapes 4 à 6 : diagnostic conjoncturel, État fiscal, marchés et institutions. Keynes, Friedman, Hayek, Coase."
    },
    {
      "title": "Semaine 3",
      "color": "var(--d-X)",
      "text": "Étapes 7 à 9 : mécanique des crises, capital et fiscalité internationale, développement. Bagehot, Minsky, Zucman, Pistor."
    },
    {
      "title": "Semaine 4",
      "color": "var(--d-K)",
      "text": "Étapes 10 à 12 : contrat, méthodes d’expertise, synthèse. Oral de 10 minutes : défendre puis réfuter sa recommandation."
    }
  ],
  "tips": [
    {
      "color": "var(--d-C)",
      "title": "Lire avec une question",
      "text": "Chaque fiche suit sept temps : problème, thèse, mécanisme, hypothèses, données, objection solide, conclusion conditionnelle. Citez passages et pages."
    },
    {
      "color": "var(--d-F)",
      "title": "Contre-lectures en duo",
      "text": "Ricardo et List, Keynes et Friedman, Bagehot et Minsky, Marx, Piketty et Pistor. Une thèse se comprend mieux face à sa meilleure objection."
    },
    {
      "color": "var(--d-I)",
      "title": "Droit : qualifier avant d’argumenter",
      "text": "Identifiez la source (traité, règlement, droit souple), son champ, sa version consolidée et le forum. Séparez loi applicable et compétence."
    },
    {
      "color": "var(--d-X)",
      "title": "Finance : redessinez le bilan",
      "text": "Pour une crise ou un LBO, reconstituez un bilan simplifié et testez une hausse de taux. Distinguez liquidité et solvabilité."
    },
    {
      "color": "var(--d-M)",
      "title": "Géopolitique : datez tout",
      "text": "Une prévision n’est pas un résultat : la prévision de l’OMC pour 2026, publiée en 2025, se compare au bilan d’octobre 2026."
    },
    {
      "color": "var(--d-K)",
      "title": "Rappel actif",
      "text": "Le classeur appelle « maîtrisé » ce que vous restituez sans notes : un mécanisme et la réponse à une objection."
    },
    {
      "color": "var(--d-G)",
      "title": "Rythme",
      "text": "Priorité 1 d’abord, passages ciblés. Blocs de 50 minutes, relecture à J+1, J+7, J+21 (suggestion pédagogique courante, à ajuster)."
    },
    {
      "color": "var(--d-T)",
      "title": "Lexique bilingue",
      "text": "Tenez un glossaire FR/EN (avantage comparatif, aléa moral, sûreté) ; utile pour passer d’Assas à Harvard sans perdre les nuances."
    }
  ],
  "controversies": [
    {
      "authors": "Ricardo contre List",
      "title": "Faut-il protéger une industrie naissante ?",
      "exercise": "Note de 700 mots avec condition de sortie."
    },
    {
      "authors": "Say, Malthus, Keynes",
      "title": "Un manque de demande peut-il durer ?",
      "exercise": "Oral : raisonnement causal puis meilleure objection."
    },
    {
      "authors": "Keynes et Friedman",
      "title": "Relancer sans inflation ?",
      "exercise": "Mémo avec scénario central et alternatif."
    },
    {
      "authors": "Hayek, Polanyi, Ostrom",
      "title": "Marché, État ou gouvernance collective ?",
      "exercise": "Cartographier information, règles et coûts."
    },
    {
      "authors": "Bagehot et Minsky",
      "title": "Soutenir une banque illiquide : à quel prix ?",
      "exercise": "Réponse de comité de risques."
    },
    {
      "authors": "Marx, Piketty, Pistor",
      "title": "D’où vient le pouvoir du capital ?",
      "exercise": "Comparer les mécanismes sur une acquisition d’entreprise."
    },
    {
      "authors": "Zucman, Saez, Musgrave",
      "title": "Taxer le capital mobile ?",
      "exercise": "Note d’une page à un ministère."
    },
    {
      "authors": "Smith, Schumpeter, Tirole",
      "title": "La concentration nuit-elle toujours à la concurrence ?",
      "exercise": "Mémo M&A : efficiences et risques."
    },
    {
      "authors": "North, Coase, Pistor",
      "title": "Le droit : correctif ou infrastructure du marché ?",
      "exercise": "Schéma d’une opération transfrontalière."
    },
    {
      "authors": "Stiglitz et Rodrik",
      "title": "Intégration économique et démocratie nationale ?",
      "exercise": "Débat : trois minutes par camp."
    },
    {
      "authors": "Sen, Acemoglu, Mill",
      "title": "Le PIB suffit-il à définir le développement ?",
      "exercise": "Trois indicateurs et leurs limites."
    },
    {
      "authors": "Cooter–Ulen, Tirole, UNIDROIT",
      "title": "Une clause efficace est-elle valable ?",
      "exercise": "Cas pratique : qualification, règle, application, conclusion."
    }
  ],
  "sources": [
    {
      "id": "A01",
      "domain": "Guides Smith",
      "type": "Texte primaire",
      "author": "Adam Smith",
      "title": "Wealth of Nations — Glasgow Edition, vol. 2",
      "date": "1976",
      "related": "E04",
      "access": "PDF universitaire",
      "usage": "Compléter le volume 1 : fin du livre IV et livre V, institutions et finances publiques.",
      "caution": "Le volume contient la suite de l'ouvrage ; vérifier pagination de l'édition.",
      "url": "https://competitionandappropriation.econ.ucla.edu/wp-content/uploads/sites/95/1970/01/WN4-5.pdf"
    },
    {
      "id": "A02",
      "domain": "Guides Smith",
      "type": "Article scientifique",
      "author": "Jonathan Hearn",
      "title": "How to Read The Wealth of Nations (or Why the Division of Labor Is More Important Than Competition in Adam Smith)",
      "date": "2018",
      "related": "E03, E04, E40",
      "access": "PDF de dépôt universitaire",
      "usage": "Discuter la priorité de la division du travail sur la concurrence dans la lecture de Hearn.",
      "caution": "DOI 10.1177/0735275118777010",
      "url": "https://www.pure.ed.ac.uk/ws/portalfiles/portal/45682102/Hearn_ST_2017_HowReadWealthOfNations.pdf"
    },
    {
      "id": "A03",
      "domain": "Guides Smith",
      "type": "Encyclopédie universitaire",
      "author": "Stanford Encyclopedia of Philosophy",
      "title": "Adam Smith's Moral and Political Philosophy",
      "date": "Évolutif",
      "related": "E03, E04",
      "access": "Libre en ligne",
      "usage": "Situer débats moraux, politiques et légitimité de l'interprétation de Smith.",
      "caution": "Référence secondaire révisable, vérifier date de dernière révision.",
      "url": "https://plato.stanford.edu/entries/smith-moral-political/"
    },
    {
      "id": "A04",
      "domain": "Guides Smith",
      "type": "Guide pédagogique",
      "author": "AdamSmithWorks",
      "title": "The Wealth of Nations Reading Guide",
      "date": "Évolutif",
      "related": "E04, E41",
      "access": "Libre en ligne",
      "usage": "Structurer les séances et questions ; lire les textes en parallèle.",
      "caution": "Projet éditorial : ne pas confondre orientation pédagogique et consensus scientifique.",
      "url": "https://www.adamsmithworks.org/documents/the-wealth-of-nations-reading-guide"
    },
    {
      "id": "A10",
      "domain": "Commerce international",
      "type": "Article scientifique",
      "author": "Marc J. Melitz",
      "title": "The Impact of Trade on Intra-Industry Reallocations and Aggregate Industry Productivity",
      "date": "2003",
      "related": "E06, E08, E34",
      "access": "Working paper disponible",
      "usage": "Les firmes ne réagissent pas toutes de même manière à l'ouverture.",
      "caution": "Econometrica 71(6), 1695–1725 ; DOI 10.1111/1468-0262.00467 ; WP antérieur 2002.",
      "url": "https://www.nber.org/papers/w8881"
    },
    {
      "id": "A11",
      "domain": "Commerce international",
      "type": "Article scientifique",
      "author": "David Autor ; David Dorn ; Gordon Hanson",
      "title": "The China Shock: Learning from Labor Market Adjustment to Large Changes in Trade",
      "date": "2016",
      "related": "E06, E08, E29",
      "access": "Working paper libre",
      "usage": "Mesurer les coûts locaux et persistants de l'ajustement à la concurrence importée.",
      "caution": "WP 21906, DOI 10.3386/w21906 ; résultat contextuel, pas bilan total du commerce.",
      "url": "https://www.nber.org/papers/w21906"
    },
    {
      "id": "A16",
      "domain": "Commerce international",
      "type": "Presse — Reuters",
      "author": "Reuters",
      "title": "WTO downgrades global trade growth forecast to 0.5% for next year",
      "date": "2025-10-07",
      "related": "E06, E08, E29, E34",
      "access": "Presse ; accès variable",
      "usage": "Comparer les prévisions datées et les effets anticipés des droits de douane.",
      "caution": "Le 0,5 % du titre correspond à la prévision 2026 faite en 2025, non au résultat réalisé.",
      "url": "https://www.reuters.com/business/wto-downgrades-global-trade-growth-forecast-05-next-year-2025-10-07/"
    },
    {
      "id": "A21",
      "domain": "Commerce international",
      "type": "Rapport et données",
      "author": "OMC",
      "title": "Global Trade Outlook and Statistics — October 2026 update",
      "date": "2026-10",
      "related": "E06, E29, E34, E38",
      "access": "Rapport officiel libre",
      "usage": "Comparer commerce en volume, valeur, marchandises et services ; tester la prévision de 2025.",
      "caution": "Page évolutive ; identifier le millésime et les hypothèses du rapport téléchargé.",
      "url": "https://www.wto.org/english/res_e/publications_e/global-trade-outlook-and-statistics_e.htm"
    },
    {
      "id": "A08",
      "domain": "Macro et action publique",
      "type": "Article scientifique",
      "author": "Milton Friedman",
      "title": "The Role of Monetary Policy",
      "date": "1968",
      "related": "E13, E18, E19, E35",
      "access": "PDF AEA libre",
      "usage": "Expliquer limites de l'arbitrage inflation-chômage durable et anticipations.",
      "caution": "AER 58(1), 1–17 ; étudier conditions, ne pas confondre taux naturel et niveau optimal.",
      "url": "https://www.aeaweb.org/aer/top20/58.1.1-17.pdf"
    },
    {
      "id": "A20",
      "domain": "Macro et action publique",
      "type": "Rapport et données",
      "author": "FMI",
      "title": "World Economic Outlook: Resilience Under Strain, Urgent Choices",
      "date": "2026-10",
      "related": "E13, E17, E18, E35",
      "access": "Rapport officiel libre",
      "usage": "Repérer scénarios de croissance, inflation, risques et recommandations.",
      "caution": "Prévisions d'octobre, données disponibles début octobre ; ne pas les confondre avec observations finales.",
      "url": "https://www.imf.org/en/Publications/WEO/Issues/2026/10/13/world-economic-outlook-october-2026"
    },
    {
      "id": "A22",
      "domain": "Macro et action publique",
      "type": "Base de données",
      "author": "Eurostat",
      "title": "Economic and financial indicators",
      "date": "Évolutif",
      "related": "E13, E17, E35",
      "access": "Données officielles libres",
      "usage": "Extraire PIB réel, IPCH, chômage et solde public ; harmoniser fréquences et unités.",
      "caution": "Distinguer taux de croissance, niveau d'indice, variation annuelle, révisions et zone.",
      "url": "https://ec.europa.eu/eurostat/en/web/main/home"
    },
    {
      "id": "A06",
      "domain": "Institutions et développement",
      "type": "Article scientifique",
      "author": "Ronald H. Coase",
      "title": "The Nature of the Firm",
      "date": "1937",
      "related": "E23, E27, E37",
      "access": "Notice DOI",
      "usage": "Pourquoi internaliser une transaction plutôt que recourir au marché ?",
      "caution": "Economica 4, 386–405 ; comparer coûts de coordination, opportunisme, intégration verticale.",
      "url": "https://doi.org/10.1111/j.1468-0335.1937.tb00002.x"
    },
    {
      "id": "A05",
      "domain": "Institutions et développement",
      "type": "Article scientifique",
      "author": "Friedrich A. Hayek",
      "title": "The Use of Knowledge in Society",
      "date": "1945",
      "related": "E15, E23",
      "access": "PDF AEA libre",
      "usage": "Pourquoi le prix peut transmettre l'information sans comité central ?",
      "caution": "AER 35(4), 519–530 ; distinguer efficacité informationnelle et optimum social.",
      "url": "https://www.aeaweb.org/aer/top20/35.4.519-530.pdf"
    },
    {
      "id": "A07",
      "domain": "Institutions et développement",
      "type": "Article scientifique",
      "author": "Ronald H. Coase",
      "title": "The Problem of Social Cost",
      "date": "1960",
      "related": "E24, E37",
      "access": "Notice DOI",
      "usage": "Analyser coûts de transaction et allocation des droits dans un conflit d'externalité.",
      "caution": "Journal of Law and Economics 3 ; ne pas supposer coûts nuls dans les cas réels.",
      "url": "https://doi.org/10.1086/466560"
    },
    {
      "id": "A09",
      "domain": "Finance et crises",
      "type": "Working paper",
      "author": "Hyman P. Minsky",
      "title": "The Financial Instability Hypothesis",
      "date": "1992",
      "related": "E11, E20, E22",
      "access": "PDF Levy Institute libre",
      "usage": "Identifier trois structures de financement et leur fragilité au refinancement.",
      "caution": "Working Paper 74 ; hypothèse théorique à tester, pas prévision automatique.",
      "url": "https://www.levyinstitute.org/pubs/wp74.pdf"
    },
    {
      "id": "A14",
      "domain": "Finance et crises",
      "type": "Rapport officiel",
      "author": "Federal Reserve",
      "title": "Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank",
      "date": "2023-04-28",
      "related": "E11, E20, E22, E27",
      "access": "Rapport officiel libre",
      "usage": "Séparer risque de taux, liquidité, gouvernance et supervision.",
      "caution": "Rapport interne ; source primaire à confronter à analyses externes et aux suites.",
      "url": "https://www.federalreserve.gov/publications/2023-april-svb-executive-summary.htm"
    },
    {
      "id": "A15",
      "domain": "Finance et crises",
      "type": "Presse — Reuters",
      "author": "Reuters",
      "title": "Regional banks face big hurdles a year after SVB collapse",
      "date": "2024-03-07",
      "related": "E11, E20, E22",
      "access": "Presse ; accès variable",
      "usage": "Suivre les coûts de dépôts et les actifs risqués après la crise.",
      "caution": "Dépêche datée ; ne pas présenter comme situation actuelle.",
      "url": "https://www.reuters.com/markets/us/regional-banks-face-big-hurdles-year-after-svb-collapse-2024-03-07/"
    },
    {
      "id": "A27",
      "domain": "Finance et crises",
      "type": "Presse — Reuters",
      "author": "Reuters",
      "title": "The long road to the US Basel III capital reforms",
      "date": "2026-12-10",
      "related": "E11, E22, E27",
      "access": "Presse ; accès variable",
      "usage": "Relier exigences de fonds propres, liquidité et risque de bilan à la régulation des banques.",
      "caution": "Chronologie de presse ; vérifier règles en vigueur auprès du régulateur concerné.",
      "url": "https://www.reuters.com/legal/transactional/long-road-us-basel-iii-capital-reforms-2026-12-10/"
    },
    {
      "id": "A12",
      "domain": "Capital et fiscalité",
      "type": "Article scientifique",
      "author": "Gabriel Zucman",
      "title": "Taxing across Borders: Tracking Personal Wealth and Corporate Profits",
      "date": "2014",
      "related": "E30, E31, E33",
      "access": "Article et données AEA",
      "usage": "Distinguer fortune offshore des ménages et transfert des bénéfices des multinationales.",
      "caution": "JEP 28(4), 121–148 ; chiffres historiques, ne pas réutiliser comme données 2026.",
      "url": "https://www.aeaweb.org/articles?id=10.1257/jep.28.4.121"
    },
    {
      "id": "A13",
      "domain": "Capital et fiscalité",
      "type": "Exposé auteur",
      "author": "Emmanuel Saez ; Gabriel Zucman",
      "title": "The Triumph of Injustice — présentation",
      "date": "2019",
      "related": "E33",
      "access": "Slides libres",
      "usage": "Repérer les choix de mesure et les propositions fiscales des auteurs.",
      "caution": "Présentation d'auteurs ; compléter par données et objections d'autres chercheurs.",
      "url": "https://gabriel-zucman.eu/files/SZ2019Slides.pdf"
    },
    {
      "id": "A18",
      "domain": "Capital et fiscalité",
      "type": "Normes-modèles officielles",
      "author": "OCDE/G20",
      "title": "Global Anti-Base Erosion Model Rules — Pillar Two ; Side-by-Side package",
      "date": "2026",
      "related": "E17, E31, E33",
      "access": "Documentation officielle libre",
      "usage": "Suivre les règles-modèles de taux minimum, exceptions, coordination et mises à jour.",
      "caution": "Les règles-modèles et guides ne sont pas eux-mêmes un impôt national ; vérifier transposition et champ applicable.",
      "url": "https://www.oecd.org/en/topics/sub-issues/global-minimum-tax/global-anti-base-erosion-model-rules-pillar-two.html"
    },
    {
      "id": "A19",
      "domain": "Capital et fiscalité",
      "type": "Rapport et données",
      "author": "World Inequality Lab",
      "title": "World Inequality Report 2026",
      "date": "2026 (millésime)",
      "related": "E10, E30, E31, E33",
      "access": "Rapport et méthodologie libres",
      "usage": "Comparer revenu avant impôt, patrimoine net et parts de distribution.",
      "caution": "Vérifier couverture, sources imputées, population et définition avant comparaison.",
      "url": "https://wir2026.wid.world/insight/executive-summary/"
    },
    {
      "id": "A17",
      "domain": "Capital et fiscalité",
      "type": "Presse — Reuters",
      "author": "Reuters",
      "title": "More than 145 countries agree on update to global minimum tax deal, addressing US concerns",
      "date": "2026-01-05",
      "related": "E31, E33",
      "access": "Presse ; accès variable",
      "usage": "Comprendre tensions entre coordination fiscale internationale et souveraineté.",
      "caution": "Distinguer accord politique, règles OCDE et mise en œuvre de chaque juridiction.",
      "url": "https://www.reuters.com/business/more-than-145-countries-agree-update-global-minimum-tax-deal-addressing-us-2026-01-05/"
    },
    {
      "id": "A23",
      "domain": "Droit et contrats",
      "type": "Traité international",
      "author": "CNUDCI / États parties",
      "title": "Convention de Vienne sur la vente internationale de marchandises (CVIM/CISG)",
      "date": "1980",
      "related": "E37, E38",
      "access": "Texte officiel libre",
      "usage": "Règles matérielles : formation, obligations et recours ; répondre d'abord sur champ d'application.",
      "caution": "Vérifier États parties, réserves, art. 1 et 6, questions exclues, droit applicable.",
      "url": "https://uncitral.un.org/en/texts/salegoods/conventions/sale_of_goods/cisg"
    },
    {
      "id": "A25",
      "domain": "Droit et contrats",
      "type": "Règlement UE",
      "author": "Union européenne",
      "title": "Règlement (CE) 593/2008 — Rome I, texte consolidé",
      "date": "2008",
      "related": "E32, E37",
      "access": "EUR-Lex libre",
      "usage": "Distinguer loi applicable au fond du contrat et juridiction compétente ; art. 3, 4, 9.",
      "caution": "Consulter la version consolidée et sa date sur EUR-Lex avant cas pratique ; vérifier exceptions.",
      "url": "https://eur-lex.europa.eu/eli/reg/2008/593/2008-07-24/eng"
    },
    {
      "id": "A26",
      "domain": "Droit et contrats",
      "type": "Règlement UE",
      "author": "Union européenne",
      "title": "Règlement (UE) 1215/2012 — Bruxelles I bis",
      "date": "2012",
      "related": "E32, E37",
      "access": "EUR-Lex libre",
      "usage": "Compétence judiciaire et circulation des décisions ; clauses attributives et comparution.",
      "caution": "Texte consolidé au 26 février 2015 ; vérifier la version applicable au litige ; arbitrage hors champ.",
      "url": "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A02012R1215-20150226"
    },
    {
      "id": "A24",
      "domain": "Droit et contrats",
      "type": "Principes non étatiques",
      "author": "UNIDROIT",
      "title": "Principes relatifs aux contrats du commerce international",
      "date": "2016",
      "related": "E27, E32, E37",
      "access": "Texte et commentaires libres",
      "usage": "Étudier bonne foi, hardship et inexécution ; comparer aux droits nationaux.",
      "caution": "Force obligatoire dépend du mode d'incorporation et du forum ; ne pas assimiler à une convention.",
      "url": "https://www.unidroit.org/fr/instruments/contrats-du-commerce/principes-dunidroit-2016/"
    },
    {
      "id": "A28",
      "domain": "Théorie et idéologies politiques",
      "type": "Notice éditeur",
      "author": "Heywood",
      "title": "Political Ideologies: An Introduction",
      "date": "2021",
      "related": "E43",
      "access": "Bloomsbury Academic · ISBN 9781350928800 (ebook)",
      "usage": "7e éd. (2021). Chap. 1, puis chaque famille doctrinale ; comparer valeurs, variantes internes et institutions.",
      "caution": "Manuel introductif ; compléter par les textes primaires. Accès selon droits.",
      "url": "https://www.bloomsbury.com/uk/political-ideologies-9781350928800/"
    },
    {
      "id": "A29",
      "domain": "Théorie et idéologies politiques",
      "type": "Notice éditeur",
      "author": "Freeden",
      "title": "Ideology: A Very Short Introduction",
      "date": "2026",
      "related": "E44",
      "access": "Oxford University Press · ISBN numérique 9780198919957",
      "usage": "2e éd. (2026). Introduction, définition de l’idéologie, familles et formes contemporaines ; distinguer idéologie et doctrine.",
      "caution": "Notice et aperçu ; accès intégral selon droits. Accès selon droits.",
      "url": "https://academic.oup.com/book/63347"
    },
    {
      "id": "A30",
      "domain": "Théorie et idéologies politiques",
      "type": "Notice éditeur",
      "author": "Freeden",
      "title": "Ideologies and Political Theory: A Conceptual Approach",
      "date": "1996 / 1998",
      "related": "E45",
      "access": "Oxford University Press · ISBN imprimé 9780198294146",
      "usage": "1996 ; édition OUP 1998. Étudier la morphologie conceptuelle, les concepts centraux, adjacents et périphériques, puis comparer deux familles.",
      "caution": "Monographie théorique ; distinguer cartographie des concepts et jugement normatif. Accès selon droits.",
      "url": "https://academic.oup.com/book/3196"
    },
    {
      "id": "A31",
      "domain": "Théorie et idéologies politiques",
      "type": "Notice éditeur",
      "author": "Skinner",
      "title": "The Foundations of Modern Political Thought — Vol. I: The Renaissance",
      "date": "1978",
      "related": "E46",
      "access": "Cambridge University Press · ISBN broché 9780521293372",
      "usage": "1978. Contextualiser les textes de la Renaissance ; relier vocabulaire, institutions et interventions politiques.",
      "caution": "Étude historique, pas un manuel des idéologies modernes. Accès selon droits.",
      "url": "https://doi.org/10.1017/CBO9780511817878"
    },
    {
      "id": "A32",
      "domain": "Théorie et idéologies politiques",
      "type": "Notice éditeur",
      "author": "Skinner",
      "title": "The Foundations of Modern Political Thought — Vol. II: The Age of Reformation",
      "date": "1978",
      "related": "E47",
      "access": "Cambridge University Press · ISBN broché 9780521294355",
      "usage": "1978. Étudier les controverses sur la résistance, l’autorité politique et la Réforme ; comparer les contextes confessionnels.",
      "caution": "Étude historique ; ne pas projeter les catégories partisanes actuelles sur le XVIe siècle. Accès selon droits.",
      "url": "https://doi.org/10.1017/CBO9780511817892"
    },
    {
      "id": "A33",
      "domain": "Théorie et idéologies politiques",
      "type": "Encyclopédie universitaire",
      "author": "Stanford Encyclopedia of Philosophy",
      "title": "Positive and Negative Liberty",
      "date": "Évolutif",
      "related": "E43, E44, E45",
      "access": "Libre en ligne",
      "usage": "Distinguer liberté négative, liberté positive et autonomie ; construire la discussion liberté-égalité.",
      "caution": "Source secondaire révisable ; confronter à Berlin et à ses critiques.",
      "url": "https://plato.stanford.edu/entries/liberty-positive-negative/"
    }
  ]
};

// Accès documentaire par identifiant stable. Une notice n'est pas un texte
// intégral ; les versions anglaises sont signalées lorsque le titre est traduit.
// Les références A restent dans READING_DATA.sources, sans duplication.
const BOOK_ACCESS = {
  E01: ["Texte en ligne · FR", "https://fr.wikisource.org/wiki/Analyse_de_la_formule_arithm%C3%A9tique_du_tableau_%C3%A9conomique_de_la_distribution_des_d%C3%A9penses_annuelles_d%E2%80%99une_nation_agricole", "Wikisource · Analyse de 1766"],
  E02: ["Textes en ligne · EN", "https://oll.libertyfund.org/titles/hume-essays-moral-political-literary-lf-ed?html=true", "Online Library of Liberty"],
  E03: ["Texte en ligne · EN", "https://oll.libertyfund.org/titles/smith-the-theory-of-moral-sentiments-and-on-the-origins-of-languages-stewart-ed", "Online Library of Liberty"],
  E04: ["Texte en ligne · EN", "https://www.econlib.org/library/Smith/smWN.html", "Econlib"],
  E05: ["Texte en ligne · FR", "https://fr.wikisource.org/wiki/Trait%C3%A9_d%E2%80%99%C3%A9conomie_politique/1841", "Wikisource · édition 1841"],
  E06: ["Texte en ligne · EN", "https://en.wikisource.org/wiki/On_the_Principles_of_Political_Economy%2C_and_Taxation", "Wikisource"],
  E07: ["Texte en ligne · EN", "https://oll.libertyfund.org/titles/malthus-principles-of-political-economy", "Online Library of Liberty"],
  E08: ["Texte en ligne · EN", "https://oll.libertyfund.org/titles/lloyd-the-national-system-of-political-economy", "Online Library of Liberty"],
  E09: ["Texte en ligne · EN", "https://www.econlib.org/library/Mill/mlP.html", "Econlib"],
  E10: ["Texte en ligne · FR", "https://fr.wikisource.org/wiki/Le_Capital", "Wikisource · choisir le livre I"],
  E11: ["Texte en ligne · EN", "https://www.gutenberg.org/ebooks/4359", "Project Gutenberg"],
  E12: ["Notice BnF", "https://catalogue.bnf.fr/ark%3A/12148/cb31619478z", "Bibliothèque nationale de France"],
  E13: ["Texte en ligne · EN", "https://people.duke.edu/~garci/cibertextos/ingles/KEYNES-JM/GENERAL-THEORY/GENERAL-THEORY.HTM", "Duke University · texte"],
  E14: ["Édition · EN", "https://www.routledge.com/Capitalism-Socialism-and-Democracy-1st-Edition/Schumpeter-Stiglitz/p/book/9780415567893", "Routledge"],
  E15: ["Édition · EN", "https://press.uchicago.edu/ucp/books/book/chicago/R/bo4138549.html", "University of Chicago Press"],
  E16: ["Notice · EN", "https://www.loc.gov/item/00064156/", "Library of Congress"],
  E17: ["Notice · EN", "https://search.worldcat.org/fr/title/The-theory-of-public-finance-%3A-a-study-in-public-economy/oclc/243503", "WorldCat"],
  E18: ["Édition · EN", "https://press.uchicago.edu/ucp/books/book/chicago/C/bo68666099.html", "University of Chicago Press"],
  E19: ["Édition · EN", "https://press.princeton.edu/books/paperback/9780691003542/a-monetary-history-of-the-united-states-1867-1960", "Princeton University Press"],
  E20: ["Édition · EN", "https://link.springer.com/book/10.1007/978-3-031-16008-0", "Springer"],
  E21: ["Édition · EN", "https://press.princeton.edu/books/ebook/9781400866250/lectures-on-public-economics", "Princeton University Press"],
  E22: ["Édition · EN", "https://www.mheducation.com/highered/mhp/product/stabilizing-unstable-economy.html", "McGraw Hill"],
  E23: ["Édition · EN", "https://www.cambridge.org/core/books/institutions-institutional-change-and-economic-performance/AAE1E27DF8996E24C5DD07EB79BBA7EE", "Cambridge University Press"],
  E24: ["Édition · EN", "https://www.cambridge.org/core/books/governing-the-commons/A8BB63BC4A1433A50A3FB92EDBBB97D5", "Cambridge University Press"],
  E25: ["Édition · EN", "https://www.penguinrandomhouse.com/books/163962/development-as-freedom-by-amartya-sen/9780385720274/", "Penguin Random House"],
  E26: ["Édition · FR", "https://www.fayard.fr/livre/la-grande-desillusion-9782213612393/", "Fayard"],
  E27: ["Édition · EN", "https://press.princeton.edu/books/hardcover/9780691125565/the-theory-of-corporate-finance", "Princeton University Press"],
  E28: ["Édition · EN", "https://press.princeton.edu/books/hardcover/9780691132921/introduction-to-modern-economic-growth", "Princeton University Press"],
  E29: ["Notice · EN", "https://www.hks.harvard.edu/publications/globalization-paradox", "Harvard Kennedy School · notice"],
  E30: ["Accès JSTOR · EN", "https://www.jstor.org/stable/j.ctt6wpqbc", "JSTOR · accès selon droits"],
  E31: ["Édition · EN", "https://press.uchicago.edu/ucp/books/book/chicago/H/bo20159822.html?hl=en", "University of Chicago Press"],
  E32: ["Édition · EN", "https://press.princeton.edu/books/paperback/9780691208602/the-code-of-capital", "Princeton University Press"],
  E33: ["Édition · EN", "https://wwnorton.co.uk/books/9781324002727-the-triumph-of-injustice", "W. W. Norton"],
  E34: ["Édition · FR", "https://www.pearson.fr/FR/book/?GCOI=27440100169500", "Pearson"],
  E35: ["Édition · EN", "https://www.pearson.com/en-us/subject-catalog/p/macroeconomics/P200000010516?view=educator", "Pearson"],
  E36: ["Édition · EN", "https://wwnorton.co.uk/books/9781324034308-intermediate-microeconomics", "W. W. Norton"],
  E37: ["PDF en ligne · EN", "https://lawcat.berkeley.edu/record/1127400/files/CompleteText.pdf", "UC Berkeley · 6e édition"],
  E38: ["Guide en ligne · EN", "https://www.wto.org/english/res_e/publications_e/practical_guide12_e.htm", "OMC · guide pratique"],
  E39: ["Manuels en ligne", "https://www.core-econ.org/ebooks/", "CORE Econ · The Economy 2.0"],
  E40: ["Édition · EN", "https://academic.oup.com/edited-volume/38582", "Oxford University Press"],
  E41: ["Édition · EN", "https://www.cambridge.org/core/books/adam-smiths-wealth-of-nations/5E31283C6C066E9965A35F556D294601", "Cambridge University Press"],
  E42: ["Édition · FR", "https://editions.institutcoppet.org/produit/adam-smith-la-richesse-des-nations/", "Institut Coppet"],
  E43: ["Notice éditeur · EN", "https://www.bloomsbury.com/uk/political-ideologies-9781350928800/", "Bloomsbury Academic · ISBN 9781350928800 (ebook)"],
  E44: ["Notice éditeur · EN", "https://academic.oup.com/book/63347", "Oxford University Press · ISBN numérique 9780198919957"],
  E45: ["Notice éditeur · EN", "https://academic.oup.com/book/3196", "Oxford University Press · ISBN imprimé 9780198294146"],
  E46: ["Notice éditeur · EN", "https://doi.org/10.1017/CBO9780511817878", "Cambridge University Press · ISBN broché 9780521293372"],
  E47: ["Notice éditeur · EN", "https://doi.org/10.1017/CBO9780511817892", "Cambridge University Press · ISBN broché 9780521294355"]
};


/* International law collection — primary sources and bibliographic notices. */
Object.assign(READING_DATA.domains, {
  "DIP": {
    "label": "Public International Law",
    "color": "var(--d-DIP)"
  },
  "DHI": {
    "label": "Human Rights & International Justice",
    "color": "var(--d-DHI)"
  },
  "OMC": {
    "label": "WTO & Trade Law",
    "color": "var(--d-OMC)"
  },
  "DCI": {
    "label": "International Commercial Contracts",
    "color": "var(--d-DCI)"
  },
  "ARB": {
    "label": "International Arbitration & Investment",
    "color": "var(--d-ARB)"
  },
  "DIPR": {
    "label": "Conflict of Laws & Jurisdiction",
    "color": "var(--d-DIPR)"
  },
  "DOC": {
    "label": "International Law Doctrine",
    "color": "var(--d-DOC)"
  },
  "REF": {
    "label": "Legal Research & Repositories",
    "color": "var(--d-REF)"
  }
});
READING_DATA.books.push(...[
  {
    "id": "E48",
    "domain": "DIP",
    "priority": 1,
    "author": "ONU",
    "title": "Charte des Nations Unies",
    "reading": "Lire les art. 1–2, 24–25 et 39–51. Distinguer compétence du Conseil de sécurité, interdiction du recours à la force et exceptions.",
    "kind": "Traité",
    "date": "1945",
    "notice": false
  },
  {
    "id": "E49",
    "domain": "DIP",
    "priority": 1,
    "author": "CIJ",
    "title": "Statut de la Cour internationale de Justice",
    "reading": "Lire les art. 34–38 et 59–60. Expliquer les sources du droit international et le rôle du consentement à la juridiction.",
    "kind": "Traité",
    "date": "1945",
    "notice": false
  },
  {
    "id": "E50",
    "domain": "DIP",
    "priority": 1,
    "author": "ONU",
    "title": "Convention de Vienne sur le droit des traités",
    "reading": "Lire les art. 26–27, 31–33, 46–53 et 60–62. Construire une grille d’interprétation et de validité d’un traité.",
    "kind": "Traité",
    "date": "1969",
    "notice": false
  },
  {
    "id": "E51",
    "domain": "DIP",
    "priority": 2,
    "author": "ONU",
    "title": "Convention de Vienne sur les relations diplomatiques",
    "reading": "Lire les art. 22, 27, 29–32 et 41. Distinguer inviolabilité, immunités et obligations.",
    "kind": "Traité",
    "date": "1961",
    "notice": false
  },
  {
    "id": "E52",
    "domain": "DIP",
    "priority": 2,
    "author": "ONU",
    "title": "Convention de Vienne sur les relations consulaires",
    "reading": "Lire les art. 5, 36 et 43. Comparer les fonctions et immunités consulaires aux immunités diplomatiques.",
    "kind": "Traité",
    "date": "1963",
    "notice": false
  },
  {
    "id": "E53",
    "domain": "DIP",
    "priority": 1,
    "author": "CDI",
    "title": "Articles sur la responsabilité de l’État",
    "reading": "Lire les art. 1–2, 4–8, 12, 20–25, 30–31 et 34–37. Distinguer attribution, violation, circonstances excluant l’illicéité et réparation.",
    "kind": "Articles de la CDI",
    "date": "2001",
    "notice": false
  },
  {
    "id": "E54",
    "domain": "DIP",
    "priority": 2,
    "author": "ONU",
    "title": "Convention sur le droit de la mer (Montego Bay)",
    "reading": "Lire les parties II, V, VI, VII et XI. Comparer les droits de l’État côtier dans chaque zone maritime.",
    "kind": "Traité",
    "date": "1982",
    "notice": false
  },
  {
    "id": "E55",
    "domain": "DIP",
    "priority": 3,
    "author": "Traités européens",
    "title": "Traités d’Utrecht",
    "reading": "Étudier les documents historiques relatifs à la succession d’Espagne et à l’équilibre des puissances ; distinguer les différents accords conclus à Utrecht.",
    "kind": "Archives historiques",
    "date": "1713",
    "notice": true
  },
  {
    "id": "E56",
    "domain": "DIP",
    "priority": 2,
    "author": "Secrétariat du Traité",
    "title": "Traité sur l’Antarctique",
    "reading": "Lire les art. I–IV et VII. Distinguer coopération scientifique, démilitarisation et régime des revendications territoriales.",
    "kind": "Traité",
    "date": "1959",
    "notice": false
  },
  {
    "id": "E57",
    "domain": "DIP",
    "priority": 2,
    "author": "ONU",
    "title": "Traité sur l’espace extra-atmosphérique",
    "reading": "Lire les art. I–IV, VI–VII et IX. Expliquer non-appropriation, responsabilité et coopération.",
    "kind": "Traité",
    "date": "1967",
    "notice": false
  },
  {
    "id": "E58",
    "domain": "DHI",
    "priority": 1,
    "author": "ONU",
    "title": "Déclaration universelle des droits de l’homme",
    "reading": "Lire les art. 1–3, 18–21 et 22–26. Distinguer déclaration et obligations conventionnelles.",
    "kind": "Déclaration",
    "date": "1948",
    "notice": false
  },
  {
    "id": "E59",
    "domain": "DHI",
    "priority": 2,
    "author": "ONU",
    "title": "Pacte international relatif aux droits civils et politiques",
    "reading": "Lire les art. 2, 4, 6–7, 14 et 19. Identifier obligations, restrictions et dérogations.",
    "kind": "Traité",
    "date": "1966",
    "notice": false
  },
  {
    "id": "E60",
    "domain": "DHI",
    "priority": 2,
    "author": "ONU",
    "title": "Pacte international relatif aux droits économiques, sociaux et culturels",
    "reading": "Lire les art. 2, 6, 9, 11–13. Expliquer la réalisation progressive et la non-discrimination.",
    "kind": "Traité",
    "date": "1966",
    "notice": false
  },
  {
    "id": "E61",
    "domain": "DHI",
    "priority": 2,
    "author": "Conseil de l’Europe",
    "title": "Convention européenne des droits de l’homme",
    "reading": "Lire les art. 1–3, 6, 8–11, 13, 15 et 34–35. Distinguer substance des droits et recevabilité d’une requête.",
    "kind": "Traité",
    "date": "1950",
    "notice": false
  },
  {
    "id": "E62",
    "domain": "DHI",
    "priority": 2,
    "author": "États parties / CICR",
    "title": "Conventions de Genève",
    "reading": "Comparer les quatre conventions et l’art. 3 commun. Identifier les personnes protégées et les conditions d’application.",
    "kind": "Traités",
    "date": "1949",
    "notice": false
  },
  {
    "id": "E63",
    "domain": "DHI",
    "priority": 2,
    "author": "États parties / CICR",
    "title": "Protocoles additionnels aux Conventions de Genève",
    "reading": "Comparer les champs d’application des Protocoles I et II et leur articulation avec l’art. 3 commun.",
    "kind": "Traités",
    "date": "1977",
    "notice": false
  },
  {
    "id": "E64",
    "domain": "DHI",
    "priority": 2,
    "author": "CPI",
    "title": "Statut de Rome de la Cour pénale internationale",
    "reading": "Lire les art. 5, 11–13, 17, 25 et 27. Distinguer compétence, complémentarité et responsabilité individuelle.",
    "kind": "Traité",
    "date": "1998",
    "notice": false
  },
  {
    "id": "E65",
    "domain": "OMC",
    "priority": 1,
    "author": "OMC",
    "title": "Accord de Marrakech instituant l’OMC",
    "reading": "Lire les art. II–IV, IX et X. Comprendre la structure des annexes, la prise de décision et la modification des accords.",
    "kind": "Traité",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E66",
    "domain": "OMC",
    "priority": 1,
    "author": "GATT / OMC",
    "title": "Accord général sur les tarifs douaniers et le commerce (GATT)",
    "reading": "Étudier les art. I, II, III, XI, XX et XXIV du GATT de 1947 incorporé par le GATT de 1994. Distinguer traitement NPF, traitement national et exceptions.",
    "kind": "Accord commercial",
    "date": "1947 / 1994",
    "notice": false
  },
  {
    "id": "E67",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Accord général sur le commerce des services (AGCS / GATS)",
    "reading": "Lire les art. I–II, VI, XIV, XVI et XVII. Distinguer modes de fourniture, obligations générales et engagements spécifiques.",
    "kind": "Accord commercial",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E68",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Accord sur les ADPIC (TRIPS)",
    "reading": "Lire les art. 3–4, 7–8, 27, 31 et 31bis. Articuler protection de la propriété intellectuelle et objectifs publics.",
    "kind": "Accord commercial",
    "date": "1994, amendé",
    "notice": false
  },
  {
    "id": "E69",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Mémorandum sur le règlement des différends (DSU)",
    "reading": "Lire les art. 3–4, 6, 16–17, 21–22 et 25. Distinguer le cadre juridique et la pratique institutionnelle actuelle.",
    "kind": "Accord commercial",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E70",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Accord sur les obstacles techniques au commerce (OTC)",
    "reading": "Lire les art. 2 et 5 et l’annexe 1. Distinguer règlement technique, norme et évaluation de la conformité.",
    "kind": "Accord commercial",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E71",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Accord sur les mesures sanitaires et phytosanitaires (SPS)",
    "reading": "Lire les art. 2–5 et l’annexe A. Examiner la justification scientifique et l’évaluation du risque.",
    "kind": "Accord commercial",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E72",
    "domain": "OMC",
    "priority": 2,
    "author": "OMC",
    "title": "Accord sur les subventions et les mesures compensatoires (SMC)",
    "reading": "Lire les art. 1–3, 5 et les parties relatives aux mesures compensatoires. Distinguer subvention, spécificité et voies de recours.",
    "kind": "Accord commercial",
    "date": "1994",
    "notice": false
  },
  {
    "id": "E73",
    "domain": "DCI",
    "priority": 1,
    "author": "CNUDCI",
    "title": "Convention de Vienne sur la vente internationale (CVIM / CISG)",
    "reading": "Lire les art. 1, 4, 6, 8–9, 25, 30, 35, 45, 53, 61, 74–79. Identifier le champ d’application et les remèdes contractuels.",
    "kind": "Traité",
    "date": "1980",
    "notice": false
  },
  {
    "id": "E74",
    "domain": "DCI",
    "priority": 2,
    "author": "UNIDROIT",
    "title": "Principes relatifs aux contrats du commerce international",
    "reading": "Lire le préambule, les art. 1.1–1.7 et 6.2.1–6.2.3. Expliquer l’autonomie des parties, l’usage des principes et le hardship.",
    "kind": "Principes non contraignants",
    "date": "2016",
    "notice": false
  },
  {
    "id": "E75",
    "domain": "DCI",
    "priority": 2,
    "author": "CCI / ICC",
    "title": "Incoterms® 2020",
    "reading": "Comparer EXW, FCA, FOB, CIF et DDP : point de livraison, transfert des risques, frais, assurance et formalités. Consulter une édition autorisée pour le détail.",
    "kind": "Règles contractuelles",
    "date": "2020",
    "notice": true
  },
  {
    "id": "E76",
    "domain": "DCI",
    "priority": 2,
    "author": "CCI / ICC",
    "title": "Règles et usances uniformes relatives aux crédits documentaires (RUU 600)",
    "reading": "Étudier l’autonomie du crédit, son caractère documentaire et les obligations des banques. Consulter les art. 4–5 et 14 dans une édition autorisée.",
    "kind": "Règles contractuelles",
    "date": "2007",
    "notice": true
  },
  {
    "id": "E77",
    "domain": "ARB",
    "priority": 1,
    "author": "CNUDCI",
    "title": "Convention de New York sur les sentences arbitrales",
    "reading": "Lire les art. II–V et VII. Distinguer convention d’arbitrage, reconnaissance, exécution et motifs de refus.",
    "kind": "Traité",
    "date": "1958",
    "notice": false
  },
  {
    "id": "E78",
    "domain": "ARB",
    "priority": 2,
    "author": "CIRDI / ICSID",
    "title": "Convention de Washington (CIRDI)",
    "reading": "Lire les art. 25–27, 41–42, 52–55. Distinguer consentement, compétence, annulation et exécution.",
    "kind": "Traité",
    "date": "1965",
    "notice": false
  },
  {
    "id": "E79",
    "domain": "ARB",
    "priority": 2,
    "author": "CNUDCI",
    "title": "Loi type sur l’arbitrage commercial international",
    "reading": "Lire les art. 7–8, 16, 17, 34–36. Distinguer texte modèle, droit national et contrôle juridictionnel.",
    "kind": "Loi type",
    "date": "1985 / 2006",
    "notice": false
  },
  {
    "id": "E80",
    "domain": "DIPR",
    "priority": 1,
    "author": "Union européenne",
    "title": "Règlement Rome I (593/2008)",
    "reading": "Lire les art. 3–4, 6, 8–9 et 21. Distinguer choix de loi, rattachements objectifs, lois de police et ordre public.",
    "kind": "Règlement UE",
    "date": "2008",
    "notice": false
  },
  {
    "id": "E81",
    "domain": "DIPR",
    "priority": 2,
    "author": "Union européenne",
    "title": "Règlement Rome II (864/2007)",
    "reading": "Lire les art. 4, 6, 8, 14, 16 et 26. Identifier loi applicable au fait dommageable et dérogations.",
    "kind": "Règlement UE",
    "date": "2007",
    "notice": false
  },
  {
    "id": "E82",
    "domain": "DIPR",
    "priority": 1,
    "author": "Union européenne",
    "title": "Règlement Bruxelles I bis (1215/2012)",
    "reading": "Lire les art. 4, 7, 24–25, 29–31 et 36–45. Distinguer compétence, litispendance, reconnaissance et exécution.",
    "kind": "Règlement UE",
    "date": "2012",
    "notice": false
  },
  {
    "id": "E83",
    "domain": "DIPR",
    "priority": 2,
    "author": "HCCH",
    "title": "Convention sur les accords d’élection de for",
    "reading": "Lire les art. 1–3, 5–6 et 8–9. Identifier la compétence du tribunal élu et les effets du jugement.",
    "kind": "Traité",
    "date": "2005",
    "notice": false
  },
  {
    "id": "E84",
    "domain": "DIPR",
    "priority": 2,
    "author": "HCCH",
    "title": "Convention sur la reconnaissance et l’exécution des jugements étrangers",
    "reading": "Lire les art. 1–2, 4–7 et 13. Examiner les bases de reconnaissance et les motifs de refus ; vérifier les parties et l’entrée en vigueur.",
    "kind": "Traité",
    "date": "2019",
    "notice": false
  },
  {
    "id": "E85",
    "domain": "DOC",
    "priority": 3,
    "author": "Bethlehem et al. (dir.)",
    "title": "The Oxford Handbook of International Trade Law",
    "reading": "À la bibliothèque : repérer les chapitres consacrés aux institutions de l’OMC, aux obligations matérielles et au règlement des différends.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E86",
    "domain": "DOC",
    "priority": 3,
    "author": "Van den Bossche & Zdouc",
    "title": "The Law and Policy of the World Trade Organization",
    "reading": "Lire dans l’édition disponible les développements sur NPF, traitement national, accès aux marchés et exceptions ; rapprocher chaque principe du texte de l’OMC.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E87",
    "domain": "DOC",
    "priority": 3,
    "author": "Jan H. Dalhuisen",
    "title": "Dalhuisen on Transnational and Comparative Commercial, Financial and Trade Law",
    "reading": "Repérer les volumes sur la lex mercatoria, le contrat transnational et le droit financier ; comparer règles étatiques et normes transnationales.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E88",
    "domain": "DOC",
    "priority": 3,
    "author": "James Crawford",
    "title": "Brownlie’s Principles of Public International Law",
    "reading": "Étudier les sources, les sujets, la juridiction et la responsabilité internationale ; mettre en relation les propositions doctrinales et les sources primaires.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E89",
    "domain": "DOC",
    "priority": 3,
    "author": "Blackaby et al.",
    "title": "Redfern and Hunter on International Arbitration",
    "reading": "Étudier convention d’arbitrage, constitution du tribunal, procédure, sentence et exécution. Comparer avec la Convention de New York et la Loi type.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E90",
    "domain": "DOC",
    "priority": 3,
    "author": "Daillier, Forteau, Pellet et Miron",
    "title": "Droit international public",
    "reading": "Étudier sources, sujets, compétences et responsabilité ; relever les arrêts et textes cités dans l’édition consultée.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E91",
    "domain": "DOC",
    "priority": 3,
    "author": "Dupuy & Kerbrat",
    "title": "Droit international public",
    "reading": "Comparer les chapitres sur formation du droit, sujets, responsabilité et règlement pacifique des différends.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E92",
    "domain": "DOC",
    "priority": 3,
    "author": "Jacquet, Delebecque & Corneloup",
    "title": "Droit du commerce international",
    "reading": "Étudier les sources, contrats internationaux, vente, modes de règlement des litiges et rapports entre droit matériel et conflits de lois.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E93",
    "domain": "DOC",
    "priority": 3,
    "author": "Bureau & Muir Watt",
    "title": "Droit international privé",
    "reading": "Étudier méthode conflictuelle, qualification, compétence internationale et reconnaissance des décisions.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E94",
    "domain": "DOC",
    "priority": 3,
    "author": "Seraglini & Ortscheidt",
    "title": "Droit de l’arbitrage interne et international",
    "reading": "Étudier la convention d’arbitrage, le tribunal arbitral, le contrôle du juge et le régime français de la sentence internationale.",
    "kind": "Doctrine",
    "date": "",
    "notice": true
  },
  {
    "id": "E95",
    "domain": "REF",
    "priority": 3,
    "author": "University of Michigan Law Library",
    "title": "International Trade Law — Treatise Finder",
    "reading": "Repérer les traités doctrinaux et ressources de recherche ; vérifier la disponibilité et l’édition avant de citer.",
    "kind": "Guide documentaire",
    "date": "",
    "notice": false
  },
  {
    "id": "E96",
    "domain": "REF",
    "priority": 3,
    "author": "OMC",
    "title": "Textes juridiques de l’OMC et Index analytique",
    "reading": "Rechercher un article, puis les rapports et passages qui l’interprètent. Distinguer texte de l’accord, jurisprudence et commentaire.",
    "kind": "Base documentaire",
    "date": "",
    "notice": false
  },
  {
    "id": "E97",
    "domain": "REF",
    "priority": 3,
    "author": "ONU",
    "title": "Recueil des Traités des Nations Unies (RTNU / UNTS)",
    "reading": "Rechercher un traité par titre, date et numéro d’enregistrement ; vérifier les versions, réserves et renseignements sur les parties dans les ressources officielles.",
    "kind": "Base documentaire",
    "date": "",
    "notice": false
  }
]);
READING_DATA.sources.push(...[
  {
    "id": "A34",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Charte des Nations Unies",
    "date": "1945",
    "related": "E48",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.un.org/fr/about-us/un-charter"
  },
  {
    "id": "A35",
    "domain": "DIP",
    "type": "Traité",
    "author": "CIJ",
    "title": "Statut de la Cour internationale de Justice",
    "date": "1945",
    "related": "E49",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.un.org/fr/about-us/un-charter/statute-of-the-international-court-of-justice"
  },
  {
    "id": "A36",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Convention de Vienne sur le droit des traités",
    "date": "1969",
    "related": "E50",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://legal.un.org/ilc/texts/instruments/french/conventions/1_1_1969.pdf"
  },
  {
    "id": "A37",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Convention de Vienne sur les relations diplomatiques",
    "date": "1961",
    "related": "E51",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://legal.un.org/ilc/texts/instruments/french/conventions/9_1_1961.pdf"
  },
  {
    "id": "A38",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Convention de Vienne sur les relations consulaires",
    "date": "1963",
    "related": "E52",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://legal.un.org/ilc/texts/instruments/french/conventions/9_2_1963.pdf"
  },
  {
    "id": "A39",
    "domain": "DIP",
    "type": "Articles de la CDI",
    "author": "CDI",
    "title": "Articles sur la responsabilité de l’État",
    "date": "2001",
    "related": "E53",
    "access": "Articles et commentaires officiels · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Les articles de la CDI ne constituent pas un traité ; distinguer codification coutumière et développement progressif.",
    "url": "https://legal.un.org/ilc/texts/instruments/french/commentaries/9_6_2001.pdf"
  },
  {
    "id": "A40",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Convention sur le droit de la mer (Montego Bay)",
    "date": "1982",
    "related": "E54",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_f.pdf"
  },
  {
    "id": "A41",
    "domain": "DIP",
    "type": "Archives historiques",
    "author": "Traités européens",
    "title": "Traités d’Utrecht",
    "date": "1713",
    "related": "E55",
    "access": "Archive Yale · EN · extrait et contexte",
    "usage": "Lecture et vérification de la source.",
    "caution": "Archive partielle : ne constitue pas un recueil complet des traités.",
    "url": "https://avalon.law.yale.edu/18th_century/fr788-1n.asp"
  },
  {
    "id": "A42",
    "domain": "DIP",
    "type": "Traité",
    "author": "Secrétariat du Traité",
    "title": "Traité sur l’Antarctique",
    "date": "1959",
    "related": "E56",
    "access": "Portail officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.ats.aq/f/antarctictreaty.html"
  },
  {
    "id": "A43",
    "domain": "DIP",
    "type": "Traité",
    "author": "ONU",
    "title": "Traité sur l’espace extra-atmosphérique",
    "date": "1967",
    "related": "E57",
    "access": "Recueil officiel ONU · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://treaties.un.org/Pages/showDetails.aspx?clang=_fr&objid=0800000280128cbd"
  },
  {
    "id": "A44",
    "domain": "DHI",
    "type": "Déclaration",
    "author": "ONU",
    "title": "Déclaration universelle des droits de l’homme",
    "date": "1948",
    "related": "E58",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.un.org/fr/about-us/universal-declaration-of-human-rights"
  },
  {
    "id": "A45",
    "domain": "DHI",
    "type": "Traité",
    "author": "ONU",
    "title": "Pacte international relatif aux droits civils et politiques",
    "date": "1966",
    "related": "E59",
    "access": "Recueil HCDH officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.ohchr.org/sites/default/files/Documents/Publications/CoreInternationalHumanRightsTreaties_fr.pdf"
  },
  {
    "id": "A46",
    "domain": "DHI",
    "type": "Traité",
    "author": "ONU",
    "title": "Pacte international relatif aux droits économiques, sociaux et culturels",
    "date": "1966",
    "related": "E60",
    "access": "Recueil HCDH officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.ohchr.org/sites/default/files/Documents/Publications/CoreInternationalHumanRightsTreaties_fr.pdf"
  },
  {
    "id": "A47",
    "domain": "DHI",
    "type": "Traité",
    "author": "Conseil de l’Europe",
    "title": "Convention européenne des droits de l’homme",
    "date": "1950",
    "related": "E61",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.echr.coe.int/fr/d/convention_fra"
  },
  {
    "id": "A48",
    "domain": "DHI",
    "type": "Traités",
    "author": "États parties / CICR",
    "title": "Conventions de Genève",
    "date": "1949",
    "related": "E62",
    "access": "Base de traités du CICR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://ihl-databases.icrc.org/en/ihl-treaties"
  },
  {
    "id": "A49",
    "domain": "DHI",
    "type": "Traités",
    "author": "États parties / CICR",
    "title": "Protocoles additionnels aux Conventions de Genève",
    "date": "1977",
    "related": "E63",
    "access": "Texte du Protocole I · CICR · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://ihl-databases.icrc.org/fr/ihl-treaties/api-1977"
  },
  {
    "id": "A50",
    "domain": "DHI",
    "type": "Traité",
    "author": "CPI",
    "title": "Statut de Rome de la Cour pénale internationale",
    "date": "1998",
    "related": "E64",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.icc-cpi.int/sites/default/files/Statut-de-Rome.pdf"
  },
  {
    "id": "A51",
    "domain": "OMC",
    "type": "Traité",
    "author": "OMC",
    "title": "Accord de Marrakech instituant l’OMC",
    "date": "1994",
    "related": "E65",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/marag_f.htm"
  },
  {
    "id": "A52",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "GATT / OMC",
    "title": "Accord général sur les tarifs douaniers et le commerce (GATT)",
    "date": "1947 / 1994",
    "related": "E66",
    "access": "Texte officiel du GATT 1994 · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/gatt94_f.htm"
  },
  {
    "id": "A53",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Accord général sur le commerce des services (AGCS / GATS)",
    "date": "1994",
    "related": "E67",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/gats_f.htm"
  },
  {
    "id": "A54",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Accord sur les ADPIC (TRIPS)",
    "date": "1994, amendé",
    "related": "E68",
    "access": "Texte officiel amendé · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/31bis_trips_01_f.htm"
  },
  {
    "id": "A55",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Mémorandum sur le règlement des différends (DSU)",
    "date": "1994",
    "related": "E69",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/dsu_f.htm"
  },
  {
    "id": "A56",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Accord sur les obstacles techniques au commerce (OTC)",
    "date": "1994",
    "related": "E70",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/tbt_f.htm"
  },
  {
    "id": "A57",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Accord sur les mesures sanitaires et phytosanitaires (SPS)",
    "date": "1994",
    "related": "E71",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/sps_f.htm"
  },
  {
    "id": "A58",
    "domain": "OMC",
    "type": "Accord commercial",
    "author": "OMC",
    "title": "Accord sur les subventions et les mesures compensatoires (SMC)",
    "date": "1994",
    "related": "E72",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/docs_f/legal_f/scm_f.htm"
  },
  {
    "id": "A59",
    "domain": "DCI",
    "type": "Traité",
    "author": "CNUDCI",
    "title": "Convention de Vienne sur la vente internationale (CVIM / CISG)",
    "date": "1980",
    "related": "E73",
    "access": "Portail et texte officiels · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://uncitral.un.org/fr/texts/salegoods/conventions/sale_of_goods/cisg"
  },
  {
    "id": "A60",
    "domain": "DCI",
    "type": "Principes non contraignants",
    "author": "UNIDROIT",
    "title": "Principes relatifs aux contrats du commerce international",
    "date": "2016",
    "related": "E74",
    "access": "PDF officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.unidroit.org/wp-content/uploads/2021/06/Unidroit-Principles-2016-French-i.pdf"
  },
  {
    "id": "A61",
    "domain": "DCI",
    "type": "Règles contractuelles",
    "author": "CCI / ICC",
    "title": "Incoterms® 2020",
    "date": "2020",
    "related": "E75",
    "access": "Présentation officielle · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Présentation ou accès conditionnel : consulter les règles complètes dans une édition autorisée.",
    "url": "https://iccwbo.org/business-solutions/incoterms-rules/"
  },
  {
    "id": "A62",
    "domain": "DCI",
    "type": "Règles contractuelles",
    "author": "CCI / ICC",
    "title": "Règles et usances uniformes relatives aux crédits documentaires (RUU 600)",
    "date": "2007",
    "related": "E76",
    "access": "ICC Digital Library · accès selon abonnement",
    "usage": "Lecture et vérification de la source.",
    "caution": "Présentation ou accès conditionnel : consulter les règles complètes dans une édition autorisée.",
    "url": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ"
  },
  {
    "id": "A63",
    "domain": "ARB",
    "type": "Traité",
    "author": "CNUDCI",
    "title": "Convention de New York sur les sentences arbitrales",
    "date": "1958",
    "related": "E77",
    "access": "Portail et texte officiels · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://uncitral.un.org/fr/texts/arbitration/conventions/foreign_arbitral_awards"
  },
  {
    "id": "A64",
    "domain": "ARB",
    "type": "Traité",
    "author": "CIRDI / ICSID",
    "title": "Convention de Washington (CIRDI)",
    "date": "1965",
    "related": "E78",
    "access": "Convention et règlements officiels · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://icsid.worldbank.org/fr/ressources/reglements"
  },
  {
    "id": "A65",
    "domain": "ARB",
    "type": "Loi type",
    "author": "CNUDCI",
    "title": "Loi type sur l’arbitrage commercial international",
    "date": "1985 / 2006",
    "related": "E79",
    "access": "Portail et texte officiels · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://uncitral.un.org/fr/texts/arbitration/modellaw/commercial_arbitration"
  },
  {
    "id": "A66",
    "domain": "DIPR",
    "type": "Règlement UE",
    "author": "Union européenne",
    "title": "Règlement Rome I (593/2008)",
    "date": "2008",
    "related": "E80",
    "access": "EUR-Lex · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://eur-lex.europa.eu/eli/reg/2008/593/oj?locale=fr"
  },
  {
    "id": "A67",
    "domain": "DIPR",
    "type": "Règlement UE",
    "author": "Union européenne",
    "title": "Règlement Rome II (864/2007)",
    "date": "2007",
    "related": "E81",
    "access": "EUR-Lex · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://eur-lex.europa.eu/eli/reg/2007/864/oj/fra"
  },
  {
    "id": "A68",
    "domain": "DIPR",
    "type": "Règlement UE",
    "author": "Union européenne",
    "title": "Règlement Bruxelles I bis (1215/2012)",
    "date": "2012",
    "related": "E82",
    "access": "EUR-Lex · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://eur-lex.europa.eu/eli/reg/2012/1215/oj?locale=fr"
  },
  {
    "id": "A69",
    "domain": "DIPR",
    "type": "Traité",
    "author": "HCCH",
    "title": "Convention sur les accords d’élection de for",
    "date": "2005",
    "related": "E83",
    "access": "Texte officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.hcch.net/fr/instruments/conventions/full-text/?cid=98"
  },
  {
    "id": "A70",
    "domain": "DIPR",
    "type": "Traité",
    "author": "HCCH",
    "title": "Convention sur la reconnaissance et l’exécution des jugements étrangers",
    "date": "2019",
    "related": "E84",
    "access": "Texte officiel · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.hcch.net/en/instruments/conventions/full-text/?cid=137"
  },
  {
    "id": "A71",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Bethlehem et al. (dir.)",
    "title": "The Oxford Handbook of International Trade Law",
    "date": "",
    "related": "E85",
    "access": "Notice éditeur · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://academic.oup.com/edited-volume/43515"
  },
  {
    "id": "A72",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Van den Bossche & Zdouc",
    "title": "The Law and Policy of the World Trade Organization",
    "date": "",
    "related": "E86",
    "access": "Notice éditeur · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://www.cambridge.org/highereducation/books/the-law-and-policy-of-the-world-trade-organization/E809B5B4F9978949103F1609A3067D05"
  },
  {
    "id": "A73",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Jan H. Dalhuisen",
    "title": "Dalhuisen on Transnational and Comparative Commercial, Financial and Trade Law",
    "date": "",
    "related": "E87",
    "access": "Catalogue éditeur · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://www.bloomsbury.com/media/0upnklcv/law-hart-_oct-dec_2023.pdf#page=4"
  },
  {
    "id": "A74",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "James Crawford",
    "title": "Brownlie’s Principles of Public International Law",
    "date": "",
    "related": "E88",
    "access": "Notice éditeur · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://academic.oup.com/oxford-law-pro/book/58822"
  },
  {
    "id": "A75",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Blackaby et al.",
    "title": "Redfern and Hunter on International Arbitration",
    "date": "",
    "related": "E89",
    "access": "Notice éditeur · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://academic.oup.com/oxford-law-pro/book/57093"
  },
  {
    "id": "A76",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Daillier, Forteau, Pellet et Miron",
    "title": "Droit international public",
    "date": "",
    "related": "E90",
    "access": "Notice éditeur · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://www.lgdj-editions.fr/livres/droit-international-public/9782275037103"
  },
  {
    "id": "A77",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Dupuy & Kerbrat",
    "title": "Droit international public",
    "date": "",
    "related": "E91",
    "access": "Notice bibliographique BnF · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://nouveautes-editeurs.bnf.fr/accueil?id_declaration=10000001400906&titre_livre=Droit_international_public._18e_%C3%A9d."
  },
  {
    "id": "A78",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Jacquet, Delebecque & Corneloup",
    "title": "Droit du commerce international",
    "date": "",
    "related": "E92",
    "access": "Notice bibliothèque éditeur · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://bibliotheque.lefebvre-dalloz.fr/ouvrage/precis/droit-commerce-international_9782247094714"
  },
  {
    "id": "A79",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Bureau & Muir Watt",
    "title": "Droit international privé",
    "date": "",
    "related": "E93",
    "access": "Notice libraire · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://www.decitre.fr/livres/droit-international-prive-9782130787556.html"
  },
  {
    "id": "A80",
    "domain": "DOC",
    "type": "Doctrine",
    "author": "Seraglini & Ortscheidt",
    "title": "Droit de l’arbitrage interne et international",
    "date": "",
    "related": "E94",
    "access": "Notice éditeur · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Notice / accès institutionnel ou achat éventuel ; le texte intégral n’est pas fourni.",
    "url": "https://www.lgdj-editions.fr/livres/droit-de-larbitrage-interne-et-international/9782275042459"
  },
  {
    "id": "A81",
    "domain": "REF",
    "type": "Guide documentaire",
    "author": "University of Michigan Law Library",
    "title": "International Trade Law — Treatise Finder",
    "date": "",
    "related": "E95",
    "access": "Guide de bibliothèque universitaire · EN",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://libguides.law.umich.edu/c.php?g=38146&p=242879"
  },
  {
    "id": "A82",
    "domain": "REF",
    "type": "Base documentaire",
    "author": "OMC",
    "title": "Textes juridiques de l’OMC et Index analytique",
    "date": "",
    "related": "E96",
    "access": "Index analytique officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://www.wto.org/french/res_f/publications_f/analytical_index_f.htm"
  },
  {
    "id": "A83",
    "domain": "REF",
    "type": "Base documentaire",
    "author": "ONU",
    "title": "Recueil des Traités des Nations Unies (RTNU / UNTS)",
    "date": "",
    "related": "E97",
    "access": "Recueil officiel · FR",
    "usage": "Lecture et vérification de la source.",
    "caution": "Vérifier la version, les amendements et le statut applicable lorsque nécessaire.",
    "url": "https://treaties.un.org/Pages/DB.aspx?path=DB%2FUNTS%2FpageIntro_fr.xml"
  },
  {
    "id": "A84",
    "domain": "OMC",
    "type": "Référence",
    "author": "OMC",
    "title": "GATT de 1947 — texte incorporé",
    "date": "",
    "related": "E66",
    "access": "Texte officiel · FR",
    "usage": "Lecture complémentaire.",
    "caution": "",
    "url": "https://www.wto.org/french/docs_f/legal_f/gatt47_f.htm"
  },
  {
    "id": "A85",
    "domain": "DHI",
    "type": "Référence",
    "author": "CICR",
    "title": "Protocole II (1977)",
    "date": "",
    "related": "E63",
    "access": "Base de traités du CICR · FR",
    "usage": "Lecture complémentaire.",
    "caution": "",
    "url": "https://ihl-databases.icrc.org/fr/ihl-treaties/apii-1977"
  },
  {
    "id": "A86",
    "domain": "ARB",
    "type": "Référence",
    "author": "CIRDI",
    "title": "Convention — compétence du Centre (chapitre II)",
    "date": "",
    "related": "E78",
    "access": "Texte officiel · FR",
    "usage": "Lecture complémentaire.",
    "caution": "",
    "url": "https://icsid.worldbank.org/fr/reglement/convention/convention-cirdi/chapitre-II"
  },
  {
    "id": "A87",
    "domain": "REF",
    "type": "Référence",
    "author": "OMC",
    "title": "Textes juridiques de l’OMC",
    "date": "",
    "related": "E96",
    "access": "Textes officiels · FR",
    "usage": "Lecture complémentaire.",
    "caution": "",
    "url": "https://www.wto.org/french/docs_f/legal_f/legal_f.htm"
  },
  {
    "id": "A88",
    "domain": "DIP",
    "type": "Référence",
    "author": "ONU",
    "title": "État du traité et déclarations",
    "date": "",
    "related": "E54",
    "access": "Recueil ONU · FR",
    "usage": "Lecture complémentaire.",
    "caution": "",
    "url": "https://treaties.un.org/pages/ViewDetailsIII.aspx?chapter=21&clang=_fr&mtdsg_no=XXI-6&src=IND"
  }
]);

/* Reviewed reading additions — stable IDs, December 2026. */
READING_DATA.books.push(...[
  {
    "id": "E98",
    "domain": "P",
    "priority": 1,
    "author": "Jean-Jacques Rousseau",
    "title": "Du contrat social",
    "date": "1762",
    "reading": "Texte intégral, livres I–IV. Priorité : I, ch. 6–8 ; II, ch. 1–6 ; III, ch. 1–2 ; IV, ch. 1–2. Distinguer pacte social, volonté générale, souveraineté, liberté civile et gouvernement."
  },
  {
    "id": "E99",
    "domain": "P",
    "priority": 3,
    "author": "Robert Greene",
    "title": "The 48 Laws of Power",
    "date": "1998",
    "notice": true,
    "reading": "Lecture complémentaire critique (EN). Préface, puis les 48 lois ; analyser les exemples historiques, distinguer récit et preuve, confronter pouvoir, légitimité et éthique. Essai de stratégie populaire, non manuel universitaire ni source juridique."
  }
]);
READING_DATA.sources.push(...[
  {
    "id": "A89",
    "domain": "P",
    "type": "Texte intégral",
    "author": "Jean-Jacques Rousseau",
    "title": "Du contrat social — édition de 1762, texte intégral",
    "date": "1762",
    "related": "E98",
    "access": "Texte intégral libre · FR · Wikisource",
    "usage": "Lire la transcription de l’édition Marc Michel Rey, Amsterdam (1762).",
    "caution": "Transcription du texte historique, distincte du fichier mozambook 2001.",
    "url": "https://fr.wikisource.org/wiki/Du_contrat_social/%C3%89dition_1762/Texte_entier"
  },
  {
    "id": "A90",
    "domain": "P",
    "type": "Notice bibliographique",
    "author": "Bibliothèque nationale de France",
    "title": "Du contract social — notice de l’édition de 1762",
    "date": "1762",
    "related": "E98",
    "access": "Catalogue BnF · FR",
    "usage": "Vérifier l’édition originale et son identification bibliographique.",
    "caution": "Le PDF fourni est une remise en page de 2001 (171 pages), non un fac-similé original. Les quatre livres et 48 chapitres sont présents ; aucune collation ligne à ligne.",
    "url": "https://catalogue.bnf.fr/ark%3A/12148/cb32588839b"
  },
  {
    "id": "A91",
    "domain": "P",
    "type": "Notice éditeur",
    "author": "Penguin Random House",
    "title": "The 48 Laws of Power — Penguin eBook",
    "date": "1998",
    "related": "E99",
    "access": "Notice éditeur · EN · eISBN 9781101042458",
    "usage": "Identifier et obtenir une édition autorisée.",
    "caution": "Le PDF fourni (454 pages) contient les 48 lois, bibliographie et index ; conversion Calibre et provenance non certifiée. Notice, pas un PDF libre.",
    "url": "https://www.penguinrandomhouse.com/books/330912/the-48-laws-of-power-by-robert-greene/9781101042458/"
  }
]);

/* Multiple reading editions; one canonical reading and progress record. */
const READING_EDITIONS = {
  "E04": [
    {
      "id": "cannan-v1",
      "title": "Cannan · Volume I",
      "badge": "Scholarly edition · recommended",
      "detail": "1904 · 462 pages · Books I–III + IV, chapters I–III · Introduction and editorial notes",
      "action": "Open PDF",
      "url": "https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/237/Smith_0206-01_EBk_v6.0.pdf",
      "provider": "Online Library of Liberty",
      "notice": "Searchable PDF of the 1904 edition."
    },
    {
      "id": "cannan-v2",
      "title": "Cannan · Volume II",
      "badge": "Scholarly edition · continuation",
      "detail": "1904 · 400 pages · Book IV, chapters IV–IX + Book V · Trade, taxation, public debt, appendix",
      "action": "Open PDF",
      "url": "https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/119/Smith_0206-02_EBk_v6.0.pdf",
      "provider": "Online Library of Liberty",
      "notice": "Searchable PDF of the 1904 edition."
    },
    {
      "id": "elecbook",
      "title": "ElecBook Classics · Complete",
      "badge": "Single-volume reading edition",
      "detail": "1998 · 1,282 pages · Books I–V in one file",
      "action": "Open on Scribd",
      "url": "https://www.scribd.com/document/394007249/Adam-Smith-The-Wealth-of-Nations-pdf",
      "provider": "Scribd · ElecBook Classics",
      "notice": "Public preview contains the ending; downloaded file not independently verified. Scribd access may require an account."
    }
  ]
};
READING_DATA.sources.push(...[
  {
    "id": "A92",
    "domain": "Guides Smith",
    "type": "Texte primaire",
    "author": "Adam Smith",
    "title": "Cannan · Volume I",
    "date": "1904",
    "related": "E04",
    "access": "Online Library of Liberty · 1904 · 462 pages · Books I–III + IV, chapters I–III · Introduction and editorial notes",
    "usage": "Scholarly edition · recommended",
    "caution": "Searchable PDF of the 1904 edition.",
    "url": "https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/237/Smith_0206-01_EBk_v6.0.pdf"
  },
  {
    "id": "A93",
    "domain": "Guides Smith",
    "type": "Texte primaire",
    "author": "Adam Smith",
    "title": "Cannan · Volume II",
    "date": "1904",
    "related": "E04",
    "access": "Online Library of Liberty · 1904 · 400 pages · Book IV, chapters IV–IX + Book V · Trade, taxation, public debt, appendix",
    "usage": "Scholarly edition · continuation",
    "caution": "Searchable PDF of the 1904 edition.",
    "url": "https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/119/Smith_0206-02_EBk_v6.0.pdf"
  },
  {
    "id": "A94",
    "domain": "Guides Smith",
    "type": "Texte primaire",
    "author": "Adam Smith",
    "title": "ElecBook Classics · Complete",
    "date": "1998",
    "related": "E04",
    "access": "Scribd · ElecBook Classics · 1998 · 1,282 pages · Books I–V in one file",
    "usage": "Single-volume reading edition",
    "caution": "Public preview contains the ending; downloaded file not independently verified. Scribd access may require an account.",
    "url": "https://www.scribd.com/document/394007249/Adam-Smith-The-Wealth-of-Nations-pdf"
  }
]);
