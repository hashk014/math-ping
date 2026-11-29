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
        "Réécris chaque facteur avec les bases premières 2 et 3. Fais un bilan des exposants pour chaque base en soustrayant ceux du dénominateur.",
        "Écris $12=2^{2}\\times 3$ et $(\\sqrt{2})^{4}=2^{2}$. L’exposant final de 2 vaut $2+6-2=6$. Celui de 3 vaut 10."
      ],
      [
        "I-B",
        "$2\\sqrt{27}-(2\\sqrt{3}-1)^{2}=10\\sqrt{3}-13$.",
        "V",
        "Extrais un carré parfait de 27, puis développe le carré de la parenthèse. Distribue le signe moins à chacun des termes obtenus.",
        "$2\\sqrt{27}=6\\sqrt{3}$. Le carré vaut $13-4\\sqrt{3}$. En soustrayant, on obtient l’égalité."
      ],
      [
        "I-C",
        "$\\ln (\\frac{e}{4})+\\ln (\\frac{1}{9e})+\\ln (36e)=1$.",
        "V",
        "Réunis les logarithmes en un seul logarithme du produit. Simplifie les facteurs de ce produit avant de chercher sa valeur.",
        "Le produit des trois arguments vaut e. Son logarithme vaut 1."
      ],
      [
        "I-D",
        "$\\exp (2\\ln 3+\\ln 5)+\\exp (-2\\ln 5)=20$.",
        "F",
        "Transforme les multiples de logarithmes en logarithmes de puissances. Une exponentielle annule ensuite le logarithme d’un réel positif.",
        "Les termes valent 45 et $\\frac{1}{25}$. Leur somme dépasse 45."
      ],
      [
        "I-E",
        "Pour $x\\ne -2$ et $x\\ne 2$, $\\frac{2}{x+2}-\\frac{1}{x-2}+\\frac{8}{x^{2}-4}=\\frac{1}{x-2}$.",
        "V",
        "Factorise $x^2-4$ pour reconnaître le dénominateur commun. Garde le signe moins devant tout le numérateur de la deuxième fraction.",
        "Le numérateur sur $x^{2}-4$ vaut $2(x-2)-(x+2)+8=x+2$. Simplifie."
      ],
      [
        "I-F",
        "$\\frac{\\exp (2x)+2\\exp (x)+1}{\\exp (x)+1}=\\exp (x)+1$ pour tout x.",
        "V",
        "Compare le numérateur à l’identité $a^2+2a+1$. Avant de simplifier un facteur, vérifie qu’il ne s’annule pas sur le domaine.",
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
        "Repère la fonction intérieure $1/x$. Pour dériver une exponentielle composée, multiplie l’exponentielle par la dérivée de cette fonction intérieure.",
        "La dérivation en chaîne ajoute le facteur $-\\frac{1}{x^{2}}$."
      ],
      [
        "II-B",
        "$F(x)=x\\sqrt{x}$ est une primitive de $f(x)=(\\frac{3}{2})\\sqrt{x}$ sur $[0;+\\infty [$.",
        "V",
        "Vérifie la primitive en la dérivant. Sur les réels strictement positifs, écris la racine comme puissance. À la borne zéro, vérifie la dérivée à droite.",
        "Pour $x>0$, dérive x puissance $\\frac{3}{2}$. En 0, le quotient différentiel à droite vaut $\\sqrt{h}$ et tend vers 0."
      ],
      [
        "II-C",
        "Pour $x>0$, la dérivée de $(\\ln (3x))^{2}$ vaut $\\frac{2\\ln (3x)}{3x}$.",
        "F",
        "Dérive d’abord le carré avec $2uu'$, puis le logarithme composé. Garde le facteur qui vient de la dérivée de $3x$.",
        "La dérivée de $\\ln (3x)$ vaut $\\frac{3}{3x}=\\frac{1}{x}$. Le résultat est $\\frac{2\\ln (3x)}{x}$."
      ],
      [
        "II-D",
        "Quand x tend vers 0 par valeurs positives, $x\\ln (x)-x$ tend vers $-\\infty$.",
        "F",
        "Traite le produit du logarithme et de x avant la soustraction. La limite classique de $x\\ln x$ en zéro permet de lever l’indétermination.",
        "Par croissance comparée, x ln x tend vers 0. La différence tend vers 0."
      ],
      [
        "II-E",
        "Quand x tend vers $+\\infty$, $x\\exp (x)-\\ln (x)$ tend vers 0.",
        "F",
        "Pour prouver une divergence vers plus l’infini, cherche un minorant qui y tend. Une majoration simple du logarithme donne un minorant de son opposé.",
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
        "Précise de quel côté x approche la valeur interdite. Le signe du dénominateur près de zéro détermine le signe de la limite infinie.",
        "Le dénominateur tend vers 0 par valeurs positives. La limite est $+\\infty$."
      ],
      [
        "III-B",
        "La tangente en $x=-1$ a pour équation $y=\\frac{3x}{4}+\\frac{3}{2}$.",
        "F",
        "La tangente doit avoir la bonne pente et passer par le point de contact. Vérifie ce dernier point en remplaçant x par son abscisse dans la droite proposée.",
        "La pente est $\\frac{3}{4}$ et $f(-1)=\\frac{3}{2}$. Il faut $y=\\frac{3(x+1)}{4}+\\frac{3}{2}$, soit $y=\\frac{3x}{4}+\\frac{9}{4}$."
      ],
      [
        "III-C",
        "f est concave sur $]1;+\\infty [$.",
        "V",
        "Calcule la dérivée seconde et étudie son signe uniquement sur l’intervalle demandé. Un dénominateur à une puissance impaire garde son signe.",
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
        "Pour des termes positifs, prendre l’inverse échange les bornes. Multiplier ensuite par un nombre négatif échange à nouveau leur ordre.",
        "$0<\\frac{2}{u_{n}}\\le 1$. Multiplier par $-1$ inverse les inégalités."
      ],
      [
        "IV-B",
        "Si u est croissante, v est décroissante.",
        "F",
        "Teste la transformation $x\\mapsto -2/x$ sur deux nombres positifs croissants, puis choisis une suite qui suit cette évolution.",
        "Avec $u_{n}=n+1$, la suite $v_{n}=-\\frac{2}{n+1}$ est strictement croissante."
      ],
      [
        "IV-C",
        "Si u converge, v converge.",
        "F",
        "Le passage à la limite dans un inverse suppose une limite non nulle. Essaie une suite de termes positifs qui se rapprochent de zéro.",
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
        "Vérifie les conditions d’une loi binomiale : un nombre fixé d’épreuves indépendantes, la même probabilité de succès et un comptage des succès.",
        "Chaque lancer est une épreuve de Bernoulli de succès « pair », de probabilité $\\frac{1}{2}$. On en compte les succès."
      ],
      [
        "V-B",
        "La somme des cinq résultats suit une loi binomiale.",
        "F",
        "Compare les valeurs possibles de la somme des dés à celles d’un nombre de succès. Commence par la valeur minimale dans chacun des cas.",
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
        "Additionner les probabilités de A et B compte deux fois leur intersection. Utilise la probabilité de la réunion pour retrouver cette partie commune.",
        "La formule de la réunion donne $0{,}6+0{,}4-0{,}8=0{,}2$."
      ],
      [
        "VI-B",
        "Les événements sont contraires.",
        "F",
        "Des événements contraires doivent couvrir tous les cas possibles. Teste cette condition sur la probabilité de leur réunion.",
        "Deux événements contraires ont une réunion de probabilité 1."
      ],
      [
        "VI-C",
        "Les événements sont indépendants.",
        "F",
        "Calcule séparément la probabilité de l’intersection et le produit des deux probabilités. L’indépendance exige leur égalité.",
        "$P(A)P(B)=0{,}24$ tandis que $P(A\\cap B)=0{,}2$."
      ],
      [
        "VI-D",
        "Les événements sont incompatibles.",
        "F",
        "Si deux événements sont incompatibles, ils ne peuvent pas avoir lieu ensemble. Utilise les données de la réunion pour tester leur intersection.",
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
        "Substitue les coordonnées de chacun des deux points dans le membre de gauche. Il doit s’annuler aux deux points.",
        "A et B vérifient cette équation de droite."
      ],
      [
        "VII-B",
        "$x+2y+3=0$ est une équation de la médiatrice de $[AB]$.",
        "V",
        "Teste les deux propriétés d’une médiatrice : elle contient le milieu du segment et lui est perpendiculaire.",
        "La droite passe par le milieu $(1;-2)$ et son vecteur normal $(1;2)$ est parallèle à $AB$."
      ],
      [
        "VII-C",
        "Le cercle de diamètre $[AB]$ a pour équation $x^{2}+y^{2}-2x-4y=0$.",
        "F",
        "Trouve le milieu du diamètre et sa demi-longueur. Écris l’équation sous forme centrée avant de développer en surveillant les signes.",
        "Le centre est $(1;-2)$ et le rayon $\\sqrt{5}$. En développant $(x-1)^{2}+(y+2)^{2}=5$, le terme en y est $+4y$."
      ],
      [
        "VII-D",
        "$(-1;-1)$ appartient au cercle de diamètre $[AB]$.",
        "V",
        "Évite les racines en comparant le carré de la distance au centre avec le carré du rayon.",
        "Sa distance au carré au centre $(1;-2)$ vaut $4+1=5$, le carré du rayon."
      ],
      [
        "VII-E",
        "La droite $2x-y+1=0$ est tangente au cercle de diamètre $[AB]$.",
        "V",
        "Une droite est tangente si sa distance au centre est le rayon. Pour $ax+by+c=0$, cette distance est $|ax_C+by_C+c|/\\sqrt{a^2+b^2}$.",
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
        "Applique la fonction de récurrence au terme initial, simplifie la fraction obtenue puis utilise cette fraction comme nouvelle entrée.",
        "$f(2)=\\frac{8}{6}$. Puis $f(\\frac{4}{3})=\\frac{6}{\\frac{16}{3}}=\\frac{9}{8}$."
      ],
      [
        "I-1-b",
        "À partir du graphique du sujet, conjecture les variations et la limite de u.",
        "La suite paraît décroître vers 1.",
        "Le passage vertical jusqu’à la courbe calcule le terme suivant. Le passage horizontal jusqu’à la diagonale en fait la nouvelle abscisse. Répète ces deux gestes.",
        "Pars de l’abscisse 2 et alterne entre la courbe et la droite $y=x$. L’escalier se rapproche de leur intersection $(1;1)$."
      ],
      [
        "I-2-a",
        "Factorise l’écart $u_{n+1}-u_{n}$ pour établir l’identité du sujet.",
        "$\\frac{(1-u_{n})(u_{n}+2)}{u_{n}+4}$",
        "Écris la différence sur un seul dénominateur. Cherche ensuite les racines simples du numérateur pour le factoriser.",
        "Sur le dénominateur commun $u_{n}+4$, le numérateur est $3u_{n}+2-u_{n}(u_{n}+4)=-u_{n}^{2}-u_{n}+2$."
      ],
      [
        "I-2-b",
        "Quel est le sens de variation de u ? Justifie.",
        "La suite est décroissante.",
        "Le signe de la différence entre deux termes consécutifs donne les variations. Utilise la borne connue sur les termes pour signer chaque facteur.",
        "Dans l’écart factorisé, $1-u_{n}\\le 0$ et $\\frac{u_{n}+2}{u_{n}+4}>0$."
      ],
      [
        "I-3",
        "Démontre que u converge.",
        "La suite est monotone et bornée inférieurement.",
        "Pour appliquer le théorème de convergence monotone, associe à la monotonie la bonne borne : un minorant pour une suite décroissante.",
        "La suite décroît et reste au-dessus de 1. Le théorème de convergence monotone s’applique."
      ],
      [
        "I-4",
        "Détermine la limite de u.",
        "#1",
        "Après avoir établi la convergence, passe à la limite dans la relation de récurrence grâce à la continuité. Élimine les points fixes incompatibles avec la borne connue.",
        "Par continuité, $\\ell =f(\\ell )$, d’où $(\\ell -1)(\\ell +2)=0$. Comme $\\ell \\ge 1$, seule la racine 1 convient."
      ],
      [
        "I-5",
        "Calcule $v_{0}$.",
        "#1/4",
        "Applique la définition de v au rang zéro. Calcule séparément le numérateur et le dénominateur.",
        "En remplaçant $u_{0}$ par 2, le quotient devient $\\frac{2-1}{2+2}$."
      ],
      [
        "I-6-a",
        "Trouve k dans $v_{n+1}=kv_{n}$ et déduis la nature de v.",
        "$k=\\frac{2}{5}$ ; suite géométrique.",
        "Remplace le prochain terme de u par sa fraction dans la définition de v. Les dénominateurs communs s’éliminent dans le quotient des deux fractions.",
        "Dans $\\frac{f(u)-1}{f(u)+2}$, les numérateurs réduits sont $2u-2$ et $5u+10$. Leur quotient est $\\frac{(\\frac{2}{5})(u-1)}{u+2}$."
      ],
      [
        "I-6-b",
        "Exprime $v_{n}$ en fonction de n.",
        "$v_{n}=(\\frac{1}{4})(\\frac{2}{5})^{n}$",
        "Compte les multiplications entre le rang initial zéro et le rang n. Une suite géométrique s’écrit alors $v_0q^n$.",
        "Multiplie le premier terme par la puissance n de la raison."
      ],
      [
        "I-6-c",
        "Justifie la convergence de v et donne sa limite.",
        "#0",
        "Pour connaître le comportement d’une puissance de raison positive, compare la raison à 1. Le premier terme est un multiplicateur constant.",
        "Le facteur $(\\frac{2}{5})^{n}$ tend vers zéro, car $0<\\frac{2}{5}<1$."
      ],
      [
        "I-7-a",
        "Exprime $u_{n}$ en fonction de $v_{n}$.",
        "$u_{n}=\\frac{1+2v_{n}}{1-v_{n}}$",
        "Élimine le dénominateur dans la relation entre u et v, puis mets u en facteur. Vérifie que le coefficient par lequel tu divises est non nul.",
        "Dans $v(u+2)=u-1$, rassemble les termes en u. v est différent de 1."
      ],
      [
        "I-7-b",
        "Retrouve la limite de u à partir de v.",
        "#1",
        "Utilise la formule de u en fonction de v. Remplace v par sa limite après avoir vérifié que le dénominateur ne tend pas vers zéro.",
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
        "Cherche d’abord une solution constante. En la soustrayant à une solution quelconque, tu obtiens une équation homogène plus simple.",
        "La constante $\\frac{1}{K}$ est une solution particulière. L’écart à cette constante résout $z'+z=0$."
      ],
      [
        "II-2",
        "Donne le tableau des variations de f, sa valeur en 0 et sa limite en $+\\infty$.",
        "f croît de $\\frac{10}{1+a}$ vers 10.",
        "Examine le dénominateur en fonction du temps. Sur des nombres positifs, l’inverse renverse le sens de variation.",
        "Le dénominateur positif décroît de $1+a$ vers 1. Son inverse croît."
      ],
      [
        "II-3",
        "Résous $f(t)=5$ sur $[0;+\\infty [$ selon a.",
        "Si $a\\ge 1$ : $t=\\ln a$. Si $0<a<1$ : aucune solution.",
        "Isole l’exponentielle puis utilise le logarithme. Une solution algébrique n’est admissible que si le temps obtenu appartient au domaine.",
        "L’équation impose $a\\exp (-t)=1$, soit $t=\\ln a$. Il faut encore que ce temps soit positif ou nul."
      ],
      [
        "II-4-a",
        "Exprime $z'$ en fonction de $y'$ et y.",
        "$z'=-\\frac{y'}{y^{2}}$",
        "Écris $z=y^{-1}$ et applique la règle de dérivation des puissances composées. La positivité de y garantit que la division est permise.",
        "Dérive l’inverse d’une fonction qui reste positive."
      ],
      [
        "II-4-b",
        "Complète les trois étapes prouvant l’équivalence des équations de z et de y.",
        "$z'+z=\\frac{1}{K}\\iff -\\frac{y'}{y^{2}}+\\frac{1}{y}=\\frac{1}{K}\\iff y'=y-\\frac{y^{2}}{K}$.",
        "Pars de l’équation linéaire sur z. Substitue $z=1/y$ et enlève les dénominateurs en multipliant par une quantité non nulle.",
        "Remplace z et sa dérivée par leurs expressions. Multiplie par $y^{2}$, isole $y'$ puis factorise $y(1-\\frac{y}{K})$."
      ],
      [
        "II-5-a",
        "Déduis la famille des solutions positives de l’équation de y.",
        "$y(t)=\\frac{K}{1+C\\exp (-t)}$, là où le dénominateur est positif.",
        "Reviens de z à y en prenant l’inverse. Cherche la contrainte sur la constante qui maintient le dénominateur strictement positif pour tout temps admissible.",
        "Inverse $z(t)=\\frac{1}{K}+c\\exp (-t)$ et absorbe K dans la constante C. Pour être positive sur tout $[0;+\\infty [$, il faut $C>-1$."
      ],
      [
        "II-5-b",
        "Exprime a en fonction de $y_{0}$ et K dans $y(t)=\\frac{K}{1+a\\exp (-t)}$.",
        "$a=\\frac{K}{y_{0}}-1$",
        "À l’instant initial, l’exponentielle vaut 1. Écris alors l’égalité entre la valeur initiale et la formule du modèle puis isole le paramètre.",
        "À l’instant 0, $y_{0}=\\frac{K}{1+a}$. Isole a."
      ],
      [
        "II-6",
        "Pour $K=10$ et $0<y_{0}<10$, justifie $a>0$.",
        "$\\frac{10}{y_{0}}-1>0$",
        "Dans la formule obtenue pour a, compare la valeur initiale à la capacité K. Cette comparaison détermine le signe du paramètre.",
        "Le rapport $\\frac{10}{y_{0}}$ est strictement supérieur à 1."
      ],
      [
        "II-7-a",
        "Avec $K=10$, quelle valeur de a assure $y(5)=5$ ?",
        "$a=e^{5}$",
        "Traduis la valeur imposée au temps 5 dans le modèle. Quand la population atteint la moitié de K, quel doit être le dénominateur ?",
        "À $t=5$, le dénominateur doit valoir 2, donc $a\\exp (-5)=1$."
      ],
      [
        "II-7-b",
        "Quelle valeur exacte de $y_{0}$ donne $y(5)=5$ ?",
        "$y_{0}=\\frac{10}{1+e^{5}}$ milliers",
        "Réutilise le paramètre trouvé au temps 5, puis reviens à l’instant initial. Conserve la forme exponentielle pour une valeur exacte.",
        "Prends $t=0$ dans la formule avec $a=e^{5}$."
      ],
      [
        "II-7-c",
        "Le seuil pour $y_{0}$ vaut environ 0,0669285092 millier. Combien faut-il réintroduire de marmottes au minimum pour atteindre 5 000 individus après 5 ans ?",
        "#67",
        "Les quantités du modèle sont en milliers. Convertis d’abord en individus puis choisis l’arrondi qui garantit d’atteindre le seuil.",
        "Convertis en individus, soit 66,9285… Il faut arrondir à l’entier supérieur pour atteindre le seuil."
      ]
    ]
  }
]);
