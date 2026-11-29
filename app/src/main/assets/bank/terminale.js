(() => {
  const tex=String.raw;
  Courses.family("terminale", "log", "Logarithme", "Annuler une exponentielle",
    tex`Regroupe les facteurs du produit avant d’utiliser les fonctions réciproques.`, (n,a,b) => [
      tex`Calcule $\ln(e^{${a}}\times e^{-${b}})$.`, a-b,
      tex`Le produit vaut $e^{${a}-${b}}$. Le logarithme donne directement l’exposant.`
    ]);
  Courses.family("terminale", "equation", "Logarithme", "Isoler une puissance",
    tex`Le logarithme est strictement croissant sur les réels positifs. Deux logarithmes égaux ont donc le même argument.`, (n,a,b) => [
      tex`Résous $\ln(x+${a})=\ln(${b})$.`, b-a,
      tex`Égalise les arguments. Tu obtiens $x+${a}=${b}$. L’argument obtenu est positif, donc la solution est admissible.`
    ]);
  Courses.family("terminale", "composee", "Dérivation", "Dériver une composée",
    tex`Dérive la fonction extérieure et multiplie par la dérivée de l’expression intérieure.`, (n,a,b) => [
      tex`Pour $f(x)=e^{${a}x}+${b}x$, calcule $f'(0)$.`, a+b,
      tex`La dérivée est $${a}e^{${a}x}+${b}$. En zéro, l’exponentielle vaut 1.`
    ]);
  Courses.family("terminale", "courbure", "Convexité", "Évaluer la dérivée seconde",
    tex`Dérive deux fois avant de remplacer x. Le coefficient du terme en x devient constant après la première dérivation.`, (n,a,b) => [
      tex`Pour $g(x)=x^3-${a}x^2$, calcule $g''(${b})$.`, 6*b-2*a,
      tex`On obtient $g'(x)=3x^2-${2*a}x$, puis $g''(x)=6x-${2*a}$. Évalue en $${b}$.`
    ]);
  Courses.family("terminale", "integrale", "Intégration", "Évaluer une intégrale",
    tex`Choisis une primitive et soustrais sa valeur à la borne inférieure de celle à la borne supérieure.`, (n,a,b) => [
      tex`Calcule $\int_0^2 (${a}x+${b})\,dx$.`, 2*a+2*b,
      tex`Une primitive est $${a}x^2/2+${b}x$. En 2 elle vaut $${2*a}+${2*b}$ et en zéro elle vaut zéro.`
    ]);
  Courses.family("terminale", "primitive", "Intégration", "Fixer une constante",
    tex`Intègre la dérivée puis utilise la valeur initiale pour trouver la constante d’intégration.`, (n,a,b) => [
      tex`On donne $F'(x)=${2*a}x$ et $F(0)=${b}$. Que vaut $F(1)$ ?`, a+b,
      tex`La famille de primitives s’écrit $${a}x^2+C$. La valeur en zéro impose $C=${b}$. Évalue en 1.`
    ]);
  Courses.family("terminale", "moyenne", "Intégration", "Moyenner une fonction affine",
    tex`Sur un intervalle, la valeur moyenne d’une fonction affine est la moyenne de ses valeurs aux extrémités.`, (n,a,b) => [
      tex`Quelle est la valeur moyenne de $f(x)=${a}x+${b}$ sur $[0;2]$ ?`, a+b,
      tex`Les valeurs aux bornes sont $${b}$ et $${2*a+b}$. Leur demi-somme vaut $${a+b}$.`
    ]);
  Courses.family("terminale", "limite", "Limites", "Diviser par le terme dominant",
    tex`Dans un quotient de polynômes de même degré, divise chaque terme par la plus grande puissance de x.`, (n,a,b) => [
      tex`Quelle est la limite de $\frac{${a}x^2+1}{${b}x^2-1}$ quand $x\to+\infty$ ?`, a+'/'+b,
      tex`Après division par $x^2$, les termes en $1/x^2$ disparaissent à la limite. Il reste $\frac{${a}}{${b}}$.`
    ]);
  Courses.family("terminale", "suite", "Suites", "Passer à la limite",
    tex`Une suite convergente et sa suite décalée d’un rang ont la même limite. Remplace les deux termes de la récurrence par cette limite.`, (n,a,b) => [
      tex`Une suite convergente vérifie $u_{n+1}=\frac{u_n}{${a}}+${b}$. Quelle est sa limite ?`, (a*b)+'/'+(a-1),
      tex`Écris $L=L/${a}+${b}$. Après multiplication par $${a}$, il reste $${a-1}L=${a*b}$.`
    ]);
  Courses.family("terminale", "binomiale", "Probabilités", "Espérance binomiale",
    tex`Pour compter les succès de n essais identiques indépendants, l’espérance est le produit du nombre d’essais par la probabilité de succès.`, (n,a,b) => [
      tex`Une variable suit $\mathcal B(${a*b},1/${a})$. Calcule son espérance.`, b,
      tex`Applique $E(X)=np$ avec $n=${a*b}$ et $p=1/${a}$. Simplifie le facteur commun.`
    ]);
  Courses.family("terminale", "variance", "Probabilités", "Variance d’une binomiale",
    tex`La variance d’un nombre de succès indépendants vaut le nombre d’essais multiplié par les probabilités du succès et de l’échec.`, (n,a,b) => [
      tex`Calcule la variance de $X\sim\mathcal B(${4*n},1/2)$.`, n,
      tex`Chaque essai apporte une variance de $1/4$. Multiplie $${4*n}$ par $1/4$.`
    ]);
  Courses.family("terminale", "comptage", "Dénombrement", "Former un binôme",
    tex`Compte les choix dans l’ordre, puis divise par deux car chaque paire non ordonnée a été comptée deux fois.`, (n,a,b) => [
      tex`Dans un groupe de $${n+2}$ personnes, combien de binômes différents peut-on former ?`, (n+2)*(n+1)/2,
      tex`Il y a $${n+2}$ choix puis $${n+1}$ partenaires possibles. Le nombre de binômes est $${n+2}\times ${n+1}/2$.`
    ]);
  Courses.family("terminale", "plan", "Géométrie de l’espace", "Appartenir à un plan",
    tex`Les coordonnées d’un point du plan vérifient son équation. Remplace celles qui sont connues avant d’isoler la dernière.`, (n,a,b) => [
      tex`Le point $(${a};${b};z)$ appartient au plan $x+2y+z=10$. Calcule z.`, 10-a-2*b,
      tex`L’équation devient $${a}+${2*b}+z=10$. Soustrais les deux premières contributions.`
    ]);
  Courses.family("terminale", "droite", "Géométrie de l’espace", "Lire une représentation paramétrique",
    tex`Les trois coordonnées d’un même point utilisent la même valeur du paramètre. Commence par celle qui permet de le trouver directement.`, (n,a,b) => [
      tex`Une droite vérifie $x=1+t$, $y=${a}t$ et $z=3-t$. Quelle est l’ordonnée du point d’abscisse $${b+1}$ ?`, a*b,
      tex`L’abscisse impose $t=${b+1}-1=${b}$. Remplace t dans l’expression de y.`
    ]);
  Courses.family("terminale", "differentielle", "Équations différentielles", "Chercher un équilibre",
    tex`Pour une solution constante, la dérivée s’annule. L’équation différentielle devient une équation algébrique.`, (n,a,b) => [
      tex`Quelle solution constante vérifie $y'+${a}y=${a*b}$ ? Donne sa valeur.`, b,
      tex`Pose $y'=0$. Il reste $${a}y=${a*b}$, donc $y=${b}$.`
    ]);
  Courses.family("terminale", "geometrique", "Suites", "Sommer une série géométrique",
    tex`Pour une raison de valeur absolue inférieure à 1, la somme infinie est le premier terme divisé par un moins la raison.`, (n,a,b) => [
      tex`Quelle est la limite des sommes $\sum_{k=0}^{N}${a}(1/${b})^k$ quand $N\to+\infty$ ?`, (a*b)+'/'+(b-1),
      tex`La raison $1/${b}$ est entre 0 et 1. La limite vaut $\frac{${a}}{1-1/${b}}=\frac{${a*b}}{${b-1}}$.`
    ]);
})();
