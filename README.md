# histoire-islam
Histoire sur les prophetes de l'islam

## Série « Les Prophètes » — motion design

Chaque épisode vit dans `episodes/<nn-nom>/` :
- `script.json` : texte de la voix off, découpé par scène (+ `voice_id` ElevenLabs)
- `scenes.js` : les illustrations animées de chaque scène

Générer un épisode (voix ElevenLabs → timeline/sous-titres → ambiance → rendu 1080x1920 → mixage) :

```bash
ELEVENLABS_API_KEY=... bash tools/make.sh episodes/01-yusuf   # FORCE_TTS=1 pour régénérer la voix
```

Règles visuelles : prophète = silhouette en blanc, visage entièrement caché par un voile de lumière blanche
(`prophet: true`, comme les épisodes 1 et 4) ; tous les autres personnages sans visage.
Niveau de détail (engine.js) : `figure()` dessine des personnages détaillés (thobe + manteau ouvert à galon, ceinture,
plis, manches, mains, sandales, keffieh, ombre au sol, respiration, vent `wind`, marche `walk`, poses stand/sit/kneel/
prostrate/lie, gestes `armUp`/`reach`/`dua`, `lantern`, `staff`) ; `camel()` une chamelle articulée.
Décors : couches en parallaxe, brume de profondeur, premier plan flou (`ctx.filter = blur`), roches stratifiées,
façades nabatéennes (voir `episodes/04-salih/scenes.js` : `rock`, `tomb`, `acacia`, `wisps`, `milkyWay`…).
Synchro image/voix : `at(scène, 'mot')` donne l'instant où le mot est prononcé (timeline.json → `scenes[].words`),
pour déclencher gestes et effets pile sur la narration. Pas de grain animé (il faisait « grésiller » l'image).
Audio : voix + ambiance naturelle (vent, eau, feu, grillons), aucune musique. Mixage à gain fixe (-15 LUFS + limiteur) :
pas de normalisation dynamique, qui remontait le souffle de l'ambiance pendant les pauses.

Voix hors ligne (si ElevenLabs est inaccessible) : `tools/tts_local.py` génère la voix avec Kokoro v1.0
(voix `local_voice`, vitesse `local_speed` dans script.json) et les mêmes fichiers d'alignement ;
`make.sh` l'utilise automatiquement en secours. Modèles à placer dans `~/tts` (voir l'en-tête du script).

