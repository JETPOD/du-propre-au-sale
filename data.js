/* Du propre au sale : contenu pédagogique.
   Grades : ok (bonne pratique, 2 pts), partiel (1 pt), ecart (0 pt), critique (0 pt + erreur à risque).
   Types :
   - "choice" : une réponse ; chaque option porte un grade et un retour.
   - "multi"  : sélection multiple ; pick = élément attendu ; crit = oubli à risque.
   - "order"  : remettre les étapes dans l'ordre ; steps dans l'ordre attendu ;
                crit = paires [a, b] : l'étape a doit précéder b, sinon erreur à risque.
   - "sort"   : classer chaque local dans une zone ; z = zone attendue (0 à 3) ;
                crit = zones dont le choix constitue une erreur à risque. */

window.SOURCES = {
  S1: { t: "CPias Occitanie, CPias Nouvelle-Aquitaine. Entretien des locaux dans les établissements de santé et établissements médico-sociaux. Recommandations de bonnes pratiques, novembre 2017.", u: "https://www.cpias.fr/nosobase/recommandations/cclin_arlin/Entretien_Locaux_CPIASOc-NA_2017.pdf" },
  S2: { t: "CPias Centre-Val de Loire. Les basiques du bionettoyage quotidien en ES et EMS (reprend SF2H, Précautions standard 2017, et Guide pour le choix des désinfectants 2015), février 2025.", u: "https://www.cpias-centre.fr/wp-content/uploads/2025/07/2025-CPIAS-ACTU-BIONETTOYAGE.pdf" },
  S3: { t: "CPias Centre-Val de Loire. Vers un bionettoyage plus éco-responsable (microfibre, vapeur, DSVA, eau ozonée), juillet 2025.", u: "https://www.cpias-centre.fr/wp-content/uploads/2025/07/2025-CPIAS-ACTU-EOBIONETTOYAGE.pdf" },
  S4: { t: "SF2H. Avis relatif à la place de la microfibre réutilisable pour l'entretien des locaux en établissements de santé et établissements médico-sociaux, version du 8 avril 2025.", u: "https://www.sf2h.net/k-stock/data/uploads/2025/04/avis_-_microfibre_version_08-04-25.pdf" },
  S5: { t: "SF2H. Avis relatif à la place de l'eau ozonée dans l'entretien des locaux pour les établissements de santé et les établissements médico-sociaux, version du 8 avril 2025.", u: "https://peps.sante.gouv.fr/themes/odonto/25_sf2h_-eau-ozonee-entretien-locaux_08042025.pdf" },
  S6: { t: "SF2H. Note technique sur l'indication de la désinfection des locaux, avril 2012.", u: "https://www.sf2h.net/k-stock/data/uploads/2012/04/SF2H_note-technique_indication-de-la-desinfection-des-locaux_avril-2012.pdf" },
  S7: { t: "EMH, EOH et OHS de Lorraine (CPias Grand Est). Technique de bionettoyage : bonnes pratiques et étapes, webinaire, mai 2024.", u: "https://cpias-grand-est.fr/wp-content/files/2024/09/Technique-de-bionettoyage-EMH-EOH-OHS-Lorraine-webinaire-bionettoyage-2024.pdf" },
  S8: { t: "CPias Île-de-France. Bonnes pratiques de bionettoyage des locaux, à destination des ASH et responsables du bionettoyage, webinaire, septembre 2025.", u: "https://www.cpias-ile-de-france.fr/formation/cpias/webi-bionettoyage-150925.pdf" },
  S9: { t: "CPias Grand Est. Fiche prévention : infections à Clostridioides difficile, 2025.", u: "https://cpias-grand-est.fr/wp-content/files/2025/09/Fiche-prevention-CLOSTRIDUM-DIFFICILE-2025.pdf" },
  S10: { t: "CPias Île-de-France. Précautions standard, précautions complémentaires d'hygiène, webinaire, janvier 2026 (bionettoyage sporicide, normes NF EN 17126 et NF EN 17846).", u: "https://www.cpias-ile-de-france.fr/formation/cpias/webi-pspc-200126.pdf" },
  S11: { t: "CPias Auvergne-Rhône-Alpes. Webinaire Recommandations BHRe / ABRI du HCSP 2026, décembre 2026.", u: "https://www.cpias-auvergnerhonealpes.fr/sites/default/files/2026-12/2026-12-11_CPias%20ARA_Recommandations-BHRe-ABRI-du-HCSP.pdf" },
  S12: { t: "CPias Auvergne-Rhône-Alpes. Nouvelles recommandations BHRe - ABRI du HCSP (mesures stratégiques, dont R7 : cahier des charges du bionettoyage externalisé), octobre 2026.", u: "https://www.cpias-auvergnerhonealpes.fr/sites/default/files/2026-10/2026_10BHRe.pdf" },
  S13: { t: "SF2H. Recommandations : prévention du risque infectieux chez les patients immunodéprimés (environnement, bionettoyage), 2016.", u: "https://www.cpias.fr/nosobase/recommandations/sfhh/2016_immunodeprime_SF2H.pdf" },
  S14: { t: "Dieudonné B, CPias Occitanie. Le bionettoyage en santé, parlons-en ! Revue bibliographique et enjeux 2026 (contextes épidémiques, GEA, sporicides), avril 2026.", u: "https://cpias-occitanie.fr/wp-content/uploads/2026/04/1-Le-bionettoyage-en-sante-parlons-en.pdf" },
  S15: { t: "CHU de Rouen, service d'hygiène. Entretien des locaux, mars 2024.", u: "https://www.chu-rouen.fr/wp-content/uploads/sites/66/2024/03/11a-SM-Entretien-des-locaux-mars-2024.pdf" },
  S16: { t: "CPias Grand Est (EMH, EOH, OHS Lorraine). Exemple de cadencier pour le bionettoyage, 2024.", u: "https://cpias-grand-est.fr/wp-content/files/2024/09/Exemple-de-cadencier-pour-le-bionettoyage-EMH-EOH-OHS-Lorraine-2024-1.pdf" }
};

