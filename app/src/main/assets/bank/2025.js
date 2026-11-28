Catalog.add(2025, [
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Racines et puissances",
    "lead": "Les parenthèses fixent l’ordre des opérations. Décide si l’affirmation est vraie.",
    "items": [
      [
        "I-A",
        "[(√8)²(√3)⁵] / [6³√6(√2)⁻⁵] = 4/3.",
        "V",
        "Le numérateur vaut 2³×3⁵ᐟ². Le dénominateur vaut 2×3⁷ᐟ² après regroupement. Le quotient est 4/3."
      ],
      [
        "I-B",
        "(8¹⁰−4¹⁰)/(10¹⁰−8¹⁰)=2¹⁰.",
        "F",
        "Le numérateur est inférieur à 8¹⁰ et le dénominateur dépasse 8¹⁰ car (10/8)¹⁰>2. Le quotient est inférieur à 1."
      ],
      [
        "I-C",
        "2+4/[1−3/(2−5/3)]=3/2.",
        "V",
        "De l’intérieur vers l’extérieur : 2−5/3=1/3, puis 1−9=−8 et enfin 2−1/2=3/2."
      ],
      [
        "I-D",
        "Pour a≠0 et n naturel, (aⁿ)² / [(aⁿ+aⁿ)/2] = aⁿ.",
        "V",
        "La moyenne de deux nombres égaux à aⁿ vaut aⁿ. Ce nombre est non nul, donc on simplifie."
      ],
      [
        "I-E",
        "Pour tout a≥1, [√(a−√a)+√(a+√a)]²=2a.",
        "F",
        "Le développement ajoute 2√(a²−a). Ce terme est strictement positif dès que a>1."
      ],
      [
        "I-F",
        "ln(10⁵)−ln(10³)−ln(0,01)=2ln(100).",
        "V",
        "Le membre de gauche vaut (5−3+2)ln 10=4ln 10. Le membre de droite aussi."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Un paramètre dans l’équation",
    "lead": "Le paramètre m est réel.",
    "items": [
      [
        "II-A",
        "x²+(m+1)x+1=0 est sans solution réelle exactement pour −3<m<1.",
        "V",
        "Le discriminant (m+1)²−4 est négatif exactement si −2<m+1<2."
      ],
      [
        "II-B",
        "Si m<2, les solutions de (x−m)/(m−2)>3 sont les x>4m−6.",
        "F",
        "Multiplie par m−2, qui est négatif. Le sens s’inverse et donne x<4m−6."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Le sens des inégalités",
    "lead": "x et y sont des réels non nuls avec x≤2y.",
    "items": [
      [
        "III-A",
        "On a nécessairement x²≤2xy.",
        "F",
        "Pour x=−1 et y=1, l’hypothèse est vraie mais 1≤−2 est faux."
      ],
      [
        "III-B",
        "On a nécessairement 2x≤x+2y.",
        "V",
        "Ajoute simplement x de chaque côté de x≤2y."
      ],
      [
        "III-C",
        "On a nécessairement x²≤4y².",
        "F",
        "Prends x=−3 et y=1. On a bien −3≤2, mais 9>4."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Fonctions",
    "title": "Deux asymptotes",
    "lead": "f(x)=(exp(x)−1)/(exp(x)+1) sur ℝ.",
    "items": [
      [
        "IV-A",
        "La courbe a pour asymptote y=1.",
        "V",
        "En +∞, divise en haut et en bas par exp(x). Le quotient tend vers 1."
      ],
      [
        "IV-B",
        "La courbe a pour asymptote y=−1.",
        "V",
        "En −∞, exp(x) tend vers zéro, donnant −1/1."
      ],
      [
        "IV-C",
        "La droite x=1 est une asymptote.",
        "F",
        "Le dénominateur est positif en 1 et f y est continue. La limite y est finie."
      ],
      [
        "IV-D",
        "f est décroissante sur ℝ.",
        "F",
        "Sa dérivée vaut 2exp(x)/(exp(x)+1)² et reste positive."
      ],
      [
        "IV-E",
        "Pour tout x, f(−x)=(1−exp(x))/(1+exp(x)).",
        "V",
        "Multiplie numérateur et dénominateur de f(−x) par exp(x)."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une suite encadrée",
    "lead": "Pour tout n≥1, la distance entre uₙ et 1 est au plus 1/n.",
    "items": [
      [
        "V-A",
        "Pour tout n≥1, −1−1/n ≤ uₙ ≤ −1+1/n.",
        "F",
        "L’encadrement est centré en 1. La suite constante 1 vérifie l’hypothèse mais pas la conclusion."
      ],
      [
        "V-B",
        "La suite est majorée par 2.",
        "V",
        "uₙ≤1+1/n≤2."
      ],
      [
        "V-C",
        "La suite est minorée par 0.",
        "V",
        "uₙ≥1−1/n≥0."
      ],
      [
        "V-D",
        "La suite converge vers 0.",
        "F",
        "Les deux bornes 1−1/n et 1+1/n tendent vers 1. Le théorème des gendarmes impose la limite 1."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Les grains de l’échiquier",
    "lead": "On place 1 grain sur la première des 64 cases, puis on double à chaque case.",
    "items": [
      [
        "VI-A",
        "La dernière case porte 2⁶³ grains.",
        "V",
        "De la case 1 à la case 64, il y a 63 doublements."
      ],
      [
        "VI-B",
        "Le total sur les 64 cases vaut 2⁶⁴−1.",
        "V",
        "La somme des puissances de 2 de l’exposant 0 à l’exposant 63 vaut (2⁶⁴−1)/(2−1)."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Produits et normes",
    "lead": "Dans un repère orthonormé, u=(−3+√6 ; √3+3√2) et v=(−3 ; 3√2).",
    "items": [
      [
        "VII-A",
        "u · v = 27.",
        "V",
        "Les produits sont 9−3√6 et 3√6+18. En les ajoutant, les radicaux s’annulent."
      ],
      [
        "VII-B",
        "La norme de u vaut 2√6.",
        "F",
        "En développant les carrés des deux coordonnées, on trouve 15−6√6+21+6√6=36. La norme vaut 6."
      ],
      [
        "VII-C",
        "La norme de v vaut 27.",
        "F",
        "27 est le carré de la norme : 9+18. La norme vaut 3√3."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "L’angle du triangle",
    "lead": "AB=√3−1, AB · AC (produit des vecteurs) vaut 2 et cos(BAC)=√2/2.",
    "items": [
      [
        "VIII-A",
        "AC=√6+√2.",
        "V",
        "Isole AC dans 2=AB×AC×cos(BAC). On obtient 2√2/(√3−1), puis on rationalise."
      ],
      [
        "VIII-B",
        "L’angle BAC mesure 30°.",
        "F",
        "Pour un angle intérieur, le cosinus √2/2 correspond à 45°."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Fonctions",
    "title": "Une fonction auxiliaire",
    "lead": "Sur ]0;+∞[, g(x)=2x³+ln(x)−2 et f(x)=(x³+1−ln x)/x. On appelle α la racine de g.",
    "items": [
      [
        "I-1",
        "Dresse les variations de g avec ses limites aux deux bornes.",
        "g croît de −∞ à +∞.",
        "g′(x)=6x²+1/x>0. Près de 0, ln x tend vers −∞. À l’infini, le cube et le logarithme tendent vers +∞."
      ],
      [
        "I-2",
        "Montre que g(x)=0 possède une unique solution.",
        "α=1 est l’unique solution.",
        "g est strictement croissante et g(1)=2+0−2=0. Aucun autre point ne peut avoir la même image."
      ],
      [
        "I-3",
        "Donne le tableau de signe de g.",
        "Négative avant α, nulle en α, positive après α.",
        "Compare g(x) à g(α)=0 avec la stricte croissance."
      ],
      [
        "I-4",
        "Exprime f′ à l’aide de g et détaille la dérivation.",
        "f′(x)=g(x)/x²",
        "(3x²−1/x)x−(x³+1−ln x)=2x³+ln x−2. Divise ce numérateur par x²."
      ],
      [
        "I-5-a",
        "Détermine la limite de f en 0⁺.",
        "+∞",
        "Le numérateur tend vers +∞, car −ln x tend vers +∞. Le dénominateur tend vers 0 par valeurs positives."
      ],
      [
        "I-5-b",
        "Détermine la limite de f en +∞.",
        "+∞",
        "Écris f=x²+1/x−(ln x)/x. Les deux derniers termes tendent vers 0."
      ],
      [
        "I-6",
        "Dresse les variations de f en indiquant α, f(α) et les limites.",
        "De +∞ à f(α) en décroissant, puis de f(α) à +∞ en croissant.",
        "Le signe de f′ est celui de g, donc change de − à + en α. Ici α=1 et f(1)=2."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Géométrie",
    "title": "Un triangle sur une sphère",
    "lead": "Dans l’espace orthonormé, A(1;2;3), B(−3;0;1), C(0;0;4). I est le milieu de [AB]. P passe par I et est perpendiculaire à (AB). S est la sphère de diamètre [AB].",
    "items": [
      [
        "II-1",
        "Donne les coordonnées de AB et AC.",
        "AB=(−4;−2;−2), AC=(−1;−2;1).",
        "Soustrais dans chaque cas les coordonnées du point A."
      ],
      [
        "II-2",
        "Calcule la longueur AB en simplifiant la racine.",
        "2√6",
        "Le carré de la longueur vaut 16+4+4=24."
      ],
      [
        "II-3-a",
        "Pourquoi A, B et C ne sont-ils pas alignés ?",
        "AB et AC ne sont pas colinéaires.",
        "Le rapport des abscisses de AB et AC vaut 4, celui des ordonnées vaut 1. Il n’y a pas de facteur commun."
      ],
      [
        "II-3-b",
        "Vérifie l’équation x−y−z+4=0 du plan (ABC).",
        "Les trois points non alignés vérifient l’équation.",
        "Substitue A : 1−2−3+4=0. Puis B : −3−0−1+4=0. Enfin C : 0−0−4+4=0."
      ],
      [
        "II-4-a",
        "Quelles sont les coordonnées de I ?",
        "I(−1;1;2)",
        "Fais la moyenne des coordonnées de A et de B."
      ],
      [
        "II-4-b",
        "Trouve une équation cartésienne de P.",
        "2x+y+z−1=0",
        "La normale (2;1;1) est colinéaire à AB. En I, le membre 2x+y+z vaut 1."
      ],
      [
        "II-5-a",
        "Pourquoi P et (ABC) sont-ils sécants selon une droite D ?",
        "Les vecteurs normaux ne sont pas colinéaires.",
        "Les normales (2;1;1) et (1;−1;−1) ne sont pas proportionnelles. Les plans ne sont donc pas parallèles."
      ],
      [
        "II-5-b",
        "Paramètre la droite D.",
        "(−1;t;3−t), t réel.",
        "Combine x−y−z=−4 et 2x+y+z=1. On obtient x=−1 et y+z=3."
      ],
      [
        "II-6-a",
        "Donne une équation de S.",
        "(x+1)²+(y−1)²+(z−2)²=6",
        "Le centre est I et le rayon est la moitié de 2√6."
      ],
      [
        "II-6-b",
        "Montre que C est sur S.",
        "IC²=6",
        "Le vecteur IC=(1;−1;2) a un carré de norme 1+1+4=6."
      ],
      [
        "II-6-c",
        "Prouve que le triangle ABC est rectangle en C.",
        "CA · CB = 0",
        "CA=(1;2;−1) et CB=(−3;0;−3). Le produit scalaire vaut −3+0+3."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Probabilités",
    "title": "Reconnaître le dé pipé",
    "lead": "Parmi 100 dés, 25 sont pipés. Un dé pipé donne un six avec probabilité 1/2, un autre avec probabilité 1/6. On choisit une seule fois le dé puis on le lance n fois indépendamment conditionnellement à ce choix. T signifie « pipé », Aₙ « uniquement des six ».",
    "items": [
      [
        "III-1",
        "Donne P(T), P(non T), P(A₁ sachant T) et P(A₁ sachant non T).",
        "1/4, 3/4, 1/2 et 1/6.",
        "La proportion de dés pipés est 25/100. Les deux probabilités conditionnelles viennent de la règle de chaque type de dé."
      ],
      [
        "III-2",
        "Quelle est la probabilité de faire un six au premier lancer ?",
        "#1/4",
        "Additionne les deux chemins : (1/4)(1/2)+(3/4)(1/6)=1/8+1/8."
      ],
      [
        "III-3",
        "Après un six, quelle est la probabilité que le dé soit pipé ?",
        "#1/2",
        "Divise P(T∩A₁)=1/8 par P(A₁)=1/4."
      ],
      [
        "III-4",
        "Exprime P(Aₙ sachant T), P(Aₙ sachant non T) et P(Aₙ).",
        "(1/2)ⁿ ; (1/6)ⁿ ; (1/4)(1/2)ⁿ+(3/4)(1/6)ⁿ.",
        "Multiplie les probabilités des lancers pour un type fixé. Pondère ensuite selon la proportion de chaque type de dé."
      ],
      [
        "III-5",
        "Trouve a>1 tel que P(T sachant Aₙ)=aⁿ/(aⁿ+3).",
        "#3",
        "Divise la probabilité conjointe (1/4)(1/2)ⁿ par P(Aₙ), puis multiplie numérateur et dénominateur par 4×6ⁿ."
      ],
      [
        "III-6",
        "Vers quelle limite tend P(T sachant Aₙ) ?",
        "#1",
        "Écris la fraction comme 1/(1+3/3ⁿ). Le second terme du dénominateur tend vers 0."
      ]
    ]
  }
]);