Voix enregistrée / générée ailleurs (un seul fichier, script lu dans l'ordre) :
**Voix fournie (recommandé)** : `python3 tools/align_ctc.py episodes/<ep> episodes/<ep>/voix_off.mp3` reconnaît la voix
(modèle CTC NeMo multilingue, ONNX, voir l'en-tête du script), cale chaque mot du script sur la voix, accroche chaque
pause à la ponctuation, découpe une piste par scène et affiche les mots prononcés différemment. Puis `"voice": "user"`
dans script.json et `make.sh`.
Ancienne méthode : `python3 tools/align_voice.py episodes/<ep> voix.mp3 <dossier_audio_de_référence>` aligne la voix mot à mot
(DTW contre une voix de synthèse du même texte + calage sur les vraies pauses), la découpe par scène et écrit
`audio/NN_id.mp3/.json`. Mettre `"voice": "user"` dans script.json, puis lancer `make.sh`.

## Modèle de construction : `episodes/29-kahf/` (demande d'Ange du 28/11/2026 — la vidéo la plus vue du compte)
- Accroche = le fait le plus incroyable, tiré du Coran, concret ou chiffré, en une phrase coupée par « … » (« Ils se sont endormis dans une caverne… et réveillés 309 ans plus tard »).
- Promesse = un détail concret (objet, geste, mot) annoncé tôt et payé dans une scène dédiée (la pièce de monnaie au marché).
- Histoire connue, héros auquel on s'identifie, ordre chronologique, peu de lieux : un décor central revisité, un motif visuel récurrent, un repère qui avance (compteur 0 → 309).
- Beaucoup de paroles du Coran entre « » avec la calligraphie ; une question au spectateur avant la leçon (« Combien étaient-ils ? 3, 5, 7 ? ») ; leçon courte qui lui parle directement ; puis l'appel à commenter.

## Épisode de référence : `episodes/06-hud/` (validé par Ange le 12/11/2026)
Tout nouvel épisode prend 06-hud comme modèle : niveau de détail des décors et des personnages, mise en scène,
synchro au mot, mixage et ambiance. Lire son `scenes.js`, son `script.json` et son `SCRIPT_VOIX_OFF.md` avant d'écrire.

## Règles d'Ange (12/11/2026) — à respecter pour chaque nouvel épisode
- **Pas de voix off générée** (ni ElevenLabs, ni Piper/Kokoro) : `"voice": "user"` sans audio, le minutage des mots est estimé
  (sous-titres et `at()` restent calés) et la vidéo sort avec l'ambiance seule. Ange envoie ensuite SA voix, calée avec
  `tools/align_ctc.py` (modèle ASR dans `~/asr`), puis `make.sh` : images, gestes et sous-titres se recalent sur elle.
- **Aucun grésillement** : ambiance = vent grave (`wind`, ≤ 0,4 hors tempête) + tonnerre lointain éventuel, `ambience_gain` ~0,6.
  Pas de `rain`, `fire`, `crickets`, `hammer`, `room` (textures de bruit qui grésillent). Sans voix, make.sh garde l'ambiance à -30 LUFS.
- **Personnages plus dessinés** : figure() pose un contour encré et met les visages dans l'ombre du keffieh (rien ne se lit).
- **Zéro erreur de montage** : rien ne flotte (pieds et bases de bâtiments sur la ligne de sol calculée, `ridgeY`, ou une bande de sol
  dessinée par-dessus la base), cycle de pas piloté par la distance parcourue (`stepOf(dist, h)`, `camelT(dist, s)` dans
  `episodes/06-hud/scenes.js`), pas de modulo qui fait sauter un personnage à l'écran, pas d'apparition en fondu au milieu
  d'une scène (on entre par le bord), demi-tours progressifs (`turnDir`), travailleurs/objets posés sur ce qui les porte.

## Règles d'Ange (14/11/2026) — qualité, rythme, longueur : PRIORITAIRES sur tout le reste
- **Prendre son temps, raconter clairement** : les épisodes 9-10 faisaient « rushés ». L'histoire est racontée dans l'ordre, avec les
  liaisons (qui, où, pourquoi, ce qui se passe ensuite), une idée par phrase, sans sauter d'étape. Plus de détails vrais et sourcés
  (Coran d'abord, puis tafsir reconnus, signalés comme tels), moins de formules choc enchaînées.
- **Longueur du script : 1 800 à 2 000 caractères MAXIMUM** (espaces compris) pour tout le texte de la voix off — c'est la limite du
  générateur de voix d'Ange (copier-coller). Toujours compter (`len()` du texte intégral) et l'indiquer dans SCRIPT_VOIX_OFF.md.
- **Respiration** : `"tail": 0.9` dans script.json (silence après chaque scène, au lieu de 0,45 s), et `"hold": 1.5`-`2.5` sur les scènes
  fortes (pic émotionnel, miracle, leçon) pour laisser l'image vivre. Viser ~2 min 15 - 2 min 40 de vidéo avec la voix d'Ange.
- **Zéro défaut d'image** (vérifier chaque scène sur une planche d'images AVANT le rendu, puis sur la vidéo finale) :
  personne ne vole, les pieds touchent toujours le sol (y = ligne de sol calculée : `ridgeY`, bord du rocher, plancher), pas de pied qui
  décolle pendant une marche (cycle `stepOf(distance, h)`), pas de glissement ; pas de figure posée sur une pente sans que la pente soit
  sous ses pieds ; décors qui s'emboîtent (aucun trou, aucune bande vide entre deux couches, aucun bord de dessin visible quand la caméra
  bouge ou zoome : dessiner les couches plus larges que le cadre) ; rien de coupé bizarrement par le cadre ; objets posés sur ce qui les
  porte ; aucune forme ratée (si un dessin ne se lit pas du premier coup, on le refait ou on le retire) ; pas de chute ou de rotation
  qui fait traverser le sol.

## Viralité (demande d'Ange du 12/11/2026) — outils ajoutés avec l'épisode 7 (`episodes/07-musa/`)
- **Accroche immédiate** : `"lead_first": 0.3` dans script.json (la 1re phrase tombe dès 0,3 s) et `window.NO_INTRO_FADE = true`
  dans scenes.js (pas de fondu au noir : la 1re image est là dès la 1re frame). Titre de série + « Épisode N » petits dès la 1re seconde.
- **Mots-clés plus gros** dans les sous-titres : `"keywords": [...]` dans script.json (dorés, plus grands, petit « pop » à l'énonciation).
- **Boucle** : la scène `cta` + `outro` reprennent l'image de l'accroche (`heroShot(c, T)` avec un temps continu) : la dernière image = la première.
  `"outro": 3.0` règle la durée de l'écran final.
- **Couverture TikTok** : `SCENES.cover` dans scenes.js, puis `node tools/cover.js episodes/<ep>` → `cover.png` (1080x1920).
- `figure({..., veilGlow: 0.3})` atténue le halo du voile de lumière sur les très grands plans (évite l'éblouissement).
- `"est_cps": 15.5` : minutage estimé au rythme réel de la voix d'Ange (Hud : ~15-16 caractères/s).
- **Fond musical halal** (demande d'Ange du 13/11/2026) : `tools/music_voices.py` synthétise un chœur fredonné (« mmm/ouh »),
  **voix uniquement, sans instrument ni percussion**, accords lents en ré mineur. Intensité par scène : `"music_level"` ; activé par
  `"music": {"file": "music.wav", "gain": 0.5}` dans script.json. make.sh le génère et le mixe sous la voix avec ducking (sidechain).

## Épisode 8 (`episodes/08-sulayman/`) — nouveaux éléments réutilisables
- `ant()` (fourmi détaillée, marche tripode, se dresse avec `rear`), `antHill()`, `soundRings()`, `hoopoe()` (huppe perchée / en vol, crête `crest`),
  `perchBird()` + `BIRDS` (espèces variées), `throne()`, `scroll()` (lettre scellée qui se déroule, Basmala), `hall()` (salle du trône),
  `city()` / `cedar()` / `towerHouse()` (maisons-tours du Yémen), `crystalFloor()` + `reflect()` (sol de cristal sur l'eau), `blink()` (clin d'œil plein écran),
  `blurLayer()` (flou de profondeur appliqué à toute une couche, mise au point qui bascule), `topShade()` (lisibilité des légendes arabes).
- Les djinns sont nommés dans le texte mais jamais dessinés.

## Épisode 9 (`episodes/09-dawud/`) — nouveaux éléments réutilisables
- `giant()` (Jalout : guerrier géant en armure à écailles, casque à cimier, bouclier rond, lance ; la tête reste dans l'ombre du casque ; `fall` 0→1 le fait tomber en arrière autour de ses pieds),
  `slingFx()` (fronde qui tournoie, `spin`, `tilt`, ou pend après le tir avec `released`), `stoneFx()` (pierre en vol + traînée), `impact()`,
  `crown()` (couronne de Talout), `sheep()`, `plain()` (plaine d'herbes sèches), `echoRidge()` + `lightRings()` (montagnes qui « répondent » : impulsions de lumière
  le long des crêtes), `circleBirds()`, `anvil()`, `mail()` (cotte de mailles qui se forme anneau par anneau), `reeds()`, `lightning()`, `enemyRanks()` / `hostRanks()`.
- La chute de Jalout est montrée sans violence : une pierre, un éclair de lumière, une chute dans la poussière. Fronde et pierre sont annoncées « selon les exégètes ».

## Épisode 10 (`episodes/10-ayyub/`) — nouveaux éléments réutilisables
- `tree()` (arbre à branches récursives : `leaf` 0 = mort et nu, 1 = en feuilles, `bloom`, `lastLeaves`), `house()` (maison en briques crues, poutres, porte, fenêtre éclairée `lamp`, `ruin` effondre un angle),
  `fence()` (enclos, `broken`), `dryGround()` (terre craquelée, `glow` + `wet` : lumière / eau qui monte par les fissures), `spring()` (source qui jaillit : jet, gouttes, bassin, rides),
  `oilLamp()` (lampe à huile qui s'éteint avec fumée), `bowl()`, `wheatD()` / `field()` (blé qui sèche en continu), `valley()` (vallée verte → sèche, `dry` 0→1), `herd()`, `camels()`,
  `shelter()` (abri de toile), `oven()` (four à pain), `stomp()` (gros plan : pied en sandale + ourlet blanc qui frappe le sol), `moonArc()` (les années qui passent), `ridgeW()` / `hazeW()` (couches lointaines très larges pour les grands panoramiques).
- Piège corrigé : les fondus enchaînés dessinent une scène à t légèrement négatif → `(t * k) % 1` devient négatif (rayon d'ellipse négatif = crash du rendu). Les fonctions à phase (`spring`, `lightRings`, `sparkle`, `oilLamp`) décalent `t += 100`.

## Épisode 13 (`episodes/13-issa/`) — nouveaux éléments réutilisables
- `issaHero()` (place du village au crépuscule : foule disposée en arc `CROWD`, berceau, Maryam ; `speak`, `recoil`, `accuse`, `point`, `hush`), `village()` (collines, maisons en terrasse, oliviers, dallage),
  `babyLight()` (lumière du bébé qui parle : halo, rayons, anneaux), `brook()` (ruisseau qui arrive par la gauche, `k` 0→1), `fallingDates()` (dattes qui tombent avec gravité et rebond),
  `hangingCurtain()` (le voile tendu entre deux poteaux, Maryam 17), `bier()` (brancard et linceul, lumière), `flowLine()` / `healGlow()` (guérisons), `eastPlace()`, `heavens()`, `oliveGrove()`, `palmGround()`.
- `datePalm()` porte désormais de vrais régimes de petites dattes (plus de « boules orange »). `village()` passe `t + 100` aux maisons : `smoke()` plantait à t négatif (fondus, outro).
- L'ange Jibril n'est jamais dessiné : une colonne de lumière et la mention « l'ange n'est jamais représenté ».

## Épisode 16 (`episodes/16-yaqub/`) — nouveaux éléments réutilisables
- `qamis()` (la chemise de Yusuf : tunique à manches, plis, encolure brodée ; `stain` = faux sang sobre, `glow` = chemise de la bonne nouvelle, `flut` = flotte au vent),
  `blindFx(c, k)` (la cécité montrée par l'image elle-même : flou, désaturation, voile blanc — jamais sur un visage), `whiteOut()`, `scentRibbon()` (l'odeur portée par le vent :
  rubans de lumière chaude le long d'un chemin), `wolfSil()` (loup en silhouette lointaine), `dreamBodies()` (onze étoiles, soleil et lune qui s'inclinent),
  `canaanLand()` (collines de Canaan : chaînes lointaines, terrasses d'oliviers, pâturage ; `night`, `dry`), `camp()` (maison, tente, enclos, moutons), `egyptHall()`, `egyptRoad()`, `desertWide()`.
- Boucle : l'outro blanchit l'image puis repart sur la première image (pâle) de l'accroche.

## Épisode 17 (`episodes/17-lut/`) — nouveaux éléments réutilisables
- `valleyLand()` (vallée de la mer Morte : plateau de Moab, mer turquoise laiteuse, croûtes de sel, champs et palmeraies ; `night`, `ash` = lieux désolés aujourd'hui, `mid` pour poser une cité),
  `sodomCity()` (cité sur un tell : maisons étagées, tour, rempart crénelé à tours et porte ; `lamp`, `only` = une seule maison éclairée, `gateLit`), `earthSlab()` + `overturn()` (la cité arrachée avec
  sa motte de terre, soulevée, retournée puis engloutie : « Nous la renversâmes de fond en comble »), `stoneRain()` (pierres d'argile incandescentes), `bigDust()`, `cracks()`, `emberGlow()`.
- `streetSet()` / `lutHouse()` (rue de nuit en perspective, porte qui s'ouvre sur la lumière `open`, lumière qui filtre `leak`), `drawMob()` (foule aux torches qui descend la rue, pas pilotés
  par la distance, `recoil` = aveuglée qui recule en se protégeant), `heldTorch()`, `guests()` (les anges jamais dessinés : trois colonnes de lumière), `roofTop()`, `squareSet()`.

## Épisode 18 (`episodes/18-yahya/`) — nouveaux éléments réutilisables
- `yahHero()` (cour du Temple de Jérusalem remplie : foule assise en rangs en perspective `SEATED` avec allée centrale, rangs proches floutés, gens assis sur le haut du mur `wallCrowd()`,
  Yahya sur les marches dans la lumière de la porte), `streamIn()` (la foule qui entre par les deux bords, pas pilotés par la distance), `fiveDots()` (compteur des cinq paroles, 1 à 5),
  `village18()` (= `village()` + ciel et soleil : `village()` seul ne dessine pas de ciel → bande noire en haut), `rehal()` (lutrin en X avec livre ouvert), `muskPouch()` (bourse de musc + `scentRibbon()`),
  `rope()` / `ropeCoil()` / `farHand()` (prisonnier mené à la corde, corde qui tombe), `fortress()` (forteresse : remparts en pierre de taille, deux tours, portes qui se ferment `close`), `runnerSet()` (plaine au couchant qui défile, `px` = distance).
- Le Prophète Muhammad ﷺ est seulement nommé (texte), jamais montré. La peur de Yahya (« que la terre m'engloutisse ») est une vision sombre (fissures, désaturation), pas un événement.
- Arabe en très gros corps : éviter l'alif suscrit (ٰ) et les voyelles dans les titres géants (Amiri les décroche) → `'يحيى'` sans voyelles.

## Épisode 20 (`episodes/20-ishaq/`) — nouveaux éléments réutilisables
- `ishHero()` (le campement d'Ibrahim au crépuscule : tente, Sara à l'entrée, plat du veau rôti, les trois hôtes en lumière, Ibrahim ; `gk` intensité des lumières, `rings`, `gold`
  = pluie de lumière de la miséricorde, `sUp`/`sReach`/`iReach` gestes), `campSet()` (plan large du campement : `land` = options de `canaanLand()`, `night`, `lamp`, `fire`, `leaf`/`bloom` de l'arbre),
  `ibrTent()` (tente en poil de chèvre `bedTent()` + tapis `rug()`, coussins `cushion()`, jarres `jar()`, feu), `feastTray()` (grand plateau de cuivre, riz, veau rôti, herbes, dattes, vapeur `steam`),
  `liveCalf()` (veau vivant, robe brune et blanche), `guestLight()` / `guests3()` (les anges jamais dessinés : colonnes de lumière douce, flaque de lumière au sol, poussières qui montent),
  `oldTree()` (l'arbre nu qui reverdit et fleurit), `plaque()` (cartouche doré d'un nom, pour une lignée).

## Épisode 21 (`episodes/21-ilyas/`) — nouveaux éléments réutilisables
- `lebanon()` (la chaîne du Liban enneigée au-dessus de la Beqaa : `snowRange()` = sommets avec neige dans les ravines et faces à l'ombre, crête de cèdres, champs en perspective
  `fieldsBeqaa()` ; `sky` parmi `SKY21` dusk/day/gold/dawn/night/storm, `storm`, `night`, `city` = fonction de dessin posée sur la crête, `px` parallaxe), `cityIdol()` (= `sodomCity()` + l'idole sur la tour, feu et fumée).
- `baal()` (l'idole : statue de bronze qui marche, masse levée, lance fourchue, haute couronne à cornes ; tête lisse sans aucun trait ; `fire` = lumière des braseros, `dim` = orage),
  `pedestal21()`, `brazier()` (trépied, flammes, fumée ; `k` 0 = braises), `portico()` / `courtBack()` (la cour du temple : colonnade, dallage, idole, braseros), `iHero()` (le plan héros : foule
  prosternée `PROS` + `crowdFig()` avec modes `bow` 0→1 (se courbent, s'agenouillent, se prosternent), `raise`, `turn`/`point` (se retournent et accusent), `leave` (s'en vont, pas pilotés par la distance)).
- `carving()` + `roughIdol()` + `malletPose()` + `chips()` (atelier : statue à moitié taillée, mains au ciseau et au maillet, coups calés sur des mots), `callRings()` (l'appel qui part et ne revient pas),
  `recite()` + `risingVerse()` (lutrin, Livre ouvert, lecteur assis ; le verset qui monte en lignes d'or), `nightCities()` / `skyline()` (le monde aujourd'hui la nuit : dômes, minarets, fenêtres), `spur()` / `spurY()` (éperon rocheux en hauteur).
- La fin du peuple d'Ilyas n'est pas détaillée par le Coran : rien n'est inventé à l'image (orage, braseros qui s'éteignent, lumière sur les croyants).

## Épisode 23 (`episodes/23-dhulkifl/`) — nouveaux éléments réutilisables
- `dkDoor()` (rue à midi : grand mur de pisé enduit, porte en planches `plankDoor()` avec clous et heurtoir, petite fenêtre haute, vigne, jarres, maisons qui fuient ; `open`, `shake`, `knockT`/`rings` = coups frappés, `old` = le vieillard, `extra` = figures posées devant la porte),
  `plankDoor()` (porte à planches dans un arc, `bar` = barre de bois en travers vue de l'intérieur, `barGlow`, `open` = le battant s'ouvre sur la lumière), `knocks()` / `knockK()` / `knockRings()` (coups calés sur des mots : pulsation du bras, ondes autour de la porte),
  `dkRoom()` + `dkRoomFg()` (la pièce : murs enduits, poutres et nattes de roseau, soubassement peint, niche à lampe, fenêtre haute avec rai de soleil et poussières `shaft`, porte barrée, natte, coussins ; `night`, `winShadow`), `twoShot()` (face-à-face dans la pièce, ombre qui grandit sur le mur),
  `oldMan()` (vieillard courbé au bâton, frappe avec `knock`), `castShadow()` (ombre portée d'une figure sur un mur : cisaillée, étirée, floutée), `ysHero()` (assemblée devant le lieu de prière : un homme assis dans la foule se lève dans la lumière, `rise`, `lit`, `dim`),
  `threeVows()` (trois médaillons : jeûner le jour, prier la nuit, jamais en colère ; `done` = cochés), `dayTag()` (JOUR 1/2/3), `courtSet()` + `awning()` (l'audience à la porte de la ville : estrade, tapis, auvent rayé, file de plaignants, `empty` = la place vide), `nightTown()` + `darkSmoke()` (rue de nuit où glisse une obscurité froide).
- Les démons ne sont jamais dessinés (obscurité seulement) ; Iblis n'apparaît que sous la forme du vieillard sans visage décrite par le récit (Mujahid, cité par Ibn Kathir), signalé à l'écran.

## Épisode 25 (`episodes/25-muhammad/`) — le Prophète Muhammad ﷺ, la première révélation
- **Le Prophète ﷺ n'est jamais représenté, même en silhouette** : point de vue (on est dans la grotte), lieux, lumière, objets (outre, provisions, natte, manteau, lampe) et calligraphie.
  L'ange Jibril = lumière seulement ; Khadija et Waraqa ne sont pas dessinés (leur maison, leur pièce). Dans Lora, le glyphe ﷺ ne s'affiche pas : l'écrire seulement en Amiri (`arabic()`), sinon « paix et bénédictions sur lui ».
- Nouveaux éléments : `hiraView()` (l'intérieur de la grotte de Hira, ouverture irrégulière sur la vallée de La Mecque la nuit, `light` = lumière de la révélation, `shake`, `spin` = étoiles qui tournent),
  `noorMount()` (Jabal an-Nour au-dessus de La Mecque : `cave`, `beam`, `path`, `spin`), `meccaSet()` (La Mecque vers 610 : Kaaba `kaaba()`, idoles `idol25()` avec `idols` = surbrillance, tawaf avec pas pilotés par la distance, marché, `night`, `door`, `dark`),
  `mantle()` (« couvrez-moi » : manteau rayé qui recouvre l'image), `fourVirtues()`, `scrollRoom()` (pièce aux rouleaux, livre ouvert, lampe), `desertNight()` (traces de chameaux vers le nord, `dawn`, `palms`),
  `hijraMap()` (carte La Mecque → Médine qui se trace), `bookLight()`, `qalamWrite()` (calame sans main qui écrit en or), `threeDots()`, `vignette25()` (étreinte), `beat()` (battement de cœur).

## Épisode 26 (`episodes/26-uzayr/`) — 'Uzayr, l'homme mort cent ans (Al-Baqara 259)
- Les 25 prophètes nommés dans le Coran ont tous un épisode (01 à 25) : l'épisode 26 traite de 'Uzayr, nommé dans At-Tawba 30, identifié par la plupart
  des exégètes à l'homme d'Al-Baqara 259 (sa qualité de prophète est discutée : signalé « pour beaucoup de savants »).
- Nouveaux éléments : `donkey()` (âne gris détaillé : longues oreilles, crinière droite, croix sur les épaules, museau clair ; `walk` piloté par `donkeyStep(dist, s)`,
  `lie` couché, `head` broute, `blanket`, `halter`, `earFlick`/`swish` ; `halterOf()` pour la longe), `donkeyBones()` + `BONES26` (squelette propre et blanc qui se
  rassemble : `k` 0 = os épars au sol → 1 = squelette debout ; puis `donkey({alpha})` pour la chair), `figBasket()` / `fig26()` (panier de figues, `fresh`, `dust`), `jug26()`,
  `ruinTown()` (Jérusalem en ruines vue de loin) + `townK()` (ruines → ville rebâtie en fondu), `brokenWall()` / `brokenTop()` (mur cassé en gradins), `rubble()`,
  `judea()` (paysage complet : ciel, chaînes, colline de la ville, terrasses d'oliviers ; `skyFn`, `walkers`, `cityFx`), `slope()` + `gY()` (pente proche où tout est posé),
  `daySky()` + `lapse()` (accéléré : jours/nuits, saisons de l'arbre, compteur `yearCount()`), `ruinNear()` (brèche dans le rempart), `fallSet()` (destruction, sans violence), `uzHero()`.

## Épisode 27 (`episodes/27-khidr/`) — Al-Khidr et Moussa (Al-Kahf 60-82, Bukhari 122)
- Après les 25 prophètes nommés et 'Uzayr : Al-Khidr (nommé dans Bukhari, prophète pour beaucoup de savants, signalé comme tel). Moussa, Al-Khidr et Youcha' sont
  des silhouettes blanches au voile de lumière (galon vert pour Al-Khidr) ; la mort du garçon n'est pas montrée (une lampe qui s'éteint).
- Nouveaux éléments : `seaSet27()` (pleine mer : côtes lointaines, houle en perspective, scintillement sous le soleil, voiles au large), `seaFront27()` (eau devant une coque :
  cache la quille, écume, reflet), `boat27()` (bateau à voile latine : bordages à clin qui suivent la tonture, membrures, rames de gouverne, jarres ; `hole` = planche arrachée
  aux bords éclatés, `patch` = rapiécé, `crew(c, deck27)` = personnages sur le pont, pieds cachés par le bordé, `sparrow` = l'oiseau de Bukhari sur l'étrave), `plank27()`,
  `khHero()` (plan héros : le bateau, Al-Khidr tient la planche, Moussa lève la main), `twoSeas()` (le confluent des deux mers : deux eaux de couleurs différentes, couture d'écume),
  `shore27()` + `sandY27()` (plage, grand rocher, coquillages, algues), `greenPatch()` (l'herbe qui verdit sous Al-Khidr, Bukhari 3402), `basket27()`, `fish27()`, `tunnel27()`
  (le chemin du poisson « comme un tunnel »), `splash27()`, `sermonSet()`, `meetSet()` (`trio` = les trois marchent), `leanWall()` (mur penché par cisaillement, la base reste au sol),
  `villageSet()` (`cut` = coupe du sol sur le trésor `chest27()`), `playSet()`, `lampSet()`, `harbourSet()` (soldats du roi qui saisissent les bateaux), `parentsSet()`, `sailAway()`, `fgShore()`.

## Épisode 28 (`episodes/28-yasin/`) — les messagers de Yâ-Sîn et Habib, l'homme qui arriva en courant (Yâ-Sîn 13-29)
- Après les 25 prophètes nommés, 'Uzayr et Al-Khidr : les trois messagers envoyés à « la cité » (Antioche selon beaucoup d'exégètes, signalé « Allah sait mieux »).
  Les messagers = silhouettes blanches au voile de lumière ; Habib (nom donné par les exégètes, menuisier selon Ibn Ishaq) est un croyant ordinaire, sans visage.
  Sa mort n'est pas montrée (lumière blanche, puis son herminette sur les dalles) ; le Paradis n'est qu'évoqué (jardin de lumière) ; le Cri = une onde et toutes les lampes qui s'éteignent.
- Nouveaux éléments : `silpius()` (le mont Silpius : rempart à tours qui suit la crête, citadelle, maisons étagées avec lampes `lamp`, `dark`), `orontes()` (fleuve dans la plaine),
  `antioch()` (paysage complet + sol proche `slope()`/`gY` pour les marcheurs `walkers`), `square28()` (place à colonnade, auvent, jarres), `crowd28()` (foule en perspective `CR28` :
  `anger`, `stones` = pierres en main, `laugh`, `close` = la foule se resserre en gardant ses distances avec Habib), `hero28()` (plan héros : colonne de lumière + vignette sur Habib),
  `runnerAt()` (course dans la rue en perspective, pas pilotés par la distance intégrée), `garden28()` (jardin de lumière), `adze()` (herminette), `cryWave()`, `cityAt()` (`out` = lampes éteintes).
- Piège : `sparkle()` près d'une tête dessine des points blancs qui ressemblent à des yeux → toujours le placer bien au-dessus des personnages.

## Épisode 29 (`episodes/29-kahf/`) — Les gens de la Caverne (Al-Kahf 9-26) · série « Histoires du Coran »
- Début de la série « Histoires du Coran » (une histoire différente à chaque épisode) : `seriesTag29()` affiche « HISTOIRES DU CORAN · ÉPISODE N », `ctaText29()` = « Quelle histoire du Coran veux-tu pour le prochain épisode ? ».
- Les jeunes gens sont des croyants ordinaires (sans visage, pas de voile de lumière) ; Éphèse / Daqyanus / la pièce reconnue au marché = « selon les exégètes / les récits ». Leur nombre n'est jamais tranché à l'image (les dormeurs du fond restent dans l'ombre ; scène 3 ? 5 ? 7 ? puis « Mon Seigneur connaît mieux leur nombre »).
- Nouveaux éléments : `dog29()` (lévrier couleur sable : `pose` stand / `walk` (trot, phase pilotée par `dogStep(dist, s)`, pattes posées au sol automatiquement) / `lie` = pattes avant étendues (Al-Kahf 18), `head` 0 = tête sur les pattes, 1 = aux aguets),
  `sleeper29()` (dormeur sur le côté sur une natte : tête dans le keffieh, bras sous la joue, genoux pliés, respiration ; `dir` = tourné à droite / à gauche), `cave29()` (la caverne vue de l'intérieur : bouche irrégulière `MOUTH29` / `mouthPath29()`,
  paroi en anneaux, sol en perspective `caveFloorY`, dormeurs `SLP29`, chien sur le seuil, `sunPatch` = la tache de soleil qui passe sur la paroi droite au lever / gauche au coucher sans les toucher, `awake` = assis, `turned`, `mercy` = lumière douce, `ph` = ciel en accéléré),
  `outside29()` / `sky29()` (ciel fixe ou cycle jour-nuit), `massif29()` + `mtY29()` (montagne à plusieurs sommets, éperons ombrés, strates, corniche sous la grotte), `mount29()` (la montagne et la grotte vues de dehors, ville au loin `idol` = idole sur la tour, sentier, pente proche `pY29()` pour les marcheurs),
  `walkers29()` (groupe qui marche sur `pY29`, `dir` ±1, `dog` = le chien suit), `temple29()` + `youthsAt29()` (temple à colonnes, idole, braseros, fidèles prosternés ; les jeunes gens debout à l'écart, `step`, `armUp`, `dua`), `market29()` (arcades, étal, marchand `recoil`, passants qui entrent par les bords),
  `coin29()` (pièce d'argent : couronne en relief, inscription usée, patine, reflet `glint`, aucun visage) + `coinClose29()` (la pièce dans la paume), `count29()` (silhouettes 3 / 5 / 7 + le chien dans la lumière de la bouche), `yearCount29()` (compteur 0 → 309).
- Piège : avec `dir: -1`, une distance de marche doit être soustraite (`x0 + d * dir`), sinon le marcheur recule hors champ.

## Épisode 30 (`episodes/30-dhulqarnayn/`) — Dhul-Qarnayn et la muraille de fer (Al-Kahf 83-98) · « Histoires du Coran »
- Dhul-Qarnayn = roi juste et croyant pour la plupart des savants (prophétie et identité discutées, signalé à l'oral et à l'écran) : sans visage, sans voile de lumière, manteau bleu nuit à galon d'or, bâton.
  **Ya'juj et Ma'juj ne sont jamais dessinés** : obscurité qui roule derrière le col, poussière, grains projetés contre le haut du mur (`surge`). Le nivellement du mur (verset 98) est montré comme une vision (`level`, `vision`), signalé « cela n'est pas encore arrivé ».
- Nouveaux éléments : `gorge30()` (le col entre deux montagnes en V : `flank30()`/`gapL30()`/`gapR30()` = flancs intérieurs, `cliff30()` montagnes avec ravines, strates, face éclairée à gauche / ombrée à droite ; `beyond30()` = au-delà du col, `dark`, `surge`, `wallTop` ; `ghost` = contour en pointillés du mur à venir ; `hAt30(y)` = taille d'un personnage selon la profondeur au pied du mur),
  `wall30()` (le mur bloc par bloc : `fill` 0→1 monte rangée par rangée, `heat` = fer rouge, `copper` = cuivre fondu qui coule du haut avec un front incandescent, `cool` = cuivre refroidi, joints de cuivre, `level` = nivelé + poussière), `forge30()` (foyers `flame30()`, soufflets en cuir `bellows30()` actionnés par des hommes à genoux, `pump`),
  `pour30()` (échafaudage + creuset qui bascule et verse), `ironPile30()` (piles de blocs de fer), `carriers30()` (porteurs de blocs sur l'épaule, pas pilotés par la distance), `tribute30()` (tapis, tas d'or, coffres), `hero30()` / `heroPeople30()` (plan héros : `cheer`, `kDua`, `kArm`),
  `plain30()` (plaine ouverte : `marsh` = source boueuse et sombre au couchant avec reflet `marsh30()`, `huts30()` huttes de roseaux, `dry` = sol craquelé du levant + `heat` (miroitement), `horns` = lueurs aux deux extrémités, levant et couchant ; parallaxe `px` = déplacement de la caméra), `caravan30()` (le roi, ses hommes et des chameaux en marche ; `'K'`, `'C'`, `dir`), `bigSun30()`.
- Piège : dans `plain30`, les marcheurs sont sur la couche du sol proche (parallaxe 0) ; la caméra suit le groupe avec `cx = x0 + dist*dir ± décalage`, sinon il sort du cadre.

## Épisode 31 (`episodes/31-elephant/`) — Les gens de l'Éléphant (Al-Fil 1-5, Ibn Ishaq, Bukhari 2731) · « Histoires du Coran »
- Abraha, ses soldats, Abd al-Muttalib et les Mecquois sont sans visage ; **le Prophète Muhammad ﷺ n'est jamais représenté** (révélation finale = une maison éclairée la nuit + calligraphie `محمد ﷺ`) ;
  Allah jamais représenté (lumière `lightFromAbove`) ; les pierres tombent au loin (traînées + poussière), l'armée s'enfuit, la plaine vide : aucune violence montrée. Mahmoud, les 200 chameaux, le dialogue, les trois pierres par oiseau = « selon les récits (Ibn Ishaq) ».
- Nouveaux éléments : `elephant31()` (éléphant de guerre : tête en dôme, grandes oreilles qui battent, trompe annelée `trunk` 0 pendante → 1 levée, défenses, pattes en colonnes ridées avec ongles,
  caparaçon rouge à galon d'or et pompons, collier à cloche ; `walk` piloté par `eleStep31(dist, s)` (les pieds d'appui ne glissent pas), `kneel` 0→1 = pattes avant pliées d'abord puis arrière, trompe posée au sol ;
  `eleAnchor31()` = point du corps dans le monde, ex. pour une corde tirée par un soldat), `swallow31()` (oiseau de près, de profil : queue fourchue, gorge rousse, une pierre dans le bec et deux dans les pattes),
  `birdM31()` / `flock31()` (volées qui entrent par le bord, densité `k`), `pebbleRain31()` (pierres d'argile qui tombent au loin + bouffées de poussière), `dust31()`, `straw31()` / `chaff31()` / `after31()` (paille mâchée, lances et boucliers à terre),
  `tinySol31()` / `ranks31()` (rangs de soldats lointains en perspective, marche `dist`, bannières), `sold31()` (soldat + lance et bouclier), `meccaOut31()` (la plaine devant La Mecque : trois chaînes de granit `meccaRange31()`
  avec ravines et faces à l'ombre par décalage du profil, La Mecque et la Kaaba au fond du col `KXo31/KYo31`, `hide` = Mecquois réfugiés sur les pentes, `farArmy`/`midFx`/`walkers`/`flockMid`, `after31`, `gy` = sol proche, ex. `pY31` pente),
  `hero31()` / `heroNear31()` (plan héros : l'éléphant agenouillé, soldats qui tirent et poussent), `sanaa31()` + `church31()` (Sanaa : maisons-tours, la grande église al-Qullays sans aucun symbole), `pavilion31()` + `pavPeople31()` (le pavillon d'Abraha, trône, gardes),
  `march31()` (l'armée en marche sur `plain30`), `herd31()` (chameaux qui paissent / emmenés), `climbers31()`, `mecca31()` (= `meccaSet()` de l'épisode 25 avec caméra, `noIdols`, `skyFn`, `people`, `moonX/moonY`).
- Piège : dans `elephant31`, les pattes proches sont dessinées entre le corps et le caparaçon (deux passes sous la même transformation de cisaillement) ; la tête est agrandie (x1,14) : la limite du sol de la trompe est recalculée dans ce repère.

## Épisode 32 (`episodes/32-qarun/`) — Qarun et ses trésors (Al-Qasas 76-83) · « Histoires du Coran »
- Qarun, ses porteurs, son cortège, les sages et les gens sont sans visage ; Moussa = silhouette blanche au voile de lumière ; Allah jamais représenté (lumière `lightFromAbove`).
  L'engloutissement (verset 81) = la maison qui s'enfonce dans une fosse, poussière, fissures : personne n'est montré dedans. « Son cousin » = selon les exégètes (Ibn Abbas). Les détails non vérifiés (mulets, habits du cortège) ne sont pas dits à l'oral.
- Piège corrigé : les entrées `covered: true` de `FOLK` dessinaient une tête claire et vide qui se lit comme un **voile de lumière de prophète** → l'épisode 32 remet `covered: false` partout (et retire le violet de `FOLK[6]`, réservé à Qarun).
- Nouveaux éléments : `key32()` (grande clé de bronze : anneau, tige, panneton à dents ; pend par l'anneau, `ang`), `bearers32()` (file d'hommes forts courbés (`lean`) sous une poutre posée sur leurs épaules
  (points d'épaule recalculés après l'inclinaison), trousseaux de clés qui se balancent entre eux, coussinets ; `dist` = marche pilotée par la distance, sinon ils peinent sur place),
  `palace32()` (palais sur plateforme à gradins : tours à merlons à redans, frise peinte, colonnade dorée, porte dorée cloutée, étage aux fenêtres éclairées `lamp`, dôme doré `glint`),
  `town32()` (ville basse en parallaxe : rempart, rangées de maisons à toits plats, palmiers, fenêtres éclairées ; tirages aléatoires toujours faits pour que rien ne saute quand `lamp` change),
  `forecourt32()` (parvis dallé en perspective + palmiers), `qarunLand32()` (paysage complet : `onPalace` = personnages sur le perron du palais, `walkers`, `sink` 0→1 = la maison s'enfonce
  (clip rectangle + demi-ellipse de la fosse), `after` = la cicatrice du lendemain, `light`, `tint`, `shake`), `sinking32()` + `cracks32()` (fissures fines qui partent du bord de la fosse : `cracks()` était trop épais en gros plan),
  `treasury32()` (salle du trésor : portes bardées de fer `vaultDoor32()` avec serrure et clé qui tourne `key`, lumière sous la porte `doorGlow`, tas d'or `goldHeap32()`, coffres ouverts `openChest32()`, aiguières `ewer32()`),
  `procession32()` + `parasol32()` (cortège en safran et rouge, Qarun sous l'ombrelle), `ruins32()` + `brokenCol32()` (colonnes brisées dans les dunes au couchant), `humble32()` (maison modeste, croyant en prière dans la lumière),
  `keyClose32()` (gros plan : la clé dans le sable à l'aube), `hero32()` / `heroTexts32()` (plan héros : palais à l'heure dorée, Qarun sur le perron, porteurs au premier plan).

## Épisode 33 (`episodes/33-jardin/`) — Les gens du jardin (Al-Qalam 17-33) · « Histoires du Coran »
- Le père, les trois frères (nombre non précisé par le Coran) et les pauvres sont des croyants ordinaires, sans visage. Le fléau (ṭā'if, verset 19) n'est jamais une forme : un front sombre
  qui passe sur le jardin la nuit + une lueur de braises, puis le jardin noir. Yémen / Sanaa, la part des pauvres, « sans dire : si Allah le veut », le jardin meilleur ensuite = « selon les exégètes ».
- Le scenes.js est assemblé par `episodes/33-jardin/build.sh` : bibliothèque partagée de l'épisode 32 (jusqu'avant `const SCENES`) + `ep33_lib.js` (décors et personnages) + `ep33_scenes.js` (SCENES).
- Nouveaux éléments : `palm33()` (palmier dattier qui brûle : `burn` 0→1 = palmes noircies, courtes, raides et cassées + « jupe » de palmes mortes pendantes, dattes ratatinées ; `lush` = régimes plus nombreux ; `ember`),
  `vineRow33()` (rang de vigne sur treille : piquets, fil, ceps tordus, feuilles à trois lobes `leaf33()`, grappes `grapes33()` ; `burn` nombre ou fonction de x), `basket33()` (panier tressé : `fill` = dattes, `hang` = origine en haut de l'anse, `rot` = renversé),
  `hand33()` / `carrier33()` (personnage qui porte un panier à la main, main calculée avec le balancement de la marche), `whisper33()` (chuchotement : petits arcs à côté de la tête, jamais de points),
  `terraces33()` (montagnes en terrasses du Yémen), `village33()` (maisons-tours lointaines), `wall33()` (mur du jardin en pierre, piliers et linteau, porte à deux battants qui s'ouvrent vers l'intérieur `open`, `soot` = haut noirci),
  `orchard33()` (l'intérieur derrière le mur : sol, rang de vigne vu par la porte, deux rangées de palmiers), `ground33()` (terre, chemin vers la porte et le long du mur, rigole d'irrigation), `home33()` (la maison des frères à gauche, `HX33`),
  `fleau33()` (front d'obscurité + lueur de braises qui balaie le jardin ; avec `burn: burnFront33(sx)` le jardin noircit derrière lui), `smoke33()`, `garden33()` (paysage complet : `burn`, `open`, `night`, `stars`, `moon`, `sweep`, `smoke`, `lush`, `onWall`, `walkers`, `doorOpen`),
  `vineyard33()` (dans le jardin : rangs de vigne en profondeur, allée centrale douce, rang proche flou ; `ash`, `vision` = bords blancs d'une vision), `sleepRoom33()` (les trois frères endormis la nuit, `sleeper29()`), `hero33()` / `heroTexts33()`.
- Piège : dans une fonction `par(c, …, () => {…})`, une variable déclarée dans une autre fermeture n'existe pas — `top` tombait sur `window.top` (crash `h1.slice` dans `mix()`).

## Épisode 34 (`episodes/34-vache/`) — La vache des fils d'Israël (Al-Baqara 67-73) · « Histoires du Coran »
- Moussa = silhouette blanche au voile de lumière (`MUSA34`) ; le riche assassiné, son neveu (rouge sombre, `NEPHEW34`), le propriétaire de la vache et les gens sont sans visage ; Allah jamais représenté (lumière).
  Le meurtre n'est jamais montré (une fenêtre dont la lampe s'éteint, un corps couvert devant une porte) ; l'égorgement non plus (la foule de dos au couchant, puis la corde au sol). Le mort ressuscité = linceul de lin chaud, jamais blanc lumineux (pour ne pas le confondre avec un prophète).
  Neveu / héritage / autre clan / « il nomma son meurtrier » / prix = « selon les exégètes / les récits » ; parole d'Ibn Abbas = rapportée par at-Tabari.
- Le scenes.js est assemblé par `episodes/34-vache/build.sh` : bibliothèque de l'épisode 33 (jusqu'avant `const SCENES`) + `ep34_lib.js` + `ep34_scenes.js`.
- Nouveaux éléments : `cow34()` (vache de profil détaillée : tonneau à garrot et hanche, fanon, cornes, oreille, queue à touffe, sabots ; `col` yellow / brown / dark / old (maigre, dos creusé, côtes),
  `calf`, `dist` = marche pilotée par la distance (`cowStep34`), `head` = broute, `glow`, `halter`, `yoke`, `dim`, `night` ; `cowAnchor34()` = point du museau pour une longe), `camp34()` (campement des fils d'Israël :
  chaînes de granit du Sinaï `sinai34()`, rangées de tentes `camp19()`, palmiers, maisons de briques proches `houses`, sol plat en perspective ; `night`, `lamp`, `fires`, `torches`, `doorOpen` + `doorLight` = porte ouverte sur la lumière),
  `hY34(y)` (taille d'un personnage selon la profondeur sur ce sol plat), `pasture34()` (prairie d'oasis : ruisseau, herbe animée, fleurs, palmiers, `farHerd` ; `vision`), `crowd34()` / `CROWD34` / `ASM34` (foules en rangs, `face` = regardent un point, `fn` = gestes par personne),
  `covered34()` (corps couvert d'un manteau, seules les sandales dépassent), `risen34()` (le mort sur son brancard sous un linceul de lin : `rise` 0→1 = il se redresse en pivotant aux hanches, `glow`), `bundle34()` (« un morceau » = petit paquet de tissu noué),
  `plough34()` (bœuf sous le joug + araire + laboureur, sillon), `irrigWell34()` (puits d'irrigation : le bœuf s'éloigne, la corde sur la poulie remonte le seau), `visionFx34()` + `noSign34()` (vision pâle barrée d'un cercle tracé),
  `hero34()` / `heroCrowd34()` (`rise`, `turn` = la foule se tourne vers le meurtrier) / `heroTexts34()`.

## Épisode 35 (`episodes/35-tranchee/`) — Les gens de la Tranchée (Al-Buruj 4-11, Sahih Muslim 3005) · « Histoires du Coran »
- Le garçon (bleu ciel, jamais blanc : `BOY35`, `child: true`), le roi (`KING35` + couronne, `king35()`), le magicien, le moine, le proche du roi, les soldats (`sold35()`), la mère (`MOTHER35`, tête couverte sombre) et les gens (`NAJ35`) sont sans visage ;
  Allah jamais représenté (lumière) ; le Prophète ﷺ seulement nommé. Aucune violence montrée : chute des soldats = poussière, naufrage = bateau qui gîte + flash blanc, la flèche part et l'image passe au blanc puis tronc vide dans la lumière,
  tranchée vue de loin, personne dans le feu. Najran = « selon les exégètes » (le hadith ne nomme pas la ville), non dit à l'oral.
- Le scenes.js est assemblé par `episodes/35-tranchee/build.sh` : bibliothèque de l'épisode 34 (jusqu'avant `const SCENES`) + `ep35_lib.js` + `ep35_scenes.js`.
- Nouveaux éléments : `najran35()` (paysage complet : chaînes du Yémen en terrasses, tell de maisons-tours `najranCity35()` + `tellY35`, palmiers, grande plaine plate ; `hY35(y)` = taille selon la profondeur ; `lamp`, `torches`, `props`, `walkers`, `post`, `night`),
  `trench35()` (la tranchée : `dig` 0→1 = longueur creusée avec terre rejetée, `k` 0→1 = feu (langues de flammes derrière la lèvre proche, braises, fumée), `fs` = hauteur des flammes), `fireLight35()` (lueur orange venue d'en bas),
  `trunk35()` (tronc de palmier dressé), `tied35()` / `boyAtTrunk35()` (corde autour du garçon et du tronc, colonne de lumière), `bow35()` (arc tenu à la main d'une figure : `draw` corde tirée, flèche encochée, main qui tire), `arrowFly35()` (flèche en vol + traînée),
  `quiver35()` (carquois en cuir, `pull` = une flèche sort), `cell35()` (cellule du moine contre un rocher : porte en arc éclairée `lamp`, tapis, jarre), `summit35()` + `sumY35` (sommet rocheux, pente de montée à gauche, falaise à droite, plaine et ville tout en bas),
  `peak35()` (la montagne vue de loin : `shake`, `dust`, `fall` = cailloux qui roulent), `sea35()` (bateau des soldats sur `seaSet27`/`boat27` : `rot` gîte, `sink`, `storm`, `splash`, `pray` ; `beach` = plage, `walkers(c, sy)`),
  `court35()` (salle du trône = `hall()` + `throne()` ; `dim` + `braziers` = la salle du magicien) + `kingOnThrone35()`, `crowd35()` / `HCROWD35` (foule en arc autour du tronc), `streamIn35()`, `believers35()`, `seated35()` (le roi et sa cour assis au bord, Al-Buruj 6-7),
  `mother35()` (la mère et son bébé, `baby` = lumière `babyLight()`), `hero35()` / `heroPeople35()` (`cheer`, `bowUp`, `draw`, `arrow`, `boyGone`) / `heroTexts35()` / `hookTexts35()`.
- Piège : dans le plan héros, une foule dessinée d'un bloc cachait le garçon → dessiner les rangs derrière le tronc, puis le garçon, puis les rangs devant (allée centrale élargie rang par rang).

## Épisode 36 (`episodes/36-saba/`) — La digue de Saba (Saba 15-19) · « Histoires du Coran »
- Les gens de Saba, la femme au panier (`WOMAN36`), les riches (`RICH36`), les voyageurs (`SABA36`) et les conteurs (`OLD36`) sont sans visage ; Allah jamais représenté (lumière).
  **Personne n'est montré dans l'eau** : le torrent emporte les arbres (qui penchent et s'enfoncent) et les champs. Ma'rib = « selon les exégètes » ; la femme au panier = « selon les récits » (Qatada) ;
  les rats = « selon certains récits » (Wahb ibn Munabbih, cité par Ibn Kathir) ; Aws et Khazraj = « selon les historiens » ; le proverbe « تفرقوا أيدي سبأ » tient la promesse de l'accroche.
- Le scenes.js est assemblé par `episodes/36-saba/build.sh` : bibliothèque de l'épisode 35 (jusqu'avant `const SCENES`) + `ep36_lib.js` + `ep36_scenes.js`.
- Nouveaux éléments : `marib36()` (la vallée complète : deux massifs `mtn36()` (profils `topL36`/`topR36` qui montent doucement hors du cadre + collines proches `hillL36`/`hillR36`), le réservoir `lake36()`
  (`after`/`ruins` = bassin vide), la digue `dam36()` (mur en pierre de taille, contreforts, deux tours-vannes ; `flow` = eau lâchée dans les canaux, `crack`, `breach` 0→1 = brèche avec cascade, embruns et blocs qui tombent,
  `after` = brèche sèche, `ruins` = seules les deux vannes en gradins restent, comme aujourd'hui), le fond de vallée `floor36()` (parcelles en perspective, deux canaux depuis les vannes `canalX36`, lit de l'oued `wcx36`/`whw36` ;
  `after` = boue craquelée), le torrent `flood36()` + `floodF36`/`floodHW36` (front d'écume, traînées, vagues ; s'étale sur les champs), les arbres `trees36()` / `GT36` (dattiers + arbres fruitiers ; `after` = tamaris, arbustes amers, jujubiers ;
  inondés = penchent et s'enfoncent sous la ligne d'eau), la ville `town36()` (maisons-tours sur les piémonts) ; `storm`, `rain` (pluie en écran), `lightning`, `night`, `sideGlow36()` = mise en valeur du jardin de droite / de gauche).
- `fruitTree36()` (arbre fruitier : houppier en masses, fruits orange/rouges), `tamarisk36()` (athl : tiges, masses gris-vert, mèches tombantes), `khamt36()` (buisson épineux aux baies sombres, « fruits amers »), `sidr36()` (jujubier noueux, épines, petits fruits),
  `orchard36()` (dans le jardin, à hauteur d'homme : rangées d'arbres en perspective `ORCH36`/`oY36`/`oX36`/`oH36`, allée et rigole, `canopy` = feuillage au-dessus du cadre, `walkers` insérés à leur profondeur avec `walkY`),
  `basketWoman36()` + `headBasket36()` (panier plat sur la tête qui se remplit `fill`) + `fallingFruit36()`, `damClose36()` (le pied de la digue en gros plan : blocs, trous `holes`, filets d'eau `leak`, fissures `crack`, `burst`),
  `map36()` (carte de l'Arabie : mer Rouge, golfes, Cham, Saba/Ma'rib ; `towns` = villages de la route qui apparaissent, `gaps` = un village sur deux s'efface (les distances s'allongent), `disperse` = flèches de la dispersion, `medina`),
  `route36()` + `hillTown36()` + `caravan36()` (la route du Cham : villages sur des buttes à intervalles réguliers, piste, caravane pilotée par la distance, `night` = lanternes, fenêtres éclairées, étoiles),
  `terrace36()` (terrasse d'une maison-tour avec frise de gypse, la vallée en contrebas ; `dim`) + `feast36()` (les riches au festin : `away` = ils tournent le dos à la lumière, `stand` = l'un se lève et parle),
  `campfire36()` (conteurs autour du feu, tentes, chameau couché), `family36()` (famille sur un tapis sous un arbre, un homme cueille, `dua`), `plants36()` (les trois plantes de Saba 16 en gros plan, éclairées sur leur mot), `leaving36()`, `birds36()`, `hero36()` / `hookTexts36()`.
- Piège : `NX36(...)` accepte plusieurs objets (`Object.assign({}, ...a)`) ; dans `orchard36`, le personnage est dessiné quand la boucle d'arbres atteint `walkY`, sinon les arbres proches le recouvrent.
- Piège : GitHub refuse les fichiers de plus de 100 Mo (le mp4 brut de l'épisode 36 faisait 114 Mo) → si besoin, ré-encoder avant le commit : `ffmpeg -i ep.mp4 -c:v libx264 -preset slow -tune animation -crf 19 -c:a copy -movflags +faststart` (~70 Mo).

## Épisode 37 (`episodes/37-sabbat/`) — Les gens du Sabbat (Al-A'raf 163-166, Al-Baqara 65) · « Histoires du Coran »
- Les pêcheurs, ceux qui transgressent (`TRANS37`, rouges et bruns), ceux qui mettent en garde (`WARN37`, bleus et verts) et ceux qui se taisent (`SILENT37`, gris) sont sans visage ; aucun prophète n'apparaît ; Allah jamais représenté (lumière, calligraphie).
  **Les personnes transformées ne sont que de petits macaques sombres en silhouette** (sur les toits, dans la rue), jamais grotesques, aucune violence. Ayla, les filets du vendredi relevés le dimanche, le mur, les portes fermées, les singes qui reconnaissent leurs proches et pleurent,
  l'avis d'Ibn Abbas sur le groupe silencieux = « selon les exégètes / les récits » (Ibn Kathir, al-Tabari). La promesse de l'accroche (« un simple mur a tout révélé ») est tenue par la scène du matin silencieux.
- Le scenes.js est assemblé par `episodes/37-sabbat/build.sh` : bibliothèque de l'épisode 36 (jusqu'avant `const SCENES`) + `ep37_lib.js` + `ep37_scenes.js`.
- Nouveaux éléments : `bay37()` (la baie d'Ayla en plan large : terre et village à gauche, golfe à droite, ligne de rivage `shoreX37(y)` qui descend de l'horizon vers le spectateur, `hY37(y)` = taille selon la profondeur ;
  rangées de maisons `VILL37` + palmiers, barques échouées, `boats` au large, `wall` 0→1 = le mur qui coupe le village (`wallWide37`, profondeur `WY37`), `nets` + `catch` = filets plantés dans le bas-fond `nets37()`, `fish` = poissons à fleur d'eau),
  `ranges37()` (montagnes du golfe : granite rouge d'Édom qui plonge dans la mer + côte lointaine, faces à l'ombre par décalage du profil — jamais de traits de ravine), `surfFish37()` / `fishField37(c, T, k, map)` (poissons qui crèvent la surface : dos, nageoire, anneaux, gouttes ; `map(u, v)` → `[x, y, L]`),
  `beach37()` (la plage à hauteur d'homme, `shore27`/`sandY27` : `fish`, `net` 0→1 = pieux plantés un à un `netClose37()` (corde, flotteurs de liège, maille), `catch` = poissons pris dans le filet, `haul` = le filet plein tiré sur le sable `haul37()`, `boatsFar`),
  `ape37()` (macaque : `pose` sit / walk (`walk` = phase), `look` tête levée, `bow` tête baissée, `rim` contre-jour ; museau sans aucun trait), `wallSet37()` (le mur vu du côté des croyants : briques crues sur socle de pierre `wallClose37()`, `build` 0→1 = le mur qui monte `wallBuilding37()`,
  toits de l'autre moitié du village `ROOFS37`, `apes` = singes sur les toits `APES37`, filet qui sèche sur un parapet), `ladder37()` + `rungAt37()` + `climbers37()` (l'échelle est dessinée APRÈS le grimpeur : elle passe devant ses jambes, il est posé dessus),
  `streetSet37()` (la rue silencieuse de l'autre côté : portes fermées en perspective, filet abandonné, `watchers` = têtes au-dessus du mur, `watchers37({ rise })`), `week37(c, jour, a)` (le compteur de l'histoire : L M M J V S D, le jour courant en or, fractionnaire = la pastille glisse),
  `groups37()` (les trois groupes sur la plage, `k` = mise en valeur par la lumière), `hero37()` / `hookTexts37()`.
- Piège : pour atténuer un groupe de personnages, baisser leur `light` (jamais `globalAlpha` : les silhouettes se superposent en transparence) et ne pas poser de rectangle `multiply` (bords visibles).

## Épisode 38 (`episodes/38-fils-adam/`) — Les deux fils d'Adam, Habil et Qabil (Al-Ma'ida 27-32, Bukhari 3335, Muslim 1677) · « Histoires du Coran »
- Adam = silhouette blanche au voile de lumière (`ADAM38`) ; Habil (`HABIL38`, vert d'eau), Qabil (`QABIL38`, rouge sombre) et la famille (`FAM38`) sont sans visage ; Allah jamais représenté (lumière, calligraphie).
  **Le meurtre n'est jamais montré** : le corbeau s'envole de l'arbre mort, éclair blanc sur « Il le tua », puis le bâton du berger dans l'herbe ; le corps = manteau posé au sol (`covered38`). Noms, bélier, épis, feu du ciel = « selon les exégètes / les récits ».
  La promesse de l'accroche (« un simple corbeau ») est tenue par la scène du corbeau qui gratte la terre ; le corbeau perché sur l'arbre mort est le motif visuel récurrent depuis la 1re image.
- Le scenes.js est assemblé par `episodes/38-fils-adam/build.sh` : bibliothèque de l'épisode 37 (jusqu'avant `// ---------- episode 37 scenes`) + `ep38_lib.js` + `ep38_scenes.js`.
- Nouveaux éléments : `land38()` (la vallée des origines : chaîne enneigée `snowRange`, collines, rivière, champ de blé de Qabil à gauche du sentier `pX38`/`fieldX38` (rangs en perspective + épis réels `wheatD` cullés avec `vis38()`), pâturage et troupeau `SHEEP38` à droite,
  tertre rocheux `ROCK38` + `rockTop38()`, arbre mort `deadTree38()` + `perch38()` (point de perchoir), autel `ALT38` ; options `sky`, `night`, `camp` (tente d'Adam `camp38()` + `campPeople`), `ram`, `sheaf`, `fire`, `scorch`, `crow` 'perch'/'look', `flock`, `alert`, `props`, `walkers`, `dark`, `tint` ; `hY38(y)` = taille selon la profondeur),
  `crow38()` (corbeau détaillé : `pose` perch / scratch (tête baissée, patte qui gratte, terre projetée) / fly (battement `flap`) / glide, `look`, `bow`, `ground`) + `crowPath38()` (vol d'un point à un autre en arc), `altar38()` (autel de pierres sèches + dalle, renvoie le dessus),
  `ram38()` (bélier = `sheep()` + cornes en spirale), `sheaf38()` (maigre gerbe d'épis liée, `good`), `fire38()` (feu qui descend du ciel en colonne, flammes `flame30`, étincelles), `scorch38()`, `staff38()` (bâton de berger au sol), `covered38()`, `hollow38()` (trou gratté + terre), `mound38()` (tombe),
  `hero38()` / `heroPeople38()` / `hookTexts38()`, ciels `DAWN38`/`DAY38`/`GOLD38`/`DUSK38`/`NIGHT38`/`GREY38`.
- Piège : la tente du campement doit être dessinée APRÈS le sol (sinon le remplissage du sol la recouvre) ; un oiseau qui quitte son perchoir : faire se chevaucher d'une image la pose perchée et le début du vol (`seg()` renvoie 0 au 1er instant et `crowPath38` ne dessine rien).

## Épisode 39 (`episodes/39-magiciens/`) — Les magiciens de Pharaon (Ta-Ha 56-76, Al-A'raf 113-126, Ash-Shu'ara 34-51) · « Histoires du Coran »
- Moussa (`MUSA39`) et Harun (`HARUN39`, galon bleu) = silhouettes blanches au voile de lumière ; Pharaon (`PHAR39` + `nemes()`), les magiciens (`MAG39`, six robes colorées) et le peuple sont sans visage ; Allah jamais représenté (lumière, calligraphie).
  La menace de Pharaon n'est jamais montrée (bras tendu, teinte rouge) ; leur fin (Ibn Abbas : « le soir, des martyrs ») = l'arène vide au couchant. Les cordes qui disparaissent comme preuve = « selon les exégètes » (al-Qurtubi, al-Baghawi) : c'est la promesse de l'accroche, tenue par la scène du silence.
- Le scenes.js est assemblé par `episodes/39-magiciens/build.sh` : bibliothèque de l'épisode 38 (jusqu'avant `// ---------- episode 38 scenes`) + `ep39_lib.js` + `ep39_scenes.js`.
- Nouveaux éléments : `arena39()` (l'arène de la fête devant le palais : pyramides au loin, palmeraie, colonnades `egColumn39()`, deux pylônes à reliefs `pylon39()`, obélisques `obelisk39()`, mâts à flammes `mast39()`, braseros, estrade à kiosque `dais39()` + siège d'or `seat39()` + `pharaoh39()` (assis / debout, `point`) + gardes `guards39()`,
  foule en rangs des deux côtés `CROWD39` / `crowd39()` (silhouettes simplifiées `tinyPerson39()` quand elles sont petites à l'écran ; `recoil`, `raise`, `only`) ; `sunP` = soleil qui avance dans la journée ; tout ce qui est debout est trié par profondeur via `items(push)` ; `ground` = traces au sol ; `hY39(y)` = taille selon la profondeur),
  `magician39()` / `MAGP39` (modes `bow` 0→1 = debout → penché → à genoux → prosterné en fondus courts + poussière, `kneel`/`dua`, `throwK` = bras levé puis lancer, `look` = penchés vers le sable vide), `brothers39()`, `KNEEL39` (à genoux devant l'estrade),
  `rope39()` / `ROPES39` (cordes torsadées et bâtons : `wig` = l'illusion qui rampe, `crawl`, `gone` = avalé vers la tête du serpent), `ropeThrown39()`, `ropeAura39()` (air ensorcelé violet), `marks39()` (traces des cordes disparues),
  `serpent39()` (bâton → serpent, `grow`, `rise`), `serpentTo39()` (serpent dont la tête va vers un point : colonne en bézier avec onde) + `serpentHead39()` (tête de vipère, œil à pupille fendue, mâchoires qui s'ouvrent), `swallow39()` (la tête visite les cordes de gauche à droite), `staffFly39()` (bâton lancé qui tournoie),
  `hall39()` (salle du trône = `egyptHall()` + `throne()`), `whiteHand39()`, `roadMages39()` (les magiciens arrivent par la route, pas pilotés par la distance), `dayArc39()` (le repère de l'histoire : arc MATIN → SOIR), `hero39()` / `heroSerpent39()` / `hookTexts39()`.
- Piège : pour qu'un serpent à tête levée ne soit pas recouvert par des personnages placés derrière, il passe par la même liste triée par profondeur (`items`) que les figures.

## Épisode 40 (`episodes/40-buisson/`) — Moussa et le feu de la vallée sacrée (Ta-Ha 9-36, Al-Qasas 22-35, An-Naml 7-12, Bukhari 2684) · « Histoires du Coran »
- Construit sur le modèle de l'épisode 29 : accroche « Il est parti chercher un peu de feu… et c'est Allah qui lui a parlé », promesse = les sandales (« un seul geste lui fut demandé »), tenue par la scène des pieds nus ;
  décor central revisité = la vallée de Touwa la nuit au pied du mont Tour ; motif récurrent = la lumière dans l'arbre (étincelle lointaine → grande lumière) ; repères qui avancent = la route Madyan → Tour → Égypte et le compteur des 10 ans.
- Moussa = silhouette blanche au voile de lumière (`MUSA40`) ; sa femme (`WIFE40`, tête couverte sombre) et les gens de Madyan sont sans visage ; le vieil homme de Madyan n'est jamais montré (Shu'ayb pour certains savants, discuté).
  Allah n'est jamais représenté : l'appel = lumière dans l'arbre + anneaux de lumière + calligraphie. Nuit froide, chemin perdu, arbre vert qui ne brûle pas = « selon les exégètes » (Ibn Kathir) ; les dix ans = Ibn Abbas (Bukhari 2684).
- Le scenes.js est assemblé par `episodes/40-buisson/build.sh` : bibliothèque de l'épisode 39 (jusqu'avant `// ---------- episode 39 scenes`) + `ep40_lib.js` + `ep40_scenes.js`.
- Nouveaux éléments : `tuwa40()` (la vallée de nuit : ciel `sky40()` night / dawn / day / gold, étoiles et voie lactée, mont Tour `turMount`, contreforts `crags`, acacias lointains, sol, rochers `BOULD40` éclairés par l'arbre, touffes `TUFTS40` ; options `fire` (lumière de l'arbre), `tree`, `spark` (lueur lointaine sur la montagne), `camp`, `dawn`, `items(push)` triés par profondeur, `wind`, `dark`, `tint` ; `hY40(y)` = taille selon la profondeur ; `depth40()` = parallaxe d'une couche dans un `cam()`),
  `bush40()` (l'arbre vert dans la lumière : halo, flaque de lumière au sol, lueurs qui respirent dans le feuillage, rayons doux, étincelles ; jamais de forme), `spark40()`, `camp40()` (tente en poil de chèvre, âne, moutons, cercle de pierres froides sans feu, la femme ; `wifeX`, `wifeDir`, `wifeReach`),
  `trek40()` (la route qui défile sous la famille qui marche, pas pilotés par la distance, `dir` ±1, `sky` night/day/gold, `mount` + `spark`, `stop`), `madyan40()` (= `madyan()` + puits, troupeau qui broute, la femme au puits, Moussa), `leaves40()` (souvenir : Moussa abat des feuilles pour ses moutons, Ta-Ha 18),
  `feet40()` + `foot40()` + `sandal40()` (gros plan : ourlet blanc, pieds, sandales qui glissent et se posent côte à côte ; `sandal40(..., open)` = vue de côté → vue de dessus avec lanières croisées), `moussa40()` / `M40()` (Moussa dans la vallée : `staff`, `walk`, `back`, `dua`, `pose`, `rim` = lumière de l'arbre sur lui), `pathAt40()`,
  `route40()` (repère MADYAN → MONT TOUR → ÉGYPTE), `yearCount40()` (compteur 0 → 10 ans en dix segments, repère « 8 »), `quote40()` (2e ligne qui apparaît sur son mot par fondu, sans petit texte avant), `hero40()` / `hookTexts40()`.
- Piège : des « langues de lumière » dessinées en dégradés verticaux sous le feuillage se lisaient comme un bâtiment blanc derrière l'arbre → remplacées par des lueurs rondes dans la couronne. Une lueur lointaine dessinée sur la couche de la montagne était cachée par les contreforts → la dessiner sur la couche des contreforts.

## Épisode 41 (`episodes/41-deux-jardins/`) — Les deux jardins (Al-Kahf 32-46) · « Histoires du Coran »
- Construit sur le modèle de l'épisode 29 (même sourate) : accroche « Il avait deux jardins si beaux qu'il croyait qu'ils ne périraient jamais… et il a fini par se tordre les mains devant ses vignes effondrées »,
  promesse = « quelques mots qu'il n'a pas dits… des mots que tu connais sûrement » (calligraphie floutée), tenue par la scène « Mâ châ'a Llâh, lâ quwwata illâ billâh » (verset 39) ; question au spectateur « quand une chose t'émerveille… que dis-tu ? ».
  Décor central revisité = les deux jardins vus de la colline (luxuriants → menacés → ruinés) ; motif récurrent = le ruisseau du milieu (coule → s'enfonce → lit sec) et les grappes ; repère = `kahfFour41()` (les quatre grandes histoires d'Al-Kahf, la 2e en or).
- Aucun prophète n'apparaît : le riche (`RICH41`, rouge sombre à galon d'or), son compagnon (`FRIEND41`, gris olive), les ouvriers (`WORK41`) et le pauvre (`POOR41`) sont sans visage ; Allah jamais représenté (lumière, calligraphie).
  La catastrophe n'a pas de forme (le Coran ne la décrit pas) : un rideau sombre de pluie passe (`front41`) et le jardin se ruine derrière lui. « Deux frères, l'un acheta des terres, l'autre donna sa part en aumône » = « selon certains exégètes » (al-Qurtubi, Ibn Kathir).
- Le scenes.js est assemblé par `episodes/41-deux-jardins/build.sh` : bibliothèque de l'épisode 40 (jusqu'avant `// ---------- episode 40 scenes`) + `ep41_lib.js` + `ep41_scenes.js`.
- Nouveaux éléments : `gardens41()` (plan large depuis la colline, projection en profondeur `Yd41(d)` / `Xd41(u, d)` (d = 1 au pied de la colline → 8 au fond), ruisseau qui serpente `uc41(d)`, deux vignobles en rangs `ROWS41`, bandes de cultures le long du ruisseau,
  rangées de palmiers tout autour `PALMD41`, maison au loin, colline proche `crestY41(x)` avec herbes et cailloux où se tiennent les personnages (`items(push)` triés par y) ; options `lush`, `fall`/`dry` (nombre ou fonction de x : avant/après sur la même image), `water`, `storm`, `front {x, k}`, `rain`, `bolt`, `gust`, `light {x, a}`, `vision`, `hill: false`),
  `vine41()` (rang de vigne sur treille qui s'effondre : `fall` = les piquets penchent et tombent, le fil s'affaisse jusqu'au sol ; `dry` = feuilles brunes qui tombent, fruits à terre), `palm41()` (palmier qui se dessèche : palmes brunes tombantes, jupe de palmes mortes, `gust` = coup de vent),
  `stream41()` (le ruisseau : reflets qui coulent vers le spectateur, `water` 1 → 0 = l'eau s'enfonce, lit craquelé), `front41()` + `behind41(sx)` (front de pluie sombre qui balaie, la ruine suit derrière), `rain41()`, `inside41()` (dans le vignoble à hauteur d'homme, allée centrale, mêmes options),
  `hands41()` + `forearm41()` + `hand41()` (gros plan : les deux mains qui se retournent sans cesse, paume / dos, pouce qui change de côté — « il se tordait les mains », verset 42), `grapeBasket41()` / `carrier41()` (porteur d'un panier de raisin), `reachHand41()`, `earth41()` (filet de terre qui coule d'une main),
  `pouch41()` (bourse de l'aumône), `mashaa41()` (« ما شاء الله لا قوة إلا بالله », floutée = promesse, nette = promesse tenue), `kahfFour41()`, `hero41()` / `hookTexts41()`. Couverture = avant/après sur la même image (`fall: x => …`).

## Épisode 42 (`episodes/42-coffret/`) — Le coffre sur le fleuve : Moussa bébé (Al-Qasas 4-13, Ta-Ha 37-40) · « Histoires du Coran »
- Construit sur le modèle de l'épisode 29 : accroche « Une mère a déposé son bébé dans un coffre, sur le fleuve… et le fleuve l'a porté jusqu'au palais de Pharaon », promesse = « une petite sœur, qui marchait de loin le long du fleuve, a tout changé »,
  tenue par la scène des nourrices (la sœur s'avance, verset 12) ; question au spectateur « Qui a vraiment sauvé ce bébé ? Sa mère, sa sœur, ou l'épouse de Pharaon ? » → « J'ai répandu sur toi un amour venant de Moi » (Ta-Ha 39).
  Décor central revisité = le Nil devant la maison de la mère (aube, jour, heure dorée, crépuscule, nuit) ; motif récurrent = le coffre qui flotte avec la lumière dans sa fente, et la sœur qui suit parmi les papyrus ; repères = la carte MAISON → PALAIS (`route42`, puis retour) et les deux promesses du verset 7 (`promises42`, la 1re cochée au retour).
- Le bébé Moussa n'est qu'un lange blanc et une lumière douce (jamais de visage). La mère (`MOTHER42`, indigo), la sœur (`SISTER42`, ocre, `child`), Assiya (`ASIYA42`, sarcelle et or), les servantes (`MAIDS42`), les nourrices (`NURSES42`), Pharaon et les soldats sont sans visage, voiles sombres (jamais de voile clair : il se lirait comme le voile de lumière d'un prophète).
  Allah jamais représenté (lumière, calligraphie). Le massacre des nouveau-nés n'est jamais montré : des soldats aux torches passent la nuit devant la maison, la lampe s'éteint. Crainte de Pharaon, Nil, Assiya qui ouvre le coffre = « selon les exégètes ».
- Le scenes.js est assemblé par `episodes/42-coffret/build.sh` : bibliothèque de l'épisode 41 (jusqu'avant `// ---------- episode 41 scenes`) + `ep42_lib.js` + `ep42_scenes.js`.
- Nouveaux éléments : `nile42()` (le Nil, décor central : ciel `skyStops`, collines du désert, rive lointaine `farBank42()` (palmeraies, village, palais `palace42` en aval), fleuve `water42()` (couleurs par ciel `WCOL42`/`wcol42`, reflet de la rive, traînées qui descendent le courant `flow`, scintillement `glit` sous le soleil ou la lune),
  nénuphars `LILY42`, rive proche `bank42()` + `nbY42(x)` (boue mouillée, herbes, roseaux ; on s'agenouille au bord avec `hx42(x)`), papyrus `PAP42` ; options `night`, `moon`, `house` (maison de la mère au bord de l'eau, `lamp`), `chests`, `items(push)` triés par y, `hide` = papyrus devant les personnages, `fg` = papyrus flous au premier plan, `light`, `vision`, `dark` ; `hY42(y)` / `bS42(y)` = tailles selon la profondeur ; `depthX42()` = parallaxe horizontale),
  `chest42()` (le coffre : planches, joints de poix, cornières, clous, poignée de corde ; `lid` 0 → 1 = couvercle qui pivote sur l'arrière, `glow` = lumière du bébé dans la fente / à l'intérieur) + `floatChest42()` (le coffre qui flotte : roulis, tiers immergé teinté par la couleur locale de l'eau, ronds dans l'eau, reflet),
  `papyrus42()` (touffe de papyrus : tiges qui ploient au vent, ombelles en pinceaux), `lily42()`, `palace42()` (palais : deux pylônes `pylon39`, porte, colonnade `egColumn39`, obélisques, mâts à flammes, palmiers ; `lamp`), `landing42()` (l'escalier du palais qui descend dans le Nil : terrasse, marches `STEP42`, eau, papyrus `LPAP42` ; coffre flottant ou posé `onStep` ; `hL42`/`bL42`),
  `room42()` (la chambre de la mère = `dkRoom` de l'épisode 23 : la mère assise avec le bébé, la sœur ; `torch` = lueur des torches qui passe par la fenêtre, `halo`, `light`), `hall42()` (= `hall39`), `asiyaH42()`, `babyIn42()` (le bébé dans les bras debout / à genoux / sur les genoux, `cry` = pleurs `cryRings`), `soldiers42()` (soldats aux torches, pas pilotés par la distance),
  `route42()`, `promises42()`, `hero42()` / `hookTexts42()`.

## Épisode 43 (`episodes/43-oiseaux/`) — Les quatre oiseaux d'Ibrahim (Al-Baqara 260, Bukhari 3372) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Il a demandé à Allah de lui montrer comment Il redonne vie aux morts… et quatre oiseaux sont revenus vers lui, en volant », promesse = « une seule phrase d'Ibrahim que beaucoup comprennent mal », tenue par « pour que mon cœur soit rassuré » + le hadith (Bukhari 3372) ;
  question « si tu pouvais voir un seul signe d'Allah, lequel ? ». Décor central = la vallée entourée de quatre sommets ; repère = les quatre médaillons (`four43` : parties posées → oiseaux revenus).
- Ibrahim = silhouette blanche au voile de lumière (`IBR43`, `veilGlow` 0,22). Le sacrifice n'est jamais montré : petits paquets de tissu (`bundle34`) sur les sommets, puis des plumes qui se rassemblent dans une lumière (`gather43`). Bête morte au bord de l'eau, coq / paon / corbeau / colombe = « selon les exégètes / Ibn Abbas ».
- Nouveaux éléments (`ep43_lib.js`, désormais inclus dans la bibliothèque des épisodes 44 et 45) : `valley43()` (la vallée : ciel `SKY43`, chaînes lointaines, sol, `lake`, `circle` = oiseaux qui tournent, quatre sommets `mountain43()` (profil déchiqueté, face éclairée / face à l'ombre, ravines ; renvoie le sommet → `PTOP43`), `peaksLit`, `parts`, `gathering`, `perched`, rocher central `IB43`, `items(push)`, `light`, `fg`),
  `bird43()` (oiseaux de profil : `rooster` (crête, barbillons, faucilles), `peacock` (cou bleu, aigrette, traîne à ocelles), `dove`, `crow` = `crow38` ; poses perch / fly), `birdPath43()`, `birdsAround43()`, `hY43(y)`, `four43()`, `hero43()`.

## Épisode 44 (`episodes/44-croyant/`) — Le croyant du palais de Pharaon (Ghafir 23-46, Abu Dawud 4344) · « Histoires du Coran »
- Accroche « Un homme de la famille même de Pharaon cachait sa foi… et un jour, devant tout le palais, il a pris la défense de Moussa », promesse = « une phrase que tu peux dire chaque fois que tu as peur », tenue par « Je confie mon sort à Allah » (verset 44, `ufawwid44`, floue puis nette) ;
  question « aurais-tu osé parler, seul, devant Pharaon ? » + hadith « le meilleur combat est une parole de vérité devant un dirigeant injuste ». Décor central = la salle du trône pleine de courtisans (`court44` sur `hall39`) ; repères = ses quatre paroles (`words44`) et la tour de Haman qui monte (`tower44`).
- Le croyant (`BEL44`, vert profond), Pharaon, Haman (`HAMAN44`), les courtisans (`COURT44`) et les gardes sont sans visage ; Moussa seulement nommé ; refuge dans les montagnes = « selon les exégètes » (réutilise `valley43`) ; le châtiment = un orage sur le palais (`outside44` : `storm`, `rain`, `bolt`).
- Nouveaux éléments : `court44()` (`bel {x, reach, armUp, dua, walk}`, `lightBel` + `beam`, `courtReach`, `haman`), `tower44()` (tour en briques cuites par étages, échafaudage, fumée des fours ; `build` 0→1), `outside44()` (le parvis : palais `palace42` + tour derrière), `workers44()` (porteurs de briques), `words44()`, `hero44()`.

## Épisode 45 (`episodes/45-luqman/`) — Luqman et son fils (Luqman 12-19) · « Histoires du Coran »
- Accroche « Un père a donné quelques conseils à son fils… et Allah les a gardés dans le Coran, mot pour mot, pour toujours », promesse = « un tout petit grain de moutarde, caché au fond d'un rocher », tenue par la scène du grain (rocher qui s'ouvre, ciel, terre : `seed45`) ;
  question « si tu ne pouvais transmettre qu'un seul de ces conseils à ton enfant, lequel ? ». Décor central = la vallée pastorale de l'épisode 38 (`land38`, sans autel ni arbre mort) avec un grand arbre feuillu sur le tertre, où le père et le fils sont assis (`vale45`, `pair45`) ; repère = les six conseils (`counsels45`), refrain « يا بني » (`bunayya45`).
- Luqman (sage, pas prophète pour la plupart des savants : pas de voile de lumière), son fils (`SON45`, `child`) et la mère (`WIFE45`) sont sans visage ; berger / parlait peu = « selon les récits ». La voix de l'âne : un âne qui brait dans le pré (`bray45`), sans moquerie.
- Nouveaux éléments : `vale45()` (= `land38` + `bigTree45()` + `pair45()` ; `extra(c)` en coordonnées du monde, `glowPair`), `seed45()` (le grain de moutarde : `where` rock / sky / earth, `open` = le rocher qui se fend), `seedLight45()`, `counsels45()`, `bunayya45()`, `hero45()`.

## Épisode 46 (`episodes/46-baton/`) — Le bâton de Soulayman (Saba 12-14, An-Naml 65) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Il est mort debout, appuyé sur son bâton… et même les djinns ne s'en sont pas rendu compte », promesse = « ni un homme ni un djinn… une minuscule bête de la terre a tout révélé »,
  tenue par la scène de la termite (verset 14, gros plan du pied du bâton) ; question « les djinns connaissent-ils l'avenir ? Oui ou non ? » → « Nul ne connaît l'invisible, sauf Allah » (An-Naml 65) ; leçon contre ceux qui prétendent connaître l'avenir.
  Décor central revisité = le sanctuaire vu de l'intérieur, grande arche ouverte sur le chantier (`sanct46` + `outside46`) ; motif récurrent = le bâton et son pied sur les dalles (`staffFoot46`) ; repère = les douze lunes (`moons46`).
- Soulayman = silhouette blanche au voile de lumière (`SUL46`, `veilGlow` 0,42) ; `still: true` = plus de respiration (après sa mort). Sa mort n'est jamais montrée : colonne de lumière (`colLight`), bascule à peine amorcée (`tilt`) + éclair blanc, puis le bâton brisé et un pli d'étoffe blanche dans la lumière (`broken`).
  Les djinns ne sont jamais dessinés : une vapeur sombre sans forme sous les blocs qu'ils portent (`jinnSmoke46`, `carry46`) ; quand tout s'arrête (`stop`), les blocs retombent sur le sol. L'ange de la mort n'est pas représenté. Debout dans le sanctuaire / termite / près d'un an = « selon les exégètes / certains récits ».
- Le scenes.js est assemblé par `episodes/46-baton/build.sh` : bibliothèque de l'épisode 45 (jusqu'avant `// ---------- episode 45 scenes`) + `ep46_lib.js` + `ep46_scenes.js`.
- Nouveaux éléments : `sanct46()` (sanctuaire : murs en pierre de taille, grande arche `AX46/AW46/AH46` qui montre `outside46` à l'échelle 0,62, deux colonnes, lampes `lamp`, dalles, tapis, lumière de l'arche au sol, poussière `dust`, grains de lumière, montant flou au premier plan ; `ph` = jour/nuit en accéléré avec soleil et lune qui traversent l'arche),
  `outside46()` / `outFull46()` (le chantier : collines, cèdres, `city` = ville et palais au loin, murs qui montent `wallBuild46` (`build` 0→1, échafaudage qui suit la hauteur), porteurs invisibles, bassins `basin46` (eau qui ondule), marmites sur foyer `cauldron46`, `wind` (nuages rapides + traînées), `copper`, `stop`, `dust`),
  `copper46()` (la source de cuivre fondu : paroi rocheuse à strates, fissure, coulée incandescente en perspective avec croûte et reflets qui descendent), `staffFoot46()` (gros plan du pied du bâton : grain du bois, nœud, ourlet blanc et sandale ; `eaten` = galeries et trous + tas de sciure, `termites`, `bigTermite`, `crack`, `snap` = le bâton cède et la partie haute tombe à gauche),
  `termite46()` (termite : abdomen pâle annelé, tête brune, mandibules, antennes perlées, six pattes), `stoneBlock46()`, `moons46()`, `hero46()` / `hookTexts46()`.

## Épisode 47 (`episodes/47-sources/`) — Les douze sources (Al-Baqara 57, 60-61, Al-A'raf 160) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Tout un peuple avait soif, en plein désert… et d'un seul rocher, douze sources ont jailli », promesse = « un jour, ce même peuple a préféré des oignons… à un repas venu du ciel »,
  tenue par la scène des légumes (verset 61 : légumes, concombres, ail, lentilles… et les oignons en dernier, en gros) ; question « À ton avis, qu'a répondu Moussa ? » → « Voulez-vous échanger le meilleur contre le moins bon ? ».
  Décor central revisité = le rocher au milieu du campement des douze tribus dans le désert (sec → jets → ruisseaux et bassins) ; motifs = le nuage qui fait de l'ombre, les jets d'eau ; repère = le compteur des douze sources (`springs47`, placé SOUS les sous-titres, y = 1700, pour ne pas cacher les jets).
- Moussa = silhouette blanche au voile de lumière (`MUSA47`) ; les fils d'Israël (`ISR47` = `ISR34` + deux femmes au voile sombre) sont sans visage ; Allah jamais représenté (lumière, calligraphie). Ni ombre ni nourriture, manne « comme une rosée sucrée », cailles « venues d'elles-mêmes » = « selon les exégètes ».
- Le scenes.js est assemblé par `episodes/47-sources/build.sh` : bibliothèque de l'épisode 46 (lignes 3 à 10483 de son scenes.js, jusqu'avant `// ---------- episode 46 scenes`) + `ep47_lib.js` + `ep47_scenes.js`.
- Nouveaux éléments : `tih47()` (le désert : ciel ou cycle `ph`, soleil `harsh` (blanc, éblouissant), `heat` (miroitement), chaînes du Sinaï `sinai34`, sable, fissures `cracks47()` (`dry`), tentes `camp19` (trouées autour du rocher), `cloud` {x, y, a, s} + `shade` = ombre du nuage au sol `cloudShadow47()`,
  rocher `rock47()` (bloc de granite à trois faces, `n` sources qui jaillissent, `wet`, `hit` = éclat sous le bâton) + `jets47()` (12 jets paraboliques depuis `MOUTH47`, gouttes, éclaboussures), ruisseaux `streams47()` (`flow` 0→1, du pied du rocher vers les 12 bassins `END47`, largeur selon la profondeur `strW47`),
  tribus `tribes47()` (`TRIBE47` : à genoux au bord de chaque bassin, debout, `joy` = bras levés ; jamais devant le rocher), `manna47()` (perles blanches au sol), `quails47()` (cailles `quail47()` : `stand` / `peck` / `fly`, la volée se pose avec `quail` 0→1), `items(push)` triés par profondeur avec le rocher ; `hY47(y)` = taille selon la profondeur),
  `musaStrike47()` (Moussa lève le bâton `raise` puis frappe `hit` : bâton tenu dans la main via `handOf`, renvoie la pointe), `musaAt47()`, `people47()`, `caravan47()` (marche dans le désert, pas pilotés par la distance, chameaux `camel` + `camelT`, `shadeEyes`), `dryClose47()` (gros plan : plaques de boue séchée irrégulières, outre vide, gobelet renversé ;
  `water` 0→1 = l'eau remplit les fissures depuis le fond), `mannaClose47()` (brindilles couvertes de manne qui scintillent, bol qui se remplit `fill`, `falling`), `vegMat47()` + `onion47()` (nature morte sur une natte : légumes, concombres, ail, lentilles, oignons qui apparaissent un à un `k`, `big`, `dim`), `springs47()` + `drop47()` (compteur), `hero47()` / `heroItems47()` / `hookTexts47()`.
- Piège : en perspective forte (`hY47` = 0,95 × profondeur), un groupe placé au premier plan (y > 1600) devant le rocher bouche toute l'image → les tribus du premier plan ne sont placées que sur les côtés (`x` hors de 240-840).

## Épisode 48 (`episodes/48-coupe/`) — La coupe du roi (Yusuf 58-82) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « On a retrouvé la coupe du roi dans le sac du plus jeune frère… et c'est Yusuf lui-même qui l'y avait glissée », promesse = « ses frères ont dit sur lui une phrase terrible… sans savoir qu'il était juste devant eux »,
  tenue par la scène « S'il a volé, un frère à lui a déjà volé avant » (verset 77 : « ils parlaient de Yusuf… devant Yusuf », il garda cela en lui) ; question au spectateur « Pourquoi Yusuf a-t-il caché la coupe ? Pour se venger ? » → « Ainsi, Nous avons inspiré ce plan à Yusuf » (verset 76).
  Décor central revisité = la cour des greniers d'Égypte (silos en ruche, mur d'enceinte à frise peinte et porte ouverte sur la route, terrasse de Yusuf à colonnes) ; motif récurrent = la coupe d'or qui scintille et les sacs de grain ; repère = le compteur des onze sacs fouillés (`sacks48`, le dernier = celui de son frère, en or).
- Yusuf (`YUS48`) et Ya'qub (`YAQ48`) = silhouettes blanches au voile de lumière ; Benjamin (`BENJ48`, sarcelle, adulte), les dix frères (`BROS48`), le crieur (`CRIER48`, rouge) et les gardes (`sold35`) sont sans visage ; Allah jamais représenté (lumière, calligraphie). Le nom Benjamin = « selon les exégètes ».
  Les gros plans des mains : un avant-bras sort du cadre (manche blanche à galon d'or pour Yusuf, manche brune pour le garde), jamais de corps ni de visage.
- Le scenes.js est assemblé par `episodes/48-coupe/build.sh` : bibliothèque de l'épisode 47 (lignes 3 à 10865 de son scenes.js, jusqu'avant `// ---------- episode 47 scenes`) + `ep48_lib.js` + `ep48_scenes.js`.
- Nouveaux éléments : `granary48()` (la cour des greniers, décor complet : ciel `skyBlend` gold / day / dusk / night (préréglages `SKY48`), pyramides et palmeraie au loin, route derrière la porte, mur d'enceinte `encWall48()` (pisé enduit, frise bleue et triangles rouges, merlons arrondis, porte à corniche, torches `lamp`),
  silos en ruche `silo48()` / `SILO48` (enduit blanc, trappe en haut, porte basse, échelle, tas de grain), terrasse à colonnes `portico48()` (`PORX48/PORY48/PORH48`, marches, auvent rayé, lanterne), sol de terre battue en perspective (ornières, grains, paille) ; `items(push)` triés par profondeur, `props`, `light`, `tint`, `vision`, `fg` (sac et jarre flous au premier plan) ; `hY48(y)` = taille selon la profondeur),
  `cup48()` (la coupe du roi : coupe d'or sur pied, bandeau gravé géométrique, cabochons turquoise / lapis, nœud de tige, reflet qui glisse `glint`, halo `glow`), `sack48()` (sac de jute : trame, plis, couture, tampon « épi de blé » `stamp`, `mark` = bande peinte ; `open` 0→1 = le lien se défait et le bord se roule sur le grain, `slump` = fouillé, `cup` = la coupe dans le grain),
  `loadedCamel48()` / `loadedCamel48Push()` (chameau bâté de deux sacs, `dist` = marche pilotée par la distance), `searchRow48()` + `ROW48` (les onze sacs en ligne, ouverts un à un `k`, le dernier avec la coupe), `sacks48()` (compteur 0 → 11, placé sous les sous-titres),
  `sackClose48()` (gros plan sur la bouche du sac pleine de grain `grainBed48()` : `put` = une manche blanche dépose la coupe, `bury` / `away`, `lift` = la manche du garde la ressort, grains qui tombent, rayons ; fond = la cour floutée), `sleeve48()` (avant-bras sorti du cadre : manche évasée, galon, main qui serre une tige),
  `hall48()` (la salle d'audience = `egyptHall()` + estrade, tapis, Yusuf debout `yusuf {x, reach}` ; `hH48(y)`), `hallBros48()`, `canaan48()` (Canaan sec : Ya'qub assis sur le tapis devant la maison, Benjamin, les frères ; `give` = Benjamin rejoint ses frères, `plead`, `oath` = mains levées pour le serment, `dua`, `only`),
  `secret48()` (la pièce de nuit `dkRoom` : Yusuf et son frère face à face, lampe, `hand`, `glow`), `caravan48()` (la caravane des frères sur `egyptRoad`), `porter48()` (porteur qui hisse un sac), `crier48()` + `callRings48()` (le crieur, bras levé, ondes du cri), `bros48()` / `BROGRP48`, `benj48()`, `yusufTerrace48()`, `guard48()`, `hero48()` / `heroItems48()` / `hookTexts48()`.
- Piège : un tampon « croix dans un cercle » sur les sacs se lisait comme un symbole religieux → remplacé par un épi de blé.

## Épisode 49 (`episodes/49-montagne/`) — La montagne qui s'effondra : le rendez-vous de Moussa (Al-A'raf 142-145, Ta-Ha 83-84, Al-Qiyama 22-23, Bukhari 554) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Moussa a demandé à voir Allah… et la montagne, devant lui, s'est effondrée en poussière », promesse = « des tablettes où Allah avait écrit pour lui… « toute chose » » (floues au début),
  tenue par la scène des Tablettes (verset 145 : l'écriture apparaît ligne à ligne, puis deux manches blanches les prennent : « Prends-les avec fermeté ») ; question au spectateur « est-ce qu'on verra Allah un jour ? Oui ou non ? » → Al-Qiyama 22-23 + hadith de la pleine lune (Bukhari 554).
  Décor central revisité = la corniche du sommet face au grand pic, de l'autre côté d'une gorge (`tur49`) : nuit étoilée, jours et nuits en accéléré, pic qui s'effondre, aube sur la montagne nivelée, pleine lune ; repère = le compteur des 40 nuits (`nights49` : 30 segments dorés + 10 clairs).
- Moussa (`MUSA49`) et Harun (`HARUN49`) = silhouettes blanches au voile de lumière ; les fils d'Israël sont sans visage. **Allah n'est jamais représenté** : Sa parole = colonne de lumière douce + anneaux ; Sa manifestation à la montagne = faisceau de lumière sans bord (ellipses étirées, jamais de forme) + calligraphie.
  **Le Prophète ﷺ n'est jamais représenté** : le hadith = la pleine lune (`fullMoon49`) + calligraphie. Le jeûne pendant les 30 nuits = « selon les exégètes ». Moussa « foudroyé » = `fallen49` (couché sur le côté, bras tendu, bâton à côté), jamais de chute montrée : éclair blanc puis plan couché.
- Le scenes.js est assemblé par `episodes/49-montagne/build.sh` : bibliothèque de l'épisode 48 (lignes 3 à 11268 de son scenes.js, jusqu'avant `// ---------- episode 48 scenes`) + `ep49_lib.js` + `ep49_scenes.js`.
- Nouveaux éléments : `tur49()` (décor central : ciel `sky40` night / dawn / day / gold + `to`/`k`, `ph` = jours et nuits en accéléré (soleil et lune qui traversent), `moon {x, y, r, ph}` (`ph` ≥ 2 = pleine lune), `sun`, chaînes lointaines + plaine, le pic `peak49()`, crêtes `crags`, corniche `ledge49()` + `ledgeY49(x)` (ligne de sol où l'on pose les pieds),
  `items(push)` triés, `light`/`lightX`, `post`, `fg` (blocs flous), `dark`, `tint`, `vision` ; parallaxe `depth40`), `peak49()` + `peakPts49()` / `peakTop49()` (le pic : `crumble` 0→1 = le sommet s'affaisse en un tertre de gravats (64 % de hauteur en moins au centre), cicatrices claires ;
  `fall` = blocs qui dévalent les flancs (déterministes), `dust` + `spread` = nuage de poussière qui roule, `manif` = faisceau de lumière sans bord sur le sommet), `musa49()` (Moussa sur la corniche : `pose` stand/sit/kneel/`'fallen'`, `walk`, `tablets` = les Tablettes contre la poitrine, `rim`),
  `fallen49()`, `tablets49()` (deux tables de pierre à sommet arrondi, épaisseur, grain, lignes gravées abstraites révélées par `write`, `glow`, `blur`, `sparkle`), `tabletsClose49()` (gros plan sur un rocher plat à l'aube, la montagne nivelée floue derrière ; `take` = deux manches blanches les soulèvent),
  `nights49()` (compteur des 40 nuits), `fullMoon49()` (pleine lune avec mers grises), `camp49()` + `campPeople49()` / `CAMPP49` (le campement `camp34` avec personnages triés par profondeur), `hero49()` / `HERO49` / `hookTexts49()`.
- Pièges : un « faisceau » dessiné en trapèzes laissait des bords et un bas plat visibles → ellipses `glow` étirées (`scale(1, 7)`) ; les traînées de poussière en ellipses pleines faisaient des « pavés » → dégradés radiaux ; la pose `lie` de `figure()` met le keffieh à la verticale (ratée pour un prophète couché) → `fallen49`.

## Épisode 50 (`episodes/50-puits/`) — Le puits de Madyan (Al-Qasas 20-28, Bukhari 2684) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Il a fui l'Égypte, seul, affamé, sans rien… et quelques mots, à l'ombre d'un arbre, lui ont donné un toit, un travail et une épouse », promesse = « huit mots arabes, que je vais te donner » (calligraphie floutée),
  tenue par la scène de l'invocation (verset 24 : les huit mots s'allument un à un sur la voix, `words50`) ; question au spectateur « huit ans ou dix ans ? » → Ibn Abbas (Bukhari 2684) : le terme le plus long et le plus beau, dix ans.
  Décor central revisité = le point d'eau de Madyan (puits de pierre à couvercle, deux auges, grand acacia dont Moussa rejoint l'ombre) : midi avec la foule des bergers, puits désert, heure dorée, crépuscule, années en accéléré ;
  motifs récurrents = l'ombre de l'acacia et la pierre du puits ; repères = la route ÉGYPTE → MADYAN (`route50`), les huit mots (`words50`), les trois médaillons toit / travail / épouse-famille (`three50`), le compteur 8 → 10 ans (`yearCount40`).
- Moussa = silhouette blanche au voile de lumière (`MUSA50`) ; les deux jeunes femmes (`SIS50` : l'aînée en prune = `WIFE40`, puisqu'elle devient son épouse ; la cadette en sarcelle), les bergers (`SHEP50`, `covered: false`) sont sans visage, voiles sombres.
  **Le vieil homme n'est jamais montré** (Shu'ayb pour certains savants, discuté, signalé à l'écran) : sa maison, sa lampe, son coussin et son bâton contre le mur (`room50`). Pieds nus / feuilles = « selon les exégètes » ; la pierre que dix hommes soulevaient = « selon un récit cité par Ibn Kathir » ('Umar).
- Le scenes.js est assemblé par `episodes/50-puits/build.sh` : bibliothèque de l'épisode 49 (lignes 3 à 11506 de son scenes.js, jusqu'avant `// ---------- episode 49 scenes`) + `ep50_lib.js` + `ep50_scenes.js`.
- Nouveaux éléments : `madyan50()` (décor central : ciels `SKY50` day / gold / dawn / dusk / night + `to`/`k`, soleil, crêtes rouges de Madyan, petite ville et palmeraie au loin à gauche, acacias lointains, sol de sable plus sombre et herbeux autour de l'eau ;
  `crowd` = bergers `SHEPS50` + troupeau `FLOCK50` (moutons et chèvres), `sisters` {x, y, reach, reach0, walk, dir, only (1 = l'aînée seule, 2 = la cadette seule, 3 = le troupeau seul), flock, flockDx/flockDy}, `lid`, `bkt`, `hand` (corde du seau jusqu'à une main), `water`, `items(push)` triés par profondeur,
  `rays`, `shadeA`, `lamp`, `vision`, `dark`, `tint` ; `hY50(y)` = taille selon la profondeur), `well50()` (puits en pierres appareillées : margelle usée par les cordes, cadre en bois, poulie, corde, seau de cuir qui remonte plein `bkt` ; couvercle = meule de pierre épaisse `lid` 0 → 1 : soulevée puis posée au sol devant la margelle, `glow`),
  `trough50()` (auge de pierre avec eau qui miroite), `acacia50()` (grand acacia parasol : tronc tordu qui se divise, couronne plate en couches, `nt`, `gold`, `wind`) + `shade50()` (flaque d'ombre tachetée de soleil), `desert50()` (désert sous un acacia, Moussa qui cueille des feuilles),
  `room50()` (la maison du vieil homme la nuit = `dkRoom` : tapis, lampe, coussin et bâton du vieil homme absent, `daughter`, `sisters2`, `musa`, `glow`), `musa50()` / `seat50` / `elder50` / `pull50` (Moussa qui hisse le seau, corde dans sa main levée) / `drink50` (moutons à l'auge), `lapse50()` (les années au puits : le ciel tourne aube → jour → or → crépuscule),
  `words50()` (les huit mots arabes de l'invocation, de droite à gauche sur deux lignes, allumés un à un, pastilles 1 à 8, `blur` = promesse), `three50()` (trois médaillons à pictogrammes), `tenMen50()` (dix silhouettes → une seule en blanc), `route50()`, `band50()` (bande sombre derrière un texte placé bas), `hero50()` / `hookTexts50()`.
- Piège : le couvercle posé à droite du puits tombait derrière l'auge de droite (dessinée après) → il est posé au sol devant la margelle ; une figure à `y` > 1750 sur ce sol devient énorme dès que la caméra zoome (`hY50`) : garder les personnages entre 1550 et 1740.

## Épisode 51 (`episodes/51-vigne/`) — Le jugement de la vigne (Al-Anbiya 78-79, Bukhari 7352, Muslim 1716) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Des moutons ont tout dévoré dans un champ, en une seule nuit… et deux prophètes, un père et son fils, ont rendu deux jugements différents », promesse = « le jugement du fils tenait dans un simple bol de lait » (bol flou),
  tenue par la scène du jugement de Soulayman (gros plan : la cruche verse le lait dans le bol, la laine, l'agneau) ; question au spectateur « qui avait raison, le père ou le fils ? » → « Nous l'avons fait comprendre à Soulayman, et à chacun Nous avons donné sagesse et science » (verset 79) + hadith des deux récompenses.
  Décor central revisité = la vigne à hauteur d'homme (mûre au couchant → broutée la nuit → dévastée à l'aube → soignée → repousse saison après saison → mûre) ; motifs = grappes et moutons ; repères = les deux jugements (`two51`) et les quatre saisons (`grow51`).
- Dawud (`DAW51`) et Soulayman enfant (`SUL51`, `child: true`) = silhouettes blanches au voile de lumière ; le propriétaire (`OWN51`, rouille), le berger (`SHEP51`, bleu ardoise) et la cour (`COURT51`) sont sans visage ; Allah jamais représenté ; le Prophète ﷺ seulement nommé (médaillons d'or `rewards51`).
  Vigne, premier jugement, jugement de Soulayman, « onze ans », « Dawud adopta » = « selon les exégètes / les récits » (Ibn Mas'ud, Ibn Abbas via al-Tabari, Ibn Kathir, al-Qurtubi).
- Le scenes.js est assemblé par `episodes/51-vigne/build.sh` : bibliothèque de l'épisode 50 (lignes 3 à 11799 de son scenes.js, jusqu'avant `// ---------- episode 50 scenes`) + `ep51_lib.js` + `ep51_scenes.js`.
- Nouveaux éléments : `vineyard51()` (la vigne à hauteur d'homme : ciel `skyStops`, nuit étoilée + teinte lunaire `night`, ville sur sa colline avec lampes, oliviers, cinq rangs de treilles `VY51`/`VS51`, allée centrale ; `eat` (nombre ou fonction de x), `ripe`, `sheep` = moutons triés par profondeur ET intercalés entre les rangs, `items(push)`, `light`, `vision`, `fg` ; `hY51(y)`),
  `vine51()` (= `vine41` sans effondrement, avec `eat` : feuilles et grappes broutées → tiges vertes, rafles nues, feuilles et grains piétinés au sol ; `ripe`), `sheep51()` (mouton qui marche, pattes pilotées par `sheepStep51(dist, s)`, `graze`, `browse` = tête levée dans la vigne, `lamb`, `night`),
  `nightFlock51()` (le troupeau entre par la gauche et se disperse), `browse51()` / `GRAZE51`, `court51()` (= `court35` : Dawud assis sur le trône, Soulayman debout à côté `sk {x, reach, walk, a}`, le propriétaire et le berger devant, courtisans ; `light` = halo et anneaux sur Soulayman),
  `milk51()` (gros plan : bol en bois sur une pierre, la cruche tenue par une manche `sleeve48` verse le lait `pour`/`fill`, panier de laine `wool`, brebis et agneau flous `lamb`, vigne floue derrière), `two51()`, `grow51()`, `rewards51()`, `sheepIcon51()` / `grapeIcon51()`, `hero51()` / `hookTexts51()`.
- Piège : `milk51` dessine son fond avec `blurLayer` : remettre la transformation à l'identité AVANT (sinon la caméra de `vineyard51` s'ajoute à celle du gros plan).

## Épisode 52 (`episodes/52-kaab/`) — Ka'b et les cinquante jours de silence : les trois qui restèrent en arrière (At-Tawba 117-119, Bukhari 4418, Muslim 2769) · « Histoires du Coran »
- Modèle de l'épisode 29 : accroche « Pendant cinquante jours, toute une ville a refusé de lui adresser la parole… jusqu'à ce qu'Allah parle de lui dans le Coran », promesse = « une simple lettre, jetée au feu » (lettre et four flous),
  tenue par la scène de la lettre du roi de Ghassan (gros plan : la manche du Nabatéen tend la lettre, elle se déroule, puis elle tombe dans le four et brûle) ; question au spectateur « à sa place : une excuse inventée… ou la vérité ? » → At-Tawba 119 « soyez avec les véridiques ».
  Décor central revisité = le toit de Ka'b au-dessus de Médine (midi de la récolte → poussière de l'armée qui part → nuits seules → aube du 50e jour, le crieur sur le mont Sal', le cavalier) ; second décor = la ruelle de Médine (passants qui ne répondent plus, marché, four) ;
  motifs = les palmiers chargés de dattes et les anneaux du salut auquel personne ne répond ; repère = le compteur des jours (`days52`, 40 → 50).
- **Le Prophète ﷺ n'est jamais représenté, ni silhouette ni lumière** : dans la mosquée (`mosque52`), le cadre s'arrête avant lui (compagnons assis vus de dos tournés vers la gauche hors champ) ; ses paroles = calligraphie. Ka'b (`KAB52`, bleu ardoise), Abu Qatada (`QAT52`, olive), le Nabatéen (`NAB52`, rouille) et les gens de Médine (`MED52`) sont sans visage. Allah jamais représenté. Pas de bataille : l'armée = nuage de poussière au loin.
- Le scenes.js est assemblé par `episodes/52-kaab/build.sh` : bibliothèque de l'épisode 51 (lignes 3 à 12050 de son scenes.js, jusqu'avant `// ---------- episode 51 scenes`) + `ep52_lib.js` + `ep52_scenes.js`. `SKY40.dusk` ajouté (crépuscule).
- Nouveaux éléments : `medina52()` (décor central : le toit de Ka'b, ciels `sky40`, Uhud au loin, `army` 0→1 = colonne de chameaux et poussière qui part vers le nord, champs de lave noire, `sal52()` = le mont Sal' (double sommet, strates, sentier, `crier` = petit crieur au sommet + anneaux d'appel ; `salTop52()`),
  palmeraies et maisons à toits plats (`lamps` la nuit), `rider {x}` = cavalier au galop, parapet arrière `parapet52()` + sol du toit (`ROOF52`, `hR52(y)`), `shade` = abri de palmes `arish52()`, natte `mat52()`, jarre, `lampOn`, `kab {…}`, `items(push)` triés, `heat`, `light`, `narrow` = murs d'obscurité qui se resserrent `narrow52()` (« la terre leur parut étroite »), `vision`, `dark`, `tint` ; parallaxe `depth40`),
  `lane52()` (la ruelle : rangée de maisons, palmiers derrière, sol battu ; `walkers` = passants en cycle qui bouclent HORS champ (`frac52`, pas de saut visible), `fgWalkers` flous au premier plan, `people`, `kab`, `greet` = instant du salut (anneaux sans réponse), `market` = étals + chameau (`camelX`), `oven`, `hL52(y)`),
  `garden52()` (le jardin d'Abu Qatada : palmiers chargés, canal, mur en briques `GW52`/`GWH52` ; `kab` agenouillé SUR le mur, `qat` de dos), `mosque52()` + `trunk52()` (mosquée de Médine : piliers en troncs de palmier en perspective, toit de palmes avec fentes de soleil, porte en arc lumineuse, compagnons assis, `group` = hommes qui s'excusent en gesticulant),
  `letter52()` (lettre de parchemin, écriture abstraite jamais lisible, sceau, `open`, `burn` = bord incandescent qui ronge la feuille), `letterClose52()` (la lettre passe de la manche du Nabatéen à celle de Ka'b, marché flou derrière), `tannur52()` (gros plan sur la bouche du four : braises, flammes `flame30`, `drop` / `burn` / `ash`, `hand`),
  `days52()` (compteur des jours : grand chiffre + 50 barrettes), `route52()` (Médine → Tabouk), `three52()` (Ka'b, Murara, Hilal), `eighty52()` (les 80 hommes), `WALK52` / `FGW52`, `hero52()` / `hookTexts52()`.
- Pièges : `at('heat', 'appela')` attrapait « s'appelait » (l'apostrophe est retirée en tête de mot) → `at(…, 'appela', 1)` ; la porte de la mosquée en simple rectangle blanc faisait des « barres » lumineuses → arc plus large et lumière adoucie ; avec la parallaxe `depth40`, pour cadrer le sommet du Sal' il faut viser cx ≈ -240, cy ≈ 790.

## Nouvelle série « Mises en situation » — épisode 1 (`episodes/S01-ouf/`) : « Ouf ! », le respect de la mère (Al-Isra 23-24, Bukhari 5971) · demande d'Ange du 30/11/2026
- Format : une scène de la vie de tous les jours (famille d'aujourd'hui, histoire inventée, signalée à l'écran) d'où l'on dégage une leçon du Coran avec le verset et sa calligraphie ; même construction que l'épisode 29
  (accroche « Il a soufflé « Ouf ! » à sa mère… et le Coran interdit même ce tout petit mot », promesse = l'assiette posée sur son bureau, question au spectateur, leçon, appel « Quelle situation veux-tu voir… »).
  Numérotation à part (`S01`, `S02`…), `seriesTagS1()` = « MISES EN SITUATION · ÉPISODE N ».
- Tous les personnages sont sans visage ; le garçon (`YANIS`, sweat bleu, `hood: false` + cheveux `hairS1()`, jamais en blanc) et la mère (`MAMA`, abaya prune, hijab sombre) ; le Prophète ﷺ est seulement nommé.
- Le scenes.js est assemblé par `episodes/S01-ouf/build.sh` : bibliothèque de l'épisode 40 (jusqu'avant `// ---------- episode 40 scenes`) + `s01_lib.js` + `s01_scenes.js`.
- Nouveaux éléments (intérieur moderne) : `homeS1()` (la pièce principale, décor central : plafond et parquet en perspective `floorS1()` (point de fuite `VPX/VPY`), murs à papier peint `wallS1()`, porte de chambre `doorS1()` (`open`, lumière qui passe),
  calligraphie encadrée, horloge, fenêtre sur la ville la nuit (`skyline`), rideaux, lampadaire, canapé `SOFA`, tapis, table basse et verre de thé, coin cuisine `CNT` (placards, crédence en carreaux, évier, cuisinière et marmite qui fume), table ronde `TABLEX` (`table` = assiettes posées, `feast`) ; `dim`, `items`, `post`),
  `roomS1()` (la chambre : lit, poster étoilé `star8`, étagère, fenêtre, bureau `DESK` avec lampe, Coran sur son lutrin `rehal` (`book` = lueur), assiette `plate` + `steam`), `boyS1()` / `boySofaS1()` (assis avec la tablette `tabletS1()`), `mamaS1()` (`stack` = pile d'assiettes, `plate`),
  `hugS1()` (la mère penchée sur son fils serré contre elle), `plateS1()` (couscous fumant), `stackS1()`, `bigOufS1()` (« OUF ! » qui claque), `bamS1()` (porte claquée), `quoteS1()`, `ctaTextS1()`, `heroS1()` / `hookTextsS1()`. `hS1(y)` = taille selon la profondeur.
- Piège : `hS` et `DOORX` existaient déjà dans la bibliothèque (identifiants en double = plus rien ne s'affiche) → suffixe `S1` partout.
- **Voix séparées** (demande d'Ange du 30/11/2026) : dans chaque « Mise en situation », le texte est aussi donné réplique par réplique, avec le personnage qui parle (NARRATEUR / l'enfant / la mère…), numérotées dans l'ordre, puis un bloc à copier-coller par voix (section « Voix séparées » de SCRIPT_VOIX_OFF.md, et dans le message à Ange). **Dans les blocs à copier-coller, pas de numéros (« 01. »…) devant les répliques** (demande d'Ange du 02/12/2026) : une réplique par ligne, texte seul ; les numéros restent seulement dans la liste « Dans l'ordre ». Ange peut renvoyer un fichier monté ou un fichier par réplique (`01_narrateur.mp3`…) : on les met bout à bout dans l'ordre (~0,4 s de silence entre deux) en `voix_off.mp3`, puis `align_ctc.py` + make.sh comme d'habitude.
- **Voix générées à plusieurs personnages** (demande d'Ange du 30/11/2026 pour S01) : `episodes/S01-ouf/gen_voices.py` (+ `tools/voices/vlib.py`, tiré de tts_local.py) synthétise chaque réplique avec la voix de son personnage (Piper, modèles sherpa-onnx dans `~/tts` : téléchargés depuis les releases GitHub `k2-fsa/sherpa-onnx` « tts-models » (vits-piper-fr_FR-upmc-medium, -siwis-medium) et `rhasspy/piper` 2023.11.14-2 pour espeak-ng ; `chmod +x ~/tts/piper/espeak-ng`).
  Narrateur = upmc « pierre », grave (hauteur ×0,9) et rapide (1,2), calé sur la voix de l'épisode 29 (~107 Hz, ~16 car./s) ; mère = siwis (1,08) ; enfant = upmc « jessica » plus aiguë (×1,17). Sortie `audio/NN_id.mp3` + `.json` (alignement mot à mot), `"voice": "local"` dans script.json, puis make.sh. `voix_off_generee.mp3` = la piste voix seule.

## Mises en situation — épisode 2 (`episodes/S02-colere/`) : la colère, « Tu as tout gâché ! » (Al-Imran 134, Bukhari 6114, Muslim 2609)
- Accroche « Son petit frère venait de ruiner une semaine de travail… et elle a choisi de ne pas crier » ; promesse = la grande tache orange sur son dessin (« attends de voir ce qu'elle est devenue »), tenue par la scène du soleil
  (elle trace des rayons autour de la tache, qui devient un soleil couchant au-dessus de la mosquée) ; question au spectateur « tu as crié… ou tu t'es retenu ? » → Al-Imran 134 ; hadith du fort qui se maîtrise (Bukhari 6114, Muslim 2609).
  Décor central revisité = le salon de S01, le tapis dégagé ; motif récurrent = le dessin (ciel bleu → tache → soleil) ; première image = dernière (le verre en l'air au-dessus du dessin).
- Personnages sans visage : Inès, la grande sœur (`INES`, robe sarcelle, hijab bleu nuit — jamais de voile clair) et Rayan, le petit frère (`RAYAN`, sweat moutarde, cheveux `hairS1`, jamais en blanc) ; le père est seulement évoqué ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S02-colere/build.sh` : bibliothèque de S01 (jusqu'avant `// ---------- « Mises en situation » episode 1 scenes`) + `s02_lib.js` + `s02_scenes.js`.
- Nouveaux éléments : `homeS2()` (le salon de S01 sans table basse, tapis agrandi, canapé bleu, cartable `backpackS2()`, dessin d'enfant au mur, bouteille de jus et coupe de fruits ; options de `homeS1` + `sheet` (options du dessin posé au sol), `glassFloor`, `red` = bouffée de colère),
  `drawingS2()` (le dessin dans son repère 900x640 : ciel aux crayons `sky` 0→1 colorié de gauche à droite, mosquée à coupole, minaret, palmier, fleurs, signature ; `stain` = tache de jus qui s'étale, `sun` = cercle puis 14 rayons tracés un à un, `glowS` = le soleil s'allume + oiseaux, `dusk` = ciel de couchant),
  `sheetFloorS2()` (le dessin à plat sur le sol en perspective + crayons), `sheetCloseS2()` (gros plan vu de dessus : tapis `rugTopS2()`, crayons `pencilS2()`, boîte de crayons, verre renversé et flaque `glass`, main qui dessine `hand` → `closeHandS2()` (manche, poignet, main, crayon), `artPt()` = point du dessin à l'écran),
  `glassS2()` (verre de jus, `tilt`, `fill`), `juiceS2()` (jus qui s'échappe du verre en vol : traînée + gouttes qui tombent sur le dessin et éclaboussent), `spillItems()` / `heroS2()` (`sp` 0→1 = Rayan trébuche, le verre vole, le jus tombe, la tache s'étale), `inesS2()` / `rayanS2()` (`glass` dans la main), `hugS2()` (la grande sœur à genoux serre son petit frère), `seriesTagS2()`.
- Piège : `at()` normalise « œ » en rien (« sœur » → « sur », « cœur » → « cur ») → caler sur un autre mot ; « qu'Allah » n'est pas compté comme « Allah ».

## Mises en situation — épisode 3 (`episodes/S03-moquerie/`) : la moquerie, « Elles tiennent avec du scotch ! » (Al-Hujurat 11, Sahih Muslim 2564)
- Accroche « Toute la classe a rigolé de ses baskets scotchées… et personne ne savait pourquoi il les portait » ; promesse = le scotch gris sur sa basket (« attends de savoir pourquoi il est là »), tenue par la scène de la boulangerie
  (sa petite sœur Nour porte des baskets neuves : « Maman pouvait en acheter qu'une paire. J'ai dit : pour Nour. ») ; hadith « Il suffit comme mal à quelqu'un de mépriser son frère musulman » (Muslim 2564) ;
  question au spectateur « tu t'es déjà moqué de quelqu'un… sans savoir ce qu'il vivait ? » → Al-Hujurat 11 (« ceux-ci sont peut-être meilleurs qu'eux »). Décor central revisité = la cour de l'école (lundi, puis le lendemain) ;
  motif récurrent = les baskets en gros plan (scotchées / neuves de Nour / blanches d'Ilyès à côté des scotchées à la fin) ; première image = dernière (la cour, Ilyès qui montre du doigt, les copains qui rient).
- Personnages sans visage : Ilyès (`ILYES`, veste bordeaux, baskets blanches), Sofiane (`SOFIANE`, sweat ardoise, cartable, baskets scotchées — jamais en blanc), Nour (`NOUR3`, manteau rose, foulard rose foncé), deux copains (`KIDA3` vert, `KIDB3` orange) ; le Prophète ﷺ seulement nommé.
  Astuce : la couleur `inner` (la robe longue de figure()) = la couleur du pantalon, reprise dans les gros plans de chaussures.
- Le scenes.js est assemblé par `episodes/S03-moquerie/build.sh` : bibliothèque de S02 (jusqu'avant `// ---------- « Mises en situation » episode 2 scenes`, ligne trouvée par grep) + `s03_lib.js` + `s03_scenes.js`.
- Nouveaux éléments (extérieurs modernes) : `yardS3()` (la cour d'école, décor central : ciel du matin et nuages qui dérivent, ville lointaine, façade à deux étages de fenêtres avec dessins d'enfants, entrée vitrée sous auvent « ÉCOLE », horloge, soubassement en briques,
  bitume en perspective (`VPX3/VPY3`, `gxS3()`), lignes de terrain, marelle, feuilles mortes, platane d'automne `treeS3()` (feuilles qui tombent), banc `benchS3()`, panier de basket `hoopS3()`, enfants au fond (l'un dribble) ; `next` = le lendemain, `memory` = souvenir bleuté, `dim`, `items`, `post`),
  `streetS3()` (la rue au coucher du soleil : immeubles à balcons en fer forgé et fenêtres qui s'allument, boulangerie à devanture verte, enseigne dorée, store rayé, vitrine de baguettes / pains / croissants, porte vitrée, cageots du primeur, réverbère, trottoir en perspective, chaussée ; `night` 0→1),
  `shoeCloseS3()` (gros plan à hauteur des chaussures, fond flou cour / rue `bg: 'street'`, `pairs` de `pairS3()` = deux pieds + bas de pantalon, `hop` = sautille, ombre qui reste au sol ; raccourcis `PSO()` / `PNO()` / `PIL()`),
  `sneakerS3()` (basket de profil : semelle, empeigne, languette, lacets ou scratch `velcro`, bande latérale, `tape` = scotch gris enroulé sur le bout avec bout arraché, `worn` = usée, semelle décollée, `fresh` = neuve et brillante),
  `shoesS3()` (les baskets dessinées sur les pieds d'une figure debout, même calcul que les sandales de figureRaw, marche comprise), `kidS3()` (enfant : cheveux, cartable `bag`, baskets, `laugh` = se balance en riant), `haS3()` (« HA ! » qui montent à côté d'une tête),
  `groupS3()` / `heroS3()` / `hookTextsS3()`, `baguetteS3()`, `kidHand3()` (= `handOf()` corrigé pour un enfant, réduit de 0,82 par figure()), `seriesTagS3()`.
- Piège : `handOf()` et `stepOf()` sont calculés pour un adulte ; pour un enfant (`child: true`), multiplier la taille par 0,82 (`stepOf(dist, h * 0.82)`), sinon les pieds glissent et la main tombe à côté de l'objet.

## Mises en situation — épisode 4 (`episodes/S04-mensonge/`) : le mensonge, « Seize sur vingt ! » (At-Tawba 119, Bukhari 6094, Muslim 2607)
- Accroche « Il a dit seize au lieu de six… et son père l'a annoncé à toute la famille » ; promesse = la copie pliée en quatre au fond du cartable (« attends de voir où elle finit »), tenue par la scène du frigo
  (les deux copies aimantées côte à côte : « le six de la vérité, et le treize du travail ») ; hadith « La vérité mène à la bonté… et le mensonge mène au mal » (Bukhari 6094, Muslim 2607, abrégé et signalé) ;
  question au spectateur « tu as déjà menti pour éviter les problèmes ? » → At-Tawba 119 (« soyez avec les véridiques »). Décor central revisité = le salon de S01 (dîner sur la meida, aveu au canapé, frigo) ;
  motif récurrent = la copie (à plat, pliée, au fond du sac qui luit en rouge la nuit, dépliée, sur le frigo) ; première image = dernière (le père debout, le téléphone à l'oreille, Adam figé à la meida).
- Personnages sans visage : Adam (`ADAM4`, sweat indigo, pantalon sombre, jamais en blanc), le père (`PAPA4`, gilet bleu nuit sur qamis gris, cheveux courts et barbe `hairS4(..., { beard: 1 })`) ; Mamie et la famille = seulement des messages sur le téléphone ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S04-mensonge/build.sh` : bibliothèque de S03 (jusqu'avant `// ---------- « Mises en situation » episode 3 scenes`, ligne trouvée par grep) + `s04_lib.js` + `s04_scenes.js`.
- Nouveaux éléments : `homeS4()` (le salon de S01 revu : table basse remplacée par une meida `sofraS4()` (`food` = tajine qui fume, pain, verres de thé ; `books` = manuel, cahier, trousse), frigo `fridgeS4()` (dessin d'enfant, calendrier, aimants, `n` = copies affichées, `put` = la 2e glisse en place),
  horloge au-dessus de la porte, calligraphie encadrée plus basse et décalée pour laisser le haut de l'image aux textes, cartable `bag: { glow }` près du canapé ; `sofra`, `fridge`, `bag`, `items`, `dim`, `post`),
  `copyS4()` (la copie de maths en 600x820, face dessinée une fois en cache `copyFaceS4()` : lignes, marge, exercices, croix / coches, note entourée au stylo rouge `circle` 0→1 (« 6/20 » ou « 13/20 »), commentaire ; `fold` 0→1 = pliage en deux puis en quatre, l'encre rouge se voit par transparence ; `crease` = plis visibles une fois dépliée),
  `foldedS4()` (la copie pliée, petite), `copyCloseS4()` (gros plan sur le bureau vu de dessus `deskTopS4()`, `hands` = deux mains qui tiennent la feuille `handPinchS4()`), `bagCloseS4()` (le cartable ouvert en gros plan : cahiers, `drop` = la copie descend tenue par la main, `red` = lueur rouge),
  `chatS4()` (le groupe « Famille » sur le téléphone du père : `type` = message tapé lettre par lettre, `n` = réponses qui arrivent avec un cœur ; main qui tient le téléphone), `phoneS4()`, `heartS4()`, `papaS4()` (`phone`, `copy`), `adamS4()` (`bag` sur le dos, `folded`), `hugS4()`, `adamBedS4()` (couché sous la couverture qui respire),
  `kidHand4()`, `quoteS4()` / `topShadeS4()` (ombre du haut plus dense : les textes restent lisibles sur les murs clairs), `seriesTagS4()`, `heroS4()` / `hookTextsS4()`.
- Piège : sur le frigo blanc les textes du haut ne se lisent plus → `dim` sur ces plans ; et ne jamais mettre la calligraphie du mur derrière les textes (cadrer `cy` en conséquence).

## Mises en situation — épisode 5 (`episodes/S05-monnaie/`) : rendre la monnaie, « Dix euros de trop » (Al-Baqara 188, At-Tirmidhi 2518)
- Accroche « La boulangère lui a rendu dix euros de trop… et personne ne l'aurait jamais su » ; promesse = le billet rouge serré dans sa main (« attends de savoir qui l'attendait vraiment »), tenue par le retour à la boulangerie
  (la jeune vendeuse recompte sa caisse : « Il me manque dix euros… C'est mon premier jour ») ; hadith « Laisse ce qui te fait douter pour ce qui ne te fait pas douter » (At-Tirmidhi 2518, hasan sahih ; An-Nawawi n° 11) ;
  question au spectateur « si on te rendait trop de monnaie… tu dirais quelque chose ? » → Al-Baqara 188 (« ne dévorez pas mutuellement et illicitement vos biens »). Décor central revisité = la boulangerie (dehors : la rue de S03 au crépuscule ; dedans : `bakeryS5`) ;
  motif récurrent = le billet de 10 € (dans la paume, le poing qui se ferme dessus, posé sur le comptoir) ; première image = dernière (Lina sur le trottoir, la monnaie dans la main ouverte, le billet qui luit).
- Personnages sans visage : Lina (`LINA5`, 10 ans, manteau olive, hijab bordeaux, baskets bordeaux — jamais en blanc ; `hood: true` = vrai hijab drapé, contrairement à `kidS3`), Mamie (`MAMIE5`, abaya bleu ardoise, hijab mauve, un peu voûtée),
  la vendeuse (`VEND5`, gilet vert, tablier beige = `inner`, hijab prune), deux clients (`CLA5` barbu, `CLB5`) ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S05-monnaie/build.sh` : bibliothèque de S04 (jusqu'avant `// ---------- « Mises en situation » episode 4 scenes`) + `s05_lib.js` + `s05_scenes.js`.
- Nouveaux éléments : `bakeryS5()` (l'intérieur de la boulangerie : plafond et suspensions, étagères de baguettes en paniers d'osier / boules / couronnes, ardoise des prix, porte vitrée sur la rue (`door` 0→1 + clochette qui se balance), vitrine avec le store vu de dedans,
  carrelage en damier en perspective (`VPX5/VPY5`, `gx5()`), comptoir `counterS5()` (`CT5` : façade en bois, plateau de marbre, vitrine réfrigérée de croissants et tartelettes, caisse avec afficheur `till`, sacs en papier, `coins` = pièces étalées, `billTop` = le billet posé) ; `queue`, `items`, `dim`, `tint`, `post`),
  `streetS5()` (la rue de S03 + `papeterieS5()` : papeterie bleue à côté de la boulangerie, carnet à paillettes en vitrine), `vitrineS5()` (gros plan sur la vitrine : carnet « Mes secrets » à paillettes scintillantes, étiquette « 9,90 € » `tag`, reflets),
  `handCloseS5()` (la main ouverte vue de dessus, la monnaie et le billet ; `close` 0→1 = le poing se ferme sur le billet `fistS5()` ; fond flou mis en cache `blurBgS5('street' | 'shop')`), `counterCloseS5()` (le comptoir de marbre vu de dessus, `slide` = le billet glissé par une main d'enfant, `vend` = la main de la vendeuse),
  `billS5()` (billet générique, 10 rouge / 5 gris-bleu, `glowK`), `coinS5()`, `baguetteS5()`, `linaS5()` (`bread` = baguette sous le bras, `bill`, `billS`), `mamieS5()`, `vendS5()` (`bread`, `bill`), `custAS5()` / `custBS5()`, `hugS5()`, `heroS5()` / `hookTextsS5()`, `seriesTagS5()`.
- Pièges : `star8` existait déjà (→ `starS5`) ; `at('home', 'mais')` tombait sur « maison » (→ 2e occurrence) ; dans la boutique, garder `cy` ≤ 1200 en plan moyen pour que la tête de la vendeuse ne passe pas sous les textes du haut ; sit pose de figure() ignore `reach` (Mamie donne le billet debout).

## Mises en situation — épisode 6 (`episodes/S06-voisine/`) : le voisin, « Tu peux m'aider ? » (An-Nisa 36, Bukhari 6014, Muslim 2624)
- Accroche « Il a fait semblant de ne pas entendre sa voisine de quatre-vingts ans… et au fond de son sac, il y avait un cadeau pour lui » ; promesse = le sac de courses à fleurs (« attends de voir ce qu'il cachait »), tenue devant la porte de Madame Simone
  (elle en sort un paquet de madeleines étiqueté « Pour Bilal » : « Je les avais achetées pour toi. Tu me dis toujours bonjour. » — « Pardon, Madame… je vous avais entendue. ») ; hadith « Jibril n'a cessé de me recommander le voisin… » (Bukhari 6014, Muslim 2624) ;
  question au spectateur « tu as déjà fait semblant de ne pas voir quelqu'un qui avait besoin d'aide ? » → An-Nisa 36 (« le voisin proche et le voisin lointain »). Décor central revisité = la cage d'escalier de l'immeuble (hall, puis 5e étage, puis 2e) ;
  motifs récurrents = le sac à fleurs, la canne (« TOC… TOC… »), les numéros d'étage peints ; première image = dernière (le hall : Madame Simone tend la main, Bilal monte déjà l'escalier, écouteurs aux oreilles).
- Personnages sans visage : Bilal (`BILAL6`, 12 ans, veste rouille, pantalon sombre, cartable bleu nuit, écouteurs sans fil — jamais en blanc), Madame Simone (`SIMONE6`, 80 ans, manteau camel, foulard lavande, canne, un peu voûtée), la mère (`MERE6`, abaya sarcelle, hijab sombre) ; le Prophète ﷺ seulement nommé, Jibril jamais représenté.
- Le scenes.js est assemblé par `episodes/S06-voisine/build.sh` : bibliothèque de S05 (jusqu'avant `// ---------- « Mises en situation » episode 5 scenes`) + `s06_lib.js` + `s06_scenes.js`.
- Nouveaux éléments : `stairsS6()` (la cage d'escalier en coupe, décor central : hall au rez-de-chaussée `hallS6()` (boîtes aux lettres, porte vitrée sur la rue, vélo sous l'escalier, panneau d'affichage, sol carrelé au premier plan) + 5 étages ;
  géométrie `FY6(k)` (palier de l'étage k, à droite), `HY6(k)` (demi-palier, à gauche), volées en zigzag : `F(k)` devant (plus claire, rampe en fer `railS6()` dessinée devant les personnages) et `B(k)` derrière, contre le mur (main courante en bois) ;
  `fLine6(k, x)` / `bLine6(k, x)` = ligne des pieds sur les marches, `treadY6(k, i)` = dessus de la i-ème marche ; murs à soubassement vert `wallS6()`, fenêtres sur la ville `winS6()`, numéros d'étage `numS6()`, minuterie orange `switchS6()`, plafonniers `lampS6()`,
  portes d'appartement `doorS6()` (`open` = la porte s'ouvre sur un intérieur éclairé, numéro, judas, paillasson), ascenseur `liftS6()` (affiche « EN PANNE ») ; options `openA` / `openB` = { k, v }, `back` (personnages sur les volées arrière, dessinés derrière les volées avant), `items`, `lamps`, `sun`, `dim`, `tint`, `post`),
  chemins dans l'escalier `pathPts6()` / `pathAt6()` (points [x, y, `onF6(k)` | `onB6(k)`] : la position suit exactement la ligne des marches et dit sur quelle couche est le marcheur ; `walker6()`), `bagS6()` (sac de courses à fleurs, posé ou `hang` = porté à la main, baguette / poireaux / lait qui dépassent, `glowK`),
  `madeleineS6()` (paquet de madeleines, ruban rouge, étiquette « Pour Bilal »), `bilalS6()` (`buds` = écouteurs 0→1, `bags` = un sac dans chaque main, `packet`), `simoneS6()` (canne dans la main libre, devant elle ; dans l'autre main quand elle tend le bras ; posée contre la marche quand elle est assise `sitCane`),
  `mereS6()`, `adultS6()` (comme `adultS5` avec des crochets `before`/`after` dessinés dans le `lean`), `caneS6()` / `crookS6()`, `notesS6()` (notes de musique qui sortent des écouteurs), `tocS6()` (« TOC » qui claque), `bagCloseS6()` (gros plan sur le sac, `pull` = une vieille main `oldHandS6()` en sort le paquet),
  `caneCloseS6()` (gros plan latéral sur les marches : chaussures de vieille dame `shoeOldS6()`, bas du manteau, canne qui frappe la marche suivante ; `step` continu, une marche par cycle ; `caneTipS6()` = position du bout de la canne à l'écran pour caler le « TOC »), fonds flous en cache `BG6` / `blurBgS6()`, `heroS6()` / `hookTextsS6()`, `seriesTagS6()`.
- Pièges : dans `pathAt6`, la couche (et la ligne des marches) d'un segment est donnée par son point d'ARRIVÉE (sinon le palier qui suit une volée arrière restait « derrière ») ; la volée arrière B(k) passe derrière la volée avant F(k+1) : un personnage sur B(k) est en partie caché, c'est voulu ;
  l'écouteur blanc posé au milieu de la tête se lisait comme un œil → le placer à l'arrière de la tête (`hx - d * 15 * s`) ; un objet tendu à hauteur de taille se perd devant les sacs posés → `armUp` (~0,35) pour le lever au-dessus.

## Mises en situation — épisode 7 (`episodes/S07-priere/`) : la prière à son heure, « Encore une partie ! » (An-Nisa 103, Bukhari 527, Muslim 85)
- Accroche « Il a répondu « encore une partie » à son grand-père… et le soleil a failli se coucher sur sa prière » ; promesse = le petit tapis vert au coin replié (« attends de savoir à qui il appartenait »), tenue en gros plan :
  Papi caresse le tapis, le coin se déplie sur le prénom brodé « Samir » (« C'était celui de ton père, quand il avait ton âge. Je l'ai gardé pour toi. ») ; question au spectateur « combien de fois tu as dit « encore une partie » à l'heure de la prière ? »
  → An-Nisa 103 (« une prescription à des temps déterminés ») ; hadith « l'œuvre la plus aimée d'Allah : la prière à son heure » (Bukhari 527, Muslim 85). Décor central revisité = le salon de S01 tourné vers la fenêtre ;
  repère qui avance = le soleil qui descend derrière les immeubles + l'horloge ; motif récurrent = le petit tapis vert (vide, qui luit, puis Ayoub dessus) ; première image = dernière (Ayoub sur le canapé, Papi assis sur son tapis avec son chapelet, le tapis vert vide, coucher de soleil).
- Personnages sans visage : Ayoub (`AYOUB7`, 11 ans, sweat violet, jamais en blanc ; `wrap` = couleur des cheveux, vue en prosternation), Papi (`PAPI7`, gilet marron, qamis gris, calotte crème `kufiS7()`, barbe grise `hairS4`) ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S07-priere/build.sh` : bibliothèque de S06 (jusqu'avant `// ---------- « Mises en situation » episode 6 scenes`) + `s07_lib.js` + `s07_scenes.js`.
- Nouveaux éléments : `homeS7()` (le salon de S01 sans table : `sun` = ciel de la fenêtre `windowSkyS7()` 0 après-midi → 1 orange (soleil sur les toits) → 2 nuit, tache de soleil sur le parquet ; `clock` = horloge `clockS7()` en minutes après midi ;
  `mats { a, b, bGlow }` = tapis de prière posés au sol ; `sofaTablet`, `door`, `items`, `post`, `dim`), `matS7()` (tapis de prière en perspective, repère `P7(m, lx, ly)`, mihrab orienté vers la droite = la qibla, franges, `u` = déroulé avec rouleau),
  `matCloseS7()` (gros plan vu de dessus sur parquet `parquetS7()` en cache : `unroll` = deux vieilles mains `oldHandS6` + manches `armS7` poussent le rouleau, `fold` = coin replié sur le prénom, `name` = lueur du prénom brodé, `caress`),
  `tabletCloseS7()` (la tablette dans les mains d'Ayoub : petit jeu inventé `gameS7()` (« PARTIE n », score), `warn` = bandeau « Batterie faible », `off` = écran noir avec reflet orange ; fond flou en cache `BG7.lap`),
  `papiS7()` (`beads` = chapelet `beadsS7()` en pose kneel), `ayoubS7()` / `ayoubSofaS7()` (`tablet { on, warn }`), `prayAt7()` / `prayingS7()` (une prière : debout → prosternation → assis → prosternation, fondu court entre les poses ; pas d'inclinaison, figure() n'a pas de pose ruku'),
  `hugS7()`, `bubbleS7()`, `heroS7()` / `hookTextsS7()`, `seriesTagS7()`.
- Pièges : un tapis en perspective trop mince (`dep` < 100) se lit comme une bande → `dep` 120-130 ; pendant le déroulé, le coin replié doit être découpé avec la partie déjà déroulée (sinon il flotte au-dessus du rouleau) ; les manches de `oldHandS6` s'arrêtent à 260 px : les prolonger (`armS7`) quand la main entre par le bas.

## Mises en situation — épisode 8 (`episodes/S08-medisance/`) : la médisance, « Elle copie tout sur moi » (Al-Hujurat 12, Sahih Muslim 2589)
- Accroche « Elle a dit du mal de sa meilleure amie dans son dos… et le lendemain, c'est cette amie qui l'a défendue » ; promesse = le petit bracelet rouge tressé au cœur doré noué à son poignet (« attends de voir qui porte le même »), tenue dans la cour
  (Maya lève la main : « Stop. Sara, c'est ma meilleure amie. On ne parle pas d'elle quand elle n'est pas là. » — gros plan sur sa main levée : le même bracelet) ; hadith « la médisance, c'est évoquer ton frère par ce qu'il déteste… même si c'est vrai » (Muslim 2589) ;
  question au spectateur « tu as déjà écrit sur quelqu'un ce que tu n'oserais jamais lui dire en face ? » → Al-Hujurat 12 (« manger la chair de son frère mort »). Décors : la chambre de Sara la nuit, le groupe « Les filles » sur son téléphone, la cour de S03 le lendemain (le platane derrière lequel elle se cache) ;
  motif récurrent = le bracelet rouge (au poignet qui tient le téléphone, sur la main levée de Maya, les deux bracelets qui se touchent) ; première image = dernière (la cour : Maya main levée devant Kenza et Yasmine, Sara à moitié cachée derrière le platane).
- Personnages sans visage, toutes en hijab : Sara (`SARA8`, 12 ans, manteau corail, hijab bleu nuit — jamais en blanc), Maya (`MAYA8`, manteau moutarde, hijab prune), Kenza (`KENZA8`, manteau bleu, hijab anthracite), Yasmine (`YASMINE8`, manteau vert, hijab rose) ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S08-medisance/build.sh` : bibliothèque de S07 (jusqu'avant `// ---------- « Mises en situation » episode 7 scenes`) + `s08_lib.js` + `s08_scenes.js`.
- Nouveaux éléments : `girlS8()` (fille en hijab drapé `hood: true` + baskets `shoesS3` ; `laugh` (atténué assise), `talk` = tête et main qui bougent quand elle parle, `bag`, `bracelet` (lueur 0→1, dessiné au poignet quand le bras est levé ou tendu, `wristS8()`), `phone` (assise ou debout)),
  `saraS8` / `mayaS8` / `kenzaS8` / `yasmineS8`, `braidS8()` (bracelet tressé rouge en perspective + cœur doré, `glowK`), `roomS8()` (la chambre de S01 refaite pour une fille : murs mauves, guirlande lumineuse `fairyS8()`, photo encadrée des deux amies `photoS8()` (`photo` = lueur), rideaux roses, croissant de lune, lit lilas, bureau blanc et Coran sur son lutrin),
  `saraBedS8()` (assise en tailleur sur le lit, le téléphone qui l'éclaire), `chatS8()` (le groupe « Les filles » en gros plan : `k1` message de Kenza, `type` → texte tapé dans le champ puis `sent`, `n` réponses qui arrivent, `del` = « Vous avez supprimé ce message », `input` = texte libre dans le champ, `hesitate` = curseur qui clignote, `bk` = bracelet ; main de Sara avec le bracelet au poignet ; fond flou en cache `bg: 'room' | 'yard'`),
  `stopHandS8()` / `stopCloseS8()` (main levée paume ouverte « Stop » sur la cour floue avec Kenza et Yasmine), `fistS8()` / `fistsCloseS8()` (deux poings côte à côte, poignets et bracelets qui se touchent, `k` = ils montent et se rapprochent, `glow`), fonds flous `BG8` / `blurBgS8()`, `defendItemsS8()` (positions `POS8`), `PATH8`, `heroS8()` / `hookTextsS8()`, `seriesTagS8()`.
- Pièges : dans le gros plan du téléphone, les réponses doivent rester au-dessus de la bande des sous-titres (~y 1390-1530) → bulles compactes et caméra `cy: 1040` par défaut ; pour « avant d'écrire », zoomer sur le champ de saisie (`z: 1.5, cy: 1590`) sinon le texte tapé passe sous les sous-titres ;
  `at('lesson', 'lui')` tombait sur « sur lui » (formule après « le Prophète ») → 2e occurrence.

## Mises en situation — épisode 9 (`episodes/S09-jalousie/`) : la jalousie, « Pourquoi c'est toujours lui ? » (An-Nisa 32, Sahih Muslim 2963)
- Accroche « Elle était jalouse du vélo neuf de son petit frère… et c'est lui qui lui a fait un cadeau » ; promesse = la petite sonnette dorée sur le guidon rouge (« attends de voir où elle finit »), tenue dans le hall de l'immeuble
  (le lendemain matin, la sonnette brille sur le vieux vélo bleu de Hiba, avec un papier plié « Pour Hiba » ; Ilyan, un tournevis à la main : « Je l'ai enlevée du mien. T'étais triste… et moi, je préfère quand t'es contente. ») ;
  question au spectateur « tu as déjà été jaloux de ce que quelqu'un d'autre avait ? » → An-Nisa 32 (« Ne convoitez pas ce qu'Allah a attribué aux uns d'entre vous plus qu'aux autres… Et demandez à Allah de Sa grâce ») ;
  hadith « Regardez celui qui est en dessous de vous, et non celui qui est au-dessus de vous… » (Muslim 2963). Décor central revisité = le hall de S06 (le vieux vélo bleu : pensée de Hiba, découverte, pardon, leçon) ;
  motif récurrent = la sonnette dorée (sur le guidon rouge avec le ruban, « DRING ! » dans le salon et dans la rue, sur le guidon bleu) ; première image = dernière (le hall : le vélo bleu et sa sonnette qui luit, Hiba devant, Ilyan derrière elle avec son tournevis).
- Personnages sans visage : Hiba (`HIBA9`, 12 ans, gilet mauve, hijab sarcelle foncé — jamais en blanc), Ilyan (`ILYAN9`, 8 ans, sweat vert sapin, cheveux `hairS1`, jamais en blanc), Papa (`PAPA9`, veste marron, qamis gris, barbe courte `hairS4`) ; le Prophète ﷺ seulement nommé.
- Le scenes.js est assemblé par `episodes/S09-jalousie/build.sh` : bibliothèque de S08 (jusqu'avant `// ---------- « Mises en situation » episode 8 scenes`) + `s09_lib.js` + `s09_scenes.js`.
- Nouveaux éléments : **le vélo** `bikeS9()` (profil : pneus, jantes, rayons qui tournent `roll`, garde-boue, chaîne et plateau, pédalier `crank` (manivelle et pédale côté loin / côté près), cadre (tubes, haubans, fourche), selle, béquille `kick`, inscription « SPEED » ;
  `worn` = vieux vélo : couleur ternie, rayures, rouille, ruban adhésif sur la poignée) + `barS9()` (potence, cintre, poignée, `bell` sonnette `bellGlow` / `ring`, `bow` = ruban cadeau, `note` = papier qui pend) — géométrie dans `bikeGeomS9()` (unités = rayon de roue `R`, `bikeR9(h)` = taille pour un enfant de hauteur h ; `grip` force la poignée sur la main),
  `parkedS9()` (vélo garé, renvoie la position de la sonnette), `riderS9()` (enfant qui roule debout sur les pédales : la figure posée sur le pédalier, `walk` = phase du pédalier, la main calée sur la poignée, pas d'ombre de figure (`shadow: false`), l'ombre est celle du vélo),
  `bellS9()` (sonnette dorée : collier, dôme, bouton, levier `ring`), `dringS9()` (« DRING ! » qui saute), `squeakS9()` (« criii… »), `bowS9()`, `noteS9()`, `screwS9()` (tournevis), `barCloseS9()` (gros plan sur le guidon vu d'au-dessus de la roue : cintre chromé, poignées (scotch si `worn`), potence, tube de direction, fourche, garde-boue,
  sonnette, ruban, papier « Pour Hiba » qui se balance, `hand` = main sur la poignée et pouce sur le levier ; fonds flous en cache `BG9` : `hall`, `salon`, `street`), `papaBikeS9()` (le père pousse le vélo, sa main sur la poignée), `hibaS9()` (= `girlS8` en couleurs de Hiba), `ilyanS9()` (`hop` = saute de joie, ombre au sol qui reste, `screw`),
  `papaS9()`, `hugS9()` (la grande sœur à genoux serre son petit frère, mis à l'échelle de la hauteur), `reachToS9()` (où se placer et de combien tendre le bras pour que la main d'un enfant tombe sur un point), `stepsS9()` (les deux marches devant la porte de l'immeuble de la rue de S03), `hallBikesS9()` / `heroS9()` / `hookTextsS9()`, `seriesTagS9()`.
- Pièges : dans le hall de S06, l'ascenseur porte l'affiche « EN PANNE » juste derrière les têtes → `liftS6(c, 1020, FY6(0), 0, false)` redessiné en premier dans les items (l'ascenseur remarche) ; le grand « RDC » peint au mur tombe sous les textes du haut si la caméra est trop serrée : le garder sous ~700 px à l'écran (`cy` ≈ 1450-1470 avec z 1.5-1.9).
