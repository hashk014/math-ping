# Math-Ping

Un exercice de maths par jour sur Android, de la seconde au concours Geipi Polytech. Ouvre le défi, pose tes calculs sur le brouillon quadrillé et réponds à ton rythme.

**[Télécharger Math-Ping pour Android](https://hashk014.github.io/math-ping/)** · [APK directe](https://github.com/hashk014/math-ping/releases/latest/download/Math-Ping.apk) · [Versions et empreintes SHA-256](https://github.com/hashk014/math-ping/releases)

<img src="docs/accueil.png" width="230" alt="Le défi du jour en thème clair"> <img src="docs/accueil-nuit.png" width="230" alt="Le même défi en thème sombre"> <img src="docs/statistiques.png" width="230" alt="Calendrier des défis">

## Dans l’application

Au lancement, coche les parcours qui t’intéressent parmi Seconde, Première, Terminale et Préparation concours Geipi Polytech. Chaque parcours contient **384 automatismes corrigés**. Les niveaux Première et Terminale ciblent la spécialité maths de la voie générale. Chaque question disponible dans la sélection a la même chance de sortir. Le défi du jour reste stable après réouverture et le tour se déroule sans doublon. Le calendrier est commun et tu retrouves ta révision libre lorsque tu reviens à une sélection précédente. Modifie tes parcours dans Statistiques. L’application fonctionne hors ligne sur Android 8 ou ultérieur avec un WebView à jour. [Programmes de mathématiques du lycée](https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt)

L’interface et le brouillon suivent le thème clair ou sombre du téléphone. De courtes notes rythment les sélections et les réponses. Tu peux les couper dans **Statistiques → Sons de l’application**. La réussite déclenche une envolée de confettis en papier qui respecte le réglage de réduction des animations.

Le parcours concours inclut également les annales suivantes.

| Session | Questions et sous-questions |
| --- | ---: |
| 2021 | 49 |
| 2022 | 35 |
| 2023 | 57 |
| 2024 | 51 |
| 2025 | 51 |
| 2026 | 51 |
| **Total** | **294** |

Les trois parcours scolaires proposent chacun 16 familles de 24 énoncés numériques. Le parcours concours reprend les 96 automatismes d’origine et ajoute 12 familles de 24 énoncés. Avec les annales, cela donne 678 questions pour ce parcours. Les formules LaTeX utilisent KaTeX et ses polices embarquées.

Les six sujets couvrent le QCM de maths et la spécialité pour les sessions qui les distinguent. Chaque fiche contient une consigne adaptée au téléphone, les données utiles, la référence, la page originale et un corrigé rédigé pour Math-Ping. Chaque corrigé commence par la méthode à réutiliser, la met en pratique avec les données de la question, puis donne la conclusion. Les repères qui introduisent plusieurs sous-questions comptent une fois par sous-question à résoudre. La bibliothèque permet de parcourir les sessions et de consulter leurs corrigés. [Annales et corrigés du concours](https://www.geipi-polytech.org/annales-du-concours-geipi-polytech/)

- **Défi du jour.** Un défi commencé garde son identité et son brouillon, même après minuit. Les jours d’absence ne consomment aucune question. Les questions commencées sont réservées. Quand toutes ont été distribuées, les défis en attente doivent être terminés pour ouvrir le tour suivant. La lecture libre de la bibliothèque laisse le parcours quotidien intact.
- **Correction.** Les fractions, nombres, affirmations vrai/faux et QCM à réponses multiples sont vérifiés automatiquement. Pour une démonstration, on rédige son raisonnement et on le compare au modèle avant d’indiquer le résultat. Les jours avec aide apparaissent séparément dans les statistiques.
- **Révision libre.** Depuis l’accueil, lance une session et enchaîne autant de questions que tu veux. Reviens en arrière pour la reprendre plus tard. Chaque question a son brouillon et son corrigé. Les statistiques de révision sont comptées séparément de la série quotidienne.
- **Brouillon.** Écrire avec un doigt ou un stylet, pincer et déplacer avec deux doigts, ou utiliser les boutons de zoom et le mode déplacement. Toucher le pourcentage ramène à l’origine. Les traits vectoriels sont stockés dans IndexedDB ; la précision locale reste indépendante du niveau de zoom.
- **Notifications.** Activer le ping dans **Statistiques → Rappel quotidien** et choisir son heure. Math-Ping prévoit le ping quotidien et, si le défi reste ouvert, des relances après 1 h et 2 h 30 dans la limite de 22 h. Android peut différer leur livraison. Une validation supprime la notification visible et les relances restantes.
- **Mises à jour Wi-Fi.** À partir de la version 1.4, Math-Ping vérifie les releases sur une connexion Wi-Fi directe avec accès Internet, à l’ouverture, à la reconnexion et périodiquement en arrière-plan (environ toutes les six heures selon Android). Depuis la version 1.6, **Statistiques → Mises à jour → Vérifier maintenant** lance aussi une recherche immédiate et permet d’installer une version prête. Le téléchargement reste lié à ce réseau. La vérification attend si le réseau par défaut est mobile, captif ou passe par un VPN. Une fois la taille, l’empreinte SHA-256, la version, le nom du paquet et sa signature vérifiés, le bouton **Installer** apparaît sur l’accueil. Android demande confirmation et, la première fois, peut demander d’autoriser Math-Ping à installer des applications. Installe la version 1.4 par-dessus une version antérieure pour activer ce mécanisme et conserver ta progression.

Les questions sont regroupées par session dans [la banque](app/src/main/assets/bank). Le [sélecteur du défi](app/src/main/assets/catalog.js) utilise des identifiants stables. Les illustrations de Ping et l’icône du lanceur ont été créées avec le générateur d’images.

## Compiler

Utiliser JDK 17, Android SDK Platform 35 et les Build Tools 34.0.0. Android Studio peut ouvrir le projet à la racine. Pour la ligne de commande, renseigner `ANDROID_HOME` ou `sdk.dir` dans `local.properties`.

```sh
./gradlew assembleDebug
node --test tests/*.test.cjs
./gradlew connectedDebugAndroidTest
```

Sous Windows, utiliser `gradlew.bat`. L’APK de développement est générée dans `app/build/outputs/apk/debug/`. La dernière commande nécessite un appareil ou un émulateur.

## Publier une version

Pousser un tag au format `vMAJEUR.MINEUR.CORRECTIF`, par exemple `v1.0.1`, ou publier une release GitHub portant ce tag. [GitHub Actions](.github/workflows/android.yml) exécute les tests, vérifie le parcours quotidien sur un émulateur Android 15, compile l’APK de production, vérifie sa signature et joint `Math-Ping.apk`, `SHA256SUMS.txt` et le manifeste de mise à jour `update.json` à la release. Le nom du tag détermine la version Android. Les pushes sur `main` et les pull requests compilent l’APK de développement.

Le dépôt utilise deux secrets Actions pour signer chaque mise à jour avec la même clé.

| Secret | Contenu |
| --- | --- |
| `MATHPING_KEYSTORE` | Trousseau PKCS#12 encodé en base64, alias `mathping` |
| `MATHPING_PASSWORD` | Mot de passe du trousseau et de la clé |

La police Bricolage Grotesque est distribuée avec sa [licence SIL Open Font License](app/src/main/assets/fonts/OFL.txt).

