# Math-Ping

Un exercice de maths par jour pour préparer Geipi Polytech sur Android. Ouvre le défi, pose tes calculs sur le brouillon quadrillé et réponds à ton rythme.

**[Télécharger l’APK Android](https://github.com/hashk014/math-ping/releases/latest/download/Math-Ping.apk)** · [Versions et empreintes SHA-256](https://github.com/hashk014/math-ping/releases)

<img src="docs/accueil.png" width="255" alt="Le défi du jour et le suivi de la semaine"> <img src="docs/statistiques.png" width="255" alt="Calendrier des défis résolus seul ou avec le corrigé">

## Dans l’application

- Une question par date locale, accessible hors ligne, sans calculatrice et sans limite de temps.
- Un défi commencé peut être repris après minuit. Le terminer valide sa date d’origine, et le nouveau défi du jour reste disponible.
- Un brouillon au doigt ou au stylet avec deux encres, une gomme et l’annulation du dernier tracé. Les tracés et la réponse en cours sont enregistrés sur le téléphone.
- Des réponses numériques, des fractions et des questions à choix. Après une erreur, on peut recommencer ou ouvrir le corrigé détaillé.
- Un calendrier consultable, la série actuelle, le record et les défis résolus seul. Une journée terminée avec le corrigé entretient la série et apparaît dans une couleur distincte.
- Un rappel Android facultatif, réglable depuis **Rappels**. Il se déclenche autour de l’heure choisie si le défi reste à faire. Android peut différer la notification pour économiser la batterie.

L’application fonctionne à partir d’Android 8 avec Android System WebView à jour. Les données sont locales à l’installation. L’APK ne demande aucune permission Internet.

## Les exercices

Le parcours alterne calcul, fonctions, suites, géométrie et probabilités. Les 24 familles paramétrées reprennent des méthodes travaillées dans les sujets de 2021 à 2026. Douze questions adaptées directement des annales conservent leurs données numériques et indiquent leur référence. Les corrigés sont rédigés pour Math-Ping. Il s’agit d’une application indépendante.

Le calendrier, la banque et les corrections se trouvent dans [exercises.js](app/src/main/assets/exercises.js). La sélection dépend de la date du téléphone et reste la même après redémarrage. Un jour terminé dans le calendrier permet de relire l’exercice et son corrigé.

## Compiler

Utiliser JDK 17, Android SDK Platform 35 et les Build Tools 34.0.0. Android Studio peut ouvrir le projet à la racine. Pour la ligne de commande, renseigner `ANDROID_HOME` ou `sdk.dir` dans `local.properties`.

```sh
./gradlew assembleDebug
node --test tests/calendar.test.cjs
./gradlew connectedDebugAndroidTest
```

Sous Windows, utiliser `gradlew.bat`. L’APK de développement est générée dans `app/build/outputs/apk/debug/`. La dernière commande nécessite un appareil ou un émulateur.

## Publier une version

Pousser un tag au format `vMAJEUR.MINEUR.CORRECTIF`, par exemple `v1.0.1`, ou publier une release GitHub portant ce tag. [GitHub Actions](.github/workflows/android.yml) exécute les tests, vérifie le parcours quotidien sur un émulateur Android 15, compile l’APK de production, vérifie sa signature et joint `Math-Ping.apk` et `SHA256SUMS.txt` à la release. Le nom du tag détermine la version Android. Les pushes sur `main` et les pull requests compilent l’APK de développement.

Le dépôt utilise deux secrets Actions pour signer chaque mise à jour avec la même clé.

| Secret | Contenu |
| --- | --- |
| `MATHPING_KEYSTORE` | Trousseau PKCS#12 encodé en base64, alias `mathping` |
| `MATHPING_PASSWORD` | Mot de passe du trousseau et de la clé |

La police Bricolage Grotesque est distribuée avec sa [licence SIL Open Font License](app/src/main/assets/fonts/OFL.txt).

