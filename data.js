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
      "reading": "Livres I, IV, V (vol. 2 : A01)"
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
