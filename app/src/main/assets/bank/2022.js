Catalog.add(2022, [
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Les affirmations justes",
    "lead": "Pour chaque $QCM$, sélectionne toutes les bonnes propositions.",
    "items": [
      [
        "I-1",
        "a et b sont strictement positifs. À quoi est égal $\\ln (a+b)$ ?",
        "C",
        "Pour développer un logarithme, cherche un produit dans son argument. Une somme peut devenir un produit si tu mets l’un des termes en facteur.",
        "Factorise $a+b=a(1+\\frac{b}{a})$. La propriété du logarithme d’un produit donne la troisième expression.",
        "$\\ln (a)\\times \\ln (b)$~$\\ln (a)+\\ln (b)$~$\\ln (a)+\\ln (1+\\frac{b}{a})$"
      ],
      [
        "I-2",
        "Sur quel ensemble proposé $\\ln (x^{2}-1)$ est-il défini partout ?",
        "C",
        "Commence par écrire la condition sur l’argument du logarithme. Factorise $x^2-1$ ou compare la distance de x à zéro avec 1.",
        "L’argument doit être strictement positif. $x^{2}>1$ équivaut à $x<-1$ ou $x>1$.",
        "$]0;+\\infty [$~$]-1;1[$~$]-\\infty ;-1[\\cup ]1;+\\infty [$~$]e^{-1};+\\infty [$"
      ],
      [
        "I-3",
        "En a, f tend vers $+\\infty$ et g tend vers 0 par valeurs positives. Quelles limites en découlent ?",
        "B",
        "Réécris le quotient comme un produit par l’inverse de g. Pour le produit initial, demande-toi si les hypothèses précisent la vitesse à laquelle g s’approche de zéro.",
        "$\\frac{1}{g}$ tend vers $+\\infty$, d’où $\\frac{f}{g}\\to +\\infty$. Pour le produit fg, les seules hypothèses ne déterminent pas la limite.",
        "$\\frac{f}{g}\\to 0^{+}$~$\\frac{f}{g}\\to +\\infty$~$fg\\to 0^{+}$~$fg\\to +\\infty$"
      ],
      [
        "I-4",
        "f est définie sur $]a;+\\infty [$ et tend vers $+\\infty$ en a. Que peut-on affirmer ?",
        "B",
        "Traduis la limite au bord du domaine en propriété locale du graphique. Une telle information décrit la courbe près de a seulement.",
        "La droite verticale $x=a$ est asymptote par définition. Cette limite ne détermine pas les variations sur tout le domaine.",
        "Asymptote horizontale~Asymptote verticale~f décroît partout"
      ],
      [
        "I-5",
        "$f(1)=3$ et $f'+2f=4$. Sélectionne la valeur de $f'(1)$ et la tangente en 1.",
        "AG",
        "L’équation différentielle relie la valeur de f à sa pente au même point. Une fois la pente connue, écris $y=f(a)+f'(a)(x-a)$.",
        "À $x=1$, $f'=4-6=-2$. La tangente est $y=3-2(x-1)=-2x+5$.",
        "$f'(1)=-2$~$f'(1)=10$~$f'(1)=1$~$y=-2x+3$~$y=10x+3$~$y=x+2$~$y=-2x+5$"
      ],
      [
        "I-6",
        "La tangente à la courbe de f au point d’abscisse c est horizontale. Que sait-on ?",
        "D",
        "Une tangente horizontale impose une condition sur la dérivée en un seul point. Teste les conclusions sur un extremum avec la courbe de $x^3$ en zéro.",
        "La pente de la tangente est la dérivée. Une tangente horizontale peut aussi se trouver à un point d’inflexion.",
        "$f(c)=0$~Extremum local en c~$f(x)=ca$ une unique solution~$f'(c)=0$"
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Fonctions",
    "title": "Continuité et convexité",
    "lead": "Sélectionne les propositions nécessairement vraies.",
    "items": [
      [
        "I-7",
        "f est continue sur $[a;b]$.",
        "C",
        "Repère les deux valeurs aux extrémités. La continuité garantit que tous les niveaux intermédiaires sont franchis, même si la courbe fait un détour.",
        "Le théorème des valeurs intermédiaires garantit tous les niveaux entre $f(a)$ et $f(b)$. Une fonction continue peut aussi dépasser ces deux valeurs dans l’intervalle.",
        "$f(a)f(b)>0$ entraîne un zéro~Pour tout c intérieur, $f(c)$ est entre $f(a)$ et $f(b)$~Tout k entre $f(a)$ et $f(b)$ est atteint"
      ],
      [
        "I-8",
        "$f''$ est strictement positive sur $[a;b]$. A et B sont les extrémités de l’arc de courbe. Quelles propriétés en déduis-tu ?",
        "BCD",
        "Distingue trois informations graphiques : le signe de la dérivée seconde, les variations de la pente et la position de la courbe par rapport à une corde.",
        "$f''>0$ rend $f'$ croissante et f convexe. Une courbe convexe reste sous ses cordes. Le signe de $f'$ reste libre.",
        "f est croissante~$f'$ est croissante~f est convexe~La courbe est sous le segment $[AB]$"
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Les propriétés d’une suite",
    "lead": "Sélectionne toutes les conclusions vraies.",
    "items": [
      [
        "I-9",
        "La suite est arithmétique, $u_{1}=0$ et $u_{10}=10$.",
        "BD",
        "Compte les écarts entre les rangs. Divise la variation totale par ce nombre pour trouver la raison. Pour une somme arithmétique, multiplie l’effectif par la moyenne des extrêmes.",
        "Neuf pas séparent les deux indices, donc $r=\\frac{10}{9}$. Au rang 19 on trouve 20. La somme des dix termes vaut $10\\times \\frac{0+10}{2}$.",
        "La raison vaut 1~$u_{19}=20$~La suite converge~$u_{1}+\\cdots +u_{10}=50$"
      ],
      [
        "I-10",
        "$u_{n}=5-(\\frac{5}{4})^{n}$ pour $n\\ge 0$.",
        "C",
        "Compare la base de la puissance à 1 pour étudier sa croissance. Regarde ensuite comment le signe placé devant cette puissance modifie les variations.",
        "Les puissances de $\\frac{5}{4}$ croissent vers $+\\infty$. Les soustraire à 5 donne une suite strictement décroissante de limite $-\\infty$.",
        "Géométrique de raison $\\frac{5}{4}$~Arithmétique de raison $\\frac{5}{4}$~Décroissante~Limite 5"
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Intersection et espérance",
    "lead": "Sélectionne toutes les bonnes réponses.",
    "items": [
      [
        "I-11",
        "Quelles expressions valent $P(A\\cap B)$ pour deux événements quelconques ?",
        "CD",
        "Dessine deux ensembles qui se recoupent. En additionnant leurs probabilités, quelle région comptes-tu deux fois ?",
        "La réunion se décompose en trois parties disjointes : A seul, B seul, et l’intersection. La formule d’inclusion-exclusion donne aussi D.",
        "$P(A)P(B)$~$P(A)+P(B)$~$P(A\\cup B)-P(A\\cap \\neg B)-P(\\neg A\\cap B)$~$P(A)+P(B)-P(A\\cup B)$"
      ],
      [
        "I-12",
        "X prend les valeurs 0, 1, 10. $P(X=0)=\\frac{1}{2}$ et $P(X=10)=\\frac{1}{6}$. Que peut-on en déduire ?",
        "BC",
        "Commence par compléter la loi avec une somme de probabilités égale à 1. Calcule ensuite la moyenne pondérée des trois valeurs.",
        "La probabilité manquante vaut $1-\\frac{1}{2}-\\frac{1}{6}=\\frac{1}{3}$. L’espérance vaut $\\frac{1}{3}+\\frac{10}{6}=2$.",
        "$P(X=1)=\\frac{2}{3}$~$P(X=1)=\\frac{1}{3}$~$E(X)=2$~$E(X)=\\frac{11}{3}$"
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Un quadrilatère paramétré",
    "lead": "a et b sont non nuls. $A(a;a)$, $B(a;-a)$, $C(-a;b)$ et $D(-a;0)$.",
    "items": [
      [
        "I-13",
        "Quelles affirmations sont vraies ?",
        "BD",
        "Calcule les vecteurs de deux côtés opposés en respectant leur sens. Des directions parallèles suffisent pour le parallélisme, l’égalité des vecteurs caractérise le parallélogramme.",
        "Les supports de $AB$ et $DC$ sont verticaux, d’abscisses distinctes. Pour un parallélogramme, $AB=DC$ impose $-2a=b$.",
        "$(AB)$ et $(DC)$ sont sécantes~$(AB)$ et $(DC)$ sont parallèles~$ABCD$ parallélogramme $\\iff b=2a$~$ABCD$ parallélogramme $\\iff b=-2a$"
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Géométrie",
    "title": "Les deux pans du toit",
    "lead": "La dalle est horizontale. Les façades $A_{0}B_{0}B_{1}A_{1}$ et $G_{0}F_{0}F_{1}G_{1}$ sont des rectangles de plans parallèles. $D_{1}H_{1}$ est l’intersection des deux pans. $A_{0}(-10;-12;0)$, $B_{0}(-8;-12;0)$, $C_{0}(2;-2;0)$, $D_{0}(0;0;0)$, $E_{0}(2;2;0)$, $F_{0}(-4;8;0)$, $G_{0}(-10;8;0)$, $C_{1}(2;-2;7)$, $D_{1}(0;0;8)$, $E_{1}(2;2;7)$, $H_{1}(-10;0;8)$.",
    "items": [
      [
        "II-1",
        "Pourquoi $(A_{0}B_{0})$ et $(F_{0}G_{0})$ sont-elles parallèles ?",
        "Elles ont la même direction.",
        "Repère le même plan de coupe sur les deux façades parallèles. Tu peux vérifier la direction de ses traces en comparant leurs vecteurs.",
        "Les deux façades parallèles coupent le plan de la dalle selon deux droites parallèles. Les vecteurs $(2;0;0)$ et $(-6;0;0)$ le confirment."
      ],
      [
        "II-2",
        "Pourquoi $(D_{1}H_{1})$ est-elle parallèle à $(A_{1}B_{1})$ et $(F_{1}G_{1})$ ?",
        "Les trois arêtes sont parallèles.",
        "Cherche dans chacun des deux pans une droite parallèle à une même direction. Le théorème du toit donne alors la direction de leur intersection.",
        "Les côtés opposés des façades rectangulaires donnent $A_{1}B_{1}$ ∥ $F_{1}G_{1}$. Chaque pan du toit contient l’une de ces parallèles. Le théorème du toit donne la direction de leur intersection."
      ],
      [
        "II-3",
        "Donne les coordonnées de $D_{1}H_{1}$ et $D_{1}E_{1}$.",
        "$(-10;0;0)$ et $(2;2;-1)$",
        "Place les coordonnées du point de départ sous celles du point d’arrivée et soustrais colonne par colonne.",
        "Soustrais les coordonnées de $D_{1}$ à celles de $H_{1}$ puis de $E_{1}$."
      ],
      [
        "II-4",
        "Montre que $(0;1;2)$ est normal au pan $P_{1}=(H_{1}D_{1}E_{1})$.",
        "Les deux produits scalaires sont nuls.",
        "Choisis deux directions non colinéaires dans le pan. Calcule leur produit scalaire avec la normale proposée pour vérifier les deux orthogonalités.",
        "Avec $(-10;0;0)$ on trouve 0. Avec $(2;2;-1)$ on trouve $2-2=0$. Ces vecteurs du pan ne sont pas colinéaires."
      ],
      [
        "II-5",
        "Déduis une équation cartésienne de $P_{1}$.",
        "$y+2z-16=0$",
        "Écris un produit scalaire nul entre la normale et le déplacement depuis un point connu du pan. Les coefficients de la normale deviennent ceux du plan.",
        "La normale $(0;1;2)$ impose $y+2z$ constante. Au point $D_{1}$ cette constante vaut 16."
      ],
      [
        "II-6",
        "$F_{1}(-4;8;z_{1})$ appartient à $P_{1}$. Calcule $z_{1}$.",
        "#4",
        "Le point appartient au pan, donc ses coordonnées satisfont son équation. Substitue les coordonnées connues et isole la cote.",
        "Insère $y=8$ dans $y+2z=16$."
      ],
      [
        "II-7",
        "Quelle est la longueur du montant vertical $F_{0}F_{1}$ ?",
        "#4",
        "Sur une verticale, seul z change. La longueur est la valeur absolue de l’écart entre les deux cotes.",
        "Les deux points ont les mêmes abscisse et ordonnée. Leurs cotes sont 0 et 4."
      ],
      [
        "II-8",
        "Sur la façade arrière, la pente du toit forme l’angle $\\alpha$ avec l’horizontale. La hauteur passe de 4 à 8 sur une distance horizontale de 8. Donne $\\tan \\alpha$.",
        "#1/2",
        "Coupe le toit dans le sens de la pente pour obtenir un triangle rectangle. Repère le côté opposé à l’angle et son côté adjacent horizontal.",
        "Dans la coupe verticale, $\\tan\\alpha=\\frac{\\text{dénivelé}}{\\text{distance horizontale}}=\\frac48$."
      ],
      [
        "II-9",
        "Cette pente respecte-t-elle une norme comprise entre $33^{\\circ}$ et $45^{\\circ}$ ?",
        "Non, $\\alpha \\approx 26{,}6^{\\circ}$.",
        "Sur les angles de zéro à 90 degrés, la tangente est croissante. Tu peux donc comparer les angles à partir de leurs tangentes ou utiliser la fonction réciproque.",
        "Prends l’angle dont la tangente vaut $\\frac{1}{2}$. Il est inférieur à $33^{\\circ}$."
      ],
      [
        "II-10",
        "Vérifie que $x-y-4=0$ représente le plan $(B_{0}C_{0}C_{1})$.",
        "Les trois points non alignés vérifient l’équation.",
        "Un plan est déterminé par trois points non alignés. Substitue leurs coordonnées puis vérifie qu’ils donnent deux directions différentes.",
        "Pour $B_0$, on obtient $-8+12-4=0$. Pour $C_0$ et $C_1$, on obtient $2+2-4=0$. La droite passant par ces deux derniers points est verticale, tandis que $B_0$ a une autre abscisse."
      ],
      [
        "II-11",
        "Le pan $P_{2}$ a pour équation $y-2z+16=0$. Paramètre la droite $(B_{1}C_{1})$, intersection de $P_{2}$ avec $x-y-4=0$.",
        "$(x,y,z)=(t+4,t,8+\\frac{t}{2})$, t réel.",
        "Une droite d’intersection satisfait les deux équations de plans simultanément. Choisis une coordonnée libre et exprime les deux autres à partir d’elle.",
        "Prends $y=t$. La façade fixe $x=t+4$ et le toit $z=8+\\frac{t}{2}$."
      ],
      [
        "II-12",
        "Les bords $(A_{1}H_{1})$ : $(-10;2k;8+k)$ et $(B_{1}C_{1})$ sont sécants. Peut-on prolonger ce pan jusqu’au sol entre ces bords ?",
        "Non, ses bords se rejoignent à la cote 1.",
        "Cherche un point commun aux bords en égalant les coordonnées. Compare sa hauteur à celle du sol pour voir si les bords se rejoignent avant de l’atteindre.",
        "Sur $(B_{1}C_{1})$, $x=-10$ impose $y=-14$ et $z=1$. Ce point correspond à $k=-7$ sur l’autre bord. Le pan se referme avant $z=0$."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "Une courbe et ses tangentes",
    "lead": "Pour x réel, $f(x)=-(1+x^{2})\\exp (-x)$. A et B sont les points de la courbe d’abscisses 1 et 0.",
    "items": [
      [
        "III-1",
        "Quelle est la limite de f en $-\\infty$ ?",
        "$-\\infty$",
        "Près de moins l’infini, regarde séparément la croissance du polynôme et celle de l’exponentielle. Conserve le signe placé devant le produit.",
        "Le facteur $1+x^{2}$ et $\\exp (-x)$ tendent tous deux vers $+\\infty$. Le signe moins inverse le résultat."
      ],
      [
        "III-2",
        "Détermine et justifie la limite de f en $+\\infty$.",
        "#0",
        "Une puissance multipliée par une exponentielle décroissante se traite en plaçant l’exponentielle croissante au dénominateur.",
        "Écris $f=-\\exp (-x)-\\frac{x^{2}}{\\exp (x)}$. L’exponentielle domine le polynôme."
      ],
      [
        "III-3",
        "Quelle asymptote obtient-on en $+\\infty$ et de quel côté se situe la courbe ?",
        "$y=0$, courbe au-dessous.",
        "Une limite finie donne la droite horizontale. Pour situer la courbe, étudie le signe de la différence entre f et cette limite.",
        "La limite est nulle. Les deux facteurs $1+x^{2}$ et $\\exp (-x)$ sont positifs, donc f est négative."
      ],
      [
        "III-4",
        "Trouve a et b tels que $f'(x)=(ax+b)^{2}\\exp (-x)$.",
        "$a=1$, $b=-1$ ou $a=-1$, $b=1$.",
        "Applique $(uv)'=u'v+uv'$, mets l’exponentielle en facteur et regarde si le polynôme restant est un carré parfait.",
        "La dérivation du produit donne $(1-2x+x^{2})\\exp (-x)$. Les deux opposés $x-1$ et $1-x$ ont le même carré."
      ],
      [
        "III-5",
        "Résous $f'(x)=0$.",
        "$x=1$",
        "Pars de la forme factorisée de la dérivée. Un produit est nul dès que l’un de ses facteurs s’annule.",
        "Le facteur exponentiel ne s’annule jamais. Il reste $(x-1)^{2}=0$."
      ],
      [
        "III-6",
        "Dresse le tableau de variations de f sur $\\mathbb{R}$.",
        "f croît de $-\\infty$ à 0, avec $f(1)=-\\frac{2}{e}$ et $f'(1)=0$.",
        "Étudie le signe de chaque facteur de la dérivée de part et d’autre de son zéro. Un zéro isolé ne suffit pas à créer un extremum.",
        "La dérivée $(x-1)^{2}\\exp (-x)$ est positive sauf en un point isolé. La croissance reste stricte sur $\\mathbb{R}$."
      ],
      [
        "III-7",
        "Donne les équations des tangentes en A et B.",
        "$T_{a}$ : $y=-\\frac{2}{e};T$ᵦ : $y=x-1$.",
        "Pour chaque tangente, il te faut deux nombres : la pente et l’ordonnée au point de contact. Insère-les dans $y=f(a)+f'(a)(x-a)$.",
        "À $x=1$ la dérivée vaut zéro. À $x=0$, le point a pour ordonnée $-1$ et la pente vaut 1."
      ],
      [
        "III-8",
        "Sur les quatre graphiques reproduits dans le sujet, lequel représente la courbe, ses tangentes et l’asymptote ?",
        "A",
        "Élimine d’abord les dessins incompatibles avec l’asymptote. Compare ensuite la direction des tangentes aux deux points remarquables.",
        "Cherche une asymptote horizontale $y=0$, une tangente horizontale en A et la droite $y=x-1$ en B. Seul le dessin A les réunit.",
        "A~B~C~D"
      ],
      [
        "III-9",
        "Pourquoi $f(x)=-3$ admet-elle une unique solution sur $[-1;0]$ ?",
        "Existence par continuité, unicité par stricte croissance.",
        "Distingue existence et unicité. La continuité et deux valeurs qui encadrent le niveau garantissent un passage. La stricte monotonie empêche un second passage.",
        "$f(-1)=-2e<-3$ et $f(0)=-1>-3$. Le théorème des valeurs intermédiaires donne l’existence."
      ],
      [
        "III-10",
        "La dichotomie du sujet part de $[-1;0]$ pour $g=f+3$, conserve le changement de signe tant que $b-a>0{,}3$ puis affiche le milieu. Que renvoie-t-elle ?",
        "#-0.625",
        "À chaque étape, calcule le milieu puis conserve la moitié où les signes aux extrémités sont opposés. Contrôle la largeur de l’intervalle après chaque coupe.",
        "Le premier milieu $-0{,}5$ donne $g>0$, le suivant $-0{,}75$ donne $g<0$. L’intervalle final $[-0{,}75;-0{,}5]$ a une largeur de 0,25 et son milieu vaut $-0{,}625$."
      ]
    ]
  }
]);
