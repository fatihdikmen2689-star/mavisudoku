/** Fransızca yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const FR_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'Comment jouer au sudoku : les règles et un exemple résolu pas à pas',
    seoBaslik: 'Comment jouer au sudoku : règles et exemple pas à pas',
    kisaAd: 'Guide pour débuter',
    seviye: 'kolay',
    ozet: 'Les règles du sudoku, un exemple résolu pas à pas, les premiers coups et trois habitudes pour ne pas rester bloqué.',
    giris: 'Pas besoin d’être bon en maths pour jouer au sudoku. Ici, les chiffres ne sont que neuf symboles différents : pas d’addition ni de soustraction, seulement de la logique.',
    bolumler: [
      { baslik: 'Une seule règle', paragraflar: [
        'Dans une grille de 9×9, chaque ligne, chaque colonne et chaque bloc de 3×3 délimité par des traits épais doit contenir les chiffres de 1 à 9 une seule fois. Quelques chiffres sont donnés au départ ; vous placez les autres.',
        'Un bon sudoku a une solution unique. Toutes les grilles de MaviSudoku sont vérifiées pour cela, vous n’aurez donc jamais à deviner : chaque chiffre se trouve par la logique.',
      ] },
      { baslik: 'Le premier coup : le balayage', paragraflar: [
        'Choisissez un chiffre, par exemple le 5. Regardez les 5 déjà présents dans la grille et imaginez une ligne qui passe par leur ligne et leur colonne. Concentrez-vous ensuite sur un bloc : s’il ne reste qu’une case vide que ces lignes ne couvrent pas, le 5 va là.',
        'C’est ce qu’on appelle le balayage, et la plupart des sudokus faciles se résolvent rien qu’avec lui. Passer en revue les chiffres de 1 à 9 dans l’ordre est une bonne habitude.',
      ], sekil: 'gizliTekli', sekilAciklama: 'Les 5 en bleu foncé couvrent deux lignes et deux colonnes du bloc en haut à gauche. Dans le bloc, il ne reste qu’une place pour le 5.' },
      { baslik: 'Exemple pas à pas : résolvons une case', paragraflar: [
        'Dans la grille ci-dessous, observez la case vide du centre. Regardez d’abord sa ligne : il y a 1, 3 et 9. Puis sa colonne : 2 et 6. Enfin son bloc : 4, 5 et 8. Vous avez exclu huit chiffres pour cette case.',
        'En comptant de 1 à 9, il n’en reste qu’un : le 7. Quand un seul chiffre est possible dans une case, vous l’écrivez en toute confiance. Résoudre un sudoku, c’est répéter patiemment ces petites éliminations.',
      ], sekil: 'tekAday', sekilAciklama: 'Dans la ligne de la case centrale, il y a 1, 3 et 9 ; dans sa colonne, 2 et 6 ; dans son bloc, 4, 5 et 8. Il ne reste que le 7.' },
      { baslik: 'Résoudre un sudoku en quatre étapes', numarali: true, liste: [
        'Choisissez un chiffre et balayez la grille : a-t-il une seule place possible dans un bloc ?',
        'Regardez les cases vides des lignes, colonnes et blocs les plus remplis et éliminez jusqu’à ce qu’il ne reste qu’un chiffre.',
        'Notez les candidats dans les cases dont vous n’êtes pas sûr.',
        'Après chaque nouveau chiffre, balayez à nouveau la grille ; la solution avance souvent en chaîne.',
      ] },
      { baslik: 'Pour les enfants et les débutants : d’abord le 4×4', paragraflar: [
        'Si la grille de 9×9 vous impressionne, commencez par le [sudoku 4×4](seviye:mini4). La règle est la même, mais on n’utilise que les chiffres de 1 à 4 et une partie dure quelques minutes. C’est le meilleur départ pour les enfants de primaire ; vient ensuite le [6×6](seviye:mini6), puis le [niveau facile](seviye:kolay).',
      ], not: 'Sur MaviSudoku, vous pouvez jouer gratuitement aux niveaux Mini 4×4 et Mini 6×6 et [télécharger des fiches à imprimer](yazdir) en PDF.' },
      { baslik: 'Trois habitudes pour ne pas rester bloqué', numarali: true, liste: [
        'Regardez d’abord les lignes, colonnes et blocs les plus remplis. Peu de trous, peu de possibilités.',
        'N’écrivez aucun chiffre dont vous n’êtes pas sûr. Si vous voyez deux options pour une case, utilisez le mode notes (touche N ou bouton Notes).',
        'Après chaque nouveau chiffre, regardez à nouveau sa ligne, sa colonne et son bloc. Un placement en ouvre souvent un autre.',
      ] },
      { baslik: 'Que faut-il apprendre ensuite ?', paragraflar: ['Quand le balayage ne suffit plus, l’étape suivante consiste à trouver le [candidat unique](yazi:tek-aday) d’une case. Viennent ensuite le [singleton caché](yazi:gizli-tekli), le pointage et les paires. Cet ordre correspond exactement au chemin de Facile à Difficile.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Candidat unique : résoudre en regardant une case',
    kisaAd: 'Candidat unique',
    seviye: 'kolay',
    ozet: 'Lisez ensemble la ligne, la colonne et le bloc d’une case ; s’il ne reste qu’un chiffre possible, la case est résolue.',
    giris: 'Avec le balayage, vous choisissez un chiffre et cherchez sa place. Avec le candidat unique, c’est l’inverse : vous choisissez une case et comptez les chiffres qui ne peuvent pas y aller.',
    bolumler: [
      { baslik: 'Comment faire ?', paragraflar: [
        'Choisissez une case vide. Rassemblez tous les chiffres de sa ligne, de sa colonne et de son bloc. Si vous voyez huit chiffres différents en tout, le neuvième qui manque est celui de la case.',
        'Dans l’exemple, la zone bleue représente toutes les cases que « voit » la case centrale. Dans la ligne, il y a 1, 3 et 9 ; dans la colonne, 2 et 6 ; dans le bloc, 4, 5 et 8. On voit huit chiffres ; il manque le 7.',
      ], sekil: 'tekAday', sekilAciklama: 'Dans la ligne de la case centrale, il y a 1, 3 et 9 ; dans sa colonne, 2 et 6 ; dans son bloc, 4, 5 et 8. Il ne reste que le 7.' },
      { baslik: 'Où chercher ?', liste: [
        'Dans les cases entourées de chiffres des trois côtés : là où se croisent une ligne pleine et une colonne pleine.',
        'À côté de la case où vous venez de placer un chiffre. Chaque nouveau chiffre retire un candidat aux cases voisines.',
      ], not: 'L’option de mise en évidence des chiffres identiques aide à repérer le candidat unique : quand vous sélectionnez une case remplie, toutes les copies de ce chiffre sont marquées dans la grille.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Singleton caché : la méthode pas à pas',
    kisaAd: 'Singleton caché',
    seviye: 'orta',
    ozet: 'Même si une case a plusieurs candidats, quand un chiffre n’a qu’une place possible dans un bloc, il va là.',
    giris: 'Parfois, on dirait que 3 ou 4 chiffres différents pourraient aller dans une case. Sa réponse est pourtant certaine, car un chiffre n’a plus d’autre place dans le bloc.',
    bolumler: [
      { baslik: 'L’idée', paragraflar: ['Chaque bloc, chaque ligne et chaque colonne doit contenir tous les chiffres de 1 à 9. Si un chiffre ne peut aller que dans une case de cette unité, c’est la réponse de la case, même si elle a d’autres candidats. C’est pour cela qu’on le dit « caché » : on ne le voit pas en regardant la case, mais en regardant où le chiffre peut aller.'] },
      { baslik: 'Exemple', paragraflar: ['Où peut aller le 5 dans le bloc en haut à gauche ? Les 5 en bleu foncé couvrent la deuxième et la troisième ligne, ainsi que la première et la deuxième colonne. Parmi les cases vides du bloc, seule celle en haut à droite reste libre ; le 5 va là.'], sekil: 'gizliTekli', sekilAciklama: 'Les 5 en bleu foncé couvrent deux lignes et deux colonnes du bloc en haut à gauche. Dans le bloc, il ne reste qu’une place pour le 5.' },
      { baslik: 'Pas à pas', numarali: true, liste: [
        'Choisissez un chiffre et un bloc.',
        'Prolongez sur le bloc les lignes et colonnes de ce même chiffre situées en dehors.',
        'Comptez les cases vides qui ne sont pas couvertes. S’il n’en reste qu’une, écrivez le chiffre.',
        'Posez-vous la même question pour les lignes et les colonnes : « Où peut aller le 7 dans cette ligne ? »',
      ], not: 'Dans la plupart des sudokus moyens, le coup décisif est un singleton caché. Quand vous ne trouvez pas de candidat unique, posez-vous cette question chiffre par chiffre.' },
    ],
  },
  isaretleme: {
    baslik: 'Pointage : éliminer des candidats d’une ligne',
    kisaAd: 'Pointage',
    seviye: 'zor',
    ozet: 'Si, dans un bloc, un chiffre ne peut aller que dans une ligne (ou une colonne), on peut l’éliminer du reste de cette ligne.',
    giris: 'Au niveau difficile, les moments où l’on ne peut pas placer un chiffre directement se multiplient. Les notes entrent alors en jeu, et l’objectif devient d’éliminer des candidats plutôt que d’écrire des chiffres.',
    bolumler: [
      { baslik: 'La règle', paragraflar: ['Si, dans un bloc, tous les candidats d’un chiffre sont sur la même ligne, ce chiffre doit aller sur cette ligne à l’intérieur du bloc. Il ne peut donc pas aller dans les cases de cette ligne situées hors du bloc, et vous pouvez y effacer ses candidats. Pareil pour les colonnes.'] },
      { baslik: 'Exemple', paragraflar: ['Dans le bloc central, les lignes du haut et du bas sont pleines : le 6 ne peut aller que dans l’une des trois cases de la ligne du milieu. On ne sait pas encore laquelle, mais le 6 de cette ligne se trouve forcément dans ce bloc. On efface donc le candidat 6 des cases à gauche et à droite sur la ligne : à gauche il ne reste que le 2, à droite que le 8.'], sekil: 'isaretleme', sekilAciklama: 'Dans le bloc central, le 6 ne peut aller que sur la ligne du milieu. On efface donc le candidat 6 des cases de cette ligne hors du bloc.' },
      { baslik: 'Cela marche aussi dans l’autre sens', paragraflar: ['Si, dans une ligne, tous les candidats d’un chiffre sont dans un même bloc, ce chiffre s’efface des autres lignes du bloc. Utiliser les deux sens ensemble débloque souvent les grilles difficiles.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Paires nues : deux cases, deux chiffres',
    kisaAd: 'Paires nues',
    seviye: 'zor',
    ozet: 'Si deux cases d’une même unité ont les deux mêmes candidats, ces chiffres sont éliminés du reste de l’unité.',
    giris: 'Si vos notes sont bien tenues, les paires sautent aux yeux. Les paires sont le moyen le plus courant d’éliminer plusieurs candidats d’un coup.',
    bolumler: [
      { baslik: 'Pourquoi ça marche ?', paragraflar: ['Si, dans une ligne, deux cases n’acceptent que le 2 et le 7, l’une sera le 2 et l’autre le 7. Même sans savoir laquelle est laquelle, le 2 et le 7 sont réservés à ces deux cases. Aucune autre case de la ligne ne peut être 2 ou 7.'], sekil: 'ciplakCift', sekilAciklama: 'Deux cases ne peuvent contenir qu’un 2 et un 7. Ces deux chiffres leur sont réservés ; on les efface du reste de la ligne, et le 4 et le 9 apparaissent.' },
      { baslik: 'Que s’est-il passé dans l’exemple ?', paragraflar: ['Les candidats des cases en bleu foncé sont {2, 7}. Après l’élimination, la case du milieu n’a plus que le 4 et celle de droite que le 9. Grâce à une seule paire, deux cases sont résolues d’un coup.'] },
      { baslik: 'Techniques proches', liste: [
        'Triplet nu : si trois cases n’ont en tout que trois candidats différents (par exemple {1,4}, {1,8}, {4,8}), la même logique s’applique.',
        'Paire cachée : si deux chiffres ne peuvent aller que dans les deux mêmes cases d’une unité, on efface les autres candidats de ces deux cases.',
      ], not: 'Le niveau expert demande les triplets, et le niveau maître des motifs comme le X-Wing. Difficile d’y arriver sans repérer facilement les paires.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing : la technique des sudokus les plus difficiles',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'Si, dans deux lignes, un chiffre ne peut aller que dans les deux mêmes colonnes, on l’élimine du reste de ces colonnes.',
    giris: 'Le X-Wing doit son nom au rectangle formé par ses quatre coins. Il ne concerne qu’un seul chiffre : oublier les autres chiffres pendant la recherche le rend plus facile à voir.',
    bolumler: [
      { baslik: 'Le motif', paragraflar: [
        'Prenez deux lignes. Dans les deux, le 3 ne peut aller que dans deux cases, et ces cases sont dans les deux mêmes colonnes. Si le 3 de la première ligne est dans la colonne de gauche, celui de la deuxième doit être dans celle de droite, ou l’inverse. Dans les deux cas, les 3 de ces deux colonnes sont réservés à ces deux lignes.',
        'Résultat : tous les candidats 3 de ces deux colonnes sont effacés dans les autres lignes.',
      ], sekil: 'xWing', sekilAciklama: 'Dans deux lignes, le 3 ne peut aller que dans les deux mêmes colonnes (coins en bleu foncé). Les 3 de ces colonnes sont réservés à ces lignes ; on efface le 3 du reste des colonnes.' },
      { baslik: 'Comment le trouver ?', numarali: true, liste: [
        'Choisissez un chiffre et ne regardez que ses candidats.',
        'Cherchez les lignes où ce chiffre a exactement deux candidats.',
        'Si deux de ces lignes ont leurs candidats dans les mêmes colonnes, vous avez trouvé un X-Wing.',
        'Faites la même recherche par colonnes ; vous éliminerez alors dans les lignes.',
      ] },
      { baslik: 'Un pas de plus', paragraflar: ['La même idée fonctionne avec trois lignes et trois colonnes ; on l’appelle Swordfish. Les sudokus de niveau extrême exigent parfois des chaînes de ce type.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Astuces sudoku : 10 conseils pour résoudre plus vite',
    seoBaslik: 'Astuces sudoku : 10 conseils pour résoudre plus vite',
    kisaAd: 'Astuces sudoku',
    seviye: 'orta',
    ozet: 'Du balayage aux notes : dix habitudes qui réduisent votre temps et vos erreurs.',
    giris: 'Ceux qui résolvent vite ne sont pas plus intelligents ; ils regardent la grille dans un autre ordre. Ces habitudes réduisent votre temps et le risque d’écrire un mauvais chiffre.',
    bolumler: [
      { baslik: 'Au départ', numarali: true, liste: [
        'Commencez par le chiffre le plus présent. S’il y a sept 4 dans la grille, la place des deux manquants se trouve souvent en quelques secondes.',
        'Passez en revue les chiffres de 1 à 9 dans l’ordre. Regarder au hasard fait oublier un bloc ou un chiffre.',
        'Concentrez-vous d’abord sur les lignes, colonnes et blocs les plus remplis. Si sept cases sur neuf sont occupées, il ne reste que deux possibilités.',
      ] },
      { baslik: 'Pendant la résolution', numarali: true, liste: [
        'Après chaque nouveau chiffre, regardez à nouveau sa ligne, sa colonne et son bloc. Un placement en ouvre souvent un autre.',
        'Si vous voyez deux candidats dans une case, ne devinez pas : notez-les. Sur MaviSudoku, le mode notes s’active avec la touche N ou le bouton Notes.',
        'Tenez vos notes à jour. Quand vous placez un chiffre, effacez-le des notes de sa ligne, de sa colonne et de son bloc ; les vieilles notes induisent en erreur.',
        'Surveillez les segments de trois cases. Si, dans un bloc, un chiffre ne peut aller que dans des cases d’une même ligne, vous pouvez l’éliminer du reste de cette ligne. C’est la technique du [pointage](yazi:isaretleme).',
      ] },
      { baslik: 'Quand vous bloquez', numarali: true, liste: [
        'Changez de point de vue. Si vous regardiez les lignes, passez aux colonnes ; si vous regardiez les cases, passez aux chiffres.',
        'Cherchez des paires de candidats. Si deux cases d’une même ligne n’ont plus que le 3 et le 7, aucune autre case de la ligne ne peut être 3 ou 7.',
        'Faites une courte pause. En revenant à la grille quelques minutes plus tard, on voit souvent tout de suite le chiffre qui échappait.',
      ] },
      { baslik: 'Vitesse ou précision ?', paragraflar: [
        'Au classement, c’est le temps qui compte, mais un chiffre mal placé vous coûte une erreur et vous mène sur une fausse piste. Ne pas écrire ce dont vous n’êtes pas sûr est toujours plus rapide à long terme.',
        'Résoudre chaque jour le [sudoku du jour](gunluk) est le moyen le plus simple d’ancrer ces habitudes. Votre temps entre au classement quotidien et vous voyez vos progrès jour après jour.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku pour enfants : bien commencer selon l’âge',
    kisaAd: 'Sudoku pour enfants',
    seviye: 'mini4',
    ozet: 'Commencer par le 4×4 et arriver au 9×9 : quelle grille selon l’âge, et des conseils pour les parents et les enseignants.',
    giris: 'Même s’il utilise des chiffres, le sudoku n’est pas un jeu de calcul : c’est un jeu d’ordre et de logique. C’est pourquoi même un enfant qui ne sait pas encore additionner peut commencer sans difficulté avec une petite grille.',
    bolumler: [
      { baslik: 'Quelle grille selon l’âge ?', paragraflar: ['Chaque enfant va à son rythme ; les âges ci-dessous ne sont qu’un repère. L’important est que l’enfant connaisse tôt et souvent le plaisir de finir une grille.'], liste: [
        '5–7 ans : [sudoku 4×4](seviye:mini4). Seulement 1, 2, 3 et 4 : quatre lignes, quatre colonnes et quatre petits blocs.',
        '7–9 ans : [sudoku 6×6](seviye:mini6). Six chiffres et des blocs de 2×3. Tout enfant qui finit le 4×4 facilement est prêt.',
        'À partir de 9 ans : [sudoku 9×9 facile](seviye:kolay). Les grilles à grandes cases et avec beaucoup de chiffres de départ sont idéales pour commencer.',
      ] },
      { baslik: 'Résolvez la première ensemble', paragraflar: [
        'Expliquez la règle en une phrase : dans chaque ligne, chaque colonne et chaque bloc, chaque chiffre une seule fois. Lisez ensuite une ligne ensemble : quels chiffres y a-t-il, et lequel manque ?',
        'Pour les plus petits, des couleurs ou des autocollants d’animaux à la place des chiffres fonctionnent bien. La logique est la même ; seuls les symboles changent.',
      ] },
      { baslik: 'Conseils pour les parents et les enseignants', liste: [
        'Faites court. Une ou deux grilles valent mieux que dix faites sans envie.',
        'Ne sanctionnez pas l’erreur. Demander « Y a-t-il deux 3 dans cette ligne ? » apprend plus que donner la réponse.',
        'Le papier vaut l’écran. Les [sudokus à imprimer](yazdir) servent en classe, en voyage et les jours où l’on veut limiter les écrans.',
        'Rendez les progrès visibles. Ranger les grilles terminées dans un classeur motive beaucoup.',
      ] },
      { baslik: 'Par où commencer ?', paragraflar: ['Sur MaviSudoku, vous pouvez jouer aux niveaux Mini 4×4 et Mini 6×6 gratuitement et sans inscription. Si vous préférez le papier, la page [sudoku à imprimer](yazdir) propose des PDF avec solutions.'], not: 'Si votre enfant finit déjà le 4×4 en quelques minutes, il est temps de passer au 6×6.' },
    ],
  },
  'zor-sudoku-nasil-cozulur': {
    baslik: 'Comment résoudre un sudoku difficile : la méthode quand on bloque',
    seoBaslik: 'Comment résoudre un sudoku difficile : méthode et astuces',
    kisaAd: 'Sudoku difficile',
    seviye: 'zor',
    ozet: 'Comment résoudre un sudoku difficile sans deviner : notes, singletons, pointage, paires et X-Wing, avec un plan simple pour progresser.',
    giris: 'Pour résoudre un sudoku difficile, balayer la grille ne suffit plus : à un moment, plus aucun chiffre ne se place directement. Ce n’est pas vous qui êtes en cause, c’est le niveau qui change de nature. Voici la méthode à suivre, étape par étape, quand vous êtes bloqué.',
    bolumler: [
      { baslik: 'Étape 1 : notez tous les candidats', paragraflar: [
        'Dans une grille facile, on garde les possibilités en tête. Dans une grille difficile, c’est impossible : il faut les écrire. Activez le mode notes (touche N ou bouton Notes) et, case par case, notez tous les chiffres qui ne sont ni dans sa ligne, ni dans sa colonne, ni dans son bloc.',
        'Cela prend quelques minutes, mais c’est le vrai point de départ. Les techniques avancées ne travaillent pas sur les chiffres écrits, elles travaillent sur les candidats. Sans notes complètes, vous ne verrez ni les paires ni le pointage.',
        '**Ensuite, tenez vos notes à jour.** Chaque fois que vous placez un chiffre, effacez-le des notes de sa ligne, de sa colonne et de son bloc. C’est souvent à ce moment-là qu’une case se retrouve avec un seul candidat.',
      ] },
      { baslik: 'Étape 2 : cherchez d’abord les singletons', paragraflar: [
        'Avant de sortir les techniques compliquées, vérifiez les plus simples. Même dans un sudoku très difficile, la plupart des chiffres se placent encore avec elles.',
      ], liste: [
        '**Le [candidat unique](yazi:tek-aday)** : une case dont les notes ne contiennent plus qu’un chiffre. Avec des notes à jour, il saute aux yeux.',
        '**Le [singleton caché](yazi:gizli-tekli)** : un chiffre qui n’a plus qu’une place possible dans une ligne, une colonne ou un bloc, même si la case a d’autres candidats. Posez-vous la question chiffre par chiffre : « Où peut aller le 4 dans ce bloc ? »',
      ], not: 'Refaites ce tour complet après chaque avancée. Une élimination obtenue avec une technique avancée débloque presque toujours un ou deux singletons.' },
      { baslik: 'Étape 3 : pointage et paires pour éliminer des candidats', paragraflar: [
        'Quand il n’y a plus de singleton, l’objectif change : on n’essaie plus d’écrire un chiffre, on essaie d’effacer des candidats. Deux techniques font l’essentiel du travail au niveau difficile.',
        'Le [pointage](yazi:isaretleme), qu’on appelle aussi candidats verrouillés : si, dans un bloc, un chiffre ne peut aller que sur une seule ligne ou une seule colonne, vous pouvez l’effacer du reste de cette ligne ou de cette colonne, en dehors du bloc.',
        'Les [paires nues](yazi:ciplak-cift) : si deux cases d’une même unité n’ont que les deux mêmes candidats, ces deux chiffres leur sont réservés, et on les efface des autres cases de l’unité. La paire cachée suit la logique inverse : deux chiffres ne peuvent aller que dans les deux mêmes cases d’une unité ; on efface alors les autres candidats de ces deux cases.',
      ], sekil: 'ciplakCift', sekilAciklama: 'Deux cases ne peuvent contenir qu’un 2 et un 7. Ces deux chiffres leur sont réservés ; on les efface du reste de la ligne, et le 4 et le 9 apparaissent.' },
      { baslik: 'Étape 4 : le X-Wing pour les grilles expert et maître', paragraflar: [
        'Aux niveaux les plus élevés, il faut parfois suivre un seul chiffre sur toute la grille. Le [X-Wing](yazi:x-wing) apparaît quand, dans deux lignes, un chiffre n’a que deux places possibles et que ces places tombent dans les deux mêmes colonnes. Ce chiffre est alors réservé à ces quatre coins, et on l’efface du reste des deux colonnes.',
        'Pour le repérer, oubliez les autres chiffres : choisissez-en un, regardez uniquement ses candidats et cherchez les lignes, puis les colonnes, où il n’apparaît que deux fois.',
      ] },
      { baslik: 'Faut-il deviner quand on est bloqué ?', paragraflar: [
        'Non. Toutes les grilles de MaviSudoku ont une solution unique et se résolvent par la logique, sans hasard. Si vous êtes bloqué, c’est qu’une déduction vous a échappé, pas qu’il faut tenter votre chance.',
        'Deviner a aussi un coût concret : un chiffre faux compte comme une erreur, et s’il passe inaperçu, il fausse toutes les notes qui suivent. On finit par effacer la moitié de la grille.',
        'Si vous ne voyez vraiment plus rien, utilisez plutôt l’indice. Il ne vous donne pas un chiffre au hasard : il vous montre d’abord où regarder, puis quelle technique permet de résoudre la case. C’est bien plus utile pour progresser, car la prochaine fois, vous chercherez ce motif vous-même.',
      ] },
      { baslik: 'Les erreurs les plus fréquentes dans un sudoku difficile', liste: [
        '**Des notes incomplètes.** Un seul candidat oublié suffit pour croire à une fausse paire ou à un faux singleton.',
        '**Des notes périmées.** Après avoir placé un chiffre, on oublie de l’effacer dans une case voisine ; la grille semble bloquée alors qu’elle ne l’est pas.',
        '**Une unité oubliée.** On vérifie la ligne et la colonne, mais pas le bloc, ou l’inverse. Prenez l’habitude de toujours regarder les trois.',
        '**Un chiffre « presque sûr ».** Au niveau difficile, presque sûr ne suffit pas. Gardez-le en candidat tant que vous n’avez pas la preuve.',
        '**L’acharnement au même endroit.** Si une zone résiste, passez à un autre bloc ou à un autre chiffre ; la solution vient souvent d’ailleurs.',
      ] },
      { baslik: 'Astuces sudoku difficile : un plan pour progresser', paragraflar: [
        'Les techniques s’apprennent vite ; c’est la pratique qui les rend automatiques. Voici un parcours simple, niveau par niveau :',
      ], numarali: true, liste: [
        'Résolvez des grilles de [niveau moyen](seviye:orta) en notant systématiquement les candidats, même quand ce n’est pas indispensable. Le but : que les notes deviennent un réflexe.',
        'Passez au [sudoku difficile](seviye:zor) et entraînez-vous au pointage et aux paires nues.',
        'Quand les grilles difficiles passent sans indice, attaquez le [niveau expert](seviye:uzman), où les triplets et les paires cachées deviennent fréquents.',
        'Terminez par le [niveau maître](seviye:usta), le terrain de jeu du X-Wing.',
      ], not: 'Une grille par jour suffit : le [sudoku du jour](gunluk) vous donne un rendez-vous régulier et, si vous préférez le crayon, vous pouvez [imprimer des sudokus difficiles en PDF](yazdir).' },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Bienfaits du sudoku : le sudoku est-il bon pour le cerveau ?',
    seoBaslik: 'Bienfaits du sudoku : est-ce bon pour le cerveau ?',
    kisaAd: 'Bienfaits du sudoku',
    seviye: 'kolay',
    ozet: 'Le sudoku est-il bon pour le cerveau ? Ce que dit vraiment la recherche, les capacités qu’il fait travailler et comment en profiter à tout âge.',
    giris: 'On entend souvent parler des bienfaits du sudoku pour la mémoire et la concentration. Mais que sait-on vraiment ? Voici ce que montre la recherche, ce qu’elle ne montre pas, et comment faire du sudoku une bonne habitude, quel que soit votre âge.',
    bolumler: [
      { baslik: 'Le sudoku est-il bon pour le cerveau ? Ce que dit la recherche', paragraflar: [
        'L’étude la plus souvent citée a été menée par l’Université d’Exeter et le King’s College de Londres, et publiée en 2019 dans l’International Journal of Geriatric Psychiatry. Elle s’appuie sur l’étude en ligne PROTECT et porte sur 19 078 personnes âgées de 50 à 93 ans.',
        'Les chercheurs ont observé que les participants qui résolvaient plus souvent des casse-tête numériques comme le sudoku obtenaient de meilleurs résultats aux tests d’attention, de raisonnement et de mémoire.',
        '**Attention à la lecture de ce résultat :** il s’agit d’une association, pas d’un lien de cause à effet. L’étude ne dit pas si c’est le sudoku qui entretient ces capacités, ou si ce sont les personnes qui les ont déjà qui aiment les casse-tête. Les chercheurs ne prétendent pas que ces jeux préviennent la démence.',
      ] },
      { baslik: 'Ce que le sudoku fait travailler', paragraflar: [
        'Sans promettre de miracle, on peut décrire précisément ce qui se passe quand on résout une grille :',
      ], liste: [
        '**La mémoire de travail** : garder en tête les chiffres d’une ligne pendant qu’on regarde la colonne et le bloc.',
        '**L’attention sélective** : se concentrer sur un seul chiffre ou une seule zone en ignorant le reste de la grille.',
        '**Le raisonnement logique** : « si le 5 est ici, il ne peut pas être là ». Chaque chiffre se déduit, rien ne se devine.',
        '**La patience** : une grille difficile ne se résout pas d’un coup ; il faut accepter d’avancer case par case.',
        '**La gestion de l’erreur** : se tromper, repérer où, corriger et continuer sans se décourager.',
      ] },
      { baslik: 'Les bienfaits du sudoku pour les enfants', paragraflar: [
        'Pour un enfant, le sudoku est d’abord un jeu de logique et d’ordre, pas de calcul. Il apprend à observer, à vérifier et à aller au bout de ce qu’il commence. Commencez par le [sudoku 4×4](seviye:mini4), puis le [6×6](seviye:mini6) : une partie dure quelques minutes et le plaisir de finir arrive vite.',
        'Les erreurs font partie de l’apprentissage : aux niveaux mini, l’enfant dispose de 5 erreurs et 5 indices, de quoi essayer sans pression et comprendre pourquoi un chiffre ne va pas à tel endroit.',
        'Notre guide [sudoku pour enfants](cocuk) indique quelle grille choisir selon l’âge, avec des conseils pour les parents et les enseignants.',
      ] },
      { baslik: 'Sudoku pour adultes et seniors', paragraflar: [
        'Pour un adulte, une grille est une vraie pause de concentration : dix minutes sans notifications, avec un objectif clair. Beaucoup en font un petit rituel, avec le café du matin ou dans les transports.',
        'Pour les seniors, le sudoku a deux atouts : on peut en faire tous les jours, et la difficulté s’ajuste à son niveau, du [sudoku facile](seviye:kolay) aux grilles les plus exigeantes. Si l’écran fatigue les yeux, les [sudokus à imprimer](yazdir) en A4 sont plus confortables, et il existe aussi des grilles 9×9 à grandes cases.',
        'Le format aide aussi : une grille a un début et une fin, ce qui la rend facile à caser dans une journée chargée. Et comme chaque grille de MaviSudoku se résout sans deviner, l’effort reste du raisonnement, pas de la chance.',
      ] },
      { baslik: 'Comment profiter au mieux des bienfaits du sudoku', paragraflar: [
        'Si vous débutez, lisez d’abord [comment jouer au sudoku](yazi:sudoku-nasil-oynanir) : la règle tient en une phrase. Ensuite, quelques habitudes font la différence :',
      ], numarali: true, liste: [
        '**Un peu chaque jour.** Quelques minutes régulières valent mieux qu’une longue séance de temps en temps. Le [sudoku du jour](gunluk) s’y prête bien : une nouvelle grille chaque jour, la même pour tout le monde, et une série de jours à faire durer.',
        '**Augmentez la difficulté doucement.** Une grille trop facile n’apprend plus rien, une grille trop dure décourage. Passez au niveau suivant quand le vôtre devient confortable.',
        '**Ne devinez pas.** Tout l’intérêt est dans la déduction. Si vous bloquez, l’indice vous montre où regarder et pourquoi, au lieu de donner la réponse.',
        '**Variez.** Alternez papier et écran, changez de niveau et apprenez de temps en temps une nouvelle technique, comme le [singleton caché](yazi:gizli-tekli).',
        '**Gardez le plaisir.** Si une grille devient une corvée, faites une pause et revenez plus tard. Un jeu doit rester un jeu.',
      ] },
      { baslik: 'Ce que le sudoku ne remplace pas', paragraflar: [
        'Le sudoku est un loisir qui fait réfléchir, et c’est déjà beaucoup. Mais un jeu ne sert pas à surveiller sa mémoire, et aucune grille ne remplace l’avis d’un professionnel de santé.',
      ], not: 'Le sudoku est un jeu de réflexion pour se divertir ; il ne remplace ni un traitement ni un avis médical. Si vous avez des inquiétudes concernant votre mémoire ou votre attention, parlez-en à un médecin.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'Histoire du sudoku : origine, inventeur et signification du nom',
    seoBaslik: 'Histoire du sudoku : origine, inventeur et nom',
    kisaAd: 'Histoire du sudoku',
    seviye: 'kolay',
    ozet: 'Que veut dire sudoku et qui l’a inventé ? D’Euler aux journaux du monde entier, l’histoire du sudoku racontée en quelques dates clés.',
    giris: 'L’histoire du sudoku commence bien avant son nom japonais. Elle passe par un mathématicien du XVIIIe siècle, des journaux français, un magazine américain et un éditeur de Tokyo, avant de conquérir le monde en 2005.',
    bolumler: [
      { baslik: 'Que veut dire sudoku ?', paragraflar: [
        'Sudoku est un mot japonais. C’est l’abréviation de « Sūji wa dokushin ni kagiru », le nom sous lequel l’éditeur Nikoli a publié le jeu en 1984. On peut le traduire par « les chiffres doivent être uniques » : mot à mot, les chiffres doivent rester célibataires, c’est-à-dire n’apparaître qu’une seule fois.',
        'En gardant le début des deux mots clés, « sū » (chiffre) et « doku » (seul), on obtient « sudoku ». Le nom résume donc la règle du jeu : dans chaque ligne, chaque colonne et chaque bloc, chaque chiffre une seule fois.',
      ] },
      { baslik: 'Les origines du sudoku : Euler et les carrés latins', paragraflar: [
        'Au XVIIIe siècle, le mathématicien Leonhard Euler étudie les « carrés latins » : des grilles où chaque symbole apparaît une seule fois dans chaque ligne et dans chaque colonne. C’est déjà l’essentiel de la règle du sudoku. Il manque la contrainte des blocs de 3×3, qui fait tout le sel du jeu moderne.',
        'À la fin du XIXe siècle, des journaux français publient des casse-tête numériques inspirés des carrés magiques, qui ressemblent beaucoup au sudoku. Ce n’est pas encore le jeu que nous connaissons, mais l’idée de remplir une grille de chiffres selon des règles strictes amusait déjà les lecteurs français.',
      ] },
      { baslik: 'Qui a inventé le sudoku ? Howard Garns et le « Number Place »', paragraflar: [
        'Le sudoku moderne apparaît aux États-Unis en 1979, dans le magazine Dell Pencil Puzzles and Word Games, sous le nom de « Number Place ». On en attribue généralement la création à Howard Garns, un architecte à la retraite. Le nom décrit bien le principe : il s’agit de placer des nombres, pas de les additionner.',
        'On y trouve déjà tout ce qui fait le jeu actuel : une grille de 9×9, des blocs de 3×3 et quelques chiffres donnés au départ. Howard Garns est mort en 1989, sans avoir vu le succès mondial de son casse-tête.',
      ] },
      { baslik: 'Le Japon, Nikoli et la naissance du nom (1984)', paragraflar: [
        'En 1984, l’éditeur japonais de casse-tête Nikoli publie le jeu au Japon sous le nom de « Sūji wa dokushin ni kagiru », vite raccourci en « sudoku ». Son fondateur, Maki Kaji, est souvent surnommé « le père du sudoku ». Il est mort en 2021.',
        'Nikoli a popularisé des règles qui font aujourd’hui la qualité d’une bonne grille : une solution unique et des chiffres de départ disposés de façon symétrique. Toutes les grilles de MaviSudoku respectent la première : une seule solution, qu’on trouve par la logique.',
      ] },
      { baslik: 'De Hong Kong à Londres : le phénomène mondial', paragraflar: [
        'En 1997, Wayne Gould, un juge néo-zélandais à la retraite qui vivait à Hong Kong, découvre le sudoku lors d’un séjour à Tokyo. Il écrit ensuite un programme informatique capable de créer des grilles.',
        'Le 12 novembre 2004, le quotidien londonien The Times publie son premier sudoku. D’autres journaux suivent très vite, et en 2005 le jeu devient un véritable phénomène mondial.',
        'En mars 2006, le premier championnat du monde de sudoku se tient à Lucques, en Italie. Il est remporté par la Tchèque Jana Tylová.',
      ] },
      { baslik: 'Le sudoku en chiffres', paragraflar: [
        'Derrière ses règles simples, le sudoku a aussi passionné les mathématiciens. Quelques repères :',
      ], tablo: { basliklar: ['Question', 'Réponse'], satirlar: [
        ['Nombre de grilles 9×9 complètes et valides', '6 670 903 752 021 072 936 960 (Felgenhauer et Jarvis, 2005)'],
        ['Chiffres de départ minimum pour une solution unique', '17 (démontré par ordinateur en 2012 par Gary McGuire et son équipe)'],
        ['Premier sudoku dans The Times', '12 novembre 2004'],
        ['Premier championnat du monde', 'Mars 2006, à Lucques (Italie)'],
      ] }, not: 'Autrement dit, avec 16 chiffres de départ ou moins, une grille a toujours plusieurs solutions. C’est pour cela qu’un vrai sudoku en donne au moins 17.' },
      { baslik: 'Le sudoku aujourd’hui', paragraflar: [
        'Plus de quarante ans après le « Number Place », le sudoku reste l’un des casse-tête les plus joués au monde, sur papier, sur téléphone et sur ordinateur. Le principe n’a pas changé depuis 1979 : une grille, quelques chiffres et uniquement de la logique.',
        'Les outils, eux, ont évolué. Sur écran, on note les candidats d’une touche, on efface sans gomme et on peut demander un indice qui explique la technique à utiliser plutôt que de donner la réponse.',
        'Sur MaviSudoku, vous pouvez jouer au [sudoku du jour](gunluk), choisir parmi huit niveaux, du [sudoku facile](seviye:kolay) au [sudoku extrême](seviye:ekstrem), ou [imprimer des grilles en PDF](yazdir). Si vous découvrez le jeu, commencez par [comment jouer au sudoku](yazi:sudoku-nasil-oynanir) ; pour les plus jeunes, notre guide [sudoku pour enfants](cocuk) vous aidera à choisir la bonne grille.',
      ] },
    ],
  },
};
