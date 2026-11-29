// Four fixed variants per method. Keep IDs stable for saved questions and sessions.
(() => {
  const tex=String.raw;
  function family(slug,topic,title,method,values,build) {
    values.forEach((value,index)=>{
      const [ask,answer,reason]=build(value);
      const id='auto-'+slug+'-'+(index+1);
      Catalog.items.set(id,{id,topic,title,ref:'A'+String(++count).padStart(2,'0'),
        archive:false,source:'Automatisme Math-Ping',mode:'number',lead:'',ask,
        answer:String(answer),steps:[method,reason]});
    });
  }
  let count=0;
  const small=[2,3,4,5];
  family('conjugues','Calcul','Autour d’un carré',
    "Cherche le nombre rond situé à mi-chemin entre les facteurs. Écris les facteurs comme ce nombre moins un et ce nombre plus un. Les termes croisés s’annulent.",
    [10,20,30,50],n=>[
    tex`Calcule $${n-1}\times ${n+1}$.`,n*n-1,
    tex`Les facteurs encadrent $${n}$. Utilise $(a-1)(a+1)=a^2-1$ pour obtenir $${n}^2-1=${n*n-1}$.`
  ]);
  family('fractions','Calcul','Deux dénominateurs voisins',
    "Choisis le produit des deux dénominateurs comme dénominateur commun. Pour chaque fraction, multiplie aussi le numérateur par le facteur manquant avant de soustraire.",
    small,n=>[
    tex`Calcule $\frac1{${n}}-\frac1{${n+1}}$.`,'1/'+(n*(n+1)),
    tex`Au dénominateur commun $${n*(n+1)}$, la différence des numérateurs vaut $${n+1}-${n}=1$.`
  ]);
  family('racine','Calcul','Le carré sous le radical',
    "Décompose le nombre sous le radical en un carré parfait multiplié par 2. La racine du carré sort du radical et devient le coefficient cherché.",
    [3,4,5,6],n=>[
    tex`Quel est le coefficient $k$ dans $\sqrt{${2*n*n}}=k\sqrt2$ ?`,n,
    tex`Repère le carré parfait : $${2*n*n}=${n}^2\times2$. La racine positive vaut donc $${n}\sqrt2$.`
  ]);
  family('puissances','Calcul','Compter les exposants',
    "Réécris chaque facteur avec la même base. Dans un produit, additionne les exposants. Dans un quotient, soustrais l’exposant du dénominateur.",
    small,n=>[
    tex`Trouve $k$ tel que $\frac{3^{${n+1}}\times 9}{3^2}=3^k$.`,n+1,
    tex`Comme $9=3^2$, le facteur $9$ se simplifie avec le dénominateur. Il reste $3^{${n+1}}$.`
  ]);
  family('evolution','Pourcentages','Une hausse puis une baisse',
    "Imagine un prix de départ de 100 euros. Calcule la seconde variation sur le prix déjà augmenté, puis compare le prix final aux 100 euros initiaux.",
    [10,20,30,40],n=>[
    tex`Un prix augmente de $${n}\,\%$, puis baisse de $${n}\,\%$. De quel pourcentage a-t-il baissé au total ?`,n*n/100,
    tex`Prends un prix initial de 100. Après la hausse il vaut $${100+n}$. La remise vaut $${(100+n)*n/100}$. Le prix final est $${100-n*n/100}$, soit une baisse de $${n*n/100}\,\%$.`
  ]);
  family('equation','Algèbre','Éliminer les dénominateurs',
    "Choisis un multiple commun de 3 et de 4. Multiplie les deux côtés de l’égalité par ce nombre en gardant les parenthèses, puis regroupe les x d’un côté.",
    small,n=>[
    tex`Résous $\frac{x-1}{3}=\frac{x+${n}}4$.`,4+3*n,
    tex`Multiplie par 12. Il vient $4x-4=3x+${3*n}$, puis $x=${4+3*n}$.`
  ]);
  family('inegalite','Algèbre','Comparer une puissance à 1',
    "Exprime les deux membres comme des puissances de 2. Comme la base est supérieure à 1, tu peux comparer leurs exposants dans le même sens.",
    small,n=>[
    tex`Quel est le plus grand entier $x$ pour lequel $2^{${n}-x}\geqslant1$ ?`,n,
    tex`On a $1=2^0$. La fonction exponentielle de base 2 est croissante, donc $${n}-x\geqslant0$, soit $x\leqslant ${n}$.`
  ]);
  family('racines','Algèbre','Retrouver la seconde racine',
    "Appelle r la racine inconnue. Dans la forme factorisée d’un trinôme unitaire, le terme constant est le produit des deux racines. Cela évite de calculer le discriminant.",
    [2,3,5,7],n=>[
    tex`Le nombre 4 est une racine de $x^2-${4+n}x+${4*n}$. Quelle est l’autre ?`,n,
    tex`Dans $(x-4)(x-r)$, le terme constant est $4r$. Ainsi $4r=${4*n}$, donc $r=${n}$.`
  ]);
  family('distance','Algèbre','Lire une valeur absolue',
    "Lis la valeur absolue comme une distance. Ramène d’abord le coefficient de x à 1, puis place sur une droite le centre et le rayon de l’intervalle autorisé.",
    small,n=>[
    tex`Quelle est la plus grande solution réelle de $|2x-${2*n}|\leqslant4$ ?`,n+2,
    tex`Divise par 2 : $|x-${n}|\leqslant2$. La distance à $${n}$ vaut au plus 2. L’extrémité droite est $${n}+2=${n+2}$.`
  ]);
  family('logarithme','Fonctions','Regrouper les logarithmes',
    "Transforme d’abord la somme en logarithme d’un produit. Pour le logarithme soustrait, divise l’argument obtenu par son argument.",
    small,n=>[
    tex`Trouve $N$ tel que $\ln(${2*n})+\ln(3)-\ln(2)=\ln(N)$.`,3*n,
    tex`Une somme de logarithmes donne un produit, une différence donne un quotient. Donc $N=\frac{${2*n}\times3}{2}=${3*n}$.`
  ]);
  family('exponentielle','Fonctions','Défaire un logarithme',
    "Regroupe les logarithmes avant d’appliquer l’exponentielle. Elle annule ensuite le logarithme du produit. Traite le terme extérieur séparément.",
    small,n=>[
    tex`Calcule $e^{\ln(${n})+\ln(2)}+e^0$.`,2*n+1,
    tex`La somme dans l’exposant vaut $\ln(${2*n})$. L’exponentielle redonne $${2*n}$, auquel on ajoute $e^0=1$.`
  ]);
  family('cercle','Trigonométrie','Sur le cercle trigonométrique',
    "Place l’angle sur le cercle unité pour déterminer le quadrant et le signe. Lis l’abscisse pour un cosinus, l’ordonnée pour un sinus, puis applique les facteurs ou puissances demandés.",
    [
    [tex`2\cos(\pi/3)`,1,tex`À l’angle $\pi/3$, l’abscisse est $\frac12$. Double cette valeur.`],
    [tex`2\sin(7\pi/6)`,-1,tex`L’angle $7\pi/6=\pi+\pi/6$ a pour sinus $-\sin(\pi/6)=-\frac12$.`],
    [tex`\cos(3\pi/2)`,0,tex`À $3\pi/2$, le point du cercle est $(0;-1)$. Le cosinus est son abscisse.`],
    [tex`2\sin^2(\pi/3)`,'3/2',tex`Le sinus de $\pi/3$ vaut $\frac{\sqrt3}{2}$. Son carré vaut $\frac34$ ; le double vaut $\frac32$.`]
  ],([formula,answer,reason])=>[tex`Calcule $${formula}$ exactement.`,answer,reason]);
  family('derivee','Dérivation','La pente en un point',
    "Dérive terme à terme en gardant x comme variable. La pente en un point s’obtient en remplaçant x par l’abscisse seulement après cette dérivation.",
    small,n=>[
    tex`Soit $f(x)=x^2-${n}x$. Calcule $f'(${n+1})$.`,n+2,
    tex`La dérivée vaut $f'(x)=2x-${n}$. En $${n+1}$, elle vaut $${2*(n+1)}-${n}=${n+2}$.`
  ]);
  family('tangente','Dérivation','Lire une tangente',
    "Pars du point de contact. Sur la tangente, la variation verticale vaut la pente multipliée par le déplacement horizontal. Quand on va vers la gauche, ce déplacement est négatif.",
    small,n=>[
    tex`On sait que $f(2)=${n}$ et $f'(2)=-3$. Quelle est l’ordonnée de la tangente en $x=2$ lorsqu’on la prolonge jusqu’à $x=0$ ?`,n+6,
    tex`Sur la tangente, passer de $x=2$ à $x=0$ fait varier l’ordonnée de $(-3)\times(-2)=6$. On obtient $${n}+6=${n+6}$.`
  ]);
  family('integrale','Intégration','Une primitive immédiate',
    "Cherche une fonction qui redonne l’intégrande quand tu la dérives. Évalue cette primitive à la borne supérieure puis retranche sa valeur à la borne inférieure.",
    small,n=>[
    tex`Calcule $\int_0^2 (x+${n})\,\mathrm{d}x$.`,2+2*n,
    tex`Une primitive est $F(x)=\frac{x^2}{2}+${n}x$. Donc $F(2)-F(0)=2+${2*n}=${2+2*n}$.`
  ]);
  family('accroissement','Fonctions','Un taux d’accroissement',
    "Le numérateur est une différence de carrés. Factorise-le pour faire apparaître le même écart qu’au dénominateur et le simplifier avant toute multiplication.",
    small,n=>[
    tex`Pour $f(x)=x^2$, calcule $\frac{f(${n+2})-f(${n})}{${n+2}-${n}}$.`,2*n+2,
    tex`Factorise $b^2-a^2=(b-a)(b+a)$. Après simplification, il reste $${n+2}+${n}=${2*n+2}$.`
  ]);
  family('arithmetique','Suites','Compter les pas',
    "Compte les passages entre le rang de départ et le rang visé. Chaque passage ajoute la raison, avec son signe, au terme précédent.",
    small,n=>[
    tex`Une suite arithmétique vérifie $u_1=${n+5}$ et sa raison est $-2$. Combien vaut $u_{${n+1}}$ ?`,5-n,
    tex`Entre les rangs 1 et $${n+1}$, il y a $${n}$ pas. Ainsi $u_{${n+1}}=${n+5}-2\times${n}=${5-n}$.`
  ]);
  family('geometrique','Suites','Remonter une suite',
    "Dessine les flèches entre les trois rangs. À l’aller on multiplie par la raison, au retour on divise par elle. Compte les flèches à remonter.",
    small,n=>[
    tex`Une suite géométrique de raison $\frac12$ vérifie $v_3=${n}$. Retrouve $v_1$.`,4*n,
    tex`Remonter d’un rang double le terme. En deux rangs, on obtient $v_1=4v_3=${4*n}$.`
  ]);
  family('somme','Suites','Additionner quatre termes',
    "Écris chaque terme comme le premier terme multiplié par une puissance de la raison. Mets le premier terme en facteur pour n’additionner que de petits entiers.",
    small,n=>[
    tex`Une suite de raison 2 est géométrique, de premier terme $u_0=${n}$. Calcule $u_0+u_1+u_2+u_3$.`,15*n,
    tex`Mets $u_0$ en facteur. La somme vaut $${n}(1+2+4+8)=${n}\times15=${15*n}$.`
  ]);
  family('conditionnelle','Probabilités','Changer de population',
    "Entoure le groupe dans lequel le tirage est réellement effectué. Le dénominateur compte ce groupe, le numérateur ses membres qui ont réussi.",
    small,n=>[
    tex`Parmi 30 candidats, 12 ont suivi un atelier. Parmi ces 12, $${n}$ ont réussi. On choisit au hasard un participant à l’atelier. Quelle est la probabilité qu’il ait réussi ?`,n+'/12',
    tex`Le choix est limité aux 12 participants. Parmi eux, $${n}$ ont réussi. La probabilité demandée vaut donc $\frac{${n}}{12}$.`
  ]);
  family('contraire','Probabilités','Passer par le contraire',
    "Traduis « au moins une fois » en son contraire. Ce contraire correspond à une seule suite de résultats, dont l’indépendance permet de multiplier les probabilités.",
    small,n=>[
    tex`On lance $${n}$ fois une pièce équilibrée, indépendamment. Quelle est la probabilité d’obtenir au moins une fois face ?`,(2**n-1)+'/'+2**n,
    tex`L’événement contraire est « uniquement des piles ». Il a pour probabilité $(\frac12)^{${n}}$. Le résultat vaut $1-\frac{1}{${2**n}}=\frac{${2**n-1}}{${2**n}}$.`
  ]);
  family('tirage','Probabilités','Deux tirages sans remise',
    "Dessine le chemin « rouge puis rouge ». Après la première rouge, retire une bille rouge à la fois du nombre favorable et du total disponible.",
    small,n=>[
    tex`Un sac contient 2 billes rouges et $${n}$ bleues. On tire deux billes au hasard sans remise. Quelle est la probabilité de tirer deux rouges ?`,'2/'+((n+2)*(n+1)),
    tex`La première est rouge avec probabilité $\frac2{${n+2}}$. Il reste alors une rouge parmi $${n+1}$ billes. Multiplie : $\frac2{${n+2}}\times\frac1{${n+1}}$.`
  ]);
  family('scalaire','Géométrie','Un produit scalaire',
    "Aligne les abscisses et les ordonnées. En repère orthonormé, calcule un produit par colonne puis additionne en conservant les signes.",
    small,n=>[
    tex`Dans un repère orthonormé, $\vec u=(${n};-2)$ et $\vec v=(3;${n+1})$. Calcule $\vec u\cdot\vec v$.`,n-2,
    tex`Multiplie les coordonnées de même rang puis additionne : $3\times${n}-2\times${n+1}=${n-2}$.`
  ]);
  family('milieu','Géométrie','Retrouver une extrémité',
    "Le milieu est à la même distance des deux extrémités. Traduis cela par la moyenne des abscisses, puis isole l’abscisse inconnue.",
    small,n=>[
    tex`Le milieu de $[AB]$ a pour abscisse $${n}$. L’abscisse de $A$ vaut $-1$. Quelle est celle de $B$ ?`,2*n+1,
    tex`La moyenne des abscisses vaut $${n}$, donc $\frac{-1+x_B}{2}=${n}$. On en déduit $x_B=${2*n+1}$.`
  ]);
})();
