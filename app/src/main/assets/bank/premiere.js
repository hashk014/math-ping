(() => {
  const tex=String.raw;
  Courses.family("premiere", "delta", "Second degré", "Lire le discriminant",
    tex`Identifie les trois coefficients avant de former le discriminant du trinôme.`, (n,a,b) => [
      tex`Calcule le discriminant de $x^2+${a}x+${b}$.`, a*a-4*b,
      tex`Le coefficient de $x^2$ vaut 1. On obtient $\Delta=${a}^2-4\times1\times${b}=${a*a-4*b}$.`
    ]);
  Courses.family("premiere", "sommet", "Second degré", "Placer le sommet",
    tex`Dans la forme canonique, le carré atteint son minimum quand sa parenthèse s’annule.`, (n,a,b) => [
      tex`À quelle abscisse $f(x)=${b}(x+${n})^2+1$ atteint-elle son minimum ?`, -n,
      tex`Le coefficient $${b}$ est positif. Résous $x+${n}=0$ pour annuler le carré.`
    ]);
  Courses.family("premiere", "racines", "Second degré", "Additionner les racines",
    tex`Dans une forme factorisée, cherche le zéro de chacun des deux facteurs.`, (n,a,b) => [
      tex`Quelle est la somme des racines distinctes de $(x-${a})(x+${b})$ ?`, a-b,
      tex`Les racines sont $${a}$ et $-${b}$. Leur somme vaut $${a}-${b}=${a-b}$.`
    ]);
  Courses.family("premiere", "derivee", "Dérivation", "Calculer une pente",
    tex`Dérive la fonction avant de remplacer la variable par l’abscisse du point.`, (n,a,b) => [
      tex`Pour $f(x)=${a}x^2+x$, calcule $f'(${b})$.`, 2*a*b+1,
      tex`On a $f'(x)=${2*a}x+1$. En $${b}$, cela donne $${2*a*b}+1$.`
    ]);
  Courses.family("premiere", "tangente", "Dérivation", "Suivre une tangente",
    tex`Sur une tangente, la variation verticale est la pente multipliée par le déplacement horizontal.`, (n,a,b) => [
      tex`On sait que $f(1)=${a}$ et $f'(1)=${b}$. À quelle hauteur passe la tangente en 1 lorsque $x=3$ ?`, a+2*b,
      tex`L’abscisse augmente de 2. Ajoute $2\times ${b}$ à l’ordonnée initiale $${a}$.`
    ]);
  Courses.family("premiere", "accroissement", "Fonctions", "Comparer deux images",
    tex`Le taux d’accroissement est la variation des images divisée par l’écart des abscisses. Pour un carré, factorise la différence.`, (n,a,b) => [
      tex`Quel est le taux d’accroissement de $x\mapsto x^2$ entre $${n}$ et $${n+2}$ ?`, 2*n+2,
      tex`La différence des carrés se factorise en $(${n+2}-${n})(${n+2}+${n})$. Le premier facteur se simplifie avec le dénominateur.`
    ]);
  Courses.family("premiere", "arithmetique", "Suites", "Avancer de plusieurs rangs",
    tex`Compte les passages de rang en rang et ajoute la raison à chaque passage.`, (n,a,b) => [
      tex`Une suite arithmétique a pour premier terme $u_0=${n}$ et pour raison $-${b}$. Calcule $u_3$.`, n-3*b,
      tex`Il y a trois passages depuis le rang zéro. Ainsi $u_3=${n}-3\times ${b}=${n-3*b}$.`
    ]);
  Courses.family("premiere", "raison", "Suites", "Retrouver la raison",
    tex`Divise la variation totale d’une suite arithmétique par le nombre de passages de rang.`, (n,a,b) => [
      tex`Une suite arithmétique vérifie $u_2=${a}$ et $u_5=${a+3*b}$. Quelle est sa raison ?`, b,
      tex`L’écart de $${3*b}$ se répartit sur $5-2=3$ pas identiques. Divise-le par trois.`
    ]);
  Courses.family("premiere", "geometrique", "Suites", "Revenir au terme précédent",
    tex`Pour avancer on multiplie par la raison. Pour revenir d’un rang, fais l’opération inverse.`, (n,a,b) => [
      tex`Une suite géométrique de raison $${a}$ vérifie $v_4=${a*b}$. Calcule $v_3$.`, b,
      tex`Comme $v_4=${a}v_3$, divise $${a*b}$ par $${a}$.`
    ]);
  Courses.family("premiere", "expo", "Exponentielle", "Regrouper les exponentielles",
    tex`Un produit additionne les exposants. Un quotient les soustrait.`, (n,a,b) => [
      tex`Trouve $k$ si $\frac{e^{${n}}e^2}{e^3}=e^k$.`, n-1,
      tex`L’exposant du haut vaut $${n}+2$. Soustrais 3 pour obtenir $${n-1}$.`
    ]);
  Courses.family("premiere", "scalaire", "Géométrie", "Calculer un produit scalaire",
    tex`Dans un repère orthonormé, multiplie les coordonnées de même rang puis additionne.`, (n,a,b) => [
      tex`Avec $\vec u=(${a};-1)$ et $\vec v=(2;${b})$ dans un repère orthonormé, calcule $\vec u\cdot\vec v$.`, 2*a-b,
      tex`La première paire donne $${2*a}$ et la seconde $-${b}$. Additionne-les.`
    ]);
  Courses.family("premiere", "norme", "Géométrie", "Élever une norme au carré",
    tex`En repère orthonormé, le carré de la norme est la somme des carrés des composantes.`, (n,a,b) => [
      tex`Dans un repère orthonormé, $\vec v=(-${a};${b})$. Combien vaut $\|\vec v\|^2$ ?`, a*a+b*b,
      tex`Le signe négatif disparaît au carré. Additionne $${a*a}$ et $${b*b}$.`
    ]);
  Courses.family("premiere", "condition", "Probabilités", "Changer de population",
    tex`La condition détermine le groupe servant de dénominateur. Compte les succès dans ce seul groupe.`, (n,a,b) => [
      tex`Parmi $${a+b}$ élèves inscrits à un atelier, $${a}$ ont réussi. Quelle est la probabilité de réussite sachant que l’élève est inscrit à cet atelier ?`, a+'/'+(a+b),
      tex`Sur les $${a+b}$ inscrits équiprobables, $${a}$ réussissent. La probabilité est $\frac{${a}}{${a+b}}$.`
    ]);
  Courses.family("premiere", "independance", "Probabilités", "Combiner deux événements",
    tex`Quand deux événements sont indépendants, la probabilité de leur intersection est le produit des probabilités.`, (n,a,b) => [
      tex`A et B sont indépendants, avec $P(A)=1/${a}$ et $P(B)=1/${b}$. Calcule $P(A\cap B)$.`, '1/'+(a*b),
      tex`Multiplie $\frac1{${a}}$ par $\frac1{${b}}$. Le nouveau dénominateur vaut $${a*b}$.`
    ]);
  Courses.family("premiere", "esperance", "Probabilités", "Pondérer deux gains",
    tex`Multiplie chaque gain par sa probabilité, en comptant une perte comme un gain négatif.`, (n,a,b) => [
      tex`Un jeu donne $${a}$ euros avec probabilité $1/2$ et fait perdre $${b}$ euros sinon. Quelle est l’espérance du gain, en euros ?`, (a-b)+'/2',
      tex`Les deux issues ont le même poids. La moyenne des gains signés est $(${a}-${b})/2$.`
    ]);
  Courses.family("premiere", "trigo", "Trigonométrie", "Réduire un angle",
    tex`Un tour complet mesure deux fois pi. Le retirer ne change ni le sinus ni le cosinus.`, (n,a,b) => [
      tex`Calcule $\cos(${n}\pi/2)$.`, [1,0,-1,0][n%4],
      tex`Un quart de tour vaut $\pi/2$. Retire les groupes de quatre quarts de tour. Il reste $${n%4}$ quart(s) de tour depuis $(1;0)$. Sur le cercle, lis l’abscisse du point obtenu.`
    ]);
})();
