/**
 * JUSTE NOUS — Configuration éditoriale
 * =====================================
 * Tout le contenu personnel du site est centralisé ici.
 * Modifie uniquement ce fichier pour personnaliser :
 *   - les surnoms,
 *   - la lettre,
 *   - le petit mot manuscrit (lettre.txt),
 *   - les photos & légendes du musée,
 *   - les vœux pour la nouvelle année,
 *   - le message final, la dernière question et les secrets cachés.
 *
 * Les photos du musée se trouvent dans : assets/images/memories/
 * Pour ajouter une photo : dépose le fichier dans ce dossier puis ajoute
 * un objet dans le tableau `memories` ci-dessous.
 */

window.JUSTE_NOUS_CONTENT = {
  // ---------------------------------------------------------------------------
  // Identité & réglages généraux
  // ---------------------------------------------------------------------------
  config: {
    projectTitle: 'Riri w Aichouchtou',
    recipient: {
      main: 'Aichouchti',       // "Hey, Aichouchti..."
      full: 'Aichouch',        // autres surnoms : Aichouch, Mozzi
      nickname: 'Mozzi'
    },
    // Nom de l'expéditeur, utilisé dans toutes les signatures et messages.
    sender: {
      name: 'RIRI',
      signature: 'Ton RIRI'
    },
    // Date de début de notre relation (format AAAA-MM-JJ, heure locale).
    // Le compteur de la finale affiche le temps écoulé depuis cette date.
    relationshipStart: '2026-03-31',
    // Morceau choisi : « Raindance — Dave ft. Tems ».
    // 1. Dépose le fichier MP3 à ce chemin exact (non fourni pour des raisons de droits).
    // 2. Passe `audioAvailable` à `true` pour l'activer dans le lecteur.
    // Tant qu'il est absent, le lecteur affiche un message discret au lieu de jouer autre chose.
    trackTitle: 'Raindance — Dave ft. Tems',
    audioAvailable: true,
    audioPrimary: 'assets/audio/raindance-dave-ft-tems.mp3',
    audioFallback: null
  },

  // ---------------------------------------------------------------------------
  // SECTION 01 — Introduction
  // ---------------------------------------------------------------------------
  intro: {
    eyebrow: 'Une petite surprise pour toi',
    heading: 'Hey, Aichouchti...',
    subtitle: 'Avant de commencer une nouvelle année, j’avais envie de te préparer quelque chose de spécial.',
    cta: 'Découvrir ma surprise',
    signature: 'Ton RIRI — créé avec beaucoup d’amour, rien que pour toi.',
    envelopeLabel: 'Pour toi, uniquement pour toi'
  },

  // ---------------------------------------------------------------------------
  // SECTION 02 — Une lettre pour toi
  // ---------------------------------------------------------------------------
  letter: {
    eyebrow: 'Chapitre 01 — Des mots',
    heading: 'Quelques mots avant que l’année se termine...',
    annotationTop: 'à lire doucement 🤍',
    annotationSide: 'pour toi, toujours',
    // Chaque paragraphe est révélé au fil du défilement.
    paragraphs: [
      'Mon Aichouchti,',
      'Je voulais terminer cette année d’une manière un peu différente...',
      'Pas avec un simple message envoyé à minuit, ni avec un petit « Bonne année » comme tout le monde.',
      'J’avais envie de créer quelque chose qui nous ressemble, quelque chose qui te fasse sourire, qui te rappelle quelques beaux moments et surtout qui te montre à quel point ta présence compte pour moi.',
      'Cette année a eu ses moments simples, ses moments drôles, ses petites aventures et peut-être quelques petits désaccords aussi... parce qu’on ne va pas faire semblant d’être parfaits.',
      'Mais au milieu de tout ça, il y a eu nous.',
      'Et c’est justement ce « nous » que j’ai envie de garder précieusement.',
      'Merci pour les sourires, les discussions, les souvenirs et toutes ces petites choses qui rendent notre histoire spéciale.',
      'Pour cette nouvelle année, je ne te souhaite pas seulement de grandes réussites et de beaux projets. Je te souhaite surtout de te sentir heureuse, épanouie, fière de toi et entourée de belles choses.',
      'Et j’espère qu’on aura encore plein de souvenirs à ajouter à notre petite collection.',
      'Je t’aime, Mozzi.'
    ],
    signoff: 'Avec beaucoup d’amour,',
    signature: 'Ton RIRI ❤️',
    rereadLabel: 'Relire cette lettre',
    // Petit mot personnel ajouté à partir de lettre.txt — entièrement modifiable.
    heartNote: {
      label: 'Un mot du cœur, comme je te l’ai écrit',
      text: 'My mezzi nchallah rebi y5alik liya aghla saheb 3andi,ki 9otlek rak my favourite person w enti naf el ensen li ne47ak m3ah w nebki m3ah w netmanghal m3ah manich nfadlek,nchallah manrak ken fer7ana 5ater 5daydetek essmay7at mato5rej 3lihom ken el far7a'
    }
  },

  // ---------------------------------------------------------------------------
  // SECTION 03 — Notre petit musée
  // ---------------------------------------------------------------------------
  gallery: {
    eyebrow: 'Chapitre 02 — Notre musée',
    heading: 'Des souvenirs qu’on garde précieusement.',
    subtitle: 'Quelques petits moments qui méritent leur place ici.',
    // Ajoute / remplace librement les chemins et les légendes.
    // Les dates sont tirées des fichiers originaux : à personnaliser si tu veux.
    memories: [
      {
        image: 'assets/images/memories/memory-01.jpg',
        title: 'Décembre 2025',
        date: 'Un moment à garder',
        description: 'Ce petit moment que j’aime bien. On dirait que le temps s’est arrêté une seconde, juste pour nous.',
        caption: 'Ce petit moment que j’aime bien.'
      },
      {
        image: 'assets/images/memories/memory-02.jpg',
        title: 'Février 2026',
        date: 'Une journée parmi mes préférées',
        description: 'Une journée parmi mes préférées. Rien de grandiose, juste toi, et ça suffisait amplement.',
        caption: 'Une journée parmi mes préférées.'
      },
      {
        image: 'assets/images/memories/memory-03.jpg',
        title: 'Juin 2026',
        date: 'Encore une raison de sourire',
        description: 'Encore une raison de sourire. Je revois cette image et je me dis qu’on a vraiment de la chance.',
        caption: 'Encore une raison de sourire.'
      },
      {
        image: 'assets/images/memories/memory-04.jpg',
        title: 'Septembre 2026',
        date: 'Nous, tout simplement',
        description: 'Nous, tout simplement. Pas besoin de grand-chose pour que ce soit beau.',
        caption: 'Nous, tout simplement.'
      },
      {
        image: 'assets/images/memories/memory-05.jpg',
        title: 'Novembre 2026',
        date: 'Un souvenir qui reste',
        description: 'Un de ces instants qu’on n’a pas besoin d’expliquer : il est là, et il fait du bien.',
        caption: 'À revoir encore et encore.'
      },
      {
        image: 'assets/images/memories/memory-06.jpg',
        title: 'Fin novembre 2026',
        date: 'Petit bonheur',
        description: 'Une photo, un sourire, et cette impression douce que tout est exactement comme il faut.',
        caption: 'Mon endroit préféré : à côté de toi.'
      },
      {
        image: 'assets/images/memories/memory-07.jpg',
        title: 'Décembre 2026',
        date: 'Tout près de maintenant',
        description: 'Tout près de maintenant, et déjà une place spéciale dans ma petite collection.',
        caption: 'Encore un beau moment avec toi.'
      },
      {
        image: 'assets/images/memories/memory-08.jpg',
        title: 'Décembre 2026',
        date: 'À ajouter à la collection',
        description: 'Parce qu’on n’a pas fini d’en créer, des souvenirs comme ceux-là.',
        caption: 'Et ce n’est pas fini...'
      }
    ],
    fallbackText: 'Ce souvenir attend sa photo',
    allPhotosLabel: 'Voir toutes les photos',
    allPhotosUrl: 'all-photos.html'
  },

  // ---------------------------------------------------------------------------
  // SECTION 04 — Notre prochain chapitre (6 vœux)
  // ---------------------------------------------------------------------------
  wishes: {
    eyebrow: 'Chapitre 03 — Notre prochain chapitre',
    heading: 'Ce que j’espère pour nous...',
    mainMessage: 'Je ne sais pas exactement ce que cette nouvelle année nous réserve, mais j’espère qu’elle sera remplie de belles surprises et de moments qu’on racontera encore longtemps.',
    cards: [
      { title: 'Des aventures', icon: 'compass', extra: 'Même les toutes petites, celles qui finissent en fou rire.' },
      { title: 'Des fous rires', icon: 'laugh', extra: 'Sans raison, jusqu’à en avoir mal aux joues.' },
      { title: 'De nouveaux souvenirs', icon: 'camera', extra: 'À ajouter à notre musée, une photo après l’autre.' },
      { title: 'De belles réussites', icon: 'sparkles', extra: 'Celles qui te rendent fière, et je serai le premier à le dire.' },
      { title: 'Des moments simples', icon: 'coffee', extra: 'Les plus précieux sont souvent ceux-là.' },
      { title: 'Encore plein de bonheur', icon: 'heart', extra: 'Ensemble, autant que possible.' }
    ]
  },

  // ---------------------------------------------------------------------------
  // SECTION 05 — Finale
  // ---------------------------------------------------------------------------
  finale: {
    eyebrow: 'Chapitre 04 — Et maintenant',
    heading: 'Et maintenant... un nouveau chapitre.',
    message: 'Une nouvelle année commence, et j’espère qu’elle sera remplie de sourires, de projets, de belles surprises et de souvenirs à deux.',
    countdownLabel: 'Ensemble depuis le 31 mars 2026',
    daysUnitLabel: 'jours ensemble',
    button: 'J’ai encore quelque chose à te dire...',
    hiddenMessage: [
      'Peu importe le nombre de pages que la vie nous réserve, j’espère qu’on continuera à écrire les nôtres avec plein de sourires, un peu de folie et beaucoup d’amour.',
      'Bonne année, mon Aichouchti.',
      'Je t’aime. ❤️'
    ],
    signature: 'Ton RIRI.',
    footerNote: 'Riri w Aichouchtou — fait avec amour, pour toi.',
    // Petit secret caché dans le pied de page (étoile / cœur).
    secret: {
      hint: 'Un tout petit secret ✨',
      message: 'Si tu es allée jusqu’ici... merci d’avoir été toi, de tout simplement être là. Je t’aime plus que les mots ne peuvent le dire, Mozzi. 🤍 — Ton RIRI'
    }
  },

  // ---------------------------------------------------------------------------
  // SECTION 06 — Dernière question (le « Non » est introuvable 😌)
  // ---------------------------------------------------------------------------
  finalQuestion: {
    eyebrow: 'Chapitre 05 — Une toute dernière question',
    question: 'Nzidou na3mlou memories sme7?',
    subtitle: 'Réfléchis bien... la bonne réponse est assez évidente.',
    yesLabel: 'Oui',
    noLabel: 'Non',
    noTaunts: [
      'Hmmm… tu es sûre ?',
      'Essaye encore, le « Non » est un peu timide.',
      'Il a décidé de partir en vacances.',
      'Tu ne vas quand même pas le rattraper ? 😌'
    ],
    yesMessage: 'Alors c’est parti pour plein d’autres souvenirs à deux. Je t’aime, Mozzi. 🤍',
    yesSignature: 'Ton RIRI'
  },

  // Textes d'interface
  ui: {
    close: 'Fermer',
    previous: 'Souvenir précédent',
    next: 'Souvenir suivant',
    backToTop: 'Retour en haut',
    musicPlay: 'Mettre la musique',
    musicPause: 'Mettre en pause',
    musicUnavailable: 'Ajoute « Raindance — Dave ft. Tems » dans assets/audio/',
    scroll: 'Défiler pour continuer'
  }
};
