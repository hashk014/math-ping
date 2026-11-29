(() => {
  const tex=String.raw;
  Courses.family("geipi", "carre-cache", "Calcul", "Un grand produit mental",
    tex`Repère deux facteurs symétriques autour d’un nombre rond. La différence de carrés évite la multiplication posée.`, (n,a,b) => [
      tex`Calcule $${10*a-b}\times ${10*a+b}$ en utilisant le carré de $${10*a}$.`, 100*a*a-b*b,
      tex`Écris $(${10*a}-${b})(${10*a}+${b})$. Il reste $${100*a*a}-${b*b}=${100*a*a-b*b}$.`
    ]);
  Courses.family("geipi", "inverse", "Calcul", "Retourner une fraction composée",
    tex`Simplifie d’abord le dénominateur sur une seule ligne, puis multiplie par son inverse.`, (n,a,b) => [
      tex`Calcule $\frac{1}{1+\frac{${a}}{${b}}}$.`, b+'/'+(a+b),
      tex`Le dénominateur devient $\frac{${b}+${a}}{${b}}$. En l’inversant, tu obtiens $\frac{${b}}{${a+b}}$.`
    ]);
  Courses.family("geipi", "telescopage", "Calcul", "Une somme qui se simplifie",
    tex`Décompose chaque fraction en différence de deux inverses consécutifs. Dans la somme, les termes intermédiaires s’annulent.`, (n,a,b) => [
      tex`Calcule exactement $\sum_{k=${a}}^{${a+b}}\frac1{k(k+1)}$.`, (b+1)+'/'+(a*(a+b+1)),
      tex`Comme $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$, il reste $\frac1{${a}}-\frac1{${a+b+1}}$. Mets ces deux termes au même dénominateur.`
    ]);
  Courses.family("geipi", "coeff", "Algèbre", "Extraire un coefficient",
    tex`Pour obtenir un terme en x dans un produit de deux binômes, prends le x du premier ou celui du second.`, (n,a,b) => [
      tex`Quel est le coefficient de x dans $(2x+${a})(3x-${b})$ ?`, 3*a-2*b,
      tex`Les termes en x sont $-${2*b}x$ et $${3*a}x$. Leur somme a pour coefficient $${3*a}-${2*b}$.`
    ]);
  Courses.family("geipi", "pente", "Dérivation", "Une dérivée sans développement",
    tex`Pour dériver un produit, garde successivement chacun des facteurs et dérive l’autre. Évalue ensuite au point demandé.`, (n,a,b) => [
      tex`Pour $f(x)=(x+${a})e^{${b}x}$, calcule $f'(0)$.`, 1+a*b,
      tex`En zéro, le premier terme de la dérivée vaut 1. Le second vaut $${a}\times ${b}$, car $e^0=1$.`
    ]);
  Courses.family("geipi", "log-compose", "Fonctions", "Dériver un logarithme composé",
    tex`La dérivée de ln de u est le quotient de la dérivée intérieure par u, là où u est positif.`, (n,a,b) => [
      tex`Pour $h(x)=\ln(${a}x+${b})$, calcule $h'(0)$.`, a+'/'+b,
      tex`Le numérateur de la dérivée vaut $${a}$. En zéro, le dénominateur positif vaut $${b}$.`
    ]);
  Courses.family("geipi", "symetrie", "Intégration", "Exploiter la parité",
    tex`Sur un intervalle symétrique, l’intégrale d’une fonction impaire est nulle. Repère ensuite la partie constante.`, (n,a,b) => [
      tex`Calcule $\int_{-${a}}^{${a}}(x^3+${b})\,dx$.`, 2*a*b,
      tex`Les contributions de $x^3$ se compensent de part et d’autre de zéro. Il reste un rectangle de largeur $${2*a}$ et de hauteur $${b}$.`
    ]);
  Courses.family("geipi", "inverse-proba", "Probabilités", "Inverser le conditionnement",
    tex`Restreins le dénominateur au groupe correspondant à l’observation, puis cherche combien de ses membres ont la propriété voulue.`, (n,a,b) => [
      tex`Parmi les dossiers retenus, $${a}$ proviennent de la filière A et $${b}$ de la filière B. Un dossier retenu est tiré au hasard. Quelle est la probabilité qu’il provienne de B ?`, b+'/'+(a+b),
      tex`La condition « retenu » fixe un groupe de $${a+b}$ dossiers. Le sous-groupe B en contient $${b}$.`
    ]);
  Courses.family("geipi", "sans-remise", "Probabilités", "Deux couleurs imposées",
    tex`Suis les tirages dans l’ordre. Après le premier, retire l’objet du total et de sa couleur.`, (n,a,b) => [
      tex`Une urne contient $${a}$ boules rouges et $${b}$ bleues. Sans remise, quelle est la probabilité de tirer rouge puis bleue ?`, (a*b)+'/'+((a+b)*(a+b-1)),
      tex`La première probabilité vaut $\frac{${a}}{${a+b}}$. Après une rouge il reste les $${b}$ bleues parmi $${a+b-1}$ boules. Multiplie les deux fractions.`
    ]);
  Courses.family("geipi", "distance", "Géométrie", "Minimiser une distance au carré",
    tex`Cherche la valeur du paramètre qui annule la partie carrée. La distance et son carré sont minimaux au même endroit.`, (n,a,b) => [
      tex`Une distance vérifie $d(t)^2=(t-${a})^2+${b*b}$. Quelle est la plus petite valeur de $d(t)$ ?`, b,
      tex`Le carré variable est positif ou nul et s’annule en $t=${a}$. Prends la racine positive de $${b*b}$.`
    ]);
  Courses.family("geipi", "scalaire-espace", "Géométrie", "Trouver une composante par orthogonalité",
    tex`Deux vecteurs orthogonaux ont un produit scalaire nul. Écris la somme des produits de coordonnées dans le repère orthonormé.`, (n,a,b) => [
      tex`Dans un repère orthonormé, $(${a};1;2)$ et $(1;k;${b})$ sont orthogonaux. Calcule k.`, -a-2*b,
      tex`Le produit scalaire est $${a}+k+${2*b}$. Pour l’annuler il faut $k=-${a}-${2*b}$.`
    ]);
  Courses.family("geipi", "recurrence", "Suites", "Repérer une suite affine",
    tex`Soustraire le point fixe d’une récurrence affine fait disparaître le terme constant. Cherche la constante laissée inchangée par une étape.`, (n,a,b) => [
      tex`On pose $u_{n+1}=${a}u_n-${(a-1)*b}$. Quelle valeur initiale rend la suite constante ?`, b,
      tex`Le terme fixe L vérifie $L=${a}L-${(a-1)*b}$. Regroupe les termes en L. On trouve $${a-1}L=${(a-1)*b}$.`
    ]);
})();
