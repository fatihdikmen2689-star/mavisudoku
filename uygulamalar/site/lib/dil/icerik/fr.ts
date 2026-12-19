/** Fransızca içerik paketi (Fransa, Belçika, İsviçre, Kanada için) */
import type { Icerik } from './tip.ts';
import { FR_YAZILAR } from './fr-yazilar.ts';
import { FR_YASAL } from './fr-yasal.ts';

export const FR_ICERIK: Icerik = {
  site: {
    baslik: 'Sudoku gratuit en ligne : jouer au sudoku · MaviSudoku',
    aciklama: 'Jouez au sudoku gratuit en ligne : un nouveau sudoku chaque jour, 8 niveaux de facile à extrême, des indices expliqués et le mode notes. Sans inscription, sur mobile et ordinateur.',
    anahtar: ['sudoku', 'sudoku en ligne', 'sudoku gratuit', 'sudoku gratuit en ligne', 'jouer au sudoku', 'jeu de sudoku', 'grille de sudoku', 'sudoku facile', 'sudoku moyen', 'sudoku difficile', 'sudoku expert', 'sudoku très difficile', 'sudoku diabolique', 'sudoku du jour', 'sudoku quotidien', 'sudoku à imprimer', 'sudoku pdf', 'sudoku pour enfants', 'sudoku 4x4', 'sudoku 6x6', 'règles du sudoku', 'comment jouer au sudoku', 'comment résoudre un sudoku', 'techniques sudoku', 'astuces sudoku'],
    sonGuncelleme: '18 décembre 2026',
  },

  ana: {
    baslik: 'Sudoku gratuit en ligne : jouer au sudoku · MaviSudoku',
    aciklama: 'Sudoku gratuit en ligne : 8 niveaux de facile à extrême, un nouveau sudoku du jour, des indices expliqués et le mode notes. Sans inscription ni téléchargement.',
    h1: 'Sudoku gratuit en ligne',
    alt: 'Jouez au sudoku sans inscription : de facile à extrême, avec une nouvelle grille chaque jour.',
    gunlukEtiket: 'Sudoku du jour',
    gunlukOyna: 'Jouer au sudoku du jour',
    bento: {
      etiket: 'Plus de sudokus', herkesAyni: 'la même grille pour tous', yeniOnce: 'Nouveau dans ', yeniSonra: '', hemenCoz: 'Résoudre',
      cocukUst: '4×4 et 6×6', cocukBas: 'Sudoku pour enfants', cocukM: 'De petites grilles pour apprendre en jouant, sans publicité.', cocukDugme: 'Commencer',
      zorUst: 'Pour les experts', zorBas: 'Sudoku difficile', zorM: 'Expert, Maître et Extrême : des grilles qui demandent des techniques avancées.', zorBag: 'Essayer ›',
      siraUst: 'Classement',
      ogrenUst: 'Apprendre', ogrenBas: 'Techniques de sudoku', ornekBas: 'Candidat unique', ornekM: 'S’il ne manque qu’un chiffre dans un bloc, la case est trouvée.', tumYontemler: 'Toutes les techniques ›',
      yazdirUst: 'Imprimer', yazdirBas: 'Sudoku en PDF', yazdirM: 'Avec solutions, au format A4. Pour les enfants, 4×4 et 6×6.', yazdirDugme: 'Créer un PDF',
    },
    nasilUst: 'Pour débuter',
    nasilBaslik: 'Comment jouer au sudoku',
    nasilMetin: 'Il n’y a qu’une règle : dans la grille de 9×9, chaque ligne, chaque colonne et chaque bloc de 3×3 contient les chiffres de 1 à 9 une seule fois. Pas besoin de calcul ni de deviner, seulement de la logique.',
    kurallar: [
      { b: 'Chaque ligne', m: 'Les chiffres de 1 à 9 apparaissent une fois dans chaque ligne horizontale.' },
      { b: 'Chaque colonne', m: 'Un même chiffre ne peut pas se répéter dans une colonne verticale.' },
      { b: 'Chaque bloc de 3×3', m: 'Dans chacun des neuf blocs aux bords épais, de 1 à 9 une fois.' },
    ],
    kurallarBag: 'Règles du sudoku',
    ornekBag: 'Exemple résolu pas à pas',
    siraBaslik: 'Les meilleurs du jour',
    siraMetin: 'Les joueurs qui ont résolu le sudoku du jour avec le plus de points. Le score dépend du niveau, du temps et du nombre d’erreurs et d’indices.',
    senDe: 'À vous de jouer',
    nedirBaslik: 'Qu’est-ce que le sudoku ?',
    nedir: [
      'Le sudoku est un jeu de logique où l’on place des chiffres dans une grille de 9×9 en suivant une règle simple. Son nom est japonais et signifie à peu près « chaque chiffre, une seule fois ».',
      'Chaque grille de MaviSudoku est créée par notre propre moteur, a une solution unique et se résout sans deviner. En jouant, vous pouvez noter des candidats, demander un indice qui explique la technique à utiliser et, si vous préférez le papier, [télécharger des sudokus à imprimer](yazdir). Pour les plus jeunes, il y a le [sudoku 4×4](seviye:mini4) et le [sudoku 6×6](seviye:mini6).',
    ],
    yazilar: [
      { hedef: 'yazi:sudoku-nasil-oynanir', b: 'Comment jouer au sudoku', m: 'Les règles et un exemple pas à pas' },
      { hedef: 'ogren', b: 'Techniques de sudoku', m: 'Candidat unique, singleton caché, X-Wing' },
      { hedef: 'yazi:sudoku-ipuclari', b: 'Astuces sudoku', m: '10 conseils pour aller plus vite' },
      { hedef: 'cocuk', b: 'Sudoku pour enfants', m: 'Quelle grille selon l’âge' },
    ],
    tumYazilar: 'Toutes les techniques',
    sss: [
      { s: 'Qu’est-ce que le sudoku ?', c: 'Le sudoku est un jeu de logique : il faut placer les chiffres de 1 à 9 dans une grille de 9×9 de façon que chaque ligne, chaque colonne et chaque bloc de 3×3 les contienne une seule fois. Aucun calcul n’est nécessaire : les chiffres ne sont que des symboles. Son nom est japonais.' },
      { s: 'MaviSudoku est-il gratuit ?', c: 'Oui. Toutes les grilles, les huit niveaux, le sudoku du jour et les PDF à imprimer sont gratuits. Vous pouvez jouer sans compte ; votre progression et vos meilleurs temps sont enregistrés sur cet appareil.' },
      { s: 'Comment joue-t-on au sudoku ?', c: 'Dans la grille de 9×9, chaque ligne, chaque colonne et chaque bloc de 3×3 doit contenir les chiffres de 1 à 9 une seule fois. À partir des chiffres déjà donnés, vous remplissez les cases vides par la logique ; il ne faut jamais deviner.' },
      { s: 'Comment résoudre un sudoku ?', c: 'Commencez par parcourir lignes, colonnes et blocs pour trouver la seule place possible d’un chiffre. Quand cela ne suffit plus, notez les candidats de chaque case et éliminez-les peu à peu. Les grilles difficiles demandent des techniques comme le pointage, les paires nues ou le X-Wing ; aucune n’oblige à deviner.' },
      { s: 'Quels sont les niveaux ?', c: 'Pour les enfants et les débutants, il y a Mini 4×4 et Mini 6×6, puis Facile, Moyen, Difficile, Expert, Maître et Extrême : huit niveaux en tout. Chaque grille a une solution unique.' },
      { s: 'Qu’est-ce que le sudoku du jour ?', c: 'Chaque jour, tout le monde résout la même grille. Elle change à minuit (heure de Paris) : plus facile en début de semaine, plus difficile le week-end. Plus vous la résolvez de jours d’affilée, plus votre série s’allonge.' },
      { s: 'Peut-on jouer au sudoku sur mobile ?', c: 'Oui. MaviSudoku fonctionne dans le navigateur du téléphone, de la tablette et de l’ordinateur, sans application à télécharger. Vous saisissez les chiffres avec les touches sous la grille ou, sur ordinateur, avec le clavier. Une grille commencée reprend là où vous l’avez laissée.' },
      { s: 'Le sudoku est-il bon pour le cerveau ?', c: 'Le sudoku demande de la concentration, un raisonnement pas à pas et de la patience ; c’est pourquoi beaucoup de gens en font un chaque jour comme exercice mental. Cela reste un jeu pour se faire plaisir et ne remplace aucun conseil ni traitement médical.' },
      { s: 'Peut-on imprimer les grilles ?', c: 'Oui. Vous pouvez télécharger gratuitement en PDF des sudokus 9×9 de niveau facile, moyen, difficile, expert et maître, et pour les enfants des grilles 4×4, 6×6 et 9×9 à grandes cases, toutes avec leurs solutions.' },
      { s: 'Faut-il s’inscrire ?', c: 'Non. Vous pouvez jouer à tous les niveaux sans compte. Pour apparaître au classement, vous recevez un pseudo au hasard ; nous ne demandons ni votre nom ni votre e-mail.' },
    ],
    sonBaslik: 'Encore une grille ?',
    sonDugme: 'Sudoku du jour',
    sonBag: 'Jouer un sudoku moyen',
  },

  seviye: {
    mini4: {
      baslik: 'Sudoku 4x4 pour enfants : mini sudoku gratuit en ligne',
      aciklama: 'Sudoku 4x4 pour les enfants et les débutants : seulement les chiffres de 1 à 4 et des parties de quelques minutes. Gratuit, sans inscription et sans publicité.',
      h1: 'Sudoku 4×4 (mini sudoku pour enfants)',
      paragraflar: [
        'Le sudoku 4×4 est le meilleur départ pour les enfants qui découvrent le sudoku. La grille ne contient que les chiffres 1, 2, 3 et 4 ; chaque ligne, chaque colonne et chaque bloc de 2×2 les contient une fois. Une partie dure en général quelques minutes.',
        'En grande section et au CP, les enfants comprennent la règle dès la première grille. Quand le 4×4 devient facile, ils peuvent passer au [sudoku 6×6](seviye:mini6). Dans les niveaux mini, rien ne presse : l’enfant réfléchit à son rythme.',
      ],
      baglantilar: [['Sudoku pour enfants', 'cocuk', 'Guide par âge'], ['Comment jouer au sudoku', 'yazi:sudoku-nasil-oynanir', 'Pas à pas'], ['Sudoku 4×4 à imprimer', 'yazdir', 'Avec solutions, A4']],
      ek: [
        { baslik: 'Pour qui est le sudoku 4×4 ?', paragraflar: ['Il est idéal pour les enfants de 5 à 7 ans. Comme la grille est petite, l’enfant voit tout le plateau d’un coup et comprend la règle tout de suite.', 'C’est aussi le moyen le plus rapide d’expliquer le sudoku à un adulte qui n’y a jamais joué.'] },
        { baslik: 'Le sudoku 4×4 pas à pas avec votre enfant', numarali: true, liste: ['Dites la règle ensemble : dans chaque ligne, chaque colonne et chaque petit bloc, il y a 1, 2, 3 et 4 une seule fois.', 'Cherchez une ligne qui a déjà trois chiffres. Comptez celui qui manque et écrivez-le.', 'Faites pareil avec les colonnes et les blocs. Beaucoup de sudokus 4×4 se terminent ainsi.', 'En cas de blocage, choisissez un chiffre et demandez : « Ce chiffre est-il déjà dans cette ligne ? »'] },
        { baslik: 'Questions fréquentes sur le sudoku 4×4', liste: ['Pour quel âge ? En général de 5 à 7 ans ; tout enfant qui reconnaît les chiffres peut essayer.', 'Et s’il se trompe ? Les niveaux mini offrent 5 erreurs et 5 indices : il peut essayer et apprendre sans pression.', 'Et ensuite ? Quand il résout le 4×4 facilement, passez au sudoku 6×6.'] },
      ],
    },
    mini6: {
      baslik: 'Sudoku 6x6 pour enfants : jouer gratuitement en ligne',
      aciklama: 'Sudoku 6x6 avec les chiffres de 1 à 6 et des blocs de 2×3 : l’étape après le 4×4 pour les enfants. Gratuit en ligne, sans inscription et sans publicité.',
      h1: 'Sudoku 6×6 pour enfants',
      paragraflar: [
        'Le sudoku 6×6 utilise les chiffres de 1 à 6 et ses blocs mesurent 2×3. C’est l’étape suivante pour les enfants qui résolvent déjà le 4×4 sans difficulté, idéal en CE1 et CE2.',
        'Les règles sont les mêmes que pour le sudoku 9×9 ; c’est donc la façon la plus simple d’apprendre à parcourir lignes et colonnes avant de passer au [sudoku facile](seviye:kolay).',
      ],
      baglantilar: [['Sudoku pour enfants', 'cocuk', 'Guide par âge'], ['Candidat unique', 'yazi:tek-aday', 'Pas à pas'], ['Sudoku 6×6 à imprimer', 'yazdir', 'Avec solutions, A4']],
      ek: [
        { baslik: 'Pour qui est le sudoku 6×6 ?', paragraflar: ['Pour les enfants d’environ 7 à 9 ans qui maîtrisent le 4×4. Chaque bloc a deux lignes et trois colonnes ; cette petite différence aide à penser séparément aux lignes, aux colonnes et aux blocs.'] },
        { baslik: 'Comment résoudre un sudoku 6×6', numarali: true, liste: ['Cherchez les lignes, colonnes ou blocs qui ont cinq chiffres et écrivez celui qui manque.', 'Choisissez un chiffre, par exemple le 1, et regardez où il est déjà. S’il ne reste qu’une place possible pour le 1 dans un bloc, placez-le.', 'Recommencez avec chaque chiffre de 2 à 6.', 'Après chaque nouveau chiffre, regardez à nouveau sa ligne, sa colonne et son bloc : une autre case est peut-être devenue facile.'] },
      ],
    },
    kolay: {
      baslik: 'Sudoku facile gratuit en ligne pour débutants',
      aciklama: 'Sudoku facile pour débutants : de nouvelles grilles chaque jour, des indices expliqués et le mode notes. Jouez gratuitement en ligne, sans inscription.',
      h1: 'Sudoku facile',
      paragraflar: [
        'Les sudokus faciles sont pensés pour les débutants : beaucoup de chiffres sont déjà placés et chaque étape se trouve en parcourant lignes et colonnes ou en repérant un candidat unique. Ils se résolvent sans notes, en quelques minutes.',
        'Si vous débutez, lisez d’abord [comment jouer au sudoku](yazi:sudoku-nasil-oynanir). Quand le niveau facile vous semble aisé, passez au [sudoku moyen](seviye:orta), où apparaît le singleton caché.',
      ],
      baglantilar: [['Comment jouer au sudoku', 'yazi:sudoku-nasil-oynanir', 'Pas à pas'], ['Candidat unique', 'yazi:tek-aday', 'Pas à pas'], ['Sudoku facile à imprimer', 'yazdir', 'Avec solutions, A4']],
      ek: [
        { baslik: 'Pour qui est le sudoku facile ?', paragraflar: ['Pour ceux qui essaient une grille de 9×9 pour la première fois, qui reviennent au sudoku après une longue pause ou qui cherchent une courte pause. Les enfants qui résolvent déjà les mini 4×4 et 6×6 peuvent aussi passer au niveau facile.', 'À ce niveau, il ne faut jamais deviner. Chaque grille a une solution unique et chaque chiffre se trouve par la logique.'] },
        { baslik: 'Résoudre un sudoku facile pas à pas', numarali: true, liste: ['Commencez par la ligne, la colonne ou le bloc le plus rempli : avec peu de cases vides, la réponse apparaît plus vite.', 'Choisissez un chiffre, par exemple le 1, et parcourez la grille. Regardez dans quelles lignes et colonnes il est déjà ; s’il ne reste qu’une case possible dans un bloc, placez-le.', 'Recommencez avec chaque chiffre de 2 à 9. La plupart des sudokus faciles se terminent ainsi.', 'En cas de blocage, concentrez-vous sur une case vide : quels chiffres sont dans sa ligne, sa colonne et son bloc ? S’il n’en reste qu’un possible, c’est la réponse.', 'Chaque nouveau chiffre ouvre la voie à d’autres : regardez à nouveau sa ligne, sa colonne et son bloc.'] },
        { baslik: 'Temps, erreurs et points', paragraflar: ['Sur MaviSudoku, le temps cible d’un sudoku facile est de 6 minutes. En dessous, vous gagnez plus de points ; mais inutile de se presser, car chaque erreur et chaque indice coûtent un peu. Au niveau facile, vous avez droit à 3 erreurs et 3 indices.', 'Quand vous terminez les sudokus faciles en moins de 6 minutes et sans erreur, il est temps de passer au niveau moyen.'] },
      ],
    },
    orta: {
      baslik: 'Sudoku moyen gratuit en ligne',
      aciklama: 'Sudoku de difficulté moyenne : il faut des singletons cachés et quelques notes. Jouez gratuitement en ligne et comparez votre temps au classement.',
      h1: 'Sudoku moyen',
      paragraflar: [
        'Au niveau moyen, il y a moins de chiffres de départ et regarder une seule case ne suffit plus : le coup décisif est souvent un singleton caché, c’est-à-dire un chiffre qui n’a qu’une place possible dans un bloc, une ligne ou une colonne.',
        'Utilisez les notes pour les candidats quand vous hésitez entre deux chiffres. Si ce niveau vous paraît facile, essayez le [sudoku difficile](seviye:zor).',
      ],
      baglantilar: [['Singleton caché', 'yazi:gizli-tekli', 'Pas à pas'], ['Astuces sudoku', 'yazi:sudoku-ipuclari', '10 conseils'], ['Sudoku moyen à imprimer', 'yazdir', 'Avec solutions, A4']],
      ek: [
        { baslik: 'Comment avancer dans un sudoku moyen', numarali: true, liste: ['Passez en revue les chiffres de 1 à 9 bloc par bloc : où chacun peut-il aller ?', 'Quand un chiffre n’a qu’une place possible dans un bloc, une ligne ou une colonne, écrivez-le même si la case a d’autres candidats.', 'Notez les candidats des cases à deux ou trois options et mettez-les à jour après chaque nouveau chiffre.'] },
      ],
    },
    zor: {
      baslik: 'Sudoku difficile gratuit en ligne',
      aciklama: 'Des sudokus difficiles qui demandent le pointage et les paires nues. Jouez gratuitement en ligne et entrez parmi les plus rapides du classement.',
      h1: 'Sudoku difficile',
      paragraflar: [
        'Un sudoku difficile ne se résout pas seulement en plaçant des chiffres : il faut parfois éliminer des candidats. Les deux techniques les plus utiles à ce niveau sont le pointage et les paires nues.',
        'Tenez vos notes à jour ; un candidat oublié peut vous mener sur une fausse piste. En cas de blocage, l’indice vous montre d’abord où regarder, puis pourquoi.',
      ],
      baglantilar: [['Pointage', 'yazi:isaretleme', 'Pas à pas'], ['Paires nues', 'yazi:ciplak-cift', 'Pas à pas'], ['Sudoku difficile à imprimer', 'yazdir', 'Avec solutions, A4']],
      ek: [
        { baslik: 'Quand passer au niveau difficile ?', paragraflar: ['Quand vous résolvez les grilles de niveau moyen sans indice et que vous êtes à l’aise avec les notes. Sur MaviSudoku, un sudoku difficile rapporte environ 1,5 fois plus de points qu’un facile.'] },
      ],
    },
    uzman: {
      baslik: 'Sudoku expert gratuit en ligne',
      aciklama: 'Sudoku de niveau expert : paires et triplets cachés pour joueurs confirmés. Grilles gratuites en ligne, chacune avec une solution unique.',
      h1: 'Sudoku expert',
      paragraflar: [
        'Le niveau expert s’adresse à ceux qui maîtrisent déjà les paires nues et le pointage. On y rencontre les paires et triplets cachés, et des notes bien tenues deviennent indispensables.',
        'Chaque grille a une solution unique et se résout sans deviner, même si l’étape suivante est parfois difficile à trouver.',
      ],
      baglantilar: [['Paires nues', 'yazi:ciplak-cift', 'Pas à pas'], ['Techniques de sudoku', 'ogren', 'Toutes les techniques'], ['Sudoku expert à imprimer', 'yazdir', 'Avec solutions, A4']],
    },
    usta: {
      baslik: 'Sudoku maître : sudoku très difficile en ligne',
      aciklama: 'Sudoku très difficile de niveau maître : il faut le X-Wing, le XY-Wing et le Swordfish. Gratuit en ligne, chaque grille avec une solution unique.',
      h1: 'Sudoku maître (très difficile)',
      paragraflar: [
        'Le niveau maître réunit des grilles très difficiles où les techniques de base ne suffisent plus. Il vous faudra des motifs comme le X-Wing, le XY-Wing ou le Swordfish pour éliminer des candidats.',
        'Prenez votre temps : notez tous les candidats et cherchez les motifs un chiffre à la fois.',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Pas à pas'], ['Techniques de sudoku', 'ogren', 'Toutes les techniques'], ['Sudoku maître à imprimer', 'yazdir', 'Avec solutions, A4']],
    },
    ekstrem: {
      baslik: 'Sudoku extrême : les sudokus les plus difficiles',
      aciklama: 'Sudoku extrême : les grilles les plus difficiles, là où les techniques habituelles ne suffisent plus. Mesurez-vous et suivez votre record au classement. Gratuit en ligne.',
      h1: 'Sudoku extrême',
      paragraflar: [
        'Les sudokus extrêmes sont les plus difficiles de MaviSudoku. Ils demandent souvent de longues chaînes de raisonnement et plusieurs techniques avancées combinées.',
        'Ils ont toujours une solution unique et il ne faut pas deviner, mais chaque étape peut prendre plusieurs minutes. Si c’est trop, revenez au [niveau maître](seviye:usta).',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Pas à pas'], ['Astuces sudoku', 'yazi:sudoku-ipuclari', '10 conseils'], ['Techniques de sudoku', 'ogren', 'Toutes les techniques']],
    },
  },
  seviyeOrtak: {
    nasil: (ad) => `Comment résoudre le niveau ${ad}`,
    rehberler: (ad) => `Guides pour le niveau ${ad}`,
    kurallar: 'Règles du sudoku',
    gunluk: 'Sudoku du jour',
  },

  gunluk: {
    baslik: 'Sudoku du jour : un nouveau sudoku chaque jour',
    aciklama: 'Sudoku du jour gratuit : tout le monde résout la même grille, qui change chaque nuit à minuit. Jouez en ligne sans inscription et allongez votre série.',
    h1: 'Sudoku du jour',
    yeniBulmacaya: 'Nouvelle grille dans',
    siraBaslik: 'Classement du jour',
    seriMetin: 'Chaque jour où vous résolvez le sudoku du jour, votre série grandit. Si vous sautez un jour, elle repart de zéro.',
    nedirBaslik: 'Qu’est-ce que le sudoku du jour ?',
    nedir: ['C’est une seule grille que tout le monde résout ce jour-là. Elle change chaque nuit à minuit (heure de Paris). Elle a une solution unique et se résout sans deviner, uniquement par la logique.'],
    gunlerBaslik: 'Quelle difficulté chaque jour ?',
    gunlerMetin: 'Plus facile en début de semaine, la grille se corse à l’approche du week-end :',
    gunler: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
    seriUst: 'Votre série', siraUst: 'Classement', bugun: 'Aujourd’hui', nasilDugme: 'Comment jouer au sudoku',
    son: 'Si la grille du jour vous semble trop facile ou trop difficile, ouvrez-en une nouvelle au niveau de votre choix : [facile](seviye:kolay), [moyen](seviye:orta), [difficile](seviye:zor) ou [expert](seviye:uzman).',
  },

  kurallar: {
    baslik: 'Règles du sudoku : comment jouer',
    aciklama: 'Règles du sudoku : chaque ligne, colonne et bloc de 3×3 contient les chiffres de 1 à 9 une fois. Règles du sudoku 4×4 et 6×6, indices et erreurs expliqués.',
    h1: 'Règles du sudoku',
    ozet: 'Il n’y a qu’une règle : chaque ligne, chaque colonne et chaque bloc aux bords épais contient chaque chiffre une seule fois.',
    sekiller: ['Ligne : de 1 à 9 une fois', 'Colonne : de 1 à 9 une fois', 'Bloc : de 1 à 9 une fois'],
    bolumler: [
      { baslik: 'Le sudoku 9×9', paragraflar: ['La grille a 9 lignes, 9 colonnes et 9 blocs de 3×3. Chacun contient les chiffres de 1 à 9 exactement une fois. Ci-dessous, une grille résolue avec une ligne, une colonne et un bloc mis en évidence.'] },
      { baslik: 'Pas besoin de deviner', paragraflar: ['Un bon sudoku a une solution unique, qu’on atteint par la seule logique. Toutes les grilles de MaviSudoku sont créées ainsi : vous n’aurez jamais à deviner puis revenir en arrière. Pas besoin non plus de calcul ; les chiffres ne sont que neuf symboles différents.'] },
      { baslik: 'Mini sudoku (4×4 et 6×6)', paragraflar: ['La règle est la même, seul le nombre de chiffres change. Le [sudoku 4×4](seviye:mini4) utilise les chiffres de 1 à 4 et des blocs de 2×2 ; le [sudoku 6×6](seviye:mini6), de 1 à 6 et des blocs de 2×3. Ils sont parfaits pour les enfants et les débutants, et vous pouvez aussi les [télécharger pour les imprimer](yazdir).'] },
      { baslik: 'Comment ça marche sur MaviSudoku', liste: [
        '**Erreurs et indices :** chaque grille vous donne 3 erreurs et 3 indices ; les mini 4×4 et 6×6, 5 de chaque. Quand il n’en reste plus, vous pouvez regarder une courte publicité pour en gagner 1 de plus.',
        '**Points :** ils dépendent du niveau et du temps. Si vous finissez avant le temps cible, vous gagnez plus ; chaque erreur et chaque indice coûtent un peu. Un sudoku difficile rapporte environ 1,5 fois plus de points qu’un facile.',
        '**Indice :** il ne donne pas directement la réponse ; il indique d’abord la ligne, la colonne ou le bloc à regarder, puis pourquoi ce chiffre va là.',
        '**Mode notes :** vous pouvez écrire plusieurs candidats dans une case. Quand vous placez le bon chiffre, ses notes dans la ligne, la colonne et le bloc s’effacent toutes seules.',
        '**Sauvegarde :** une grille commencée est enregistrée sur cet appareil et reprend là où vous l’avez laissée.',
      ] },
      { paragraflar: ['Pour apprendre à les résoudre, jetez un œil aux [techniques de sudoku](ogren).'] },
    ],
    dugme: 'Commencer par un sudoku facile',
  },

  ogren: {
    kisaAd: 'Techniques de sudoku',
    baslik: 'Techniques de sudoku : comment résoudre un sudoku',
    aciklama: 'Comment résoudre un sudoku pas à pas : candidat unique, singleton caché, pointage, paires nues et X-Wing, avec des grilles d’exemple.',
    h1: 'Comment résoudre un sudoku ?',
    ozet: 'De Facile à Maître, une technique à chaque étape. En les lisant dans l’ordre, vous apprendrez chaque méthode au moment où votre niveau en a besoin.',
    teknikler: 'Techniques',
    rehberBaslik: 'Guides.',
    kurallarKart: { b: 'Règles du sudoku', m: 'La règle, un exemple et les erreurs les plus fréquentes.' },
    deneBaslik: 'À vous d’essayer.', deneMetin: 'Mettez en pratique ce que vous avez lu sur un sudoku facile.', deneDugme: 'Jouer un sudoku facile',
  },

  yazilar: FR_YAZILAR,
  yaziOrtak: {
    rehber: 'Guide',
    teknik: (s) => `Technique de niveau ${s}`,
    simdiDene: 'Essayez maintenant.',
    simdiMetin: (s) => `Résolvez un sudoku de niveau ${s} ; si vous bloquez, l’indice vous montrera cette technique.`,
    oyna: (s) => `Jouer au niveau ${s}`,
    siradakiYazi: 'Article suivant',
    siradakiTeknik: 'Technique suivante',
  },

  yazdir: {
    baslik: 'Sudoku à imprimer gratuit : grilles de sudoku en PDF',
    aciklama: 'Sudokus à imprimer gratuits en PDF : de facile à maître, plus des grilles 4×4 et 6×6 pour enfants. Avec solutions, nouveaux chaque jour.',
    h1: 'Sudoku à imprimer en PDF.',
    ozet: 'Téléchargez et imprimez des sudokus en PDF. Gratuit et sans inscription. Chaque grille a une solution unique et les solutions sont à la fin de chaque PDF.',
    cocukUst: 'Pour les enfants',
    cocukBaslik: '4×4, 6×6 et 9×9 à grandes cases',
    cocukMetin: 'Avec une ligne pour le nom et la date, de la plus facile à la plus difficile, et Kübi à colorier.',
    seviyeUst: '9×9 · tous âges',
    seviyeBaslik: 'De Facile à Maître',
    seviyeMetin: '4 grilles par page et de la place pour noter votre temps.',
    bugun: 'Extraits des PDF du jour',
    kolay: '9×9 Facile',
    kagit: 'Facile · Page 1', yenilenir: 'Nouveaux chaque jour',
    bolumler: [
      { baslik: 'Un cahier de sudoku gratuit en PDF', paragraflar: ['Les grilles changent chaque jour et, avec le bouton « Autres grilles », vous pouvez télécharger autant de séries différentes que vous voulez. Emportez-les en voyage, en salle d’attente ou en classe sans acheter de magazine de sudoku. Si vous bloquez sur papier, jetez un œil aux [techniques de sudoku](ogren).'] },
      { baslik: 'Pour les parents et les enseignants', liste: [
        'Sur la première grille, dites ensemble la règle : « dans chaque ligne, chaque colonne et chaque gros bloc, chaque chiffre une fois ».',
        'Quand l’enfant bloque, lui demander quel chiffre manque lui apprend plus que lui donner la réponse.',
        'Un crayon et une gomme enlèvent la peur de se tromper.',
        'Quand le 4×4 devient facile, passez au 6×6 puis au 9×9 à grandes cases. À l’écran, il y a aussi le [Mini 4×4](seviye:mini4) et le [Mini 6×6](seviye:mini6).',
      ] },
    ],
  },

  cocuk: {
    baslik: 'Sudoku pour enfants : 4×4, 6×6 et à imprimer',
    aciklama: 'Sudoku pour enfants selon l’âge : du 4×4 au 6×6 puis au 9×9 facile. Jouez gratuitement en ligne sans publicité ou imprimez des fiches avec solutions.',
    yazi: FR_YAZILAR['cocuklar-icin-sudoku'],
    oynaBaslik: 'Jouer maintenant',
    oynaMetin: 'Les niveaux pour enfants n’ont pas de publicité et le temps ne pénalise pas.',
  },

  ...FR_YASAL,
  yasal: { sonGuncelleme: 'Dernière mise à jour', icindekiler: 'Sommaire', diger: 'Autres pages' },
  bulmaca: { baslik: (no) => `Sudoku n° ${no}`, aciklama: 'Sudoku gratuit en ligne avec une solution unique.', ekstrem: 'Elle a une solution unique, mais à un moment les techniques connues ne suffisent plus : il faudra construire des chaînes de candidats.' },
  bulunamadi: { h1: 'Cette case est vide.', metin: 'Nous n’avons pas trouvé la page demandée. Elle a peut-être été déplacée ou n’a jamais existé.', ana: 'Accueil', gunluk: 'Sudoku du jour' },
};
