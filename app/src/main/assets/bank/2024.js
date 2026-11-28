Catalog.add(2024, [
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Les identités de calcul",
    "lead": "Décide si l’affirmation est exacte.",
    "items": [
      [
        "I-A",
        "[(2√3)² × 12³ × 3²] / [3⁻⁴ × (√2)⁴] = 3¹⁰ × 2⁸.",
        "F",
        "Écris 12=2²×3 et (√2)⁴=2². L’exposant final de 2 vaut 2+6−2=6. Celui de 3 vaut 10."
      ],
      [
        "I-B",
        "2√27−(2√3−1)² = 10√3−13.",
        "V",
        "2√27=6√3. Le carré vaut 13−4√3. En soustrayant, on obtient l’égalité."
      ],
      [
        "I-C",
        "ln(e/4)+ln(1/(9e))+ln(36e)=1.",
        "V",
        "Le produit des trois arguments vaut e. Son logarithme vaut 1."
      ],
      [
        "I-D",
        "exp(2 ln 3+ln 5)+exp(−2 ln 5)=20.",
        "F",
        "Les termes valent 45 et 1/25. Leur somme dépasse 45."
      ],
      [
        "I-E",
        "Pour x≠−2 et x≠2, 2/(x+2)−1/(x−2)+8/(x²−4)=1/(x−2).",
        "V",
        "Le numérateur sur x²−4 vaut 2(x−2)−(x+2)+8=x+2. Simplifie."
      ],
      [
        "I-F",
        "[exp(2x)+2exp(x)+1]/[exp(x)+1]=exp(x)+1 pour tout x.",
        "V",
        "Le numérateur est le carré du dénominateur, qui est strictement positif."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Dériver et passer à la limite",
    "lead": "Pour chaque proposition, tiens compte du domaine de définition.",
    "items": [
      [
        "II-A",
        "La dérivée de exp(1/x) sur ℝ* est exp(1/x).",
        "F",
        "La dérivation en chaîne ajoute le facteur −1/x²."
      ],
      [
        "II-B",
        "F(x)=x√x est une primitive de f(x)=(3/2)√x sur [0;+∞[.",
        "V",
        "Pour x>0, dérive x puissance 3/2. En 0, le quotient différentiel à droite vaut √h et tend vers 0."
      ],
      [
        "II-C",
        "Pour x>0, la dérivée de (ln(3x))² vaut 2ln(3x)/(3x).",
        "F",
        "La dérivée de ln(3x) vaut 3/(3x)=1/x. Le résultat est 2ln(3x)/x."
      ],
      [
        "II-D",
        "Quand x tend vers 0 par valeurs positives, x ln(x)−x tend vers −∞.",
        "F",
        "Par croissance comparée, x ln x tend vers 0. La différence tend vers 0."
      ],
      [
        "II-E",
        "Quand x tend vers +∞, x exp(x)−ln(x) tend vers 0.",
        "F",
        "Pour x≥1, ln x≤x. L’expression dépasse x(exp(x)−1), qui tend vers +∞."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Une fonction rationnelle",
    "lead": "f(x)=3/(1−x) pour x≠1.",
    "items": [
      [
        "III-A",
        "Quand x tend vers 1 par valeurs inférieures, f(x) tend vers −∞.",
        "F",
        "Le dénominateur tend vers 0 par valeurs positives. La limite est +∞."
      ],
      [
        "III-B",
        "La tangente en x=−1 a pour équation y=3x/4+3/2.",
        "F",
        "La pente est 3/4 et f(−1)=3/2. Il faut y=3(x+1)/4+3/2, soit y=3x/4+9/4."
      ],
      [
        "III-C",
        "f est concave sur ]1;+∞[.",
        "V",
        "f″(x)=6/(1−x)³ est strictement négative sur cet intervalle."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Inverser les termes",
    "lead": "uₙ≠0 et vₙ=−2/uₙ pour tout entier naturel n.",
    "items": [
      [
        "IV-A",
        "Si tous les termes de u sont au moins 2, ceux de v sont au moins −1.",
        "V",
        "0<2/uₙ≤1. Multiplier par −1 inverse les inégalités."
      ],
      [
        "IV-B",
        "Si u est croissante, v est décroissante.",
        "F",
        "Avec uₙ=n+1, la suite vₙ=−2/(n+1) est strictement croissante."
      ],
      [
        "IV-C",
        "Si u converge, v converge.",
        "F",
        "uₙ=1/(n+1) tend vers 0. Alors vₙ=−2(n+1) diverge."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Les cinq lancers",
    "lead": "On lance cinq fois un dé équilibré, indépendamment.",
    "items": [
      [
        "V-A",
        "Le nombre de lancers donnant un numéro pair suit une loi binomiale.",
        "V",
        "Chaque lancer est une épreuve de Bernoulli de succès « pair », de probabilité 1/2. On en compte les succès."
      ],
      [
        "V-B",
        "La somme des cinq résultats suit une loi binomiale.",
        "F",
        "Le minimum possible est 5 et la somme varie. Une binomiale non dégénérée attribue une probabilité positive à 0."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Réunion de deux événements",
    "lead": "P(A)=0,6, P(B)=0,4 et P(A∪B)=0,8.",
    "items": [
      [
        "VI-A",
        "P(A∩B)=0,24.",
        "F",
        "La formule de la réunion donne 0,6+0,4−0,8=0,2."
      ],
      [
        "VI-B",
        "Les événements sont contraires.",
        "F",
        "Deux événements contraires ont une réunion de probabilité 1."
      ],
      [
        "VI-C",
        "Les événements sont indépendants.",
        "F",
        "P(A)P(B)=0,24 tandis que P(A∩B)=0,2."
      ],
      [
        "VI-D",
        "Les événements sont incompatibles.",
        "F",
        "L’intersection a une probabilité strictement positive."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Le cercle de diamètre AB",
    "lead": "Dans le plan orthonormé, A(2;0) et B(0;−4).",
    "items": [
      [
        "VII-A",
        "2x−y−4=0 est une équation de (AB).",
        "V",
        "A et B vérifient cette équation de droite."
      ],
      [
        "VII-B",
        "x+2y+3=0 est une équation de la médiatrice de [AB].",
        "V",
        "La droite passe par le milieu (1;−2) et son vecteur normal (1;2) est parallèle à AB."
      ],
      [
        "VII-C",
        "Le cercle de diamètre [AB] a pour équation x²+y²−2x−4y=0.",
        "F",
        "Le centre est (1;−2) et le rayon √5. En développant (x−1)²+(y+2)²=5, le terme en y est +4y."
      ],
      [
        "VII-D",
        "(−1;−1) appartient au cercle de diamètre [AB].",
        "V",
        "Sa distance au carré au centre (1;−2) vaut 4+1=5, le carré du rayon."
      ],
      [
        "VII-E",
        "La droite 2x−y+1=0 est tangente au cercle de diamètre [AB].",
        "V",
        "La distance du centre à la droite vaut (2+2+1)/√5=√5, exactement le rayon."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Suites",
    "title": "L’escalier vers un point fixe",
    "lead": "u₀=2, uₙ₊₁=f(uₙ), f(x)=(3x+2)/(x+4). On admet uₙ≥1. On pose vₙ=(uₙ−1)/(uₙ+2).",
    "items": [
      [
        "I-1-a",
        "Donne u₁ et u₂ sous forme irréductible.",
        "u₁=4/3 et u₂=9/8.",
        "f(2)=8/6. Puis f(4/3)=6/(16/3)=9/8."
      ],
      [
        "I-1-b",
        "À partir du graphique du sujet, conjecture les variations et la limite de u.",
        "La suite paraît décroître vers 1.",
        "Pars de l’abscisse 2 et alterne entre la courbe et la droite y=x. L’escalier se rapproche de leur intersection (1;1)."
      ],
      [
        "I-2-a",
        "Factorise l’écart uₙ₊₁−uₙ pour établir l’identité du sujet.",
        "(1−uₙ)(uₙ+2)/(uₙ+4)",
        "Sur le dénominateur commun uₙ+4, le numérateur est 3uₙ+2−uₙ(uₙ+4)=−uₙ²−uₙ+2."
      ],
      [
        "I-2-b",
        "Quel est le sens de variation de u ? Justifie.",
        "La suite est décroissante.",
        "Dans l’écart factorisé, 1−uₙ≤0 et (uₙ+2)/(uₙ+4)>0."
      ],
      [
        "I-3",
        "Démontre que u converge.",
        "La suite est monotone et bornée inférieurement.",
        "La suite décroît et reste au-dessus de 1. Le théorème de convergence monotone s’applique."
      ],
      [
        "I-4",
        "Détermine la limite de u.",
        "#1",
        "Par continuité, ℓ=f(ℓ), d’où (ℓ−1)(ℓ+2)=0. Comme ℓ≥1, seule la racine 1 convient."
      ],
      [
        "I-5",
        "Calcule v₀.",
        "#1/4",
        "En remplaçant u₀ par 2, le quotient devient (2−1)/(2+2)."
      ],
      [
        "I-6-a",
        "Trouve k dans vₙ₊₁=kvₙ et déduis la nature de v.",
        "k=2/5 ; suite géométrique.",
        "Dans (f(u)−1)/(f(u)+2), les numérateurs réduits sont 2u−2 et 5u+10. Leur quotient est (2/5)(u−1)/(u+2)."
      ],
      [
        "I-6-b",
        "Exprime vₙ en fonction de n.",
        "vₙ=(1/4)(2/5)ⁿ",
        "Multiplie le premier terme par la puissance n de la raison."
      ],
      [
        "I-6-c",
        "Justifie la convergence de v et donne sa limite.",
        "#0",
        "Le facteur (2/5)ⁿ tend vers zéro, car 0<2/5<1."
      ],
      [
        "I-7-a",
        "Exprime uₙ en fonction de vₙ.",
        "uₙ=(1+2vₙ)/(1−vₙ)",
        "Dans v(u+2)=u−1, rassemble les termes en u. v est différent de 1."
      ],
      [
        "I-7-b",
        "Retrouve la limite de u à partir de v.",
        "#1",
        "vₙ→0. Dans (1+2vₙ)/(1−vₙ), le numérateur et le dénominateur tendent vers 1."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "Le modèle des marmottes",
    "lead": "K et a sont positifs. Pour t≥0, z′+z=1/K et f(t)=10/(1+a exp(−t)). La population y, en milliers, vérifie y′=y(1−y/K), y(0)=y₀>0. On pose z=1/y.",
    "items": [
      [
        "II-1",
        "Résous l’équation z′+z=1/K.",
        "z(t)=1/K+C exp(−t), C réel.",
        "La constante 1/K est une solution particulière. L’écart à cette constante résout z′+z=0."
      ],
      [
        "II-2",
        "Donne le tableau des variations de f, sa valeur en 0 et sa limite en +∞.",
        "f croît de 10/(1+a) vers 10.",
        "Le dénominateur positif décroît de 1+a vers 1. Son inverse croît."
      ],
      [
        "II-3",
        "Résous f(t)=5 sur [0;+∞[ selon a.",
        "Si a≥1 : t=ln a. Si 0<a<1 : aucune solution.",
        "L’équation impose a exp(−t)=1, soit t=ln a. Il faut encore que ce temps soit positif ou nul."
      ],
      [
        "II-4-a",
        "Exprime z′ en fonction de y′ et y.",
        "z′=−y′/y²",
        "Dérive l’inverse d’une fonction qui reste positive."
      ],
      [
        "II-4-b",
        "Complète les trois étapes prouvant l’équivalence des équations de z et de y.",
        "z′+z=1/K ⇔ −y′/y²+1/y=1/K ⇔ y′=y−y²/K.",
        "Remplace z et sa dérivée par leurs expressions. Multiplie par y², isole y′ puis factorise y(1−y/K)."
      ],
      [
        "II-5-a",
        "Déduis la famille des solutions positives de l’équation de y.",
        "y(t)=K/(1+C exp(−t)), là où le dénominateur est positif.",
        "Inverse z(t)=1/K+c exp(−t) et absorbe K dans la constante C. Pour être positive sur tout [0;+∞[, il faut C>−1."
      ],
      [
        "II-5-b",
        "Exprime a en fonction de y₀ et K dans y(t)=K/(1+a exp(−t)).",
        "a=K/y₀−1",
        "À l’instant 0, y₀=K/(1+a). Isole a."
      ],
      [
        "II-6",
        "Pour K=10 et 0<y₀<10, justifie a>0.",
        "10/y₀−1>0",
        "Le rapport 10/y₀ est strictement supérieur à 1."
      ],
      [
        "II-7-a",
        "Avec K=10, quelle valeur de a assure y(5)=5 ?",
        "a=e⁵",
        "À t=5, le dénominateur doit valoir 2, donc a exp(−5)=1."
      ],
      [
        "II-7-b",
        "Quelle valeur exacte de y₀ donne y(5)=5 ?",
        "y₀=10/(1+e⁵) milliers",
        "Prends t=0 dans la formule avec a=e⁵."
      ],
      [
        "II-7-c",
        "Le seuil pour y₀ vaut environ 0,0669285092 millier. Combien faut-il réintroduire de marmottes au minimum pour atteindre 5 000 individus après 5 ans ?",
        "#67",
        "Convertis en individus, soit 66,9285… Il faut arrondir à l’entier supérieur pour atteindre le seuil."
      ]
    ]
  }
]);
