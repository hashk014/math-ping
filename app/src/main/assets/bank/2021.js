Catalog.add(2021, [
  {
    "page": 2,
    "topic": "Géométrie",
    "title": "Le triangle ABC",
    "lead": "Dans un repère orthonormé, $A(6;0)$, $B(4;8)$ et $C(-4;0)$.",
    "items": [
      [
        "I-1",
        "Quelles sont les coordonnées de $\\overrightarrow{BA}$ et $\\overrightarrow{BC}$ ?",
        "$\\overrightarrow{BA}=(2;-8)$, $\\overrightarrow{BC}=(-8;-8)$.",
        "Pour aller de B à A, cherche de combien chaque coordonnée change. Garde B comme point de départ pour le second vecteur.",
        "Soustrais B à chaque extrémité. Pour $\\overrightarrow{BA}$, $(6-4;0-8)$. Pour $\\overrightarrow{BC}$, $(-4-4;0-8)$."
      ],
      [
        "I-2",
        "Calcule $\\overrightarrow{BA}\\cdot\\overrightarrow{BC}$ et détaille le calcul.",
        "#48",
        "En repère orthonormé, utilise $xx'+yy'$. Garde les signes des coordonnées, notamment quand tu multiplies deux ordonnées négatives.",
        "Multiplie les coordonnées de même rang puis additionne. $2\\times (-8)+(-8)\\times (-8)=48$."
      ],
      [
        "I-3",
        "Calcule les normes de $BA$ et $BC$ en simplifiant les racines.",
        "$2\\sqrt{17}$ et $8\\sqrt{2}$",
        "Applique Pythagore aux déplacements horizontal et vertical. Avant de prendre la racine, cherche le plus grand carré parfait qui divise la somme.",
        "$BA^{2}=4+64=68=4\\times 17$. $BC^{2}=64+64=128=64\\times 2$."
      ],
      [
        "I-4",
        "Déduis la valeur exacte du cosinus de l’angle $\\widehat{ABC}$.",
        "$\\frac{3}{\\sqrt{34}}$",
        "L’angle a pour sommet B. Prends deux vecteurs issus de B et isole le cosinus dans $\\vec u\\cdot\\vec v=\\|\\vec u\\|\\,\\|\\vec v\\|\\cos\\theta$.",
        "Le produit scalaire vaut 48. Divise-le par $BA\\times BC=16\\sqrt{34}$."
      ],
      [
        "I-5",
        "Calcule le sinus de l’angle $\\widehat{ABC}$.",
        "$\\frac{5}{\\sqrt{34}}$",
        "Tu connais le cosinus. Utilise $\\sin^2\\theta+\\cos^2\\theta=1$, puis choisis le signe de la racine à partir de la position de l’angle.",
        "Le carré du sinus vaut $1-\\frac{9}{34}=\\frac{25}{34}$. Le sinus d’un angle intérieur du triangle est positif."
      ],
      [
        "I-6",
        "Démontre que l’aire de $ABC$ est 40.",
        "40 unités d’aire",
        "Choisis un côté horizontal comme base. La hauteur se lit alors comme un écart d’ordonnées. Le triangle occupe la moitié du rectangle de même base et de même hauteur.",
        "La base $AC$ mesure 10 sur l’axe des abscisses. B se trouve à une hauteur de 8. L’aire est donc $10\\times \\frac{8}{2}$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Géométrie",
    "title": "Le tétraèdre ABCD",
    "lead": "Dans un repère orthonormé, $A(6;0;0)$, $B(4;8;0)$, $C(-4;0;0)$ et $D(-4;0;20)$. La base $ABC$ a pour aire 40.",
    "items": [
      [
        "I-7",
        "Que représente $(DC)$ dans le tétraèdre ?",
        "La hauteur issue de D.",
        "Une hauteur du tétraèdre passe par un sommet et est perpendiculaire au plan de la face opposée. Compare les coordonnées de C et D pour repérer sa direction.",
        "C est dans la base $z=0$ et $DC$ est parallèle à son axe normal."
      ],
      [
        "I-8",
        "Calcule le volume du tétraèdre.",
        "#800/3",
        "Choisis ABC comme base et cherche la distance perpendiculaire de D à cette base. Le volume est le tiers de celui du prisme correspondant.",
        "La hauteur $DC$ vaut 20. Applique $V=\\frac{\\text{aire de base}\\times\\text{hauteur}}{3}$."
      ],
      [
        "I-9",
        "Avec $n=(4;1;2)$, calcule $n\\cdot BA$.",
        "#0",
        "Écris les trois composantes de BA, y compris la cote nulle. Multiplie ensuite chaque composante par celle de même rang dans n.",
        "$BA=(2;-8;0)$. Le produit vaut $4\\times 2-8+2\\times 0$."
      ],
      [
        "I-10",
        "Justifie que $n=(4;1;2)$ est normal au plan $(ABD)$.",
        "n est orthogonal à $BA$ et à $AD$.",
        "Pour prouver qu’un vecteur est normal au plan, teste son orthogonalité à deux directions non colinéaires de ce plan.",
        "$BA=(2;-8;0)$ et $AD=(-10;0;20)$ sont indépendants. Les produits avec n sont $8-8$ et $-40+40$."
      ],
      [
        "I-11",
        "Détermine une équation du plan $(ABD)$.",
        "$4x+y+2z-24=0$",
        "Écris $ax+by+cz=d$. La normale donne les trois coefficients. Pour trouver $d$, remplace les inconnues par les coordonnées d’un point du plan.",
        "Le vecteur normal $(4;1;2)$ fixe les trois coefficients. En A, $4\\times 6+y+2z=24$."
      ],
      [
        "I-12",
        "Où le plan $(ABD)$ coupe-t-il l’axe $(Oz)$ ?",
        "$A'(0;0;12)$",
        "Un point de l’axe vertical a deux coordonnées nulles. Insère-les dans l’équation du plan pour obtenir une équation à une inconnue.",
        "Sur l’axe, $x=y=0$. Dans l’équation $4x+y+2z=24$, il reste $2z=24$."
      ],
      [
        "I-13",
        "Pour $A'(0;0;12)$, détermine k tel que $DA'=kDA$.",
        "#2/5",
        "Forme les deux vecteurs à partir de D. Divise deux composantes correspondantes de dénominateur non nul et vérifie le rapport sur les autres.",
        "$DA'=(4;0;-8)$ et $DA=(10;0;-20)$. Les coordonnées non nulles sont dans le rapport $\\frac{2}{5}$."
      ],
      [
        "I-14",
        "Le plan parallèle à $(ABC)$ passant par $A'(0;0;12)$ découpe un petit tétraèdre de sommet D. Quel est son volume arrondi à l’unité ?",
        "#17",
        "La section parallèle donne une réduction de centre D. Si les longueurs sont multipliées par $k$, l’aire de base est multipliée par $k^2$ et la hauteur par $k$.",
        "Les longueurs sont multipliées par $\\frac{2}{5}$, donc le volume par $(\\frac{2}{5})^{3}$. $(\\frac{800}{3})\\times \\frac{8}{125}\\approx 17{,}07$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "La sphère circonscrite",
    "lead": "$A(6;0;0)$, $B(4;8;0)$, $C(-4;0;0)$, $D(-4;0;20)$. Un plan médiateur coupe un segment à angle droit en son milieu.",
    "items": [
      [
        "I-15",
        "Détermine le milieu I de $[AC]$.",
        "$I(1;0;0)$",
        "Un milieu partage chaque déplacement en deux. Fais la moyenne pour chacune des trois coordonnées.",
        "Fais la moyenne des coordonnées de A et C, en particulier $\\frac{6-4}{2}=1$."
      ],
      [
        "I-16",
        "Quelles sont les coordonnées de $AC$ ?",
        "$(-10;0;0)$",
        "Lis la flèche de A vers C. Pour chaque composante, écris « arrivée moins départ ». Une coordonnée inchangée donne zéro.",
        "De A à C, le déplacement horizontal vaut $-4-6=-10$. Les deux autres écarts valent $0-0=0$."
      ],
      [
        "I-17",
        "Pourquoi $x=1$ est-elle une équation du plan médiateur de $[AC]$ ?",
        "Le plan passe par I et est normal à $AC$.",
        "Le plan médiateur passe par le milieu et admet le segment pour direction normale. Repère quelle coordonnée varie entre A et C.",
        "$AC$ est parallèle à $(Ox)$. Le plan perpendiculaire à $AC$ passant par $I(1;0;0)$ a une abscisse constante égale à 1."
      ],
      [
        "I-18",
        "Justifie l’équation $x-4y+11=0$ du plan médiateur de $[AB]$.",
        "Le milieu est $(5;4;0)$ et $(1;-4;0)$ est normal.",
        "Vérifie que les coefficients donnent une normale parallèle à AB, puis que le milieu de AB satisfait l’équation.",
        "Le vecteur $AB=(-2;8;0)$ est colinéaire à cette normale. L’équation est vérifiée au milieu car $5-16+11=0$."
      ],
      [
        "I-19",
        "Le plan médiateur de $[CD]$ a pour équation $z=10$. Trouve le centre de la sphère circonscrite.",
        "$\\Omega(1;3;10)$",
        "Être à égale distance de deux sommets place le centre sur leur plan médiateur. Résous ensemble trois de ces conditions pour relier les quatre sommets.",
        "Les trois plans médiateurs imposent $x=1$, $z=10$ et $1-4y+11=0$. Leur point commun est à égale distance des quatre sommets."
      ],
      [
        "I-20",
        "Calcule le rayon de la sphère de centre $\\Omega(1;3;10)$.",
        "$\\sqrt{134}$",
        "Choisis un sommet et calcule la somme des trois écarts au carré avec le centre. Le rayon est la racine positive de cette somme.",
        "Prends la distance ΩA. Son carré vaut $(6-1)^{2}+(0-3)^{2}+(0-10)^{2}=134$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Deux pièces, trois lancers",
    "lead": "On commence avec A. La probabilité de face vaut $\\frac{1}{2}$ avec A et $\\frac{1}{4}$ avec B. Après une face on garde la pièce, après un pile on change. X compte les faces en trois lancers.",
    "items": [
      [
        "II-1",
        "Construis et pondère l’arbre des trois lancers.",
        "Probabilités de face aux nœuds : $\\frac{1}{2}$ ; puis $\\frac{1}{2}$, $\\frac{1}{4}$ ; puis $\\frac{1}{2}$, $\\frac{1}{4}$, $\\frac{1}{4}$, $\\frac{1}{2}$.",
        "À chaque nœud, identifie la pièce utilisée avant de pondérer les branches. Le résultat du lancer détermine la pièce du tour suivant.",
        "Lis les branches dans l’ordre face puis pile. Après $FF$, $FP$, $PF$, $PP$, on utilise respectivement A, B, B, A. La probabilité du pile complète à 1 à chaque nœud."
      ],
      [
        "II-2",
        "Donne toute la loi de X.",
        "$P(0)=\\frac{3}{16}$, $P(1)=\\frac{15}{32}$, $P(2)=\\frac{7}{32}$, $P(3)=\\frac{1}{8}$.",
        "Pour chaque feuille, note son nombre de faces et le produit des poids du chemin. Additionne les feuilles qui donnent le même nombre de faces.",
        "En unités de $\\frac{1}{32}$, $FFF$, $FFP$, $FPF$, $FPP$, $PFF$, $PFP$, $PPF$, $PPP$ pèsent 4, 4, 2, 6, 1, 3, 6, 6. Regroupe par nombre de faces."
      ],
      [
        "II-3",
        "Calcule l’espérance de X.",
        "#41/32",
        "L’espérance est une moyenne pondérée. Multiplie chaque valeur possible de X par sa probabilité avant de sommer.",
        "Pondère chaque nombre de faces par sa probabilité : $\\frac{0\\times 6+1\\times 15+2\\times 7+3\\times 4}{32}=\\frac{41}{32}$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une suite affine",
    "lead": "$u_{0}=-1$, $u_{n+1}=-\\frac{u_{n}}{4}+\\frac{3}{4}$. On pose $v_{n}=u_{n}-\\frac{3}{5}$.",
    "items": [
      [
        "II-4",
        "Calcule $u_{1}$ et $u_{2}$.",
        "1 et $\\frac{1}{2}$",
        "Le terme que tu viens de calculer devient l’entrée du calcul suivant. Garde des parenthèses autour du terme initial négatif.",
        "Pars de $-1$ : $\\frac{1}{4}+\\frac{3}{4}=1$, puis $-\\frac{1}{4}+\\frac{3}{4}=\\frac{1}{2}$."
      ],
      [
        "II-5-a",
        "Calcule $v_{0}$.",
        "#-8/5",
        "Reprends le changement de variable au rang zéro. Écris le terme initial avec un dénominateur égal à 5 avant la soustraction.",
        "Retranche $\\frac{3}{5}$ à $u_{0}=-1$."
      ],
      [
        "II-5-b",
        "Prouve que v est géométrique de raison $-\\frac{1}{4}$.",
        "$v_{n+1}=-\\frac{v_{n}}{4}$",
        "Écris $v_{n+1}$ par définition, puis insère la récurrence de u. Cherche à faire réapparaître le bloc qui définit $v_n$.",
        "Soustrais $\\frac{3}{5}$ à la récurrence. Le terme constant devient $\\frac{3}{20}$, donc $v_{n+1}=-\\frac{u_{n}-\\frac{3}{5}}{4}$."
      ],
      [
        "II-6",
        "Déduis une expression explicite de $u_{n}$.",
        "$u_{n}=\\frac{3}{5}-(\\frac{8}{5})(-\\frac{1}{4})^{n}$",
        "Écris le terme général de la suite géométrique. Inverse ensuite le changement de variable pour revenir à la suite demandée.",
        "La suite v est géométrique de premier terme $-\\frac{8}{5}$. Reviens à u en ajoutant $\\frac{3}{5}$ à $v_{n}$."
      ],
      [
        "II-7",
        "Justifie la convergence et donne la limite de u.",
        "$\\frac{3}{5}$",
        "Sépare le terme constant de la puissance. Pour étudier $q^n$, compare la valeur absolue de la raison à 1.",
        "Dans $u_{n}=\\frac{3}{5}-(\\frac{8}{5})(-\\frac{1}{4})^{n}$, la puissance tend vers zéro puisque la valeur absolue de sa base est inférieure à 1."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Probabilités",
    "title": "La pièce du prochain lancer",
    "lead": "$A_{n}$ signifie « pièce A au lancer n », $p_{n}=P(A_{n})$. Une face conserve la pièce, un pile la change. P(face avec A)$=\\frac{1}{2}$ et P(face avec B)$=\\frac{1}{4}$. On commence avec A.",
    "items": [
      [
        "II-8",
        "Quelle est la probabilité d’utiliser A ensuite, sachant que l’on utilise A, puis sachant que l’on utilise B ?",
        "$\\frac{1}{2}$ et $\\frac{3}{4}$",
        "Suppose successivement que la pièce en main est A ou B. Dans chaque cas, identifie le résultat qui conduit à A au tour suivant.",
        "Avec A il faut faire face pour la garder. Avec B il faut faire pile pour passer à A."
      ],
      [
        "II-9",
        "Exprime $P(\\neg A_{n})$, $P(A_{n+1}\\cap A_{n})$ et $P(A_{n+1}\\cap \\neg A_{n})$.",
        "$1-p_{n};\\frac{p_{n}}{2};\\frac{3(1-p_{n})}{4}$",
        "Le premier embranchement porte la probabilité de choisir chaque pièce. Pour une intersection, suis les deux branches successives.",
        "Pour une intersection, multiplie la probabilité du premier choix de pièce par la probabilité de transition correspondante."
      ],
      [
        "II-10",
        "Établis la récurrence suivie par $p_{n}$.",
        "$p_{n+1}=\\frac{3}{4}-\\frac{p_{n}}{4}$",
        "Pour utiliser A au prochain tour, on peut partir de A ou de B. Ces cas s’excluent et couvrent toutes les possibilités.",
        "Additionne les deux chemins qui conduisent à A : $\\frac{p_{n}}{2}+(1-p_{n})\\times \\frac{3}{4}$."
      ],
      [
        "II-11-a",
        "$F_{n}$ signifie « face au lancer n ». Exprime $P(F_{n}\\cap A_{n})$ et $P(F_{n}\\cap \\neg A_{n})$.",
        "$\\frac{p_{n}}{2}$ et $\\frac{1-p_{n}}{4}$",
        "Fixe d’abord la pièce utilisée. Multiplie la probabilité de la choisir par celle d’obtenir face avec cette pièce.",
        "Pondère la probabilité de face de chaque pièce par la probabilité de choisir cette pièce."
      ],
      [
        "II-11-b",
        "Sachant que $p_{n}$ tend vers $\\frac{3}{5}$, détermine la limite de $P(F_{n})$.",
        "#2/5",
        "Écris la probabilité totale de face en séparant les deux pièces. Réduis l’expression avant de passer à la limite.",
        "$P(F_{n})=\\frac{p_{n}}{2}+\\frac{1-p_{n}}{4}=\\frac{1+p_{n}}{4}$. Remplace $p_{n}$ par sa limite."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Fonctions",
    "title": "Élimination exponentielle",
    "lead": "Dans le modèle de l’énoncé, $y'=-\\lambda y$ avec $\\lambda >0$. Après injection, $Q(0)=0{,}6$ mg/L et la concentration a diminué de $30\\%$ au bout d’une heure.",
    "items": [
      [
        "III-1",
        "Donne toutes les solutions de l’équation différentielle.",
        "$y(t)=C\\exp (-\\lambda t)$, C réel",
        "Cherche un facteur qui compense la décroissance. La règle du produit fait apparaître $y'+\\lambda y$ lorsque tu dérives $e^{\\lambda t}y(t)$.",
        "La dérivée de $\\exp (\\lambda t)y(t)$ est nulle. Ce produit est donc constant."
      ],
      [
        "III-2",
        "Quelle solution vérifie la condition initiale ?",
        "$Q(t)=0{,}6\\exp (-\\lambda t)$",
        "Pars de la famille de solutions avec sa constante libre. La concentration à l’instant zéro fixe cette constante.",
        "À $t=0$, l’exponentielle vaut 1. La constante est donc 0,6."
      ],
      [
        "III-3",
        "Donne la limite en $+\\infty$ et le sens de variation de Q.",
        "Limite 0 ; strictement décroissante.",
        "Pour la limite, regarde le signe de l’exposant quand le temps grandit. Pour les variations, lis le signe de la dérivée dans l’équation différentielle.",
        "Comme $\\lambda >0$, $\\exp (-\\lambda t)$ tend vers 0. $Q'=-\\lambda Q$ est strictement négative."
      ],
      [
        "III-4",
        "Détermine $\\lambda$ exactement, puis à $10^{-4}$ près.",
        "$\\ln (\\frac{10}{7})\\approx 0{,}3567$",
        "Divise la concentration après une unité de temps par la concentration initiale pour supprimer le coefficient initial. Le logarithme isole ensuite le paramètre.",
        "Le rapport $\\frac{Q(1)}{Q(0)}$ est 0,7. Ainsi $\\exp (-\\lambda )=0{,}7$ puis $\\lambda =-\\ln (0{,}7)$."
      ],
      [
        "III-5",
        "Le seuil d’efficacité vaut 0,1 mg/L. Donne la durée exacte au-dessus du seuil et son arrondi au centième d’heure.",
        "$\\frac{\\ln (6)}{\\ln (\\frac{10}{7})}\\approx 5{,}02\\,\\mathrm{h}$",
        "Traduis « au-dessus du seuil » par une inégalité. Le logarithme conserve l’ordre, puis la division par un coefficient négatif l’inverse.",
        "Résous $0{,}6\\exp (-\\lambda t)>0{,}1$. Cela revient à $t<\\frac{\\ln (6)}{\\lambda }$."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "La voie orale",
    "lead": "$y'+y=\\frac{\\exp (-\\frac{t}{2})}{2}$. La concentration orale du modèle est $q(t)=\\exp (-\\frac{t}{2})-\\exp (-t)$ pour $t\\ge 0$.",
    "items": [
      [
        "III-6",
        "Vérifie que $g(t)=\\exp (-\\frac{t}{2})$ résout l’équation.",
        "$g'+g=\\frac{\\exp (-\\frac{t}{2})}{2}$",
        "Calcule la dérivée avec la règle de la chaîne. Substitue la fonction et sa dérivée dans le membre de gauche pour le comparer au second membre.",
        "Dérive g : $g'=-\\frac{g}{2}$. Il reste $\\frac{g}{2}$ lorsqu’on ajoute g."
      ],
      [
        "III-7",
        "Trouve toutes les solutions de l’équation.",
        "$y=\\exp (-\\frac{t}{2})+C\\exp (-t)$",
        "Soustrais la solution particulière à une solution quelconque pour éliminer le second membre. Résous l’équation homogène avant de rajouter la solution particulière.",
        "La différence entre y et la solution particulière g résout $z'+z=0$."
      ],
      [
        "III-8",
        "Quelle solution vérifie $f(0)=0$ ?",
        "$f(t)=\\exp (-\\frac{t}{2})-\\exp (-t)$",
        "Évalue la solution générale à l’instant initial. Les exponentielles s’y simplifient et il reste une équation pour la constante.",
        "À l’origine, $0=1+C$. Choisis $C=-1$."
      ],
      [
        "III-9",
        "Donne la limite de q en $+\\infty$ et l’équation de son asymptote.",
        "Limite 0, asymptote $y=0$.",
        "Étudie chacun des deux termes. Une limite finie en l’infini donne l’ordonnée de l’asymptote horizontale.",
        "Les deux exponentielles ont une limite nulle, donc leur différence aussi."
      ],
      [
        "III-10",
        "Trouve a et b dans $q'(t)=\\exp (-\\frac{t}{2})[a\\exp (-\\frac{t}{2})+b]$.",
        "$a=1$, $b=-\\frac{1}{2}$",
        "Dérive chaque exponentielle avec le coefficient de son exposant. Pour factoriser, remarque que $e^{-t}=(e^{-t/2})^2$.",
        "$q'=-\\frac{\\exp (-\\frac{t}{2})}{2}+\\exp (-t)$. Mets $\\exp (-\\frac{t}{2})$ en facteur."
      ],
      [
        "III-11",
        "Résous $q'(t)>0$ sur le domaine du modèle.",
        "$[0;\\ln 4[$",
        "Dans la dérivée factorisée, l’exponentielle est strictement positive. Résous l’inégalité sur l’autre facteur et tiens compte du domaine temporel.",
        "Il faut $\\exp (-\\frac{t}{2})>\\frac{1}{2}$. Le logarithme donne $-\\frac{t}{2}>-\\ln 2$, soit $t<2\\ln 2$."
      ],
      [
        "III-12",
        "Calcule $q(\\ln 4)$.",
        "#1/4",
        "Simplifie les exponentielles avant toute approximation. Utilise $e^{-\\ln a}=1/a$ et le fait que diviser l’exposant par deux revient à prendre une racine carrée.",
        "$\\exp (-\\frac{\\ln 4}{2})=\\frac{1}{2}$, et $\\exp (-\\ln 4)=\\frac{1}{4}$. Soustrais."
      ],
      [
        "III-13",
        "Dresse le tableau des variations de q.",
        "De 0 à ln 4 : 0 ↗ $\\frac{1}{4}$. De ln 4 à $+\\infty$ : $\\frac{1}{4}$ ↘ 0.",
        "Place le zéro de la dérivée sur une ligne de temps. Note son signe de chaque côté puis reporte les valeurs initiale, maximale et limite.",
        "Le facteur $\\exp (-\\frac{t}{2})-\\frac{1}{2}$ dans $q'$ change de signe de $+$ à $-$ en ln 4."
      ],
      [
        "III-14",
        "Le seuil d’effets indésirables du modèle est 0,3 mg/L. Est-il dépassé ?",
        "Non",
        "Pour savoir si un seuil peut être dépassé, compare-le à la plus grande valeur du tableau de variations.",
        "La concentration maximale vaut $\\frac{1}{4}=0{,}25$ mg/L, donc reste en dessous de 0,3."
      ],
      [
        "III-15",
        "La voie intraveineuse donne $Q(t)=0{,}6(0{,}7)^{t}$. Quelle voie atteint immédiatement le seuil de 0,1 mg/L ?",
        "Intraveineuse",
        "« Immédiatement » désigne l’instant initial. Évalue chaque modèle à cet instant et compare les deux concentrations au seuil.",
        "À $t=0$, Q vaut 0,6 alors que q vaut 0.",
        "Orale~Intraveineuse~Les deux"
      ],
      [
        "III-16",
        "Quelle voie reste le plus longtemps au-dessus de 0,1 mg/L, sachant que l’injection y reste environ 5,02 h ?",
        "Intraveineuse",
        "Cherche les instants d’entrée et de sortie de la zone au-dessus du seuil. Poser $u=e^{-t/2}$ transforme les deux exponentielles du modèle oral en un polynôme du second degré.",
        "Pour la voie orale, pose $u=\\exp (-\\frac{t}{2})$. L’inégalité $u-u^{2}>0{,}1$ impose $\\frac{1-\\sqrt{0{,}6}}{2}<u<\\frac{1+\\sqrt{0{,}6}}{2}$. La durée correspondante est environ 4,13 h.",
        "Orale~Intraveineuse~Les deux"
      ]
    ]
  }
]);
