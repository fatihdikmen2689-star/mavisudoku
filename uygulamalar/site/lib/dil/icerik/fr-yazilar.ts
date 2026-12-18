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
};
