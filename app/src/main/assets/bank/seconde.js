(() => {
  const tex=String.raw;
  Courses.family("seconde", "somme", "Calcul", "Additionner deux fractions",
    tex`Ramène les deux fractions au même dénominateur avant d’additionner leurs numérateurs.`, (n,a,b) => [
      tex`Calcule $\frac{${a}}{${b}}+\frac{1}{${2*b}}$.`, (2*a+1)+'/'+(2*b),
      tex`Double le numérateur et le dénominateur de la première fraction. La somme devient $\frac{${2*a}+1}{${2*b}}$.`
    ]);
  Courses.family("seconde", "priorites", "Calcul", "Respecter les priorités",
    tex`Effectue la multiplication avant l’addition.`, (n,a,b) => [
      tex`Combien vaut $${n}+3\times ${a}$ ?`, n+3*a,
      tex`Le produit vaut $${3*a}$. Ajoute-le à $${n}$ pour obtenir $${n+3*a}$.`
    ]);
  Courses.family("seconde", "puissances", "Calcul", "Puissances de dix",
    tex`Dans un quotient de puissances de même base, soustrais les exposants.`, (n,a,b) => [
      tex`Écris $\frac{10^{${a}}}{10^{${b}}}$ sous la forme $10^k$. Que vaut $k$ ?`, a-b,
      tex`Il y a $${a}$ facteurs 10 en haut et $${b}$ en bas. L’exposant restant est $${a}-${b}=${a-b}$.`
    ]);
  Courses.family("seconde", "carres", "Calcul", "Reconnaître un carré",
    tex`Une racine carrée est positive ou nulle. Repère le carré parfait sous le radical.`, (n,a,b) => [
      tex`Calcule $\sqrt{${n*n}}+2$.`, n+2,
      tex`Comme $${n}\times ${n}=${n*n}$, la racine vaut $${n}$. Ajoute 2.`
    ]);
  Courses.family("seconde", "equation", "Algèbre", "Isoler une inconnue",
    tex`Annule d’abord l’addition, puis divise les deux membres par le coefficient de x.`, (n,a,b) => [
      tex`Résous $${a}x+${b}=${a*(b+1)+b}$.`, b+1,
      tex`Soustrais $${b}$ des deux côtés. Il reste $${a}x=${a*(b+1)}$. Divise par $${a}$.`
    ]);
  Courses.family("seconde", "developper", "Algèbre", "Distribuer un facteur",
    tex`Le facteur devant la parenthèse multiplie chacun de ses termes.`, (n,a,b) => [
      tex`Quel est le terme constant de $${a}(x-${b})$ après développement ?`, -a*b,
      tex`Le produit avec x donne le terme en x. Le produit avec $-${b}$ donne $${a}\times(-${b})=${-a*b}$.`
    ]);
  Courses.family("seconde", "image", "Fonctions", "Calculer une image",
    tex`Remplace chaque x par l’abscisse donnée, en gardant les parenthèses autour d’un nombre négatif.`, (n,a,b) => [
      tex`Pour $f(x)=${a}x+${b}$, calcule $f(-2)$.`, b-2*a,
      tex`Substitue $-2$ à x. Tu obtiens $${a}\times(-2)+${b}=${b-2*a}$.`
    ]);
  Courses.family("seconde", "antecedent", "Fonctions", "Retrouver un antécédent",
    tex`Un antécédent est une valeur de départ. Écris une équation avec l’image imposée.`, (n,a,b) => [
      tex`Quel est l’antécédent de $${3*n-1}$ par $x\mapsto 3x-1$ ?`, n,
      tex`Ajoute 1 à l’image pour retrouver $3x=${3*n}$, puis divise par 3.`
    ]);
  Courses.family("seconde", "milieu", "Géométrie", "Situer un milieu",
    tex`Le milieu est à mi-chemin entre les extrémités. Son abscisse est la moyenne des abscisses.`, (n,a,b) => [
      tex`Sur une droite graduée, A a pour abscisse $-${a}$ et B pour abscisse $${b}$. Quelle est l’abscisse du milieu de [AB] ?`, (b-a)+'/2',
      tex`Additionne les abscisses avec leur signe. Leur somme vaut $${b-a}$. Partage cette somme en deux.`
    ]);
  Courses.family("seconde", "vecteur", "Géométrie", "Orienter un déplacement",
    tex`Lis la flèche du point de départ vers le point d’arrivée et soustrais les abscisses dans cet ordre.`, (n,a,b) => [
      tex`Avec $A(${a};0)$ et $B(-${b};3)$, quelle est la première coordonnée de $\overrightarrow{AB}$ ?`, -b-a,
      tex`De $${a}$ à $-${b}$, l’écart orienté vaut $-${b}-${a}=${-b-a}$.`
    ]);
  Courses.family("seconde", "pourcent", "Proportions", "Prendre une proportion",
    tex`Pour obtenir dix pour cent, divise par dix. Multiplie ensuite par le nombre de dizaines de pour cent.`, (n,a,b) => [
      tex`Que représentent $${10*b}\,\%$ de $${10*a}$ euros, en euros ?`, a*b,
      tex`Dix pour cent valent $${a}$ euros. Il en faut $${b}$ fois autant.`
    ]);
  Courses.family("seconde", "echelle", "Proportions", "Passer du plan au terrain",
    tex`Multiplie la longueur sur le plan par la longueur réelle représentée par une unité.`, (n,a,b) => [
      tex`Sur une carte, 1 cm représente $${a}$ km. Combien de kilomètres représentent $${b}$ cm ?`, a*b,
      tex`Chaque centimètre ajoute $${a}$ km. Pour $${b}$ centimètres, compte $${b}\times ${a}$ km.`
    ]);
  Courses.family("seconde", "moyenne", "Statistiques", "Équilibrer une moyenne",
    tex`La moyenne répartit la somme également entre toutes les valeurs. Tu peux regrouper les valeurs symétriques.`, (n,a,b) => [
      tex`Quelle est la moyenne de $${n}$, $${n+4}$ et $${n+8}$ ?`, n+4,
      tex`Les extrêmes sont à égale distance de $${n+4}$. Leur moyenne vaut déjà $${n+4}$, tout comme la troisième valeur.`
    ]);
  Courses.family("seconde", "mediane", "Statistiques", "Trouver la médiane",
    tex`Trie les valeurs. Pour un effectif impair, prends celle qui laisse autant de valeurs de chaque côté.`, (n,a,b) => [
      tex`Quelle est la médiane de $${n+7}$, $${n}$, $${n+3}$, $${n+1}$ et $${n+9}$ ?`, n+3,
      tex`La série ordonnée est $${n},\,${n+1},\,${n+3},\,${n+7},\,${n+9}$. Lis le troisième terme.`
    ]);
  Courses.family("seconde", "tirage", "Probabilités", "Compter les issues",
    tex`Pour des objets équiprobables, divise le nombre de cas favorables par le nombre total de cas.`, (n,a,b) => [
      tex`Un sac contient $${a}$ jetons bleus et $${b}$ jetons rouges. Quelle est la probabilité de tirer un jeton rouge ?`, b+'/'+(a+b),
      tex`Le sac contient $${a+b}$ jetons. Parmi eux, $${b}$ sont rouges, d’où $\frac{${b}}{${a+b}}$.`
    ]);
  Courses.family("seconde", "intervalle", "Intervalles", "Mesurer une amplitude",
    tex`L’amplitude d’un intervalle est l’écart entre sa borne supérieure et sa borne inférieure.`, (n,a,b) => [
      tex`Quelle est l’amplitude de l’intervalle $[-${a};${b}]$ ?`, a+b,
      tex`De $-${a}$ à zéro, parcours $${a}$ unités, puis encore $${b}$ unités jusqu’à la borne droite.`
    ]);
})();