window.ZONES = ["Zone 1 · risque faible", "Zone 2 · risque moyen", "Zone 3 · risque élevé", "Zone 4 · très haut risque"];

window.MODULES = [
{
  id: 1, key: "preparer", short: "Se préparer",
  title: "Avant d'entrer : tenue, produits, chariot",
  pitch: "Tenue, hygiène des mains, zones de risque, dilutions et chariot : tout ce qui se joue avant le premier coup de lavette.",
  public: "ASH, agents de bionettoyage, AS, nouveaux arrivants, intérimaires, personnels de prestataires.",
  items: [
  {
    id: "1.1", type: "multi", title: "Prise de poste",
    context: "Samia, ASH en renfort, se présente à 6 h 45 pour commencer la tournée de bionettoyage du service de médecine. Vous l'observez avant qu'elle ne prenne son chariot.",
    question: "Sélectionnez tous les écarts à corriger avant le début de la tournée.",
    options: [
      { t: "Tunique à manches courtes, propre, changée ce matin", pick: false },
      { t: "Alliance et bracelet fin conservés « parce qu'ils ne gênent pas »", pick: true },
      { t: "Ongles courts mais vernis semi-permanent", pick: true },
      { t: "Cheveux longs détachés sur les épaules", pick: true },
      { t: "Chaussures fermées, réservées au travail", pick: false },
      { t: "Pantalon de la veille, « il est encore propre »", pick: true }
    ],
    explain: "Tenue propre et dédiée, changée chaque jour ; avant-bras dégagés, ongles courts sans vernis, aucun bijou, cheveux attachés ; chaussures fermées. Ces prérequis conditionnent l'efficacité de l'hygiène des mains et limitent la contamination de la tenue.",
    src: ["S2", "S7"]
  },
  {
    id: "1.2", type: "choice", title: "Les gants suffisent ?",
    context: "Un collègue explique à Samia : « Avec les gants, pas besoin de produit hydroalcoolique, on se lave les mains à la fin du service. »",
    question: "Quelle règle Samia doit-elle appliquer ?",
    options: [
      { t: "Friction hydroalcoolique en début et en fin d'activité, à chaque interruption de tâche et après chaque retrait de gants", g: "ok", fb: "C'est la règle : les gants ne remplacent jamais l'hygiène des mains." },
      { t: "Friction uniquement au début et à la fin du poste", g: "ecart", fb: "Insuffisant : chaque interruption et chaque retrait de gants exigent une friction." },
      { t: "Pas de friction tant qu'elle porte des gants, lavage au savon en fin de poste", g: "critique", fb: "Les gants se contaminent et peuvent être microperforés : sans friction après leur retrait, les mains transportent les micro-organismes d'une chambre à l'autre." },
      { t: "Laver les gants avec le produit hydroalcoolique entre deux chambres", g: "critique", fb: "Un gant ne se désinfecte pas : il se change, puis on frictionne les mains." }
    ],
    explain: "Hygiène des mains par friction en début et fin d'activité de bionettoyage, lors de toute interruption de tâche et après le retrait des EPI. Les gants à usage unique sont changés entre chaque chambre.",
    src: ["S2", "S7"]
  },
  {
    id: "1.3", type: "sort", title: "À chaque local sa zone",
    context: "Le cadre vous demande d'aider à mettre à jour le plan d'entretien de l'établissement, à partir de la classification des locaux en quatre zones de risque infectieux.",
    question: "Classez chaque local dans sa zone de risque.",
    rows: [
      { t: "Bureaux administratifs et salles de réunion", z: 0 },
      { t: "Chambre d'un patient en médecine", z: 1, crit: [] },
      { t: "Chambre de réanimation", z: 2, crit: [0] },
      { t: "Salle d'opération", z: 3, crit: [0, 1] },
      { t: "Circulations dans une unité de soins", z: 1 },
      { t: "Unité de greffe de moelle osseuse", z: 3, crit: [0, 1] }
    ],
    explain: "Quatre zones en établissement de santé : risque faible (administratif, halls, circulations hors soins), moyen (chambres et circulations des unités de soins), élevé (réanimation, soins continus, urgences, SSPI) et très haut risque (blocs, greffes, grands brûlés). La zone fixe la fréquence, la méthode et les produits ; chaque établissement établit sa propre cartographie.",
    src: ["S1", "S8"]
  },
  {
    id: "1.4", type: "multi", title: "Inspection du chariot",
    context: "Avant de partir dans le couloir, vous faites le tour du chariot de ménage préparé par l'équipe de nuit.",
    question: "Sélectionnez toutes les non-conformités du chariot.",
    options: [
      { t: "Flacon de produit hydroalcoolique fixé sur le chariot", pick: false },
      { t: "Pulvérisateur sans étiquette, rempli « d'un reste de produit sol »", pick: true, crit: true },
      { t: "Seau de solution détergente-désinfectante préparée hier soir", pick: true },
      { t: "Téléphone personnel et bouteille d'eau sur l'étage supérieur", pick: true },
      { t: "Bandeaux sales dans le filet de l'étage inférieur, propres au-dessus", pick: false },
      { t: "Gants et tabliers à usage unique dans leur emballage", pick: false },
      { t: "Lavettes propres posées à côté du sac de déchets", pick: true }
    ],
    explain: "Produits identifiés et datés ; solutions diluées non préparées à l'avance, leur durée d'utilisation étant limitée ; séparation stricte du propre (haut) et du sale (bas) ; aucun effet personnel ni objet superflu. Un flacon non étiqueté expose à une erreur de produit, voire à un mélange dangereux.",
    src: ["S2", "S7"]
  },
  {
    id: "1.5", type: "choice", title: "Un peu plus, c'est plus efficace ?",
    context: "La centrale de dilution est en panne. Pour préparer un seau, un collègue propose de verser le produit « à l'œil, en mettant un peu plus pour être sûr ».",
    question: "Que faites-vous ?",
    options: [
      { t: "J'utilise la dose prévue par la fiche technique (dosette ou verre mesureur) et je signale la panne au cadre", g: "ok", fb: "La bonne dose, ni plus ni moins, et la panne est tracée pour une maintenance curative." },
      { t: "Je surdose légèrement, c'est plus sûr pour les germes", g: "ecart", fb: "Le surdosage n'améliore pas l'efficacité : il augmente l'exposition chimique, les résidus, la dégradation des surfaces et le coût." },
      { t: "Je dose à l'œil mais je laisse agir plus longtemps", g: "ecart", fb: "Une dilution inconnue ne garantit ni l'efficacité ni la sécurité. Le temps de contact ne corrige pas une erreur de dosage." },
      { t: "J'utilise de l'eau seule en attendant la réparation", g: "partiel", fb: "Mieux qu'un dosage au hasard, mais cela change le protocole sans validation : la fiche technique et le dosage manuel existent pour ce cas." }
    ],
    explain: "Respecter le mode d'emploi et la dilution du fabricant reprise dans le protocole. La centrale de dilution fait l'objet d'une maintenance préventive, d'une solution de secours en cas de panne et d'une traçabilité.",
    src: ["S2", "S15"]
  },
  {
    id: "1.6", type: "choice", title: "Le mélange qui pique",
    context: "Un WC est très entartré. Une collègue veut verser de l'eau de Javel puis, dans la foulée, du détartrant acide « pour que ça agisse plus fort ».",
    question: "Quelle est la bonne réaction ?",
    options: [
      { t: "Je l'arrête : jamais de mélange de produits, et la Javel ne s'utilise qu'après nettoyage et rinçage", g: "ok", fb: "Javel et acide libèrent du chlore gazeux toxique. Un produit, un usage, une étape à la fois." },
      { t: "J'aère la pièce et je la laisse faire", g: "critique", fb: "L'aération ne rend pas ce mélange sûr : le dégagement de chlore expose immédiatement l'agent et le patient." },
      { t: "Je conseille d'inverser : détartrant d'abord, Javel ensuite sans rincer", g: "critique", fb: "Le mélange se fait alors dans la cuvette : même risque toxique." },
      { t: "Je propose plutôt la crème à récurer avec la Javel", g: "ecart", fb: "Toujours un mélange de produits. Le détartrage se fait selon le cadencier, avec le seul détartrant, puis rinçage." }
    ],
    explain: "Ne jamais mélanger les produits. L'eau de Javel s'emploie après un nettoyage au détergent et un rinçage, à la bonne dilution, en aérant, avec des EPI adaptés ; diluée, elle se conserve 24 heures. Les détartrants sont systématiquement rincés.",
    src: ["S2", "S16"]
  },
  {
    id: "1.7", type: "choice", title: "Le cercle de Sinner",
    context: "Pour gagner du temps, Lucas pulvérise le détergent-désinfectant sur sa lavette, essuie l'adaptable, puis l'essuie immédiatement avec un papier sec.",
    question: "Quel facteur d'efficacité a-t-il sacrifié ?",
    options: [
      { t: "Le temps de contact : il faut laisser sécher naturellement, sans essuyer", g: "ok", fb: "Le cercle de Sinner associe action chimique, action mécanique, température et temps de contact. Essuyer tout de suite supprime le temps d'action du désinfectant." },
      { t: "La température de l'eau", g: "ecart", fb: "Ce n'est pas ce qui manque ici : c'est le temps de contact qui a été supprimé." },
      { t: "Aucun : la lavette a déjà désinfecté", g: "ecart", fb: "Le désinfectant n'agit qu'en restant au contact de la surface pendant le temps prévu par le fabricant." },
      { t: "L'action mécanique : il aurait fallu frotter plus fort", g: "partiel", fb: "L'action mécanique compte, mais le défaut principal est l'essuyage immédiat, qui interrompt le temps de contact." }
    ],
    explain: "Quatre facteurs du cercle de Sinner : action chimique, action mécanique, température et temps de contact. Respecter le temps de contact indiqué, laisser sécher sans essuyer ; seules les traces sur les surfaces vitrées s'essuient avec une lingette sèche.",
    src: ["S2", "S4"]
  },
  {
    id: "1.8", type: "choice", title: "Pulvériser où ?",
    context: "Vous préparez le bionettoyage de la table de chevet avec un détergent-désinfectant prêt à l'emploi en spray.",
    question: "Comment l'utilisez-vous ?",
    options: [
      { t: "Je pulvérise suffisamment le produit sur la lavette pliée, jamais directement sur la surface", g: "ok", fb: "On limite l'inhalation du produit par l'agent et le patient, et on maîtrise la quantité appliquée." },
      { t: "Je pulvérise largement sur le chevet puis j'essuie", g: "partiel", fb: "La surface est traitée, mais l'aérosol est inhalé par l'agent et le patient, et le produit se dépose sur les objets voisins." },
      { t: "Je pulvérise sur le chevet sans essuyer : le produit agit seul", g: "ecart", fb: "Sans action mécanique, les salissures restent en place : il n'y a pas de nettoyage." }
    ],
    explain: "Produit en spray : imprégner suffisamment la lavette et non la surface. Limiter les produits en pulvérisation réduit l'exposition aux agents irritants.",
    src: ["S2", "S7"]
  },
  {
    id: "1.9", type: "choice", title: "Les lavettes réutilisables",
    context: "En fin de tournée, une collègue rince les lavettes microfibres à la main dans l'évier du local de ménage et les étend sur le radiateur pour le lendemain.",
    question: "Qu'en pensez-vous ?",
    options: [
      { t: "Non : les lavettes et bandeaux sales partent dans le filet vers un circuit de lavage adapté (blanchisserie ou machine dédiée), puis séchage complet", g: "ok", fb: "La microfibre capture les micro-organismes. Seul un lavage maîtrisé et un séchage complet permettent de la réutiliser sans recontaminer les surfaces." },
      { t: "C'est acceptable si elle les rince à l'eau très chaude", g: "ecart", fb: "Un rinçage manuel ne garantit pas l'élimination des micro-organismes captés, qui peuvent survivre et se multiplier en milieu humide." },
      { t: "C'est bien, cela économise des lavettes", g: "critique", fb: "Les lavettes contaminées seraient réutilisées sur l'environnement des patients le lendemain : c'est une source de transmission croisée." }
    ],
    explain: "Lavettes et bandeaux suivent un circuit de lavage adapté. L'avis SF2H 2025 insiste sur la maîtrise de tout le circuit de la microfibre : achat, stockage, utilisation, changement de support, lavage, séchage et réutilisation.",
    src: ["S2", "S4"]
  },
  {
    id: "1.10", type: "choice", title: "Le local de ménage",
    context: "Le nouveau local de ménage du service est en travaux. Le cadre vous demande votre avis sur l'aménagement prévu.",
    question: "Quel aménagement correspond aux recommandations ?",
    options: [
      { t: "Un local dédié organisé en zone propre et zone sale, avec lave-mains, PHA, vidoir, évier profond, centrale de dilution et ventilation", g: "ok", fb: "C'est l'organisation recommandée : la séparation propre et sale évite la recontamination du matériel." },
      { t: "Un placard dans la salle de soins, pour gagner de la place", g: "ecart", fb: "Le matériel sale et les produits n'ont pas leur place dans une salle de soins." },
      { t: "Un local sans point d'eau, l'eau étant prise dans les sanitaires des patients", g: "ecart", fb: "Remplir les seaux dans les sanitaires des patients mélange les circuits et expose à des erreurs de dilution." }
    ],
    explain: "Prévoir un local de ménage dédié, organisé en zones propre, sale et administrative, équipé d'un évier profond, d'un vidoir, d'un siphon de sol, d'une centrale de dilution, d'un lave-mains, de PHA, d'une ventilation et de revêtements adaptés.",
    src: ["S1", "S14"]
  }
  ]
},
{
  id: 2, key: "chambre", short: "Dans la chambre",
  title: "Dans la chambre : chronologie et gestes",
  pitch: "Du plus propre au plus sale, du haut vers le bas, du fond vers la porte : l'ordre des gestes et la technique qui évitent de déplacer les germes.",
  public: "ASH, agents de bionettoyage, AS ; utile aux IDE et cadres qui encadrent ou évaluent l'entretien des chambres.",
  items: [
  {
    id: "2.1", type: "order", title: "La tournée du matin",
    context: "Cinq chambres vous attendent : la 12 (patient neutropénique), la 14 (patient en précautions complémentaires contact pour une BHRe) et les 10, 11 et 13 (patients sans précaution particulière).",
    question: "Dans quel ordre faites-vous la tournée ? Touchez les chambres dans l'ordre de passage.",
    steps: ["Chambre 12 · patient neutropénique", "Chambres 10, 11 et 13 · sans précaution particulière", "Chambre 14 · précautions complémentaires BHRe"],
    crit: [[0, 2], [1, 2], [0, 1]],
    explain: "On commence par la chambre du patient immunodéprimé et on termine par la chambre en précautions complémentaires : on va toujours du plus propre vers le plus contaminé, à l'échelle du service comme de la chambre.",
    src: ["S2", "S8"]
  },
  {
    id: "2.2", type: "order", title: "Chronologie d'une chambre",
    context: "Chambre 11, entretien quotidien. Le patient est installé au fauteuil près de la fenêtre.",
    question: "Remettez les étapes dans l'ordre.",
    steps: [
      "Friction hydroalcoolique, gants et tablier à usage unique",
      "Évacuer les déchets, appliquer le produit dans les sanitaires, aérer porte fermée",
      "Bandeau lumineux et surfaces hautes",
      "Chevet, adaptable, puis lit",
      "Poignée de porte et interrupteurs",
      "Sanitaires : lavabo, douche, WC en dernier",
      "Balayage humide puis lavage du sol, du fond vers la porte",
      "Retrait des gants et du tablier, friction hydroalcoolique"
    ],
    crit: [[3, 5], [2, 5], [5, 6], [0, 3], [6, 7]],
    explain: "Évacuer les déchets et appliquer le produit dans les sanitaires avant de commencer, aérer porte fermée ; puis du plus propre au plus sale (de l'environnement du patient vers les toilettes), du haut vers le bas ; le sol en dernier. Chaque inversion entre chambre et sanitaires déplace les germes des excreta vers l'environnement du patient.",
    src: ["S2", "S7", "S15"]
  },
  {
    id: "2.3", type: "order", title: "La salle de bains",
    context: "Salle de bains de la chambre 11.",
    question: "Remettez les surfaces dans l'ordre de traitement.",
    steps: [
      "Bandeau lumineux",
      "Miroir, tablette et distributeurs",
      "Robinetterie et lavabo",
      "Robinetterie et éléments de la douche",
      "WC",
      "Sol"
    ],
    crit: [[2, 4], [3, 4], [1, 4]],
    explain: "Du haut vers le bas et du plus propre au plus sale : bandeau lumineux, miroir et tablette, lavabo, douche, WC, puis sol. Le WC passe toujours en dernier parmi les surfaces.",
    src: ["S2", "S8"]
  },
  {
    id: "2.4", type: "choice", title: "Retremper la lavette ?",
    context: "Vous travaillez avec un seau de solution et des lavettes réutilisables. Votre lavette commence à sécher au milieu de l'adaptable.",
    question: "Que faites-vous ?",
    options: [
      { t: "Je prends une lavette propre imprégnée ; la lavette utilisée part dans le filet", g: "ok", fb: "Une lavette pliée en quatre offre huit faces ; quand elles sont utilisées ou sèches, on en change. Jamais de retrempage." },
      { t: "Je la retrempe dans le seau et je continue", g: "critique", fb: "Le retrempage contamine la solution : chaque lavette suivante redépose les germes sur toutes les surfaces de la tournée." },
      { t: "Je la retourne et je continue jusqu'à la fin de la chambre", g: "partiel", fb: "Changer de face est la bonne idée, mais une lavette sèche n'apporte plus de produit : il faut en prendre une nouvelle." }
    ],
    explain: "Lavette pliée en quatre, utilisée sur ses huit faces, sans retrempage ; plusieurs lavettes si nécessaire. Une lavette sale est éliminée dans le filet ou le sac dédié.",
    src: ["S2", "S7"]
  },
  {
    id: "2.5", type: "choice", title: "Une face propre pour la suite",
    context: "Vous sortez du WC de la chambre 11 avec une lavette dont deux faces sont encore propres. La chambre 13 est la suivante.",
    question: "Que faites-vous de cette lavette ?",
    options: [
      { t: "Je l'élimine dans le filet : nouvelle lavette pour la chambre suivante", g: "ok", fb: "Une lavette ne passe jamais d'une chambre à l'autre, et jamais des sanitaires vers l'environnement d'un patient." },
      { t: "Je l'utilise pour commencer le chevet de la chambre 13", g: "critique", fb: "Les germes des sanitaires d'un patient sont transportés sur le chevet d'un autre : transmission croisée directe." },
      { t: "Je la garde pour la poignée de porte de la 13", g: "critique", fb: "La poignée est une surface à contact fréquent : la contaminer avec une lavette des WC dissémine les germes à tous ceux qui la touchent." }
    ],
    explain: "Une lavette ou un bandeau par chambre, et un changement au passage aux sanitaires. Un passage, une lavette.",
    src: ["S2", "S15"]
  },
  {
    id: "2.6", type: "multi", title: "Les surfaces qui comptent",
    context: "Entretien quotidien d'une chambre de médecine. Le cadencier prévoit les surfaces moins touchées (télévision, haut des armoires) une fois par semaine.",
    question: "Sélectionnez les surfaces à traiter à chaque passage quotidien.",
    options: [
      { t: "Barrières et commandes du lit", pick: true, crit: true },
      { t: "Sonnette d'appel et télécommande", pick: true, crit: true },
      { t: "Poignées de porte et interrupteurs", pick: true },
      { t: "Adaptable et table de chevet", pick: true },
      { t: "Dessus de l'armoire", pick: false },
      { t: "Écran de la télévision murale", pick: false }
    ],
    explain: "Environnement proche du patient et surfaces fréquemment touchées chaque jour ; les surfaces peu touchées suivent le cadencier. Toutes les surfaces ne sont pas à désinfecter quotidiennement.",
    src: ["S2", "S7", "S16"]
  },
  {
    id: "2.7", type: "choice", title: "Le sol paraît propre",
    context: "Chambre de médecine, sol sans souillure visible. Le cadencier ne prévoit pas de lavage ce jour-là.",
    question: "Que faites-vous pour le sol ?",
    options: [
      { t: "Un balayage humide, du fond vers la porte, en godille sans lever le balai", g: "ok", fb: "Le balayage humide capte les poussières sans les remettre en suspension. Il peut suffire quand le sol est visiblement propre." },
      { t: "Un lavage directement, sans balayage, pour gagner du temps", g: "ecart", fb: "Le lavage doit toujours être précédé d'un balayage humide, sinon on étale les poussières et les débris." },
      { t: "Un coup de balai classique à sec", g: "ecart", fb: "Le balayage à sec remet les poussières et les micro-organismes en suspension dans l'air." },
      { t: "Rien : il est propre", g: "partiel", fb: "Le sol se dépoussière quotidiennement, même visiblement propre." }
    ],
    explain: "Le balayage humide (balai trapèze et gaze pré-imprégnée, mouvement de godille sans lever le balai) peut suffire sur un sol visiblement propre. Tout lavage du sol est précédé d'un balayage humide ; toute souillure se nettoie sans délai.",
    src: ["S7", "S1"]
  },
  {
    id: "2.8", type: "choice", title: "Dans quel sens laver ?",
    context: "Vous lavez le sol de la chambre 13 avec un bandeau pré-imprégné.",
    question: "Comment procédez-vous ?",
    options: [
      { t: "Du fond de la pièce vers la porte, sans trop mouiller, en terminant par la sortie", g: "ok", fb: "On ne repasse pas sur la zone lavée et on sort sans marcher sur le sol humide." },
      { t: "De la porte vers le fond, puis retour", g: "ecart", fb: "On piétine la zone déjà lavée et on y redépose des salissures." },
      { t: "En noyant le sol pour mieux décoller", g: "ecart", fb: "Trop mouiller augmente le risque de chute et le temps de séchage, sans bénéfice : la pré-imprégnation dose la juste quantité." }
    ],
    explain: "Sols : du fond vers la sortie, sans trop mouiller ; la méthode de pré-imprégnation apporte la juste quantité de solution. Un bandeau par chambre.",
    src: ["S2", "S7", "S15"]
  },
  {
    id: "2.9", type: "choice", title: "Tout à la microfibre et à l'eau ?",
    context: "Un fournisseur propose au service de médecine de passer au « zéro chimie » : microfibre et eau seule pour les sols et toutes les surfaces hautes des chambres, y compris en précautions complémentaires.",
    question: "Quelle position est conforme à l'avis SF2H 2025 ?",
    options: [
      { t: "La microfibre est recommandée ; l'eau seule peut se discuter pour les sols hors contexte à risque, mais pas pour les surfaces hautes des chambres, et pas en précautions complémentaires ni en épidémie", g: "ok", fb: "C'est la position de la SF2H : microfibre oui, mais le couple microfibre et eau ne remplace pas le détergent-désinfectant sur les surfaces hautes des locaux de patients en établissement de santé." },
      { t: "Accepter : la microfibre retire 99 % des germes", g: "critique", fb: "Les germes captés restent vivants dans la microfibre et peuvent être transférés à d'autres surfaces ; il n'existe pas de norme permettant de revendiquer une efficacité de la microfibre à l'eau." },
      { t: "Refuser toute microfibre", g: "ecart", fb: "La SF2H recommande au contraire les supports microfibres réutilisables, pour leurs propriétés mécaniques." }
    ],
    explain: "Avis SF2H du 8 avril 2025 : supports microfibres réutilisables recommandés ; le couple microfibre et eau n'est pas recommandé en remplacement du couple microfibre et détergent-désinfectant pour les surfaces hautes des locaux accueillant des patients en établissement de santé. Toute réduction de la chimie se décide avec l'EOH et s'adapte en période épidémique.",
    src: ["S4", "S3"]
  },
  {
    id: "2.10", type: "choice", title: "La chambre non faite",
    context: "Le patient de la chambre 10 est resté au bloc toute la matinée ; vous n'avez pas pu faire sa chambre avant la fin de votre poste.",
    question: "Que notez-vous sur la feuille de traçabilité ?",
    options: [
      { t: "Je ne coche pas la chambre 10 et je transmets à l'équipe d'après-midi qu'elle reste à faire", g: "ok", fb: "Ne pas tracer ce qui n'a pas été fait est aussi important que tracer ce qui l'a été : la collègue sait ce qui reste à faire." },
      { t: "Je la coche, je la ferai demain matin", g: "critique", fb: "La traçabilité devient fausse : l'équipe suivante croit la chambre faite, et un nouveau patient peut y être installé sans bionettoyage." },
      { t: "Je ne note rien et je n'en parle pas", g: "ecart", fb: "Sans transmission, la chambre risque de rester sans entretien jusqu'au lendemain." }
    ],
    explain: "La traçabilité prouve qui a fait quoi et quand. Ne pas tracer ce qui n'a pas été fait permet d'assurer les transmissions ; les enregistrements sont analysés régulièrement pour réajuster les pratiques. La désinfection du chariot en fin de session se trace aussi.",
    src: ["S7"]
  }
  ]
},
{
  id: 3, key: "situations", short: "Situations à risque",
  title: "Situations particulières : germes, épidémies, sorties",
  pitch: "Clostridioides difficile, BHRe, gastro-entérite, sang au sol, sortie du patient, vapeur, eau ozonée, prestataire : quand le bionettoyage de routine ne suffit plus.",
  public: "ASH, AS, IDE, cadres de santé, responsables du bionettoyage et correspondants en hygiène.",
  items: [
  {
    id: "3.1", type: "choice", title: "Clostridioides difficile",
    context: "M. D., chambre 14, a une diarrhée à Clostridioides difficile confirmée ; il est en précautions complémentaires contact spécifiques. Vous préparez son bionettoyage quotidien.",
    question: "Quel protocole appliquez-vous ?",
    options: [
      { t: "Nettoyage au détergent, rinçage, puis eau de Javel diluée à 0,5 % de chlore actif, 10 minutes de contact (rinçage des surfaces métalliques) ; à défaut, détergent-désinfectant sporicide", g: "ok", fb: "Les spores résistent aux détergents-désinfectants habituels : il faut un produit sporicide, après élimination mécanique des salissures." },
      { t: "Le détergent-désinfectant habituel, deux fois par jour", g: "critique", fb: "Augmenter la fréquence ne compense pas l'absence d'activité sporicide : les spores persistent sur les surfaces pendant des mois." },
      { t: "Eau de Javel directement, sans nettoyage préalable", g: "ecart", fb: "La Javel est inactivée par les matières organiques : un nettoyage et un rinçage préalables sont indispensables." },
      { t: "Microfibre et eau, sans chimie", g: "critique", fb: "Aucune action sporicide : les spores restent et peuvent être transférées d'une surface à l'autre." }
    ],
    explain: "C. difficile : bionettoyage au moins quotidien de l'environnement avec un procédé sporicide. Eau de Javel à 0,5 % après détergence et rinçage, 10 minutes de contact, rinçage des surfaces métalliques ; ou détergent-désinfectant sporicide répondant aux normes NF EN 17126 ou NF EN 17846.",
    src: ["S9", "S10", "S14"]
  },
  {
    id: "3.2", type: "choice", title: "En sortant de la chambre 14",
    context: "Vous venez de terminer le bionettoyage de la chambre de M. D. et retirez gants et tablier.",
    question: "Quelle hygiène des mains réalisez-vous ?",
    options: [
      { t: "Lavage des mains à l'eau et au savon, séchage, puis friction hydroalcoolique", g: "ok", fb: "Le lavage élimine mécaniquement les spores, que les produits hydroalcooliques ne détruisent pas ; la friction complète l'action sur les autres micro-organismes." },
      { t: "Friction hydroalcoolique seule, comme d'habitude", g: "critique", fb: "Les produits hydroalcooliques n'ont pas d'action sur les spores de C. difficile." },
      { t: "Lavage au savon seul", g: "partiel", fb: "Le lavage est indispensable ici, mais il est recommandé de le compléter par une friction hydroalcoolique." }
    ],
    explain: "En précautions contact spécifiques C. difficile : lavage à l'eau et au savon pour éliminer les spores, puis friction hydroalcoolique.",
    src: ["S9", "S10"]
  },
  {
    id: "3.3", type: "choice", title: "Patient BHRe déambulant",
    context: "Mme L., porteuse d'une entérobactérie productrice de carbapénémase, est autonome et circule dans le couloir et la salle commune du service.",
    question: "Comment adaptez-vous le bionettoyage ?",
    options: [
      { t: "En plus de sa chambre, je renforce le bionettoyage des parties communes, en ciblant les surfaces touchées avec les mains : rampes, poignées, interrupteurs", g: "ok", fb: "C'est la recommandation : sensibiliser le patient à l'hygiène des mains et adapter l'entretien des parties communes." },
      { t: "Je ne change rien : seule la chambre est concernée", g: "ecart", fb: "Les surfaces communes touchées par la patiente deviennent un relais de transmission vers les autres patients." },
      { t: "Je fais une désinfection par voie aérienne du couloir chaque soir", g: "ecart", fb: "La DSVA n'est pas indiquée en routine ; elle ne remplace pas le nettoyage des surfaces touchées." }
    ],
    explain: "Recommandations HCSP 2026 sur les BHRe et ABRI : bionettoyage de routine renforcé en cas de dispersion fécale ; si le patient déambule hors de sa chambre, adaptation du bionettoyage des parties communes avec une vigilance particulière pour les surfaces en contact avec les mains.",
    src: ["S11"]
  },
  {
    id: "3.4", type: "choice", title: "Sortie d'un patient porteur",
    context: "Mme L. quitte le service à 14 h. Les urgences annoncent une entrée dans sa chambre à 14 h 30.",
    question: "Que faites-vous ?",
    options: [
      { t: "Bionettoyage complet de sortie avant toute admission : chambre et sanitaires, lit et matelas, toutes les surfaces, consommables entamés éliminés ; je préviens le cadre si le délai ne suffit pas", g: "ok", fb: "La chambre est rendue sûre avant le prochain patient ; le délai s'adapte à l'entretien, pas l'inverse." },
      { t: "Un entretien quotidien rapide pour tenir le délai", g: "critique", fb: "Les BHRe persistent sur les surfaces : le patient suivant est exposé à une contamination directe." },
      { t: "Je change seulement les draps et je nettoie le WC", g: "critique", fb: "L'environnement proche (barrières, sonnette, adaptable) reste contaminé." },
      { t: "Bionettoyage complet, mais je garde le rouleau d'essuie-mains entamé", g: "partiel", fb: "Bon réflexe pour les surfaces, mais les consommables entamés, exposés dans la chambre, sont éliminés." }
    ],
    explain: "Au départ du patient et à la levée des précautions complémentaires : bionettoyage intégral de la chambre et des sanitaires, y compris lit et matelas, avant toute nouvelle admission. Les consommables entamés restés dans la chambre sont gérés selon le protocole local (en général éliminés).",
    src: ["S2", "S1"]
  },
  {
    id: "3.5", type: "choice", title: "Épidémie de gastro-entérite",
    context: "Six patients du service présentent des vomissements et diarrhées en 48 heures ; une épidémie de gastro-entérite virale est suspectée.",
    question: "Quelle adaptation du bionettoyage proposez-vous, en lien avec l'EOH ?",
    options: [
      { t: "Renforcer la fréquence (pluriquotidienne pour les sanitaires et les surfaces fréquemment touchées), avec un produit virucide ou l'eau de Javel selon le protocole, et étendre aux parties communes", g: "ok", fb: "En contexte épidémique, on renforce fréquence et spectre d'activité, sur les surfaces et zones les plus exposées." },
      { t: "Continuer à la microfibre et à l'eau, le service étant passé à l'éco-nettoyage", g: "critique", fb: "L'éco-nettoyage se suspend en épidémie : il faut réintroduire la chimie adaptée." },
      { t: "Garder le rythme habituel et attendre les résultats de laboratoire", g: "ecart", fb: "Le renforcement débute dès la suspicion, sans attendre la confirmation." }
    ],
    explain: "En cas d'épidémie (infection respiratoire aiguë, gastro-entérite, gale, BMR et BHRe, C. difficile), les mesures sont renforcées, jusqu'au pluriquotidien, avec des produits adaptés au micro-organisme. L'hygiéniste adapte la stratégie (ajout de chimie) en période de circulation virale.",
    src: ["S1", "S14", "S4"]
  },
  {
    id: "3.6", type: "choice", title: "Du sang sur le sol",
    context: "Après un prélèvement, une flaque de sang d'environ 10 cm se trouve au pied du lit de la chambre 13. Votre tournée y passera dans deux heures.",
    question: "Que faites-vous ?",
    options: [
      { t: "Tout de suite : gants, absorption avec un essuie-tout à usage unique éliminé en DASRI, nettoyage puis désinfection de la zone", g: "ok", fb: "Toute surface souillée est nettoyée sans délai, avec les EPI adaptés au risque de contact avec du sang." },
      { t: "J'attends la tournée prévue", g: "critique", fb: "Le sang reste exposé aux passages, au risque d'exposition et de dissémination." },
      { t: "Je verse directement de la Javel pure sur la flaque", g: "ecart", fb: "La Javel est inactivée par la matière organique et le produit pur expose à un risque chimique : on absorbe et on nettoie d'abord." }
    ],
    explain: "Toute surface, matériel ou sol souillé doit être nettoyé sans délai. Port de gants ; absorption de la souillure, puis nettoyage et désinfection selon le protocole local.",
    src: ["S1"]
  },
  {
    id: "3.7", type: "choice", title: "Le nettoyeur vapeur",
    context: "Le service vient d'acquérir un nettoyeur vapeur. Une collègue veut l'utiliser ce matin dans la chambre du patient neutropénique, en sa présence.",
    question: "Qu'en pensez-vous ?",
    options: [
      { t: "Non : la vapeur s'utilise en l'absence du patient, typiquement au départ, par des agents formés, sur des surfaces compatibles", g: "ok", fb: "La vapeur peut libérer des particules porteuses de micro-organismes : elle est réservée aux moments où le patient n'est pas là." },
      { t: "Oui, la vapeur désinfecte sans chimie, c'est idéal pour lui", g: "critique", fb: "Chez un patient immunodéprimé, la remise en suspension de particules est précisément le risque à éviter." },
      { t: "Oui, si l'on ouvre la fenêtre", g: "ecart", fb: "L'ouverture de la fenêtre ne protège pas le patient : la vapeur s'utilise hors de sa présence." }
    ],
    explain: "La vapeur ne s'utilise pas en présence du patient ou du résident. Chez l'immunodéprimé, les techniques susceptibles de libérer des particules sont réservées au service hors activité ou au départ du patient.",
    src: ["S3", "S13"]
  },
  {
    id: "3.8", type: "choice", title: "L'eau ozonée",
    context: "Un commercial présente au cadre un générateur d'eau ozonée : « Plus besoin de produits, l'ozone désinfecte tout, sols et surfaces. »",
    question: "Quelle réponse donner ?",
    options: [
      { t: "La SF2H ne recommande pas, en l'état des connaissances, l'eau ozonée pour l'entretien des sols et surfaces en établissement de santé et médico-social ; on en parle à l'EOH", g: "ok", fb: "C'est l'avis SF2H du 8 avril 2025." },
      { t: "Accepter un essai dans un service pilote sans prévenir l'EOH", g: "ecart", fb: "Tout changement de technique ou de produit relève d'une analyse associant l'EOH, et ici l'avis national est défavorable." },
      { t: "Accepter : l'ozone est un désinfectant reconnu", g: "ecart", fb: "Pour l'entretien des surfaces et des sols en santé, l'avis SF2H 2025 ne le recommande pas." }
    ],
    explain: "Avis SF2H du 8 avril 2025 : l'eau ozonée n'est pas recommandée en l'état actuel des connaissances pour l'entretien des surfaces et des sols en établissements de santé et médico-sociaux.",
    src: ["S5", "S3"]
  },
  {
    id: "3.9", type: "choice", title: "Désinfection par voie aérienne",
    context: "Après chaque sortie de patient, le service souhaite pratiquer systématiquement une désinfection des surfaces par voie aérienne (DSVA) « pour être tranquille ».",
    question: "Quelle est la bonne position ?",
    options: [
      { t: "La DSVA n'est pas recommandée en routine ; elle est réservée à des situations exceptionnelles validées par l'EOH, et ne remplace jamais le bionettoyage", g: "ok", fb: "La maîtrise du risque environnemental repose d'abord sur le nettoyage des surfaces." },
      { t: "Oui, à la place du bionettoyage de sortie", g: "critique", fb: "La DSVA n'enlève pas les salissures : sans nettoyage préalable, son efficacité est compromise et la chambre reste sale." },
      { t: "Oui, en complément systématique", g: "ecart", fb: "Pas d'indication en routine : temps d'immobilisation, coût et exposition chimique, sans bénéfice démontré dans cette situation." }
    ],
    explain: "SF2H 2012 : la désinfection par voie aérienne n'est pas recommandée en routine et reste réservée à des situations exceptionnelles ou des indications validées.",
    src: ["S6", "S3"]
  },
  {
    id: "3.10", type: "choice", title: "Chambre d'un patient en aplasie",
    context: "Des travaux ont lieu à l'étage du dessous. Vous entretenez la chambre d'un patient en aplasie, en secteur protégé.",
    question: "Quelle technique retenez-vous ?",
    options: [
      { t: "Dépoussiérage humide de toutes les surfaces horizontales et verticales et des sols, avec un détergent-désinfectant bactéricide et fongicide ; pas de technique qui remet en suspension en présence du patient", g: "ok", fb: "En secteur protégé, l'objectif est de ne pas remettre en suspension les spores fongiques, en particulier pendant des travaux." },
      { t: "Aspirateur classique sur le sol, puis lavage", g: "critique", fb: "Un aspirateur sans filtre adapté rejette des particules et des spores d'Aspergillus dans l'air du patient." },
      { t: "Microfibre et eau, pour éviter les produits irritants", g: "ecart", fb: "Chez l'immunodéprimé, le produit doit répondre aux objectifs de bactéricidie et de fongicidie." }
    ],
    explain: "SF2H 2016 : chez l'immunodéprimé, au minimum dépoussiérage humide de toutes les surfaces et des sols avec un détergent-désinfectant bactéricide et fongicide ; entretien mécanisé et vapeur réservés au service hors activité ou au départ du patient. En zones à risque, un aspirateur doit être équipé d'un filtre HEPA.",
    src: ["S13", "S2"]
  },
  {
    id: "3.11", type: "choice", title: "Le prestataire extérieur",
    context: "L'établissement externalise le bionettoyage des circulations et de deux services. La direction rédige le contrat.",
    question: "Que doit prévoir le cahier des charges ?",
    options: [
      { t: "Des exigences validées avec l'EOH : protocoles, produits, fréquences par zone, formation des agents, traçabilité, évaluation des pratiques et adaptation en situation épidémique", g: "ok", fb: "Le prestataire applique la même politique d'entretien que l'établissement, avec un pilotage partagé." },
      { t: "Un prix au mètre carré et une obligation de résultat visuel", g: "ecart", fb: "La propreté visuelle ne garantit pas la maîtrise du risque infectieux ; protocoles, formation et adaptation aux épidémies doivent être contractualisés." },
      { t: "Laisser le prestataire choisir ses produits et méthodes", g: "ecart", fb: "Produits et méthodes doivent rester cohérents avec la politique de l'établissement et les zones de risque." }
    ],
    explain: "Encadrer les prestataires externes par un cahier des charges validé institutionnellement (CPias 2017). Recommandations HCSP 2026 BHRe et ABRI, R7 : cahier des charges de toute prestation de bionettoyage externalisée.",
    src: ["S1", "S12"]
  }
  ]
}
];
