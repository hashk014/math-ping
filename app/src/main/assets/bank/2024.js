Catalog.add(2024, [
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Les identités de calcul",
    "lead": "Décide si l’affirmation est exacte.",
    "items": [
      [
        "I-A",
        "$\\frac{(2\\sqrt{3})^{2}\\times 12^{3}\\times 3^{2}}{3^{-4}\\times (\\sqrt{2})^{4}}=3^{10}\\times 2^{8}$.",
        "F",
        "Écris $12=2^{2}\\times 3$ et $(\\sqrt{2})^{4}=2^{2}$. L’exposant final de 2 vaut $2+6-2=6$. Celui de 3 vaut 10."
      ],
      [
        "I-B",
        "$2\\sqrt{27}-(2\\sqrt{3}-1)^{2}=10\\sqrt{3}-13$.",
        "V",
        "$2\\sqrt{27}=6\\sqrt{3}$. Le carré vaut $13-4\\sqrt{3}$. En soustrayant, on obtient l’égalité."
      ],
      [
        "I-C",
        "$\\ln (\\frac{e}{4})+\\ln (\\frac{1}{9e})+\\ln (36e)=1$.",
        "V",
        "Le produit des trois arguments vaut e. Son logarithme vaut 1."
      ],
      [
        "I-D",
        "$\\exp (2\\ln 3+\\ln 5)+\\exp (-2\\ln 5)=20$.",
        "F",
        "Les termes valent 45 et $\\frac{1}{25}$. Leur somme dépasse 45."
      ],
      [
        "I-E",
        "Pour $x\\ne -2$ et $x\\ne 2$, $\\frac{2}{x+2}-\\frac{1}{x-2}+\\frac{8}{x^{2}-4}=\\frac{1}{x-2}$.",
        "V",
        "Le numérateur sur $x^{2}-4$ vaut $2(x-2)-(x+2)+8=x+2$. Simplifie."
      ],
      [
        "I-F",
        "$\\frac{\\exp (2x)+2\\exp (x)+1}{\\exp (x)+1}=\\exp (x)+1$ pour tout x.",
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
        "La dérivée de $\\exp (\\frac{1}{x})$ sur $\\mathbb{R}$* est $\\exp (\\frac{1}{x})$.",
        "F",
        "La dérivation en chaîne ajoute le facteur $-\\frac{1}{x^{2}}$."
      ],
      [
        "II-B",
        "$F(x)=x\\sqrt{x}$ est une primitive de $f(x)=(\\frac{3}{2})\\sqrt{x}$ sur $[0;+\\infty [$.",
        "V",
        "Pour $x>0$, dérive x puissance $\\frac{3}{2}$. En 0, le quotient différentiel à droite vaut $\\sqrt{h}$ et tend vers 0."
      ],
      [
        "II-C",
        "Pour $x>0$, la dérivée de $(\\ln (3x))^{2}$ vaut $\\frac{2\\ln (3x)}{3x}$.",
        "F",
        "La dérivée de $\\ln (3x)$ vaut $\\frac{3}{3x}=\\frac{1}{x}$. Le résultat est $\\frac{2\\ln (3x)}{x}$."
      ],
      [
        "II-D",
        "Quand x tend vers 0 par valeurs positives, $x\\ln (x)-x$ tend vers $-\\infty$.",
        "F",
        "Par croissance comparée, x ln x tend vers 0. La différence tend vers 0."
      ],
      [
        "II-E",
        "Quand x tend vers $+\\infty$, $x\\exp (x)-\\ln (x)$ tend vers 0.",
        "F",
        "Pour $x\\ge 1$, $\\ln x\\le x$. L’expression dépasse $x(\\exp (x)-1)$, qui tend vers $+\\infty$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Une fonction rationnelle",
    "lead": "$f(x)=\\frac{3}{1-x}$ pour $x\\ne 1$.",
    "items": [
      [
        "III-A",
        "Quand x tend vers 1 par valeurs inférieures, $f(x)$ tend vers $-\\infty$.",
        "F",
        "Le dénominateur tend vers 0 par valeurs positives. La limite est $+\\infty$."
      ],
      [
        "III-B",
        "La tangente en $x=-1$ a pour équation $y=\\frac{3x}{4}+\\frac{3}{2}$.",
        "F",
        "La pente est $\\frac{3}{4}$ et $f(-1)=\\frac{3}{2}$. Il faut $y=\\frac{3(x+1)}{4}+\\frac{3}{2}$, soit $y=\\frac{3x}{4}+\\frac{9}{4}$."
      ],
      [
        "III-C",
        "f est concave sur $]1;+\\infty [$.",
        "V",
        "$f''(x)=\\frac{6}{(1-x)^{3}}$ est strictement négative sur cet intervalle."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Inverser les termes",
    "lead": "$u_{n}\\ne 0$ et $v_{n}=-\\frac{2}{u_{n}}$ pour tout entier naturel n.",
    "items": [
      [
        "IV-A",
        "Si tous les termes de u sont au moins 2, ceux de v sont au moins $-1$.",
        "V",
        "$0<\\frac{2}{u_{n}}\\le 1$. Multiplier par $-1$ inverse les inégalités."
      ],
      [
        "IV-B",
        "Si u est croissante, v est décroissante.",
        "F",
        "Avec $u_{n}=n+1$, la suite $v_{n}=-\\frac{2}{n+1}$ est strictement croissante."
      ],
      [
        "IV-C",
        "Si u converge, v converge.",
        "F",
        "$u_{n}=\\frac{1}{n+1}$ tend vers 0. Alors $v_{n}=-2(n+1)$ diverge."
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
        "Chaque lancer est une épreuve de Bernoulli de succès « pair », de probabilité $\\frac{1}{2}$. On en compte les succès."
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
    "lead": "$P(A)=0{,}6$, $P(B)=0{,}4$ et $P(A\\cup B)=0{,}8$.",
    "items": [
      [
        "VI-A",
        "$P(A\\cap B)=0{,}24$.",
        "F",
        "La formule de la réunion donne $0{,}6+0{,}4-0{,}8=0{,}2$."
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
        "$P(A)P(B)=0{,}24$ tandis que $P(A\\cap B)=0{,}2$."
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
    "lead": "Dans le plan orthonormé, $A(2;0)$ et $B(0;-4)$.",
    "items": [
      [
        "VII-A",
        "$2x-y-4=0$ est une équation de $(AB)$.",
        "V",
        "A et B vérifient cette équation de droite."
      ],
      [
        "VII-B",
        "$x+2y+3=0$ est une équation de la médiatrice de $[AB]$.",
        "V",
        "La droite passe par le milieu $(1;-2)$ et son vecteur normal $(1;2)$ est parallèle à $AB$."
      ],
      [
        "VII-C",
        "Le cercle de diamètre $[AB]$ a pour équation $x^{2}+y^{2}-2x-4y=0$.",
        "F",
        "Le centre est $(1;-2)$ et le rayon $\\sqrt{5}$. En développant $(x-1)^{2}+(y+2)^{2}=5$, le terme en y est $+4y$."
      ],
      [
        "VII-D",
        "$(-1;-1)$ appartient au cercle de diamètre $[AB]$.",
        "V",
        "Sa distance au carré au centre $(1;-2)$ vaut $4+1=5$, le carré du rayon."
      ],
      [
        "VII-E",
        "La droite $2x-y+1=0$ est tangente au cercle de diamètre $[AB]$.",
        "V",
        "La distance du centre à la droite vaut $\\frac{2+2+1}{\\sqrt{5}}=\\sqrt{5}$, exactement le rayon."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Suites",
    "title": "L’escalier vers un point fixe",
    "lead": "$u_{0}=2$, $u_{n+1}=f(u_{n})$, $f(x)=\\frac{3x+2}{x+4}$. On admet $u_{n}\\ge 1$. On pose $v_{n}=\\frac{u_{n}-1}{u_{n}+2}$.",
    "items": [
      [
        "I-1-a",
        "Donne $u_{1}$ et $u_{2}$ sous forme irréductible.",
        "$u_{1}=\\frac{4}{3}$ et $u_{2}=\\frac{9}{8}$.",
        "$f(2)=\\frac{8}{6}$. Puis $f(\\frac{4}{3})=\\frac{6}{\\frac{16}{3}}=\\frac{9}{8}$."
      ],
      [
        "I-1-b",
        "À partir du graphique du sujet, conjecture les variations et la limite de u.",
        "La suite paraît décroître vers 1.",
        "Pars de l’abscisse 2 et alterne entre la courbe et la droite $y=x$. L’escalier se rapproche de leur intersection $(1;1)$."
      ],
      [
        "I-2-a",
        "Factorise l’écart $u_{n+1}-u_{n}$ pour établir l’identité du sujet.",
        "$\\frac{(1-u_{n})(u_{n}+2)}{u_{n}+4}$",
        "Sur le dénominateur commun $u_{n}+4$, le numérateur est $3u_{n}+2-u_{n}(u_{n}+4)=-u_{n}^{2}-u_{n}+2$."
      ],
      [
        "I-2-b",
        "Quel est le sens de variation de u ? Justifie.",
        "La suite est décroissante.",
        "Dans l’écart factorisé, $1-u_{n}\\le 0$ et $\\frac{u_{n}+2}{u_{n}+4}>0$."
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
        "Par continuité, $\\ell =f(\\ell )$, d’où $(\\ell -1)(\\ell +2)=0$. Comme $\\ell \\ge 1$, seule la racine 1 convient."
      ],
      [
        "I-5",
        "Calcule $v_{0}$.",
        "#1/4",
        "En remplaçant $u_{0}$ par 2, le quotient devient $\\frac{2-1}{2+2}$."
      ],
      [
        "I-6-a",
        "Trouve k dans $v_{n+1}=kv_{n}$ et déduis la nature de v.",
        "$k=\\frac{2}{5}$ ; suite géométrique.",
        "Dans $\\frac{f(u)-1}{f(u)+2}$, les numérateurs réduits sont $2u-2$ et $5u+10$. Leur quotient est $\\frac{(\\frac{2}{5})(u-1)}{u+2}$."
      ],
      [
        "I-6-b",
        "Exprime $v_{n}$ en fonction de n.",
        "$v_{n}=(\\frac{1}{4})(\\frac{2}{5})^{n}$",
        "Multiplie le premier terme par la puissance n de la raison."
      ],
      [
        "I-6-c",
        "Justifie la convergence de v et donne sa limite.",
        "#0",
        "Le facteur $(\\frac{2}{5})^{n}$ tend vers zéro, car $0<\\frac{2}{5}<1$."
      ],
      [
        "I-7-a",
        "Exprime $u_{n}$ en fonction de $v_{n}$.",
        "$u_{n}=\\frac{1+2v_{n}}{1-v_{n}}$",
        "Dans $v(u+2)=u-1$, rassemble les termes en u. v est différent de 1."
      ],
      [
        "I-7-b",
        "Retrouve la limite de u à partir de v.",
        "#1",
        "$v_{n}\\to 0$. Dans $\\frac{1+2v_{n}}{1-v_{n}}$, le numérateur et le dénominateur tendent vers 1."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "Le modèle des marmottes",
    "lead": "K et a sont positifs. Pour $t\\ge 0$, $z'+z=\\frac{1}{K}$ et $f(t)=\\frac{10}{1+a\\exp (-t)}$. La population y, en milliers, vérifie $y'=y(1-\\frac{y}{K})$, $y(0)=y_{0}>0$. On pose $z=\\frac{1}{y}$.",
    "items": [
      [
        "II-1",
        "Résous l’équation $z'+z=\\frac{1}{K}$.",
        "$z(t)=\\frac{1}{K}+C\\exp (-t)$, C réel.",
        "La constante $\\frac{1}{K}$ est une solution particulière. L’écart à cette constante résout $z'+z=0$."
      ],
      [
        "II-2",
        "Donne le tableau des variations de f, sa valeur en 0 et sa limite en $+\\infty$.",
        "f croît de $\\frac{10}{1+a}$ vers 10.",
        "Le dénominateur positif décroît de $1+a$ vers 1. Son inverse croît."
      ],
      [
        "II-3",
        "Résous $f(t)=5$ sur $[0;+\\infty [$ selon a.",
        "Si $a\\ge 1$ : $t=\\ln a$. Si $0<a<1$ : aucune solution.",
        "L’équation impose $a\\exp (-t)=1$, soit $t=\\ln a$. Il faut encore que ce temps soit positif ou nul."
      ],
      [
        "II-4-a",
        "Exprime $z'$ en fonction de $y'$ et y.",
        "$z'=-\\frac{y'}{y^{2}}$",
        "Dérive l’inverse d’une fonction qui reste positive."
      ],
      [
        "II-4-b",
        "Complète les trois étapes prouvant l’équivalence des équations de z et de y.",
        "$z'+z=\\frac{1}{K}\\iff -\\frac{y'}{y^{2}}+\\frac{1}{y}=\\frac{1}{K}\\iff y'=y-\\frac{y^{2}}{K}$.",
        "Remplace z et sa dérivée par leurs expressions. Multiplie par $y^{2}$, isole $y'$ puis factorise $y(1-\\frac{y}{K})$."
      ],
      [
        "II-5-a",
        "Déduis la famille des solutions positives de l’équation de y.",
        "$y(t)=\\frac{K}{1+C\\exp (-t)}$, là où le dénominateur est positif.",
        "Inverse $z(t)=\\frac{1}{K}+c\\exp (-t)$ et absorbe K dans la constante C. Pour être positive sur tout $[0;+\\infty [$, il faut $C>-1$."
      ],
      [
        "II-5-b",
        "Exprime a en fonction de $y_{0}$ et K dans $y(t)=\\frac{K}{1+a\\exp (-t)}$.",
        "$a=\\frac{K}{y_{0}}-1$",
        "À l’instant 0, $y_{0}=\\frac{K}{1+a}$. Isole a."
      ],
      [
        "II-6",
        "Pour $K=10$ et $0<y_{0}<10$, justifie $a>0$.",
        "$\\frac{10}{y_{0}}-1>0$",
        "Le rapport $\\frac{10}{y_{0}}$ est strictement supérieur à 1."
      ],
      [
        "II-7-a",
        "Avec $K=10$, quelle valeur de a assure $y(5)=5$ ?",
        "$a=e^{5}$",
        "À $t=5$, le dénominateur doit valoir 2, donc $a\\exp (-5)=1$."
      ],
      [
        "II-7-b",
        "Quelle valeur exacte de $y_{0}$ donne $y(5)=5$ ?",
        "$y_{0}=\\frac{10}{1+e^{5}}$ milliers",
        "Prends $t=0$ dans la formule avec $a=e^{5}$."
      ],
      [
        "II-7-c",
        "Le seuil pour $y_{0}$ vaut environ 0,0669285092 millier. Combien faut-il réintroduire de marmottes au minimum pour atteindre 5 000 individus après 5 ans ?",
        "#67",
        "Convertis en individus, soit 66,9285… Il faut arrondir à l’entier supérieur pour atteindre le seuil."
      ]
    ]
  }
]);
