Catalog.add(2026, [
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Le bon réflexe de calcul",
    "lead": "Décide si l’égalité proposée est vraie.",
    "items": [
      [
        "I-A",
        "$\\frac{\\sqrt{2}-1}{\\sqrt{2}+1}=3-2\\sqrt{2}$.",
        "V",
        "Pour enlever une racine au dénominateur, multiplie par le conjugué en haut et en bas. Le produit $(a+b)(a-b)$ devient une différence de carrés.",
        "Au dénominateur, $(\\sqrt2+1)(\\sqrt2-1)=2-1=1$. Au numérateur, développe $(\\sqrt2-1)^2$ en $2-2\\sqrt2+1$. C’est bien le membre de droite."
      ],
      [
        "I-B",
        "$\\sqrt{(\\sqrt{3}-2)^{2}}=\\sqrt{3}-2$.",
        "F",
        "La racine carrée donne toujours un nombre positif ou nul. Avant d’enlever le carré, détermine le signe de l’expression intérieure en comparant 3 à $2^2$.",
        "La racine du carré est la valeur absolue. $\\sqrt{3}<2$, donc le résultat est $2-\\sqrt{3}$."
      ],
      [
        "I-C",
        "Pour tout $n\\ge 1$, $\\frac{1}{2\\times 2^{n}}-\\frac{1}{4^{n}}=0$.",
        "F",
        "Une affirmation pour tout entier peut être réfutée par un seul rang. Écris les dénominateurs en puissances de 2 et teste un rang où les exposants diffèrent.",
        "Au rang 2, la différence vaut $\\frac{1}{8}-\\frac{1}{16}=\\frac{1}{16}$."
      ],
      [
        "I-D",
        "$\\frac{2026^{2}}{2025^{2}+2027^{2}-2}=\\frac{1}{2}$.",
        "V",
        "Les grands entiers sont voisins. Appelle a celui du milieu, puis développe les deux carrés voisins ensemble pour repérer les annulations.",
        "Pose $a=2026$. Le dénominateur est $(a-1)^{2}+(a+1)^{2}-2=2a^{2}$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Factoriser avant de calculer",
    "lead": "Les variables sont réelles et les domaines sont ceux précisés dans chaque affirmation.",
    "items": [
      [
        "II-A",
        "$-(6x+5)(6x-7)+36x^{2}-25=2(6x+5)$ pour tout x.",
        "V",
        "Repère la différence de deux carrés à côté du produit. Une fois factorisée, les deux termes ont un facteur commun.",
        "Écris $36x^{2}-25=(6x+5)(6x-5)$. Le facteur restant vaut $-(6x-7)+(6x-5)=2$."
      ],
      [
        "II-B",
        "Les solutions de $-2\\exp (2x+1)\\le -2\\exp (5)$ sont $x\\le 2$.",
        "F",
        "Occupe-toi du coefficient négatif avant des exponentielles. Une fois les exponentielles isolées, leur croissance permet de comparer les exposants.",
        "Diviser par $-2$ renverse l’inégalité. L’exponentielle est croissante, donc il faut $2x+1\\ge 5$, soit $x\\ge 2$."
      ],
      [
        "II-C",
        "Pour $x>0$, $\\ln (x^{3}+x^{2})=\\ln (x^{2})\\times \\ln (x^{3})$.",
        "F",
        "Pour tester une identité logarithmique sur tous les x positifs, essaie une valeur simple qui annule certains logarithmes.",
        "Avec $x=1$, l’égalité deviendrait $\\ln 2=0$."
      ],
      [
        "II-D",
        "Pour $x>0$, $\\ln (x^{3}+x^{2})=2\\ln (x)+\\ln (x+1)$.",
        "V",
        "Un logarithme transforme un produit en somme. Mets la plus grande puissance commune de x en facteur dans son argument.",
        "Factorise $x^{3}+x^{2}=x^{2}(x+1)$. Les deux facteurs sont positifs."
      ],
      [
        "II-E",
        "$\\frac{\\exp (a)+\\exp (b)}{\\exp (a+b)}=\\exp (-a)+\\exp (-b)$.",
        "V",
        "Distribue la division sur les deux termes de la somme au numérateur. Pour chaque quotient d’exponentielles, soustrais l’exposant du bas.",
        "Sépare la fraction en deux et soustrais les exposants : on obtient $\\exp (-b)+\\exp (-a)$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Calcul",
    "title": "Les racines d’une équation",
    "lead": "On résout $x^{2}=a^{2}$ sur $\\mathbb{R}$, avec a réel.",
    "items": [
      [
        "III-A",
        "Si $a<0$, l’équation n’a aucune solution.",
        "F",
        "Essaie de remplacer x par le paramètre lui-même dans l’équation. Cette substitution permet de tester l’existence d’une solution quel que soit son signe.",
        "$x=a$ est toujours une solution, quel que soit le signe de a."
      ],
      [
        "III-B",
        "Pour tout a, l’équation a pour seule solution a.",
        "F",
        "Deux nombres opposés ont le même carré. Essaie un paramètre non nul pour voir combien de valeurs de x conviennent.",
        "Pour $a=1$, les solutions sont $-1$ et 1."
      ],
      [
        "III-C",
        "Une seule valeur de a donne une unique solution.",
        "V",
        "Ramène tout d’un côté et factorise la différence de carrés. Cherche ensuite la condition pour que les deux facteurs donnent la même racine.",
        "Factorise $(x-a)(x+a)=0$. Les deux racines coïncident uniquement pour $a=0$."
      ]
    ]
  },
  {
    "page": 2,
    "topic": "Fonctions",
    "title": "Le sens d’une asymptote",
    "lead": "f est continue sur $\\mathbb{R}$. Sa courbe admet l’asymptote horizontale $y=-1$ en $-\\infty$.",
    "items": [
      [
        "IV-A",
        "L’équation $f(x)=-1$ n’a aucune solution.",
        "F",
        "Une asymptote renseigne sur le comportement à l’infini. Pour tester une interdiction de la couper, ajoute à son ordonnée un terme qui tend vers zéro et qui s’annule en un point.",
        "Par exemple, $f(x)=-1+x\\exp (x)$ a cette asymptote et vérifie $f(0)=-1$."
      ],
      [
        "IV-B",
        "La limite de f en $-\\infty$ est $-1$.",
        "V",
        "Traduis la phrase géométrique en limite. Lis à la fois l’ordonnée de la droite et le sens dans lequel la courbe s’en approche.",
        "C’est précisément la définition de l’asymptote horizontale donnée."
      ],
      [
        "IV-C",
        "La limite de f en $-1$ est $-\\infty$.",
        "F",
        "Distingue l’abscisse vers laquelle tend x et la valeur vers laquelle tend f. En une abscisse finie, la continuité donne une limite par substitution.",
        "La continuité sur $\\mathbb{R}$ assure que cette limite vaut le réel $f(-1)$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Fonctions",
    "title": "L’inverse d’un carré",
    "lead": "$f(x)=\\frac{1}{(1-x)^{2}}$ pour $x\\ne 1$.",
    "items": [
      [
        "V-A",
        "La droite $x=0$ est asymptote.",
        "F",
        "Vérifie où le dénominateur s’annule. À l’abscisse proposée, calcule d’abord la valeur de la fonction si la substitution est permise.",
        "$f(0)=1$ et f est continue en 0. L’asymptote verticale est $x=1$."
      ],
      [
        "V-B",
        "f croît sur $]1;+\\infty [$.",
        "F",
        "Sur l’intervalle donné, observe d’abord les variations du carré au dénominateur, puis l’effet de prendre l’inverse d’un nombre positif.",
        "Sur cet intervalle, $(x-1)^{2}$ augmente et son inverse diminue."
      ],
      [
        "V-C",
        "$F(x)=-\\frac{1}{1-x}$ est une primitive de f sur $]1;+\\infty [$.",
        "F",
        "Pour vérifier une primitive, dérive-la. Écris l’inverse comme une puissance et conserve le signe qui vient de la dérivée de la fonction intérieure.",
        "En dérivant, on trouve $-\\frac{1}{(1-x)^{2}}$. Il faut prendre $+\\frac{1}{1-x}$ pour obtenir f."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Suites",
    "title": "Une suite alternée",
    "lead": "$u_{n}=(-1)^{n}$ pour tout $n\\ge 0$.",
    "items": [
      [
        "VI-A",
        "La suite est bornée.",
        "V",
        "Sépare les rangs pairs et impairs. Une fois les deux valeurs possibles trouvées, tu peux donner un minorant et un majorant communs.",
        "Ses valeurs sont $-1$ et 1."
      ],
      [
        "VI-B",
        "La suite converge.",
        "F",
        "Une suite convergente doit avoir la même limite sur ses termes pairs et ses termes impairs. Étudie ces deux sous-suites.",
        "Les termes pairs valent 1 et les termes impairs $-1$. Les deux sous-suites ont des limites distinctes."
      ],
      [
        "VI-C",
        "La suite $\\frac{u_{n}}{n}$ pour $n\\ge 1$ est décroissante.",
        "F",
        "Pour réfuter la décroissance, il suffit de trouver un passage où la valeur augmente. Calcule les premiers termes à partir du premier rang autorisé.",
        "Elle passe de $-1$ au rang 1 à $\\frac{1}{2}$ au rang 2, ce qui constitue une hausse."
      ],
      [
        "VI-D",
        "La suite $\\frac{u_{n}}{u_{n+1}}$ est constante.",
        "V",
        "Exprime le terme suivant comme un multiple du terme actuel. Dans le quotient, le facteur commun se simplifie si les termes sont non nuls.",
        "Deux termes consécutifs sont opposés et non nuls. Leur quotient vaut toujours $-1$."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Probabilités",
    "title": "Compter les issues",
    "lead": "Les tirages et lancers suivent les conditions indiquées.",
    "items": [
      [
        "VII-A",
        "Sur quatre lancers indépendants d’une pièce équilibrée, la probabilité d’obtenir exactement une face vaut $\\frac{3}{4}$.",
        "F",
        "Sur quatre lancers équilibrés, chaque suite ordonnée est équiprobable. Compte les positions possibles du résultat isolé puis divise par le nombre de suites.",
        "On compte 4 positions pour la face parmi 16 suites équiprobables. La probabilité est $\\frac{1}{4}$."
      ],
      [
        "VIII-A",
        "On tire deux cartes sans remise dans un jeu de 16 noires et 16 rouges. Le nombre de noires suit une loi binomiale de paramètres 2 et $\\frac{1}{2}$.",
        "F",
        "Pour un tirage sans remise, recalcule la composition du paquet après une première carte noire. Compare la probabilité des deux succès à celle que donneraient deux essais indépendants.",
        "La probabilité de deux noires vaut $(\\frac{16}{32})(\\frac{15}{31})$, différente de $\\frac{1}{4}$. Le second tirage dépend du premier."
      ]
    ]
  },
  {
    "page": 3,
    "topic": "Géométrie",
    "title": "Un pied de perpendiculaire",
    "lead": "$A(1;-1)$, $B(-2;5)$, $C(3;5)$. D désigne la perpendiculaire à $(AB)$ passant par C.",
    "items": [
      [
        "IX-A",
        "La droite $(AB)$ a pour équation $2x+y-1=0$.",
        "V",
        "Un candidat pour l’équation de la droite doit être vérifié aux deux points. Remplace x et y par leurs coordonnées en gardant leurs signes.",
        "Les coordonnées de A puis celles de B annulent le membre de gauche."
      ],
      [
        "IX-B",
        "La droite D a pour équation $x-2y+7=0$.",
        "V",
        "Teste que la droite passe par le point imposé et que sa direction est perpendiculaire à la première droite. Tu peux effectuer ce dernier test sur les deux normales.",
        "C vérifie $3-10+7=0$. Les normales $(1;-2)$ et $(2;1)$ sont orthogonales."
      ],
      [
        "IX-C",
        "Leur intersection est $I(-1;3)$.",
        "V",
        "Un point d’intersection satisfait simultanément les deux équations. Substitue ses coordonnées dans chacune et vérifie que les directions diffèrent.",
        "En $(-1;3)$, les deux membres valent $-2+3-1=0$ et $-1-6+7=0$. Les droites sont sécantes. Le sujet imprime « $VII$-C » pour cette dernière affirmation de l’exercice $IX$."
      ]
    ]
  },
  {
    "page": 4,
    "topic": "Géométrie",
    "title": "La distance à une droite",
    "lead": "$A(2;-1;-1)$, D est la droite des points $M_{t}(1+t;2t;-1+t)$, t réel. On prend $u=(1;2;1)$, $M_{0}=(1;0;-1)$. H est le projeté de A sur D. P est le plan passant par A perpendiculaire à D, et $B=P\\cap D$.",
    "items": [
      [
        "I-1",
        "Montre que A n’appartient pas à D.",
        "Aucune valeur de t ne convient.",
        "Un point de la droite doit correspondre au même paramètre dans les trois coordonnées. Essaie de retrouver ce paramètre avec deux coordonnées distinctes.",
        "L’abscisse 2 exige $t=1$, tandis que la cote $-1$ impose $t=0$."
      ],
      [
        "I-2",
        "Donne un vecteur directeur de D.",
        "$(1;2;1)$",
        "Fais avancer le paramètre d’une unité dans la représentation de la droite. Le déplacement obtenu donne un vecteur directeur.",
        "Pour $t=0$, le point est $(1;0;-1)$. Pour $t=1$, il est $(2;2;0)$. La différence des coordonnées donne $(2-1;2-0;0-(-1))$."
      ],
      [
        "I-3",
        "Détermine et justifie une équation de P.",
        "$x+2y+z+1=0$",
        "Le plan perpendiculaire à une droite admet sa direction comme normale. Utilise A pour déterminer la constante dans l’équation du plan.",
        "Le vecteur directeur de D est normal à P. En A, $x+2y+z=-1$."
      ],
      [
        "I-4",
        "Calcule les coordonnées du point B.",
        "$B(\\frac{5}{6};-\\frac{1}{3};-\\frac{7}{6})$",
        "Écris un point quelconque de D avec son paramètre. Impose son appartenance au plan puis réinjecte le paramètre dans les trois coordonnées.",
        "Dans l’équation de P, remplace M par $M_{t}$. Il reste $1+6t=0$. Utilise $t=-\\frac{1}{6}$ dans les trois coordonnées."
      ],
      [
        "I-5",
        "Calcule $AB^{2}$ sous forme irréductible.",
        "#11/6",
        "Calcule le déplacement de A à B. Pour la distance au carré, additionne les carrés des trois composantes avec un dénominateur commun.",
        "$AB=(-\\frac{7}{6};\\frac{2}{3};-\\frac{1}{6})$. La somme des carrés vaut $\\frac{49+16+1}{36}$."
      ],
      [
        "I-6",
        "Écris $f(t)=AM_{t}^{2}$ sous la forme $at^{2}+bt+c$ et donne a,b,c.",
        "$a=6$, $b=2$, $c=2$.",
        "Exprime les trois écarts de coordonnées entre A et le point mobile. Élève-les séparément au carré puis regroupe les coefficients de même degré en t.",
        "Développe $(t-1)^{2}+(2t+1)^{2}+t^{2}$."
      ],
      [
        "I-7-a",
        "Dresse les variations de $f(t)=AM_{t}^{2}$.",
        "Décroît jusqu’à $-\\frac{1}{6}$, puis croît ; minimum $\\frac{11}{6}$.",
        "La distance au carré est un trinôme. Trouve le zéro de sa dérivée, puis lis le sens de variation de part et d’autre.",
        "La dérivée de $6t^{2}+2t+2$ est $12t+2$. Son signe change de $-$ à $+$ en $-\\frac{1}{6}$."
      ],
      [
        "I-7-b",
        "Précise la nature de l’extremum de f, son abscisse et sa valeur.",
        "Minimum en $-\\frac{1}{6}$, égal à $\\frac{11}{6}$.",
        "Mets le trinôme sous forme canonique. Repère quand le carré s’annule et lis alors à la fois le paramètre et la valeur extrême.",
        "La forme canonique est $6(t+\\frac{1}{6})^{2}+\\frac{11}{6}$."
      ],
      [
        "I-8-a",
        "Donne les coordonnées de $AM_{0}$.",
        "$(-1;1;0)$",
        "Fixe le paramètre à zéro pour localiser le point sur la droite. Retranche ensuite les coordonnées de l’origine du vecteur.",
        "Soustrais les coordonnées de A à celles de $M_{0}$."
      ],
      [
        "I-8-b",
        "Donne la longueur $AM_{0}$.",
        "$\\sqrt{2}$",
        "À partir des trois composantes du déplacement, applique Pythagore dans l’espace. Passe de la distance au carré à la longueur par la racine positive.",
        "Le carré de la norme est $(-1)^{2}+1^{2}+0^{2}=2$."
      ],
      [
        "I-9",
        "Pourquoi existe-t-il un réel k tel que $HM_{0}=ku$ ?",
        "H et $M_{0}$ sont deux points de D.",
        "Localise H et le point de paramètre zéro. Deux points d’une même droite définissent un déplacement dans sa direction.",
        "Le vecteur qui joint deux points de cette droite est colinéaire à son vecteur directeur u."
      ],
      [
        "I-10-a",
        "Justifie $k=(AM_{0}\\cdot u)/\\Vert u\\Vert ^{2}$.",
        "$AM_{0}\\cdot u=k\\Vert u\\Vert ^{2}$",
        "Décompose le déplacement en une composante perpendiculaire et une composante parallèle à la droite. Un produit scalaire avec la direction élimine la première.",
        "Décompose $AM_{0}=AH+HM_{0}$. $AH$ est orthogonal à u et $HM_{0}=ku$. Prends le produit scalaire avec u et divise par sa norme au carré."
      ],
      [
        "I-10-b",
        "Calcule k pour $u=(1;2;1)$.",
        "#1/6",
        "Dans la formule de projection, calcule séparément le produit scalaire au numérateur et la somme des carrés au dénominateur.",
        "$AM_{0}\\cdot u=-1+2=1$ et $\\Vert u\\Vert ^{2}=6$."
      ],
      [
        "I-10-c",
        "Déduis la longueur $HM_{0}$.",
        "$\\frac{1}{\\sqrt{6}}$",
        "Passer d’un vecteur à un multiple multiplie sa norme par la valeur absolue du coefficient. Utilise la norme du vecteur directeur.",
        "La norme de k u vaut $(\\frac{1}{6})\\sqrt{6}$."
      ],
      [
        "I-11",
        "Déduis $AH^{2}$ par le triangle $AHM_{0}$.",
        "#11/6",
        "Identifie l’hypoténuse du triangle rectangle en H. Isole le carré du côté recherché dans l’égalité de Pythagore.",
        "L’angle en H est droit, donc $AH^{2}=AM_{0}^{2}-HM_{0}^{2}=2-\\frac{1}{6}$."
      ],
      [
        "I-12",
        "Quelle est la distance de A à D ?",
        "$\\sqrt{\\frac{11}{6}}$",
        "La distance d’un point à une droite est la longueur du segment perpendiculaire qui les joint. Utilise la valeur au carré obtenue pour ce segment.",
        "La distance est $AH$. Prends la racine positive de $AH^{2}$."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Probabilités",
    "title": "Lire un test de dépistage",
    "lead": "Dans le modèle de l’élevage, $P(M)=\\frac{1}{4}$. Le test est positif chez 9 malades sur 10 et négatif chez 4 animaux sains sur 5. T désigne un test positif.",
    "items": [
      [
        "II-1",
        "Donne les probabilités de T et de non T sachant M, puis sachant non M.",
        "$\\frac{9}{10};\\frac{1}{10};\\frac{1}{5};\\frac{4}{5}$.",
        "Fais une ligne pour les animaux malades et une pour les animaux sains. Dans chacune, les deux issues du test sont complémentaires.",
        "Pour chacun des deux états, les probabilités du résultat positif et du résultat négatif totalisent 1."
      ],
      [
        "II-2",
        "Montre que $P(T)=\\frac{3}{8}$.",
        "$\\frac{3}{8}$",
        "Un test positif peut provenir des deux groupes. Pèse la fréquence des tests positifs dans chaque groupe par sa part dans la population.",
        "Additionne les positifs parmi les malades et parmi les animaux sains : $(\\frac{1}{4})(\\frac{9}{10})+(\\frac{3}{4})(\\frac{1}{5})=\\frac{15}{40}$."
      ],
      [
        "II-3",
        "Calcule $P(M\\mid T)$.",
        "#3/5",
        "« Sachant que le test est positif » change le dénominateur. Parmi tous les positifs, compte seulement ceux qui sont aussi malades.",
        "Sur 40 animaux, les proportions correspondent à 10 malades et 30 sains. Parmi eux, on attend 9 positifs malades et 6 positifs sains. Une fois le test positif connu, la fraction cherchée est $9/(9+6)=3/5$."
      ]
    ]
  },
  {
    "page": 5,
    "topic": "Fonctions",
    "title": "Une équation non linéaire",
    "lead": "f est dérivable sur $\\mathbb{R}$, ne s’annule jamais, vérifie $f(0)=\\frac{1}{2}$ et $f'=f^{2}-f$. On pose $h(x)=(\\frac{1}{f(x)}-1)\\exp (-x)$.",
    "items": [
      [
        "III-1-a",
        "Calcule $h(0)$.",
        "#1",
        "Dans la définition de h, remplace x par zéro et f par sa valeur initiale. Effectue l’inversion avant la soustraction.",
        "Comme $\\exp (0)=1$, il reste $\\frac{1}{\\frac{1}{2}}-1$."
      ],
      [
        "III-1-b",
        "Montre que $h'$ est identiquement nulle.",
        "$h'=\\frac{\\exp (-x)(-f'-f+f^{2})}{f^{2}}=0$.",
        "Applique la règle du produit et celle de l’inverse. L’équation différentielle permet ensuite d’éliminer la dérivée de f et de repérer les annulations.",
        "Dérive le produit en utilisant $(\\frac{1}{f})'=-\\frac{f'}{f^{2}}$. Remplace $f'$ par $f^{2}-f$."
      ],
      [
        "III-1-c",
        "Que peut-on en déduire pour h ?",
        "$h(x)=1$ sur $\\mathbb{R}$.",
        "Sur un intervalle, une dérivée nulle impose une fonction constante. Une seule valeur connue suffit alors à déterminer cette constante.",
        "Sa dérivée est nulle sur l’intervalle $\\mathbb{R}$ et sa valeur en 0 est 1."
      ],
      [
        "III-1-d",
        "Déduis une expression explicite de f.",
        "$f(x)=\\frac{1}{1+\\exp (x)}$",
        "Pars de l’expression constante de h et isole l’inverse de f. Prends l’inverse seulement après avoir regroupé tous les termes du même côté.",
        "De $h=1$, on tire $\\frac{1}{f}-1=\\exp (x)$. Ajoute 1 et inverse."
      ],
      [
        "III-2",
        "Vérifie que $f(x)=\\frac{1}{1+\\exp (x)}$ satisfait toutes les conditions du problème.",
        "Cette fonction est bien l’unique solution.",
        "Vérifie les conditions une par une : domaine et signe du dénominateur, valeur initiale, puis égalité entre la dérivée calculée et le second membre.",
        "Son dénominateur est positif, elle est dérivable et $f(0)=\\frac{1}{2}$. Sa dérivée et $f^{2}-f$ valent toutes deux $-\\frac{\\exp (x)}{(1+\\exp (x))^{2}}$. Les étapes précédentes imposaient déjà cette expression."
      ]
    ]
  }
]);
