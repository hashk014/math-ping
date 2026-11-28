/* Original questions. References identify the inspiration for each family.
   The order and epoch form the v1 calendar. Keep them stable across updates. */
const Exercises = (() => {
  function fraction(n, d) {
    function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
    const g = gcd(n, d);
    return d / g === 1 ? String(n / g) : (n / g) + '/' + (d / g);
  }
  const power = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('');
  const q = (lead, formula, ask, answer, steps, choices) =>
    ({lead, formula, ask, answer: String(answer), steps, choices});
  const bank = [
    ['Géométrie', 'Deux vecteurs, un angle', '2021 · Exercice I, partie A', (a,b) =>
      q('Dans un repère orthonormé, on donne les coordonnées de deux vecteurs.',
        'u = ('+a+' ; 2)     v = (3 ; −'+b+')', 'Combien vaut leur produit scalaire u · v ?', 3*a-2*b,
        ['Multiplie les abscisses entre elles, puis les ordonnées entre elles.', 'Additionne les produits. On obtient '+a+' × 3 + 2 × (−'+b+') = '+(3*a-2*b)+'.'])],
    ['Suites', 'Remonter la suite', '2023 · QCM, exercice V', (a,b) =>
      q('Une suite géométrique de raison ½ est indexée à partir de 0.', 'u'+sub(b+1)+' = '+a,
        'Quelle est la valeur de u₀ ?', a*2**(b+1), ['Chaque pas en arrière multiplie le terme par 2.', 'Il faut remonter '+(b+1)+' rangs. Ainsi u₀ = '+a+' × 2'+power(b+1)+' = '+(a*2**(b+1))+'.'])],
    ['Probabilités', 'Les deux chemins', '2025 · Spécialité, exercice III', (a,b) =>
      q('Un sac contient '+a+' dés équilibrés et '+b+' dés truqués. Un dé truqué donne un six une fois sur deux. On tire un dé au hasard, puis on le lance.',
        'P(6 | équilibré) = 1/6', 'Quelle est la probabilité d’obtenir un six ?', fraction(a+3*b,6*(a+b)),
        ['Pondère chaque probabilité par la proportion de dés correspondante.', 'P(6) = '+a+'/'+(a+b)+' × 1/6 + '+b+'/'+(a+b)+' × 1/2 = '+fraction(a+3*b,6*(a+b))+'.'])],
    ['Fonctions', 'Sur la tangente', '2023 · QCM, exercice II', (a,b) =>
      q('Une courbe admet une tangente au point d’abscisse '+b+'.', 'f('+b+') = '+a+'     f′('+b+') = 3',
        'Quelle est l’ordonnée de cette tangente pour x = 0 ?', a-3*b,
        ['Son équation est y = f′('+b+')(x − '+b+') + f('+b+').', 'À x = 0, on obtient y = 3 × (−'+b+') + '+a+' = '+(a-3*b)+'.'])],
    ['Calcul', 'Une puissance en moins', '2025 · QCM, exercice I', (a,b) =>
      q('Toutes les puissances ont la même base.', '(2'+power(a+b)+' × 2'+power(b)+') / 2'+power(a),
        'Pour quel entier k cette expression vaut-elle 2ᵏ ?', 2*b, ['Un produit additionne les exposants. Un quotient les soustrait.', 'k = '+(a+b)+' + '+b+' − '+a+' = '+(2*b)+'.'])],
    ['Géométrie', 'Au milieu de l’espace', '2021 · Exercice I, partie C', (a,b) =>
      q('Dans un repère de l’espace, I est le milieu du segment [AB].', 'A('+a+' ; 2 ; 0)     B(−'+b+' ; 4 ; 6)',
        'Quelle est l’abscisse de I ?', fraction(a-b,2), ['L’abscisse du milieu est la moyenne des deux abscisses.', 'xᵢ = ('+a+' − '+b+') / 2 = '+fraction(a-b,2)+'.'])],
    ['Suites', 'Les grains de riz', '2025 · QCM, exercice VI', (a,b) =>
      q('On pose '+a+' grains sur la première case d’un plateau. Chaque case reçoit deux fois plus de grains que la précédente.',
        'u₁ = '+a+'     uₙ₊₁ = 2uₙ', 'Combien de grains y a-t-il au total sur les '+(b+2)+' premières cases ?', a*(2**(b+2)-1),
        ['Les quantités forment une suite géométrique de raison 2.', 'La somme des '+(b+2)+' premiers termes vaut '+a+' × (2'+power(b+2)+' − 1) = '+(a*(2**(b+2)-1))+'.'])],
    ['Fonctions', 'La pente du logarithme', '2023 · QCM, exercice I', (a,b) =>
      q('La fonction f est définie sur ℝ.', 'f(x) = ln(x² + '+a+')', 'Calcule f′('+b+').', fraction(2*b,b*b+a),
        ['Pour u > 0, la dérivée de ln(u) est u′/u.', 'Ici f′(x) = 2x/(x² + '+a+'). En x = '+b+', cela donne '+fraction(2*b,b*b+a)+'.'])],
    ['Probabilités', 'Un seul succès', '2026 · QCM, exercice VII', (a,b) =>
      q('On lance une pièce équilibrée '+(a+1)+' fois. Les lancers sont indépendants.',
        'P(face) = ½', 'Quelle est la probabilité d’obtenir exactement '+(b%2===0?'un pile':'une face')+' ?',
        fraction(a+1,2**(a+1)), ['Chacune des 2'+power(a+1)+' suites a la même probabilité.', 'Le résultat isolé peut occuper '+(a+1)+' positions. La probabilité vaut '+(a+1)+'/'+2**(a+1)+' = '+fraction(a+1,2**(a+1))+'.'])],
    ['Géométrie', 'Le point le plus proche', '2026 · Spécialité, exercice I', (a,b) =>
      q('Dans un repère orthonormé, M parcourt une droite et A est un point fixe.', 'M(t ; t ; 0)     A('+a+' ; '+b+' ; 1)',
        'Pour quelle valeur de t la distance AM est-elle minimale ?', fraction(a+b,2),
        ['Minimise le carré de la distance. AM² = (t − '+a+')² + (t − '+b+')² + 1.', 'Sa dérivée vaut 4t − '+(2*(a+b))+'. Elle passe du négatif au positif en t = '+fraction(a+b,2)+'.'])],
    ['Calcul', 'Le logarithme caché', '2022 · QCM, première partie', (a,b) =>
      q('On cherche à écrire cette somme comme un seul logarithme.', 'ln('+a+') + '+b+' ln(2)',
        'Quel entier N donne la même valeur à ln(N) ?', a*2**b,
        ['La puissance passe dans le logarithme. Ainsi '+b+' ln(2) = ln(2'+power(b)+').', 'La somme devient ln('+a+' × '+2**b+'). Donc N = '+(a*2**b)+'.'])],
    ['Suites', 'Le point fixe', '2024 · Spécialité, exercice I', (a,b) =>
      q('On sait que cette suite converge vers un réel ℓ.', 'uₙ₊₁ = (uₙ + '+a*b+') / '+(b+1),
        'Quelle est la valeur de ℓ ?', a, ['Passe à la limite dans la relation de récurrence.', 'On a '+(b+1)+'ℓ = ℓ + '+a*b+', puis '+b+'ℓ = '+a*b+'. D’où ℓ = '+a+'.'])],
    ['Fonctions', 'À perte de vue', '2025 · QCM, exercice IV', (a,b) =>
      q('On étudie la courbe de f lorsque x tend vers +∞.', 'f(x) = ('+a+'eˣ − 1) / ('+b+'eˣ + 1)',
        'Quelle est l’ordonnée de son asymptote horizontale ?', fraction(a,b),
        ['Divise le numérateur et le dénominateur par eˣ.', 'Quand x tend vers +∞, e⁻ˣ tend vers 0. Le quotient tend vers '+fraction(a,b)+'.'])],
    ['Probabilités', 'Dans les deux ensembles', '2024 · QCM, exercice VI', (a,b) =>
      q('On choisit au hasard une fiche parmi 20. Un ensemble A contient '+(a+3)+' fiches et B en contient '+(b+4)+'. Leur réunion en contient '+(a+7)+'.',
        'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Quelle est la probabilité que la fiche appartienne à A et à B ?', fraction(b,20),
        ['Additionner les effectifs de A et de B compte deux fois les fiches communes.', 'Il y en a '+(a+3)+' + '+(b+4)+' − '+(a+7)+' = '+b+'. Divise par 20 pour obtenir '+fraction(b,20)+'.'])],
    ['Géométrie', 'Un plan dans l’espace', '2022 · Exercice II, toiture', (a,b) =>
      q('Le point M appartient au plan P.', 'P : 2x − y + z = '+a+'     M('+b+' ; 1 ; z)',
        'Quelle est sa cote z ?', a-2*b+1, ['Les coordonnées de M vérifient l’équation du plan.', '2 × '+b+' − 1 + z = '+a+', donc z = '+(a-2*b+1)+'.'])],
    ['Fonctions', 'Retrouver la primitive', '2026 · QCM, exercice V', (a,b) =>
      q('Sur l’intervalle ]'+b+' ; +∞[, on cherche une primitive de f.', 'f(x) = '+a+' / (x − '+b+')²',
        'Quel coefficient k convient dans F(x) = k / (x − '+b+') ?', -a,
        ['La dérivée de 1/(x − '+b+') est −1/(x − '+b+')².', 'Pour que F′ = f, il faut −k = '+a+'. Ainsi k = −'+a+'.'])],
    ['Suites', 'Une somme qui se simplifie', '2023 · QCM, exercice VI', (a,b) =>
      q('On part de u₀ = '+b+'. À chaque étape, on ajoute une fraction.', 'uₙ₊₁ − uₙ = 1/(n + 1) − 1/(n + 2)',
        'Quelle est la valeur exacte de u'+sub(a)+' ?', fraction((b+1)*(a+1)-1,a+1),
        ['Additionne les écarts du rang 0 au rang '+(a-1)+'. Les termes intermédiaires s’annulent.', 'Il reste u'+sub(a)+' = '+b+' + 1 − 1/'+(a+1)+' = '+fraction((b+1)*(a+1)-1,a+1)+'.'])],
    ['Probabilités', 'Retourner la condition', '2026 · Spécialité, exercice II', (a,b) =>
      q('Un contrôle classe des pièces comme positives. Parmi 40 pièces testées, '+a+' défectueuses et '+b+' intactes sont positives.',
        'On tire une pièce positive au hasard.', 'Quelle est la probabilité qu’elle soit défectueuse ?', fraction(a,a+b),
        ['La condition « positive » restreint le tirage aux '+(a+b)+' pièces positives.', 'Parmi elles, '+a+' sont défectueuses. La probabilité conditionnelle vaut '+fraction(a,a+b)+'.'])],
    ['Calcul', 'La racine et le signe', '2026 · QCM, exercice I', (a,b) => {
      const n = a*a+b, k = a+1;
      return q('On sait que '+a+' < √'+n+' < '+k+'.', 'A = √((√'+n+' − '+k+')²)',
        'Quelle expression est égale à A ?', k+' − √'+n, ['La racine carrée d’un carré vaut la valeur absolue de son contenu.', 'Comme √'+n+' < '+k+', le contenu est négatif. Son opposé vaut '+k+' − √'+n+'.'],
        [k+' − √'+n, '√'+n+' − '+k, n+' − '+k, '√'+n+' + '+k]);
    }],
    ['Fonctions', 'L’équilibre du système', '2024 · Spécialité, exercice II', (a,b) =>
      q('Une fonction constante y(t) = c satisfait l’équation différentielle suivante.', 'y′(t) + '+b+'y(t) = '+a,
        'Quelle est la valeur de c ?', fraction(a,b), ['La dérivée d’une fonction constante est nulle.', 'L’équation devient '+b+'c = '+a+'. On obtient c = '+fraction(a,b)+'.'])],
    ['Suites', 'Pair ou impair ?', '2026 · QCM, exercice VI', (a,b) =>
      q('Une suite alterne de signe à chaque rang.', 'uₙ = '+a+' × (−1)ⁿ',
        'Combien vaut u'+sub(b)+' × u'+sub(b+1)+' ?', -a*a, ['Deux termes consécutifs ont des signes opposés.', 'Le produit est négatif et sa valeur absolue est '+a+'². Le résultat est −'+(a*a)+'.'])],
    ['Géométrie', 'La droite perpendiculaire', '2026 · QCM, exercice IX', (a,b) =>
      q('Dans un repère orthonormé, D passe par deux points.', 'A(0 ; 1)     B('+a+' ; '+(b+1)+')',
        'Quel est le coefficient directeur d’une perpendiculaire à D ?', fraction(-a,b),
        ['La pente de D est la variation des ordonnées divisée par celle des abscisses, soit '+b+'/'+a+'.', 'Les pentes de deux droites perpendiculaires ont pour produit −1. La pente cherchée vaut '+fraction(-a,b)+'.'])],
    ['Probabilités', 'Deux cartes, sans remise', '2026 · QCM, exercice VIII', (a,b) =>
      q('Un paquet contient '+a+' cartes noires et '+b+' cartes rouges. On en tire deux successivement sans remise.',
        'N = '+(a+b)+' cartes', 'Quelle est la probabilité de tirer deux cartes noires ?', fraction(a*(a-1),(a+b)*(a+b-1)),
        ['La probabilité que la première soit noire vaut '+a+'/'+(a+b)+'.', 'Il reste alors '+(a-1)+' noires sur '+(a+b-1)+' cartes. Le produit des deux probabilités vaut '+fraction(a*(a-1),(a+b)*(a+b-1))+'.'])],
    ['Fonctions', 'Le sens de la courbe', '2022 · QCM, convexité', (a,b) =>
      q('On étudie la convexité d’une fonction polynomiale.', 'f(x) = x³ − '+(3*a)+'x² + '+b+'x',
        'À quelle abscisse la courbe change-t-elle de convexité ?', a,
        ['La dérivée seconde vaut f″(x) = 6x − '+(6*a)+'.', 'Elle change de signe en x = '+a+'. C’est l’abscisse du point d’inflexion.'])]
  ];
  // A dated selection keeps the original numerical data and adapts one question to mobile.
  const archives = [
    ['Géométrie','Deux vecteurs, un angle','2021 · I-2, p. 2',
      q('Les trois sommets d’un triangle sont donnés dans un repère orthonormé.',
        'A(6 ; 0)   B(4 ; 8)   C(−4 ; 0)', 'Combien vaut le produit scalaire BA · BC ?',48,
        ['En soustrayant les coordonnées de B, on trouve BA = (2 ; −8) et BC = (−8 ; −8).','Le produit scalaire vaut 2 × (−8) + (−8) × (−8) = −16 + 64 = 48.'])],
    ['Probabilités','Le dé était-il truqué ?','2025 · Spécialité III-3, p. 5',
      q('Un quart des dés sont truqués. Ils donnent un six avec une probabilité de ½. Les autres dés sont équilibrés. On choisit un dé au hasard et on obtient un six.',
        'T = « le dé est truqué »', 'Sachant que le six est sorti, quelle est la probabilité de T ?', '1/2',
        ['Un six vient d’un dé truqué avec une probabilité conjointe de ¼ × ½ = ⅛. Pour un dé équilibré, elle vaut ¾ × ⅙ = ⅛.',
         'La probabilité totale d’un six vaut ¼. La probabilité conditionnelle cherchée est (⅛)/(¼) = ½.'])],
    ['Fonctions','Une tangente horizontale','2022 · III-5, p. 5',
      q('On considère la courbe de la fonction suivante sur ℝ.', 'f(x) = −(1 + x²)e⁻ˣ','À quelle abscisse la dérivée s’annule-t-elle ?',1,
        ['La règle du produit donne f′(x) = (1 + x² − 2x)e⁻ˣ = (x − 1)²e⁻ˣ.',
         'L’exponentielle est strictement positive. Le produit s’annule uniquement pour x = 1.'])],
    ['Suites','La deuxième itération','2024 · Spécialité I-1-a, p. 4',
      q('Une suite est définie par récurrence à partir de u₀ = 2.', 'uₙ₊₁ = (3uₙ + 2)/(uₙ + 4)', 'Quelle est la valeur exacte de u₂ ?', '9/8',
        ['La première itération donne u₁ = 8/6 = 4/3.','Puis u₂ = (4 + 2)/(4/3 + 4) = 6/(16/3) = 9/8.'])],
    ['Géométrie','La distance au carré','2026 · Spécialité I, p. 4',
      q('La distance de A à une droite est la plus petite distance AM quand M parcourt la droite.',
        'A(2 ; −1 ; −1)\nM(1 + t ; 2t ; −1 + t)', 'Quelle est la valeur minimale de AM² ?', '11/6',
        ['Le carré de la distance vaut (t − 1)² + (2t + 1)² + t² = 6t² + 2t + 2.',
         'Écris cette expression sous la forme 6(t + 1/6)² + 11/6. Le carré est nul pour t = −1/6. Le minimum est donc 11/6.'])],
    ['Suites','Le premier incrément','2023 · QCM VI-A, p. 3',
      q('La suite commence à v₀ = 0 et vérifie la relation suivante.', 'vₙ₊₁ = vₙ + 1/((n + 1)(n + 2))','Quelle est la valeur de v₁ ?', '1/2',
        ['Le passage de v₀ à v₁ correspond à n = 0.', 'On obtient 0 + 1/(1 × 2) = ½.'])],
    ['Fonctions','La dose initiale','2021 · III-8, p. 5',
      q('Une solution s’écrit sous la forme ci-dessous et vérifie f(0) = 0.','f(t) = exp(−t/2) + C exp(−t)','Quelle valeur faut-il donner à C ?',-1,
        ['Pour t = 0, les deux exponentielles valent 1.', 'La condition initiale impose 0 = 1 + C, soit C = −1.'])],
    ['Probabilités','Les deux événements','2024 · QCM VI-A, p. 3',
      q('Deux événements A et B ont des probabilités 0,6 et 0,4.', 'P(A ∪ B) = 0,8','Combien vaut P(A ∩ B) ?', '1/5',
        ['Additionner P(A) et P(B) compte deux fois leur intersection.', 'P(A ∩ B) = 0,6 + 0,4 − 0,8 = 0,2 = 1/5.'])],
    ['Fonctions','Entre deux asymptotes','2025 · QCM IV-B, p. 3',
      q('On étudie la courbe de f vers la gauche du repère.', 'f(x) = (eˣ − 1)/(eˣ + 1)', 'Quelle est la limite de f quand x tend vers −∞ ?',-1,
        ['En −∞, eˣ tend vers zéro.', 'Le numérateur tend vers −1 et le dénominateur vers 1. Le quotient tend vers −1.'])],
    ['Probabilités','Après un test positif','2026 · Spécialité II-3, p. 5',
      q('Dans un élevage, ¼ des animaux sont malades. Le test est positif pour 9 malades sur 10. La probabilité globale d’un test positif est 3/8.',
        'M = « malade »     T = « positif »','Un animal est positif. Quelle est la probabilité qu’il soit malade ?', '3/5',
        ['P(M ∩ T) = P(M) × P(T | M) = ¼ × 9/10 = 9/40.', 'P(M | T) = (9/40)/(3/8) = 3/5.'])],
    ['Fonctions','Au bout de la courbe','2022 · III-2, p. 5',
      q('Une fonction combine un polynôme et une exponentielle.', 'f(x) = −(1 + x²)e⁻ˣ','Quelle est sa limite en +∞ ?',0,
        ['Décompose f(x) en −e⁻ˣ − x²/eˣ.', 'Le premier terme tend vers 0. Par croissances comparées, x²/eˣ tend aussi vers 0.'])],
    ['Fonctions','La pente à l’origine','2023 · QCM I-B, p. 2',
      q('Une courbe est définie sur tout ℝ par la fonction suivante.', 'f(x) = ln(x² + 1)','Quel est le coefficient directeur de la tangente en x = 0 ?',0,
        ['La dérivée de ln(u) est u′/u. Ici f′(x) = 2x/(x² + 1).', 'En x = 0, on obtient f′(0) = 0. La tangente est horizontale.'])]
  ];
  function sub(n) { return String(n).split('').map(x => '₀₁₂₃₄₅₆₇₈₉'[Number(x)]).join(''); }
  function forDay(day) {
    const elapsed = Core.ordinal(day) - Core.ordinal('2026-11-28');
    const block = Math.floor(elapsed / 32);
    if (Core.mod(elapsed,32) === 0) {
      const [topic,title,source,ex] = archives[Core.mod(block,archives.length)];
      return {topic,title,source,archive:true,...ex};
    }
    const distance = elapsed - block;
    const slot = Core.mod(distance, bank.length);
    const variant = Core.mod(Math.floor(distance / bank.length) + slot * 7, 24);
    const a = 2 + variant % 6, b = 1 + Math.floor(variant / 6);
    const [topic, title, source, make] = bank[slot];
    const ex = make(a,b);
    if (ex.choices) {
      const offset = Core.mod(variant + slot, ex.choices.length);
      ex.choices = ex.choices.slice(offset).concat(ex.choices.slice(0,offset));
    }
    return {topic, title, source, ...ex};
  }
  return { forDay, families: bank.length };
})();
if (typeof module !== 'undefined') module.exports = Exercises;

