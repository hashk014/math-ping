Catalog.add(2021, [
  {
    "page": 2,
    "topic": "Géométrie",
    "title": "Le triangle ABC",
    "lead": "Dans un repère orthonormé, A(6 ; 0), B(4 ; 8) et C(−4 ; 0).",
    "items": [
      [
        "I-1",
        "Quelles sont les coordonnées de BA et BC ?",
        "BA = (2 ; −8), BC = (−8 ; −8).",
        "Soustrais B à chaque extrémité. Pour BA, (6−4 ; 0−8). Pour BC, (−4−4 ; 0−8)."
      ],
      [
        "I-2",
        "Calcule BA · BC et détaille le calcul.",
        "#48",
        "Multiplie les coordonnées de même rang puis additionne. 2×(−8) + (−8)×(−8) = 48."
      ],
      [
        "I-3",
        "Calcule les normes de BA et BC en simplifiant les racines.",
        "2√17 et 8√2",
        "BA² = 4+64 = 68 = 4×17. BC² = 64+64 = 128 = 64×2."
      ],
      [
        "I-4",
        "Déduis la valeur exacte du cosinus de l’angle ABC.",
        "3/√34",
        "Le produit scalaire vaut 48. Divise-le par BA×BC = 16√34."
      ],
      [
        "I-5",
        "Calcule le sinus de l’angle ABC.",
        "5/√34",
        "Le carré du sinus vaut 1−9/34 = 25/34. Le sinus d’un angle intérieur du triangle est positif."
      ],
      [
        "I-6",
        "Démontre que l’aire de ABC est 40.",
        "40 unités d’aire",
        "La base AC mesure 10 sur l’axe des abscisses. B se trouve à une hauteur de 8. L’aire est donc 10×8/2."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Géométrie",
    "title": "Le tétraèdre ABCD",
    "lead": "Dans un repère orthonormé, A(6 ; 0 ; 0), B(4 ; 8 ; 0), C(−4 ; 0 ; 0) et D(−4 ; 0 ; 20). La base ABC a pour aire 40.",
    "items": [
      [
        "I-7",
        "Que représente (DC) dans le tétraèdre ?",
        "La hauteur issue de D.",
        "C est dans la base z = 0 et DC est parallèle à son axe normal."
      ],
      [
        "I-8",
        "Calcule le volume du tétraèdre.",
        "#800/3",
        "La hauteur DC vaut 20. Applique V = aire de base × hauteur / 3."
      ],
      [
        "I-9",
        "Avec n = (4 ; 1 ; 2), calcule n · BA.",
        "#0",
        "BA = (2 ; −8 ; 0). Le produit vaut 4×2−8+2×0."
      ],
      [
        "I-10",
        "Justifie que n = (4 ; 1 ; 2) est normal au plan (ABD).",
        "n est orthogonal à BA et à AD.",
        "BA = (2 ; −8 ; 0) et AD = (−10 ; 0 ; 20) sont indépendants. Les produits avec n sont 8−8 et −40+40."
      ],
      [
        "I-11",
        "Détermine une équation du plan (ABD).",
        "4x+y+2z−24 = 0",
        "Le vecteur normal (4 ; 1 ; 2) fixe les trois coefficients. En A, 4×6+y+2z = 24."
      ],
      [
        "I-12",
        "Où le plan (ABD) coupe-t-il l’axe (Oz) ?",
        "A′(0 ; 0 ; 12)",
        "Sur l’axe, x = y = 0. Dans l’équation 4x+y+2z = 24, il reste 2z = 24."
      ],
      [
        "I-13",
        "Pour A′(0 ; 0 ; 12), détermine k tel que DA′ = k DA.",
        "#2/5",
        "DA′ = (4 ; 0 ; −8) et DA = (10 ; 0 ; −20). Les coordonnées non nulles sont dans le rapport 2/5."
      ],
      [
        "I-14",
        "Le plan parallèle à (ABC) passant par A′(0 ; 0 ; 12) découpe un petit tétraèdre de sommet D. Quel est son volume arrondi à l’unité ?",
        "#17",
        "Les longueurs sont multipliées par 2/5, donc le volume par (2/5)³. (800/3)×8/125 ≈ 17,07."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "La sphère circonscrite",
    "lead": "A(6 ; 0 ; 0), B(4 ; 8 ; 0), C(−4 ; 0 ; 0), D(−4 ; 0 ; 20). Un plan médiateur coupe un segment à angle droit en son milieu.",
    "items": [
      [
        "I-15",
        "Détermine le milieu I de [AC].",
        "I(1 ; 0 ; 0)",
        "Fais la moyenne des coordonnées de A et C, en particulier (6−4)/2 = 1."
      ],
      [
        "I-16",
        "Quelles sont les coordonnées de AC ?",
        "(−10 ; 0 ; 0)",
        "Soustrais les coordonnées de A à celles de C."
      ],
      [
        "I-17",
        "Pourquoi x = 1 est-elle une équation du plan médiateur de [AC] ?",
        "Le plan passe par I et est normal à AC.",
        "AC est parallèle à (Ox). Le plan perpendiculaire à AC passant par I(1 ; 0 ; 0) a une abscisse constante égale à 1."
      ],
      [
        "I-18",
        "Justifie l’équation x−4y+11 = 0 du plan médiateur de [AB].",
        "Le milieu est (5 ; 4 ; 0) et (1 ; −4 ; 0) est normal.",
        "Le vecteur AB = (−2 ; 8 ; 0) est colinéaire à cette normale. L’équation est vérifiée au milieu car 5−16+11 = 0."
      ],
      [
        "I-19",
        "Le plan médiateur de [CD] a pour équation z = 10. Trouve le centre de la sphère circonscrite.",
        "Ω(1 ; 3 ; 10)",
        "Les trois plans médiateurs imposent x = 1, z = 10 et 1−4y+11 = 0. Leur point commun est à égale distance des quatre sommets."
      ],
      [
        "I-20",
        "Calcule le rayon de la sphère de centre Ω(1 ; 3 ; 10).",
        "√134",
        "Prends la distance ΩA. Son carré vaut (6−1)²+(0−3)²+(0−10)² = 134."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Deux pièces, trois lancers",
    "lead": "On commence avec A. La probabilité de face vaut 1/2 avec A et 1/4 avec B. Après une face on garde la pièce, après un pile on change. X compte les faces en trois lancers.",
    "items": [
      [
        "II-1",
        "Construis et pondère l’arbre des trois lancers.",
        "Probabilités de face aux nœuds : 1/2 ; puis 1/2, 1/4 ; puis 1/2, 1/4, 1/4, 1/2.",
        "Lis les branches dans l’ordre face puis pile. Après FF, FP, PF, PP, on utilise respectivement A, B, B, A. La probabilité du pile complète à 1 à chaque nœud."
      ],
      [
        "II-2",
        "Donne toute la loi de X.",
        "P(0)=3/16, P(1)=15/32, P(2)=7/32, P(3)=1/8.",
        "En unités de 1/32, FFF, FFP, FPF, FPP, PFF, PFP, PPF, PPP pèsent 4, 4, 2, 6, 1, 3, 6, 6. Regroupe par nombre de faces."
      ],
      [
        "II-3",
        "Calcule l’espérance de X.",
        "#41/32",
        "Pondère chaque nombre de faces par sa probabilité : (0×6+1×15+2×7+3×4)/32 = 41/32."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une suite affine",
    "lead": "u₀ = −1, uₙ₊₁ = −uₙ/4 + 3/4. On pose vₙ = uₙ − 3/5.",
    "items": [
      [
        "II-4",
        "Calcule u₁ et u₂.",
        "1 et 1/2",
        "Pars de −1 : 1/4+3/4 = 1, puis −1/4+3/4 = 1/2."
      ],
      [
        "II-5-a",
        "Calcule v₀.",
        "#-8/5",
        "Retranche 3/5 à u₀ = −1."
      ],
      [
        "II-5-b",
        "Prouve que v est géométrique de raison −1/4.",
        "vₙ₊₁ = −vₙ/4",
        "Soustrais 3/5 à la récurrence. Le terme constant devient 3/20, donc vₙ₊₁ = −(uₙ−3/5)/4."
      ],
      [
        "II-6",
        "Déduis une expression explicite de uₙ.",
        "uₙ = 3/5 − (8/5)(−1/4)ⁿ",
        "La suite v est géométrique de premier terme −8/5. Reviens à u en ajoutant 3/5 à vₙ."
      ],
      [
        "II-7",
        "Justifie la convergence et donne la limite de u.",
        "3/5",
        "Dans uₙ = 3/5 − (8/5)(−1/4)ⁿ, la puissance tend vers zéro puisque la valeur absolue de sa base est inférieure à 1."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Probabilités",
    "title": "La pièce du prochain lancer",
    "lead": "Aₙ signifie « pièce A au lancer n », pₙ = P(Aₙ). Une face conserve la pièce, un pile la change. P(face avec A)=1/2 et P(face avec B)=1/4. On commence avec A.",
    "items": [
      [
        "II-8",
        "Quelle est la probabilité d’utiliser A ensuite, sachant que l’on utilise A, puis sachant que l’on utilise B ?",
        "1/2 et 3/4",
        "Avec A il faut faire face pour la garder. Avec B il faut faire pile pour passer à A."
      ],
      [
        "II-9",
        "Exprime P(non Aₙ), P(Aₙ₊₁ ∩ Aₙ) et P(Aₙ₊₁ ∩ non Aₙ).",
        "1−pₙ ; pₙ/2 ; 3(1−pₙ)/4",
        "Pour une intersection, multiplie la probabilité du premier choix de pièce par la probabilité de transition correspondante."
      ],
      [
        "II-10",
        "Établis la récurrence suivie par pₙ.",
        "pₙ₊₁ = 3/4 − pₙ/4",
        "Additionne les deux chemins qui conduisent à A : pₙ/2 + (1−pₙ)×3/4."
      ],
      [
        "II-11-a",
        "Fₙ signifie « face au lancer n ». Exprime P(Fₙ ∩ Aₙ) et P(Fₙ ∩ non Aₙ).",
        "pₙ/2 et (1−pₙ)/4",
        "Pondère la probabilité de face de chaque pièce par la probabilité de choisir cette pièce."
      ],
      [
        "II-11-b",
        "Sachant que pₙ tend vers 3/5, détermine la limite de P(Fₙ).",
        "#2/5",
        "P(Fₙ) = pₙ/2+(1−pₙ)/4 = (1+pₙ)/4. Remplace pₙ par sa limite."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Fonctions",
    "title": "Élimination exponentielle",
    "lead": "Dans le modèle de l’énoncé, y′ = −λy avec λ > 0. Après injection, Q(0) = 0,6 mg/L et la concentration a diminué de 30 % au bout d’une heure.",
    "items": [
      [
        "III-1",
        "Donne toutes les solutions de l’équation différentielle.",
        "y(t) = C exp(−λt), C réel",
        "La dérivée de exp(λt)y(t) est nulle. Ce produit est donc constant."
      ],
      [
        "III-2",
        "Quelle solution vérifie la condition initiale ?",
        "Q(t) = 0,6 exp(−λt)",
        "À t = 0, l’exponentielle vaut 1. La constante est donc 0,6."
      ],
      [
        "III-3",
        "Donne la limite en +∞ et le sens de variation de Q.",
        "Limite 0 ; strictement décroissante.",
        "Comme λ > 0, exp(−λt) tend vers 0. Q′ = −λQ est strictement négative."
      ],
      [
        "III-4",
        "Détermine λ exactement, puis à 10⁻⁴ près.",
        "ln(10/7) ≈ 0,3567",
        "Le rapport Q(1)/Q(0) est 0,7. Ainsi exp(−λ)=0,7 puis λ=−ln(0,7)."
      ],
      [
        "III-5",
        "Le seuil d’efficacité vaut 0,1 mg/L. Donne la durée exacte au-dessus du seuil et son arrondi au centième d’heure.",
        "ln(6)/ln(10/7) ≈ 5,02 h",
        "Résous 0,6 exp(−λt) > 0,1. Cela revient à t < ln(6)/λ."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "La voie orale",
    "lead": "y′ + y = exp(−t/2)/2. La concentration orale du modèle est q(t) = exp(−t/2) − exp(−t) pour t ≥ 0.",
    "items": [
      [
        "III-6",
        "Vérifie que g(t) = exp(−t/2) résout l’équation.",
        "g′+g = exp(−t/2)/2",
        "Dérive g : g′ = −g/2. Il reste g/2 lorsqu’on ajoute g."
      ],
      [
        "III-7",
        "Trouve toutes les solutions de l’équation.",
        "y = exp(−t/2) + C exp(−t)",
        "La différence entre y et la solution particulière g résout z′+z=0."
      ],
      [
        "III-8",
        "Quelle solution vérifie f(0)=0 ?",
        "f(t) = exp(−t/2) − exp(−t)",
        "À l’origine, 0 = 1+C. Choisis C = −1."
      ],
      [
        "III-9",
        "Donne la limite de q en +∞ et l’équation de son asymptote.",
        "Limite 0, asymptote y = 0.",
        "Les deux exponentielles ont une limite nulle, donc leur différence aussi."
      ],
      [
        "III-10",
        "Trouve a et b dans q′(t) = exp(−t/2)[a exp(−t/2)+b].",
        "a = 1, b = −1/2",
        "q′ = −exp(−t/2)/2 + exp(−t). Mets exp(−t/2) en facteur."
      ],
      [
        "III-11",
        "Résous q′(t) > 0 sur le domaine du modèle.",
        "[0 ; ln 4[",
        "Il faut exp(−t/2) > 1/2. Le logarithme donne −t/2 > −ln 2, soit t < 2 ln 2."
      ],
      [
        "III-12",
        "Calcule q(ln 4).",
        "#1/4",
        "exp(−ln 4/2) = 1/2, et exp(−ln 4) = 1/4. Soustrais."
      ],
      [
        "III-13",
        "Dresse le tableau des variations de q.",
        "De 0 à ln 4 : 0 ↗ 1/4. De ln 4 à +∞ : 1/4 ↘ 0.",
        "Le facteur exp(−t/2)−1/2 dans q′ change de signe de + à − en ln 4."
      ],
      [
        "III-14",
        "Le seuil d’effets indésirables du modèle est 0,3 mg/L. Est-il dépassé ?",
        "Non",
        "La concentration maximale vaut 1/4 = 0,25 mg/L, donc reste en dessous de 0,3."
      ],
      [
        "III-15",
        "La voie intraveineuse donne Q(t) = 0,6(0,7)ᵗ. Quelle voie atteint immédiatement le seuil de 0,1 mg/L ?",
        "Intraveineuse",
        "À t=0, Q vaut 0,6 alors que q vaut 0.",
        "Orale~Intraveineuse~Les deux"
      ],
      [
        "III-16",
        "Quelle voie reste le plus longtemps au-dessus de 0,1 mg/L, sachant que l’injection y reste environ 5,02 h ?",
        "Intraveineuse",
        "Pour la voie orale, pose u=exp(−t/2). L’inégalité u−u²>0,1 impose (1−√0,6)/2 < u < (1+√0,6)/2. La durée correspondante est environ 4,13 h.",
        "Orale~Intraveineuse~Les deux"
      ]
    ]
  }
]);
