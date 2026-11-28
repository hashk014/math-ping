Catalog.add(2023, [
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Le logarithme d’un carré",
    "lead": "f(x)=ln(x²+1). Décide si l’affirmation est vraie.",
    "items": [
      [
        "I-A",
        "f est définie sur ℝ.",
        "V",
        "x²+1 ≥ 1, donc l’argument du logarithme est toujours strictement positif."
      ],
      [
        "I-B",
        "f′(0)=1.",
        "F",
        "f′(x)=2x/(x²+1), donc f′(0)=0."
      ],
      [
        "I-C",
        "Pour tout x<0, f(x)<0.",
        "F",
        "Pour x=−1, f(x)=ln 2>0."
      ],
      [
        "I-D",
        "f tend vers +∞ quand x tend vers −∞.",
        "V",
        "x²+1 tend vers +∞, puis son logarithme aussi."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Lire une tangente",
    "lead": "g est dérivable sur ℝ et sa courbe est tracée dans un repère orthonormé.",
    "items": [
      [
        "II-A",
        "Si g(1)=0, la courbe coupe l’axe des ordonnées en (1;0).",
        "F",
        "(1;0) est sur l’axe des abscisses. Sur l’axe des ordonnées, x=0."
      ],
      [
        "II-B",
        "Si g(1)=2 et g′(1)=3, la tangente en (1;2) a pour équation y=3x−1.",
        "V",
        "Écris y=2+3(x−1) et développe."
      ],
      [
        "II-C",
        "Si g″ ≥ 0 sur ℝ, la courbe est en dessous de chacune de ses tangentes.",
        "F",
        "Une fonction convexe est au-dessus de ses tangentes. Par exemple, x² est au-dessus de y=0."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Exponentielles et logarithmes",
    "lead": "Décide si l’égalité ou la conclusion proposée est vraie.",
    "items": [
      [
        "III-A",
        "Pour tout réel x, exp(3x+1)=exp(3x)+e.",
        "F",
        "L’exponentielle transforme une somme en produit. En x=0 les deux côtés valent e et 1+e."
      ],
      [
        "III-B",
        "Pour x≠0, ln(x²)/ln(x²+4)=ln(x²/(x²+4)).",
        "F",
        "Prends x=1. Le quotient vaut 0 tandis que ln(1/5) est négatif."
      ],
      [
        "III-C",
        "Pour tout x ≥ 0, 2 ln(exp(√x))=x.",
        "F",
        "Le membre de gauche vaut 2√x. À x=1 il vaut 2."
      ],
      [
        "III-D",
        "exp(2x)−3exp(x)+2=0 a pour seul réel solution 0.",
        "F",
        "Factorise en (exp(x)−1)(exp(x)−2). Les solutions sont 0 et ln 2."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Un quotient d’exponentielles",
    "lead": "h(x)=(exp(2x)+1)/(exp(x)+1).",
    "items": [
      [
        "IV-A",
        "La limite de h en +∞ est 0.",
        "F",
        "En divisant par exp(x), le numérateur tend vers +∞ et le dénominateur vers 1."
      ],
      [
        "IV-B",
        "La limite de h en 0 vaut 1.",
        "V",
        "Le dénominateur est non nul. La substitution donne 2/2."
      ],
      [
        "IV-C",
        "La limite de h en −∞ vaut 1.",
        "V",
        "Les deux exponentielles tendent vers zéro. Il reste 1/1."
      ],
      [
        "IV-D",
        "h′(x)=[exp(3x)+2exp(2x)−exp(x)]/[exp(2x)+1].",
        "F",
        "La règle du quotient impose le dénominateur (exp(x)+1)². Par exemple, la vraie dérivée en 0 vaut 1/2."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Remonter une suite géométrique",
    "lead": "La suite u est géométrique de raison 1/2 et u₂=1.",
    "items": [
      [
        "V-A",
        "La suite converge.",
        "V",
        "La raison a une valeur absolue inférieure à 1, donc la limite est 0."
      ],
      [
        "V-B",
        "Pour tout n, uₙ=(1/2)ⁿ.",
        "F",
        "Au rang 2 la formule donne 1/4. La bonne expression est 4×(1/2)ⁿ."
      ],
      [
        "V-C",
        "Pour n≥1, u₁+⋯+uₙ=4[1−(1/2)ⁿ].",
        "V",
        "u₁ vaut 2. Applique la somme géométrique de premier terme 2 et de raison 1/2."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une somme télescopique",
    "lead": "v₀=0 et vₙ₊₁=vₙ+1/[(n+1)(n+2)].",
    "items": [
      [
        "VI-A",
        "v₁=1/6.",
        "F",
        "Avec n=0, le premier accroissement est 1/(1×2)=1/2."
      ],
      [
        "VI-B",
        "La suite est décroissante.",
        "F",
        "Tous les accroissements sont strictement positifs."
      ],
      [
        "VI-C",
        "La suite converge vers 0.",
        "F",
        "Après le premier rang tous les termes valent au moins 1/2."
      ],
      [
        "VI-D",
        "vₙ=n/(n+1) pour tout n≥0.",
        "V",
        "Décompose l’accroissement en 1/(n+1)−1/(n+2). La somme laisse 1−1/(n+1)."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Changer de condition",
    "lead": "A et B sont des événements de probabilités strictement comprises entre 0 et 1. Pₐ(B) désigne la probabilité de B sachant A.",
    "items": [
      [
        "VII-A",
        "Pᵦ(A)P(B)=Pₐ(B)P(A).",
        "V",
        "Les deux expressions calculent P(A∩B)."
      ],
      [
        "VII-B",
        "Pₐ(A)=1.",
        "V",
        "Le quotient P(A∩A)/P(A) vaut 1."
      ],
      [
        "VII-C",
        "P(B sachant non A)=1−P(B sachant A).",
        "F",
        "Si B est indépendant de A et P(B)=1/3, les deux probabilités conditionnelles valent 1/3."
      ],
      [
        "VII-D",
        "P(B)=P(B sachant A)+P(B sachant non A).",
        "F",
        "Il manque les poids P(A) et 1−P(A) dans la formule des probabilités totales."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Dix essais indépendants",
    "lead": "X suit la loi binomiale de paramètres n=10 et p=0,2.",
    "items": [
      [
        "VIII-A",
        "P(1≤X<3)=P(X≤2)−P(X=0).",
        "V",
        "X est entière. On garde exactement les valeurs 1 et 2."
      ],
      [
        "VIII-B",
        "P(X>1)>0.",
        "V",
        "L’événement « dix succès » est inclus et de probabilité 0,2¹⁰>0."
      ],
      [
        "VIII-C",
        "P(X=0)=0,2¹⁰.",
        "F",
        "Zéro succès signifie dix échecs. La probabilité vaut 0,8¹⁰."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Droite et projection",
    "lead": "Dans le plan orthonormé, A(−1;1), B(3;4), C(8;3/2).",
    "items": [
      [
        "IX-A",
        "AB=√7.",
        "F",
        "AB²=4²+3²=25, donc AB=5."
      ],
      [
        "IX-B",
        "(AB) a pour équation 3x−4y+7=0.",
        "V",
        "A et B vérifient l’équation et sont distincts."
      ],
      [
        "IX-C",
        "La médiatrice de [AB] a pour équation 8x+6y−25=0.",
        "F",
        "Le milieu (1;5/2) donne 8+15−25=−2. La constante correcte est −23."
      ],
      [
        "IX-D",
        "Le projeté orthogonal de C sur (AB) est D(5;11/2).",
        "V",
        "D vérifie l’équation de (AB). CD=(−3;4) est orthogonal à AB=(4;3)."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Probabilités",
    "title": "Les bons d’achat",
    "lead": "Aₙ désigne le gain du client n, aₙ=P(Aₙ). Le premier gagne avec probabilité 1/5. Après un gain, le suivant gagne avec probabilité 3/10 ; après une perte, le suivant perd avec probabilité 9/10. uₙ=aₙ−1/8.",
    "items": [
      [
        "I-1",
        "Donne a₁.",
        "#1/5",
        "C’est directement la probabilité de gain du premier client."
      ],
      [
        "I-2",
        "Construis l’arbre du client n au client n+1 et pondère toutes les branches.",
        "Premier niveau : aₙ et 1−aₙ. Après gain : 3/10 et 7/10. Après perte : 1/10 et 9/10.",
        "À chaque nœud, écris d’abord le gain puis la perte. Complète chaque paire de poids à 1."
      ],
      [
        "I-3",
        "Exprime P(Aₙ₊₁∩Aₙ) et P(Aₙ₊₁∩non Aₙ).",
        "3aₙ/10 et (1−aₙ)/10",
        "Multiplie les poids le long de chaque chemin se terminant par un gain."
      ],
      [
        "I-4",
        "Démontre la relation aₙ₊₁=aₙ/5+1/10.",
        "aₙ₊₁=3aₙ/10+(1−aₙ)/10",
        "Le client précédent a gagné ou perdu, deux événements disjoints. Additionne les probabilités des chemins puis réduis."
      ],
      [
        "I-5-a",
        "Calcule u₁.",
        "#3/40",
        "1/5−1/8=(8−5)/40."
      ],
      [
        "I-5-b",
        "Prouve que u est géométrique et précise sa raison.",
        "Raison 1/5.",
        "aₙ₊₁−1/8 = aₙ/5+1/10−1/8 = (aₙ−1/8)/5."
      ],
      [
        "I-6-a",
        "Exprime uₙ en fonction de n pour n≥1.",
        "uₙ=(3/40)(1/5)ⁿ⁻¹",
        "Il y a n−1 multiplications par 1/5 entre les rangs 1 et n."
      ],
      [
        "I-6-b",
        "Déduis la formule explicite de aₙ.",
        "aₙ=1/8+3/(8×5ⁿ)",
        "Ajoute 1/8 à uₙ, puis regroupe le facteur 5 avec 3/40."
      ],
      [
        "I-7",
        "Justifie la convergence de a et trouve sa limite.",
        "1/8",
        "Le terme 3/(8×5ⁿ) tend vers zéro. Il reste la constante 1/8."
      ],
      [
        "I-8-a",
        "Pourquoi aₙ>1/8 pour tout n≥1 ?",
        "L’écart vaut 3/(8×5ⁿ)>0.",
        "Le numérateur et le dénominateur sont strictement positifs."
      ],
      [
        "I-8-b",
        "Trouve le premier rang à partir duquel aₙ−1/8≤10⁻⁵ en utilisant un logarithme.",
        "#7",
        "Il faut 5ⁿ≥37500, donc n≥ln(37500)/ln(5)≈6,54. Le premier entier convenable est 7."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Géométrie",
    "title": "La section du prisme",
    "lead": "A(0;0;0), B(0;1;−√3), C(0;2;0), D(0;1;√3). E,F,G,H s’obtiennent par translation de (4;0;0) depuis A,B,C,D. I(a;0;0), 0≤a≤4. J et L sont les milieux de [BF] et [DH].",
    "items": [
      [
        "II-1",
        "Résous l’équation X²−4X+2=0.",
        "2−√2 et 2+√2",
        "Écris (X−2)²=2 et prends les deux racines possibles."
      ],
      [
        "II-2",
        "Détermine les coordonnées de J et L.",
        "J(2;1;−√3), L(2;1;√3)",
        "Chaque paire d’extrémités ne diffère que par son abscisse, dont la moyenne vaut 2."
      ],
      [
        "II-3-a",
        "Exprime λ tel que AI=λ AE.",
        "λ=a/4",
        "AI=(a;0;0) et AE=(4;0;0). Compare les abscisses."
      ],
      [
        "II-3-b",
        "Quel ensemble décrit I quand a parcourt [0;4] ?",
        "Le segment [AE]",
        "Les deux autres coordonnées sont nulles et l’abscisse reste entre celles de A et E.",
        "Le segment [AE]~La droite (AE)~Le cercle de diamètre [AE]~Un plan normal à AE"
      ],
      [
        "II-4",
        "Exprime IJ² et IL², puis compare les longueurs.",
        "IJ²=IL²=(2−a)²+4, donc IJ=IL.",
        "Seule la cote change de signe entre IJ et IL. Les deux carrés de cotes valent 3."
      ],
      [
        "II-5-a",
        "Trouve m,n,p dans IJ · IL = ma²+na+p.",
        "m=1, n=−4, p=2",
        "Le produit vaut (2−a)²+1−3=a²−4a+2."
      ],
      [
        "II-5-b",
        "Pour quelles valeurs de a les vecteurs IJ et IL sont-ils orthogonaux ?",
        "a=2−√2 ou a=2+√2",
        "Le produit scalaire s’annule pour les deux racines de a²−4a+2=0. Elles sont dans [0;4]."
      ],
      [
        "II-6-a",
        "Avec a=2+√2, justifie que I,J,L définissent un plan.",
        "IJ et IL ne sont pas colinéaires.",
        "Les deux vecteurs sont non nuls et orthogonaux, donc les trois points ne sont pas alignés."
      ],
      [
        "II-6-b",
        "Avec a=2+√2, montre que (1;√2;0) est normal à (IJL).",
        "Les deux produits scalaires sont nuls.",
        "IJ et IL commencent par (−√2;1). Avec la normale proposée, la troisième coordonnée ne contribue pas et −√2+√2=0."
      ],
      [
        "II-6-c",
        "Avec a=2+√2, trouve une équation du plan (IJL).",
        "x+√2 y=2+√2",
        "La normale donne le membre de gauche. Le point I fixe sa valeur."
      ],
      [
        "II-7",
        "Donne une représentation paramétrique de (CG).",
        "(t;2;0), t réel",
        "Le passage de C à G fait varier uniquement l’abscisse."
      ],
      [
        "II-8",
        "Pour a=2+√2, calcule K=(CG)∩(IJL).",
        "K(2−√2;2;0)",
        "Sur (CG), y=2 et z=0. Dans le plan, x=2+√2−2√2."
      ],
      [
        "II-9",
        "Avec a=2+√2 et K=(2−√2;2;0), quelle est la nature de IJKL ?",
        "Un carré.",
        "Les diagonales IK et JL ont le même milieu (2;1;0). C’est un parallélogramme dont les côtés issus de I sont égaux et perpendiculaires."
      ]
    ]
  }
]);
