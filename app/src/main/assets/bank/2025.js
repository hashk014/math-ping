Catalog.add(2025, [
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Racines et puissances",
    "lead": "Les parenthèses fixent l’ordre des opérations. Décide si l’affirmation est vraie.",
    "items": [
      [
        "I-A",
        "$\\frac{(\\sqrt{8})^{2}(\\sqrt{3})^{5}}{6^{3}\\sqrt{6}(\\sqrt{2})^{-5}}=\\frac{4}{3}$.",
        "V",
        "Le numérateur vaut $2^{3}\\times 3^{5}$ᐟ$^{2}$. Le dénominateur vaut $2\\times 3^{7}$ᐟ$^{2}$ après regroupement. Le quotient est $\\frac{4}{3}$."
      ],
      [
        "I-B",
        "$\\frac{8^{10}-4^{10}}{10^{10}-8^{10}}=2^{10}$.",
        "F",
        "Le numérateur est inférieur à $8^{10}$ et le dénominateur dépasse $8^{10}$ car $(\\frac{10}{8})^{10}>2$. Le quotient est inférieur à 1."
      ],
      [
        "I-C",
        "$2+\\frac{4}{1-\\frac{3}{2-\\frac{5}{3}}}=\\frac{3}{2}$.",
        "V",
        "De l’intérieur vers l’extérieur : $2-\\frac{5}{3}=\\frac{1}{3}$, puis $1-9=-8$ et enfin $2-\\frac{1}{2}=\\frac{3}{2}$."
      ],
      [
        "I-D",
        "Pour $a\\ne 0$ et n naturel, $\\frac{(a^{n})^{2}}{\\frac{a^{n}+a^{n}}{2}}=a^{n}$.",
        "V",
        "La moyenne de deux nombres égaux à $a^{n}$ vaut $a^{n}$. Ce nombre est non nul, donc on simplifie."
      ],
      [
        "I-E",
        "Pour tout $a\\ge 1$, $[\\sqrt{a-\\sqrt{a}}+\\sqrt{a+\\sqrt{a}}]^{2}=2a$.",
        "F",
        "Le développement ajoute $2\\sqrt{a^{2}-a}$. Ce terme est strictement positif dès que $a>1$."
      ],
      [
        "I-F",
        "$\\ln (10^{5})-\\ln (10^{3})-\\ln (0{,}01)=2\\ln (100)$.",
        "V",
        "Le membre de gauche vaut $(5-3+2)\\ln 10=4\\ln 10$. Le membre de droite aussi."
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
        "$x^{2}+(m+1)x+1=0$ est sans solution réelle exactement pour $-3<m<1$.",
        "V",
        "Le discriminant $(m+1)^{2}-4$ est négatif exactement si $-2<m+1<2$."
      ],
      [
        "II-B",
        "Si $m<2$, les solutions de $\\frac{x-m}{m-2}>3$ sont les $x>4m-6$.",
        "F",
        "Multiplie par $m-2$, qui est négatif. Le sens s’inverse et donne $x<4m-6$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Le sens des inégalités",
    "lead": "x et y sont des réels non nuls avec $x\\le 2y$.",
    "items": [
      [
        "III-A",
        "On a nécessairement $x^{2}\\le 2xy$.",
        "F",
        "Pour $x=-1$ et $y=1$, l’hypothèse est vraie mais $1\\le -2$ est faux."
      ],
      [
        "III-B",
        "On a nécessairement $2x\\le x+2y$.",
        "V",
        "Ajoute simplement x de chaque côté de $x\\le 2y$."
      ],
      [
        "III-C",
        "On a nécessairement $x^{2}\\le 4y^{2}$.",
        "F",
        "Prends $x=-3$ et $y=1$. On a bien $-3\\le 2$, mais $9>4$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Fonctions",
    "title": "Deux asymptotes",
    "lead": "$f(x)=\\frac{\\exp (x)-1}{\\exp (x)+1}$ sur $\\mathbb{R}$.",
    "items": [
      [
        "IV-A",
        "La courbe a pour asymptote $y=1$.",
        "V",
        "En $+\\infty$, divise en haut et en bas par $\\exp (x)$. Le quotient tend vers 1."
      ],
      [
        "IV-B",
        "La courbe a pour asymptote $y=-1$.",
        "V",
        "En $-\\infty$, $\\exp (x)$ tend vers zéro, donnant $-\\frac{1}{1}$."
      ],
      [
        "IV-C",
        "La droite $x=1$ est une asymptote.",
        "F",
        "Le dénominateur est positif en 1 et f y est continue. La limite y est finie."
      ],
      [
        "IV-D",
        "f est décroissante sur $\\mathbb{R}$.",
        "F",
        "Sa dérivée vaut $\\frac{2\\exp (x)}{(\\exp (x)+1)^{2}}$ et reste positive."
      ],
      [
        "IV-E",
        "Pour tout x, $f(-x)=\\frac{1-\\exp (x)}{1+\\exp (x)}$.",
        "V",
        "Multiplie numérateur et dénominateur de $f(-x)$ par $\\exp (x)$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une suite encadrée",
    "lead": "Pour tout $n\\ge 1$, la distance entre $u_{n}$ et 1 est au plus $\\frac{1}{n}$.",
    "items": [
      [
        "V-A",
        "Pour tout $n\\ge 1$, $-1-\\frac{1}{n}\\le u_{n}\\le -1+\\frac{1}{n}$.",
        "F",
        "L’encadrement est centré en 1. La suite constante 1 vérifie l’hypothèse mais pas la conclusion."
      ],
      [
        "V-B",
        "La suite est majorée par 2.",
        "V",
        "$u_{n}\\le 1+\\frac{1}{n}\\le 2$."
      ],
      [
        "V-C",
        "La suite est minorée par 0.",
        "V",
        "$u_{n}\\ge 1-\\frac{1}{n}\\ge 0$."
      ],
      [
        "V-D",
        "La suite converge vers 0.",
        "F",
        "Les deux bornes $1-\\frac{1}{n}$ et $1+\\frac{1}{n}$ tendent vers 1. Le théorème des gendarmes impose la limite 1."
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
        "La dernière case porte $2^{63}$ grains.",
        "V",
        "De la case 1 à la case 64, il y a 63 doublements."
      ],
      [
        "VI-B",
        "Le total sur les 64 cases vaut $2^{64}-1$.",
        "V",
        "La somme des puissances de 2 de l’exposant 0 à l’exposant 63 vaut $\\frac{2^{64}-1}{2-1}$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Produits et normes",
    "lead": "Dans un repère orthonormé, $u=(-3+\\sqrt{6};\\sqrt{3}+3\\sqrt{2})$ et $v=(-3;3\\sqrt{2})$.",
    "items": [
      [
        "VII-A",
        "$u\\cdot v=27$.",
        "V",
        "Les produits sont $9-3\\sqrt{6}$ et $3\\sqrt{6}+18$. En les ajoutant, les radicaux s’annulent."
      ],
      [
        "VII-B",
        "La norme de u vaut $2\\sqrt{6}$.",
        "F",
        "En développant les carrés des deux coordonnées, on trouve $15-6\\sqrt{6}+21+6\\sqrt{6}=36$. La norme vaut 6."
      ],
      [
        "VII-C",
        "La norme de v vaut 27.",
        "F",
        "27 est le carré de la norme : $9+18$. La norme vaut $3\\sqrt{3}$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "L’angle du triangle",
    "lead": "$AB=\\sqrt{3}-1$, $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ (produit des vecteurs) vaut 2 et $\\cos(\\widehat{BAC})=\\frac{\\sqrt{2}}{2}$.",
    "items": [
      [
        "VIII-A",
        "$AC=\\sqrt{6}+\\sqrt{2}$.",
        "V",
        "Isole $AC$ dans $2=AB\\times AC\\times \\cos(\\widehat{BAC})$. On obtient $\\frac{2\\sqrt{2}}{\\sqrt{3}-1}$, puis on rationalise."
      ],
      [
        "VIII-B",
        "L’angle $\\widehat{BAC}$ mesure $30^{\\circ}$.",
        "F",
        "Pour un angle intérieur, le cosinus $\\frac{\\sqrt{2}}{2}$ correspond à $45^{\\circ}$."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Fonctions",
    "title": "Une fonction auxiliaire",
    "lead": "Sur $]0;+\\infty [$, $g(x)=2x^{3}+\\ln (x)-2$ et $f(x)=\\frac{x^{3}+1-\\ln x}{x}$. On appelle $\\alpha$ la racine de g.",
    "items": [
      [
        "I-1",
        "Dresse les variations de g avec ses limites aux deux bornes.",
        "g croît de $-\\infty$ à $+\\infty$.",
        "$g'(x)=6x^{2}+\\frac{1}{x}>0$. Près de 0, ln x tend vers $-\\infty$. À l’infini, le cube et le logarithme tendent vers $+\\infty$."
      ],
      [
        "I-2",
        "Montre que $g(x)=0$ possède une unique solution.",
        "$\\alpha =1$ est l’unique solution.",
        "g est strictement croissante et $g(1)=2+0-2=0$. Aucun autre point ne peut avoir la même image."
      ],
      [
        "I-3",
        "Donne le tableau de signe de g.",
        "Négative avant $\\alpha$, nulle en $\\alpha$, positive après $\\alpha$.",
        "Compare $g(x)$ à $g(\\alpha )=0$ avec la stricte croissance."
      ],
      [
        "I-4",
        "Exprime $f'$ à l’aide de g et détaille la dérivation.",
        "$f'(x)=\\frac{g(x)}{x^{2}}$",
        "$(3x^{2}-\\frac{1}{x})x-(x^{3}+1-\\ln x)=2x^{3}+\\ln x-2$. Divise ce numérateur par $x^{2}$."
      ],
      [
        "I-5-a",
        "Détermine la limite de f en $0^{+}$.",
        "$+\\infty$",
        "Le numérateur tend vers $+\\infty$, car $-\\ln x$ tend vers $+\\infty$. Le dénominateur tend vers 0 par valeurs positives."
      ],
      [
        "I-5-b",
        "Détermine la limite de f en $+\\infty$.",
        "$+\\infty$",
        "Écris $f=x^{2}+\\frac{1}{x}-\\frac{\\ln x}{x}$. Les deux derniers termes tendent vers 0."
      ],
      [
        "I-6",
        "Dresse les variations de f en indiquant $\\alpha$, $f(\\alpha )$ et les limites.",
        "De $+\\infty$ à $f(\\alpha )$ en décroissant, puis de $f(\\alpha )$ à $+\\infty$ en croissant.",
        "Le signe de $f'$ est celui de g, donc change de $-$ à $+$ en $\\alpha$. Ici $\\alpha =1$ et $f(1)=2$."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Géométrie",
    "title": "Un triangle sur une sphère",
    "lead": "Dans l’espace orthonormé, $A(1;2;3)$, $B(-3;0;1)$, $C(0;0;4)$. I est le milieu de $[AB]$. P passe par I et est perpendiculaire à $(AB)$. S est la sphère de diamètre $[AB]$.",
    "items": [
      [
        "II-1",
        "Donne les coordonnées de $AB$ et $AC$.",
        "$AB=(-4;-2;-2)$, $AC=(-1;-2;1)$.",
        "Soustrais dans chaque cas les coordonnées du point A."
      ],
      [
        "II-2",
        "Calcule la longueur $AB$ en simplifiant la racine.",
        "$2\\sqrt{6}$",
        "Le carré de la longueur vaut $16+4+4=24$."
      ],
      [
        "II-3-a",
        "Pourquoi A, B et C ne sont-ils pas alignés ?",
        "$AB$ et $AC$ ne sont pas colinéaires.",
        "Le rapport des abscisses de $AB$ et $AC$ vaut 4, celui des ordonnées vaut 1. Il n’y a pas de facteur commun."
      ],
      [
        "II-3-b",
        "Vérifie l’équation $x-y-z+4=0$ du plan $(ABC)$.",
        "Les trois points non alignés vérifient l’équation.",
        "Substitue A : $1-2-3+4=0$. Puis B : $-3-0-1+4=0$. Enfin C : $0-0-4+4=0$."
      ],
      [
        "II-4-a",
        "Quelles sont les coordonnées de I ?",
        "$I(-1;1;2)$",
        "Fais la moyenne des coordonnées de A et de B."
      ],
      [
        "II-4-b",
        "Trouve une équation cartésienne de P.",
        "$2x+y+z-1=0$",
        "La normale $(2;1;1)$ est colinéaire à $AB$. En I, le membre $2x+y+z$ vaut 1."
      ],
      [
        "II-5-a",
        "Pourquoi P et $(ABC)$ sont-ils sécants selon une droite D ?",
        "Les vecteurs normaux ne sont pas colinéaires.",
        "Les normales $(2;1;1)$ et $(1;-1;-1)$ ne sont pas proportionnelles. Les plans ne sont donc pas parallèles."
      ],
      [
        "II-5-b",
        "Paramètre la droite D.",
        "$(-1;t;3-t)$, t réel.",
        "Combine $x-y-z=-4$ et $2x+y+z=1$. On obtient $x=-1$ et $y+z=3$."
      ],
      [
        "II-6-a",
        "Donne une équation de S.",
        "$(x+1)^{2}+(y-1)^{2}+(z-2)^{2}=6$",
        "Le centre est I et le rayon est la moitié de $2\\sqrt{6}$."
      ],
      [
        "II-6-b",
        "Montre que C est sur S.",
        "$IC^{2}=6$",
        "Le vecteur $IC=(1;-1;2)$ a un carré de norme $1+1+4=6$."
      ],
      [
        "II-6-c",
        "Prouve que le triangle $\\widehat{ABC}$ est rectangle en C.",
        "$\\overrightarrow{CA}\\cdot\\overrightarrow{CB}=0$",
        "$CA=(1;2;-1)$ et $CB=(-3;0;-3)$. Le produit scalaire vaut $-3+0+3$."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Probabilités",
    "title": "Reconnaître le dé pipé",
    "lead": "Parmi 100 dés, 25 sont pipés. Un dé pipé donne un six avec probabilité $\\frac{1}{2}$, un autre avec probabilité $\\frac{1}{6}$. On choisit une seule fois le dé puis on le lance n fois indépendamment conditionnellement à ce choix. T signifie « pipé », $A_{n}$ « uniquement des six ».",
    "items": [
      [
        "III-1",
        "Donne $P(T)$, $P(\\neg T)$, $P(A_{1}\\mid T)$ et $P(A_{1}\\mid \\neg T)$.",
        "$\\frac{1}{4}$, $\\frac{3}{4}$, $\\frac{1}{2}$ et $\\frac{1}{6}$.",
        "La proportion de dés pipés est $\\frac{25}{100}$. Les deux probabilités conditionnelles viennent de la règle de chaque type de dé."
      ],
      [
        "III-2",
        "Quelle est la probabilité de faire un six au premier lancer ?",
        "#1/4",
        "Additionne les deux chemins : $(\\frac{1}{4})(\\frac{1}{2})+(\\frac{3}{4})(\\frac{1}{6})=\\frac{1}{8}+\\frac{1}{8}$."
      ],
      [
        "III-3",
        "Après un six, quelle est la probabilité que le dé soit pipé ?",
        "#1/2",
        "Divise $P(T\\cap A_{1})=\\frac{1}{8}$ par $P(A_{1})=\\frac{1}{4}$."
      ],
      [
        "III-4",
        "Exprime $P(A_{n}\\mid T)$, $P(A_{n}\\mid \\neg T)$ et $P(A_{n})$.",
        "$(\\frac{1}{2})^{n};(\\frac{1}{6})^{n};(\\frac{1}{4})(\\frac{1}{2})^{n}+(\\frac{3}{4})(\\frac{1}{6})^{n}$.",
        "Multiplie les probabilités des lancers pour un type fixé. Pondère ensuite selon la proportion de chaque type de dé."
      ],
      [
        "III-5",
        "Trouve $a>1$ tel que $P(T\\mid A_{n})=\\frac{a^{n}}{a^{n}+3}$.",
        "#3",
        "Divise la probabilité conjointe $(\\frac{1}{4})(\\frac{1}{2})^{n}$ par $P(A_{n})$, puis multiplie numérateur et dénominateur par $4\\times 6^{n}$."
      ],
      [
        "III-6",
        "Vers quelle limite tend $P(T\\mid A_{n})$ ?",
        "#1",
        "Écris la fraction comme $\\frac{1}{1+\\frac{3}{3^{n}}}$. Le second terme du dénominateur tend vers 0."
      ]
    ]
  }
]);
