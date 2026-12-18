/** İngilizce yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const EN_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'How to play sudoku: the rules and a solved example, step by step',
    seoBaslik: 'How to play sudoku: rules and a step-by-step example',
    kisaAd: 'Beginner’s guide',
    seviye: 'kolay',
    ozet: 'The sudoku rules, a step-by-step solved example, your first moves and three habits that keep you from getting stuck.',
    giris: 'You do not need to be good at math to play sudoku. The numbers are just nine different symbols: there is no adding or subtracting, only logic.',
    bolumler: [
      { baslik: 'One rule', paragraflar: [
        'In a 9×9 grid, every row, every column and every 3×3 box marked by thick lines must contain the numbers 1 to 9 exactly once. Some numbers are given at the start; you fill in the rest.',
        'A good sudoku has exactly one solution. Every MaviSudoku puzzle is checked to make sure of that, so you never have to guess: every number can be found with logic.',
      ] },
      { baslik: 'Your first move: scanning', paragraflar: [
        'Pick a number, for example 5. Look at the 5s already in the grid and imagine a line through their rows and columns. Then focus on one box: if only one empty cell is left that those lines do not cover, the 5 goes there.',
        'This is called scanning, and most easy puzzles can be solved with it alone. Going through the numbers 1 to 9 in order is a good habit.',
      ], sekil: 'gizliTekli', sekilAciklama: 'The dark blue 5s cover two rows and two columns of the top left box. Only one spot is left in the box for the 5.' },
      { baslik: 'Step-by-step example: solving one cell', paragraflar: [
        'In the grid below, look at the empty cell in the center. First check its row: there are 1, 3 and 9. Then its column: 2 and 6. Finally its box: 4, 5 and 8. You have ruled out eight numbers for that cell.',
        'Count from 1 to 9 and only one is left: 7. When only one number fits in a cell, you can write it in with complete confidence. Solving a sudoku means patiently repeating these small eliminations.',
      ], sekil: 'tekAday', sekilAciklama: 'The center cell’s row has 1, 3 and 9; its column has 2 and 6; its box has 4, 5 and 8. Only 7 is left.' },
      { baslik: 'How to solve a sudoku: four steps', numarali: true, liste: [
        'Pick a number and scan the grid: is there only one place for it in any box?',
        'Look at the empty cells of the fullest rows, columns and boxes and rule numbers out until only one is left.',
        'Pencil in candidates in the cells you are not sure about.',
        'After every new number, scan the board again; the solution usually moves forward in a chain.',
      ] },
      { baslik: 'For kids and beginners: start with 4×4', paragraflar: [
        'If the 9×9 grid feels like a lot, start with [4×4 sudoku](seviye:mini4). The rule is the same, but it only uses the numbers 1 to 4 and takes a few minutes. It is the best start for elementary school kids; next comes [6×6](seviye:mini6) and then the [easy level](seviye:kolay).',
      ], not: 'On MaviSudoku you can play Mini 4×4 and Mini 6×6 for free and [download printable worksheets](yazdir) as PDF.' },
      { baslik: 'Three habits so you do not get stuck', numarali: true, liste: [
        'Look at the fullest rows, columns and boxes first. Few gaps mean few possibilities.',
        'Do not write a number you are not sure about. If you see two options for a cell, use pencil marks (the N key or the Notes button).',
        'After every new number, look again at its row, column and box. One placement usually opens the next.',
      ] },
      { baslik: 'What to learn next?', paragraflar: ['When scanning is not enough, the next step is finding a cell’s [naked single](yazi:tek-aday). After that come the [hidden single](yazi:gizli-tekli), pointing pairs and naked pairs. That order is exactly the path from Easy to Hard.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Naked single: solving by looking at one cell',
    kisaAd: 'Naked single',
    seviye: 'kolay',
    ozet: 'Read a cell’s row, column and box together; if only one number is possible, the cell is solved.',
    giris: 'When scanning, you pick a number and look for its place. With a naked single you do the opposite: you pick a cell and count which numbers cannot go there.',
    bolumler: [
      { baslik: 'How does it work?', paragraflar: [
        'Pick an empty cell. Gather all the numbers in its row, its column and its box. If you see eight different numbers in total, the ninth one that is missing belongs in that cell.',
        'In the example, the blue area is every cell the center cell can “see”. The row has 1, 3 and 9; the column has 2 and 6; the box has 4, 5 and 8. Eight numbers are visible; 7 is missing.',
      ], sekil: 'tekAday', sekilAciklama: 'The center cell’s row has 1, 3 and 9; its column has 2 and 6; its box has 4, 5 and 8. Only 7 is left.' },
      { baslik: 'Where to look?', liste: [
        'In cells crowded on all three sides: where a full row and a full column cross.',
        'Next to the cell where you just placed a number. Every new number removes a candidate from the cells around it.',
      ], not: 'The highlight matching numbers option helps you spot naked singles: when you select a filled cell, every copy of that number in the grid is highlighted.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Hidden single: the method step by step',
    kisaAd: 'Hidden single',
    seviye: 'orta',
    ozet: 'Even if a cell has several candidates, when a number fits in only one place within a box, it goes there.',
    giris: 'Sometimes it looks like 3 or 4 different numbers could go in a cell. Its answer is still certain, because one number has no other place left in the box.',
    bolumler: [
      { baslik: 'The idea', paragraflar: ['Every box, row and column must contain all the numbers 1 to 9. If a number can only go in one cell of that unit, that cell’s answer is the number, even if the cell has other candidates. That is why it is called “hidden”: you do not see it by looking at the cell, but by looking at where the number can go.'] },
      { baslik: 'Example', paragraflar: ['Where can the 5 go in the top left box? The dark blue 5s cover the second and third rows and the first and second columns. Of the empty cells in the box, only the top right one is still free; the 5 goes there.'], sekil: 'gizliTekli', sekilAciklama: 'The dark blue 5s cover two rows and two columns of the top left box. Only one spot is left in the box for the 5.' },
      { baslik: 'Step by step', numarali: true, liste: [
        'Pick a number and a box.',
        'Extend over the box the rows and columns of that same number that lie outside it.',
        'Count the empty cells that are not covered. If only one is left, write the number in.',
        'Ask the same question about rows and columns: “Where can the 7 go in this row?”',
      ], not: 'In most medium puzzles the key move is a hidden single. When you cannot find a naked single, ask this question number by number.' },
    ],
  },
  isaretleme: {
    baslik: 'Pointing pairs: removing candidates from a row',
    kisaAd: 'Pointing pairs',
    seviye: 'zor',
    ozet: 'If a number can only go in one row (or column) within a box, it can be removed from the rest of that row.',
    giris: 'At the hard level there are more moments when you cannot place a number directly. That is where pencil marks come in, and the goal becomes removing candidates rather than writing numbers.',
    bolumler: [
      { baslik: 'The rule', paragraflar: ['If, inside a box, all the candidates for a number are in the same row, that number must go in that row within the box. So it cannot go in the cells of that row outside the box, and you can delete its candidates there. The same works for columns.'] },
      { baslik: 'Example', paragraflar: ['In the center box, the top and bottom rows are full, so the 6 can only go in one of the three cells of the middle row. We do not know which one yet, but the 6 of that row is certainly in this box. So the candidate 6 is removed from the cells to the left and right in that row: the left one is left with only 2 and the right one with only 8.'], sekil: 'isaretleme', sekilAciklama: 'In the center box the 6 can only go in the middle row. So the candidate 6 is removed from the cells of that row outside the box.' },
      { baslik: 'It works the other way too', paragraflar: ['If the candidates for a number in a row all lie inside one box, that number is removed from the box’s other rows (this is called box/line reduction). Using both directions together often breaks open hard puzzles.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Naked pairs: two cells, two numbers',
    kisaAd: 'Naked pairs',
    seviye: 'zor',
    ozet: 'If two cells in the same unit have the same two candidates, those numbers are removed from the rest of the unit.',
    giris: 'If you keep your pencil marks tidy, pairs are easy to see. Pairs are the most common way to remove several candidates at once.',
    bolumler: [
      { baslik: 'Why does it work?', paragraflar: ['If two cells in a row only allow 2 and 7, one will be 2 and the other 7. Even if we do not know which is which, 2 and 7 are reserved for those two cells. No other cell in the row can be 2 or 7.'], sekil: 'ciplakCift', sekilAciklama: 'Two cells can only hold a 2 and a 7. Those two numbers are reserved for them; they are removed from the rest of the row, and 4 and 9 appear.' },
      { baslik: 'What happened in the example?', paragraflar: ['The candidates of the dark blue cells are {2, 7}. After the elimination, the middle cell is left with only 4 and the right one with only 9. Thanks to one pair, two cells are solved at once.'] },
      { baslik: 'Similar techniques', liste: [
        'Naked triple: if three cells have only three different candidates between them (for example {1,4}, {1,8}, {4,8}), the same logic works.',
        'Hidden pair: if two numbers can only go in the same two cells of a unit, the other candidates in those two cells are removed.',
      ], not: 'Expert level needs triples, and master level needs patterns like the X-Wing. It is hard to get there without spotting pairs easily.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing: the technique for the hardest sudoku puzzles',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'If in two rows a number can only go in the same two columns, it is removed from the rest of those columns.',
    giris: 'The X-Wing is named after the rectangle formed by its four corners. It focuses on a single number, so setting the other numbers aside while you look for it makes it easier.',
    bolumler: [
      { baslik: 'The pattern', paragraflar: [
        'Think of two rows. In both, the 3 can only go in two cells, and those cells are in the same two columns. If the 3 of the first row is in the left column, the one in the second row must be in the right column, or the other way around. Either way, the 3s of those two columns are reserved for those two rows.',
        'Result: every candidate 3 in those two columns is removed from all the other rows.',
      ], sekil: 'xWing', sekilAciklama: 'In two rows the 3 can only go in the same two columns (dark blue corners). The 3s of those columns are reserved for those rows; the 3 is removed from the rest of the columns.' },
      { baslik: 'How do you find it?', numarali: true, liste: [
        'Pick a number and look only at its candidates.',
        'Find the rows where that number has exactly two candidates.',
        'If two of those rows have their candidates in the same columns, you have found an X-Wing.',
        'Do the same search by columns; then you remove candidates from rows.',
      ] },
      { baslik: 'One step further', paragraflar: ['The same idea works with three rows and three columns; it is called a Swordfish. Extreme puzzles sometimes require chains like this.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Sudoku tips and tricks: 10 tips to solve faster',
    seoBaslik: 'Sudoku tips and tricks: 10 tips to solve faster',
    kisaAd: 'Sudoku tips',
    seviye: 'orta',
    ozet: 'From scanning to pencil marks: ten habits that cut your time and reduce your mistakes.',
    giris: 'Fast solvers are not smarter; they look at the grid in a different order. These habits cut your time and lower the chance of writing a wrong number.',
    bolumler: [
      { baslik: 'When you start', numarali: true, liste: [
        'Start with the number that appears most often. If the grid has seven 4s, the places for the missing two can usually be found in seconds.',
        'Go through the numbers 1 to 9 in order. Looking around at random makes you skip a box or a number.',
        'Focus first on the fullest rows, columns and boxes. If seven of nine cells are filled, only two possibilities are left.',
      ] },
      { baslik: 'While you solve', numarali: true, liste: [
        'After each new number, look again at its row, column and box. One placement often opens another.',
        'If you see two candidates in a cell, do not guess: pencil them in. On MaviSudoku, pencil marks turn on with the N key or the Notes button.',
        'Keep your pencil marks up to date. When you place a number, remove it from the marks in its row, column and box; old marks are misleading.',
        'Watch the three-cell segments. If a number can only go in cells of the same row within a box, you can remove it from the rest of that row. That is the [pointing pairs](yazi:isaretleme) technique.',
      ] },
      { baslik: 'When you are stuck', numarali: true, liste: [
        'Change your point of view. If you were looking at rows, switch to columns; if you were looking at cells, switch to numbers.',
        'Look for candidate pairs. If two cells in the same row are left with only 3 and 7, no other cell in that row can be 3 or 7.',
        'Take a short break. When you come back to the grid a few minutes later, you often spot the number you were missing right away.',
      ] },
      { baslik: 'Speed or accuracy?', paragraflar: [
        'Time counts on the leaderboard, but a wrong number costs you a mistake and sends you the wrong way. Not writing what you are unsure of is always faster in the long run.',
        'Solving the [daily sudoku](gunluk) every day is the easiest way to make these habits stick. Your time goes on the daily leaderboard and you can see your progress day by day.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku for kids: a guide to getting started by age',
    kisaAd: 'Sudoku for kids',
    seviye: 'mini4',
    ozet: 'How to start with 4×4 and work up to 9×9: which grid for which age, and tips for parents and teachers.',
    giris: 'Even though it uses numbers, sudoku is not a math game: it is a game of order and logic. That is why even a child who cannot add yet can start easily with a small grid.',
    bolumler: [
      { baslik: 'Which grid for which age?', paragraflar: ['Every child goes at their own pace; the ages below are only a rough starting point. What matters is that your child enjoys finishing a puzzle early and often.'], liste: [
        'Ages 5–7: [4×4 sudoku](seviye:mini4). Only 1, 2, 3 and 4: four rows, four columns and four small boxes.',
        'Ages 7–9: [6×6 sudoku](seviye:mini6). Six numbers and 2×3 boxes. Any child who finishes 4×4 easily is ready.',
        'Ages 9 and up: [easy 9×9 sudoku](seviye:kolay). Puzzles with large cells and plenty of starting numbers are ideal for the first step.',
      ] },
      { baslik: 'Solve the first one together', paragraflar: [
        'Explain the rule in one sentence: in every row, every column and every box, each number only once. Then read a row together: which numbers are there, and which one is missing?',
        'For the youngest, colors or animal stickers instead of numbers work well. The logic is the same; only the symbols change.',
      ] },
      { baslik: 'Tips for parents and teachers', liste: [
        'Keep it short. One or two puzzles are worth more than ten done half-heartedly.',
        'Do not punish mistakes. Asking “Are there two 3s in this row?” teaches more than giving the answer.',
        'Paper is as good as a screen. [Printable sudoku](yazdir) works in class, on trips and on days you want less screen time.',
        'Make progress visible. Keeping finished puzzles in a folder is a great motivator.',
      ] },
      { baslik: 'Where to start?', paragraflar: ['On MaviSudoku you can play Mini 4×4 and Mini 6×6 for free with no sign-up. If you prefer paper, the [printable sudoku](yazdir) page lets you download PDFs with answer keys.'], not: 'If your child already finishes 4×4 in a few minutes, it is time to move up to 6×6.' },
    ],
  },
  'zor-sudoku-nasil-cozulur': {
    baslik: 'How to solve hard sudoku: a step-by-step method for when you get stuck',
    seoBaslik: 'How to solve hard sudoku: a method that works',
    kisaAd: 'Solving hard sudoku',
    seviye: 'zor',
    ozet: 'Stuck on a hard sudoku? Learn the routine strong solvers use, from full pencil marks to pairs and the X-Wing, with no guessing at all.',
    giris: 'Learning how to solve hard sudoku is less about being clever and more about having a method. When scanning stops working, strong solvers switch to a fixed routine: write down every candidate, keep the notes clean and run through the techniques in order, from the simplest to the hardest. This guide walks you through that routine.',
    bolumler: [
      { baslik: 'Why hard sudoku feels different', paragraflar: [
        'On easy and medium puzzles, almost every move is a placement: you scan, you find the only spot for a number and you write it in. On a hard sudoku, there are long stretches where no number can be placed directly. Progress comes from removing candidates until a cell or a number has only one option left.',
        'That is why the same habits that work on easy puzzles suddenly stall. Staring harder at the grid rarely helps. What helps is changing what you look at: instead of hunting for numbers, you start tracking possibilities.',
      ] },
      { baslik: 'Step 1: pencil in every candidate', paragraflar: [
        'Go through every empty cell and note all the numbers that could still go there. On MaviSudoku, turn on pencil marks with the N key or the Notes button. It takes a few minutes, but it turns a vague puzzle into a clear map of what is possible.',
        'The second half of this step matters just as much: **update your notes after every placement**. When you write a 6, remove the candidate 6 from every cell in its row, its column and its box. Old notes are worse than no notes, because they show options that no longer exist.',
      ], liste: [
        'Work box by box so you do not skip a cell.',
        'For each cell, check its row, column and box before writing a candidate.',
        'After each new number, clean up its three units right away.',
      ] },
      { baslik: 'Step 2: check the techniques in order', paragraflar: ['With full pencil marks in place, run through this checklist from the top every time you get stuck. Most hard puzzles only need the first four steps; the last one is for the toughest grids.'], numarali: true, liste: [
        '**Naked single:** look for a cell with only one candidate left. After a cleanup, these appear more often than you expect. See [naked single](yazi:tek-aday).',
        '**Hidden single:** pick a number and a row, column or box. If the number fits in only one cell there, it goes there. See [hidden single](yazi:gizli-tekli).',
        '**Pointing pairs:** if a number’s candidates inside a box all sit in one row or column, remove it from the rest of that line. See [pointing pairs](yazi:isaretleme).',
        '**Naked and hidden pairs:** two cells in a unit that share the same two candidates lock those numbers; two numbers that fit only in the same two cells lock those cells. See [naked pairs](yazi:ciplak-cift).',
        '**X-Wing:** if in two rows a number fits only in the same two columns, remove it from the rest of those columns. See [X-Wing](yazi:x-wing).',
      ] },
      { baslik: 'Hard sudoku tips: spotting pairs', paragraflar: [
        'Pairs are the technique that unlocks the most hard puzzles, and they are easy to miss if your notes are messy. Scan each row, column and box for two cells showing the exact same two candidates. Once you find them, those two numbers are off-limits everywhere else in that unit.',
        'In the example below, one pair solves two more cells at once. That kind of chain reaction is typical: one good elimination often leads to several placements in a row, so always clean up and rescan after you find one.',
      ], sekil: 'ciplakCift', sekilAciklama: 'Two cells can only hold a 2 and a 7. Those two numbers are reserved for them; they are removed from the rest of the row, and 4 and 9 appear.' },
      { baslik: 'Should you guess on a hard sudoku?', paragraflar: [
        'No. Every MaviSudoku puzzle has exactly one solution and can be solved with logic alone, so there is always a next step that does not need a guess. Guessing feels faster, but a wrong guess can hide itself for dozens of moves and leave you with a grid you have to clear.',
        'If you are truly stuck, use the Hint button instead. It does not just drop a random number in: it shows you which cell to look at and which technique solves it. That is far more useful than a lucky guess, because next time you will recognize the pattern yourself.',
      ] },
      { baslik: 'Common mistakes that leave you stuck', liste: [
        '**Missing candidates.** If you forgot to note a number in one cell, every technique built on that cell can mislead you. When nothing works, recheck your notes first.',
        '**Old notes.** A candidate you forgot to remove after a placement makes pairs and pointing pairs invisible, or worse, makes you see one that is not there.',
        '**Skipping a unit.** It is easy to check rows and boxes and forget columns. Go through all three every time.',
        '**Only looking at cells.** Switch viewpoints: ask “where can the 4 go in this box?” as well as “what can go in this cell?”',
      ] },
      { baslik: 'A practice plan: from medium to master', paragraflar: ['Hard sudoku is a skill you build one level at a time. This plan keeps each step challenging without being frustrating.'], numarali: true, liste: [
        'Solve a few [medium sudoku](seviye:orta) puzzles with full pencil marks, even when you do not need them. The goal is to make note-taking fast and automatic.',
        'Move on to [hard sudoku](seviye:zor) and practice pointing pairs and naked pairs until you spot them without searching.',
        'At [expert level](seviye:uzman), add hidden pairs and triples to your checklist.',
        'When expert feels comfortable, try [master sudoku](seviye:usta), where patterns like the X-Wing come into play.',
      ], not: 'The [daily sudoku](gunluk) is a good way to keep the routine sharp, and [printable sudoku](yazdir) PDFs let you practice pencil marks on paper.' },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Benefits of sudoku: is sudoku good for your brain?',
    seoBaslik: 'Benefits of sudoku: is it good for your brain?',
    kisaAd: 'Benefits of sudoku',
    seviye: 'kolay',
    ozet: 'Is sudoku good for your brain? What a large study found, which skills sudoku trains and how kids, adults and seniors can get the most out of it.',
    giris: 'The benefits of sudoku come up a lot, often with big promises attached. The honest answer is more interesting: sudoku works a set of very real thinking skills, and a large study has linked number puzzles with sharper thinking in later life. Here is what we actually know.',
    bolumler: [
      { baslik: 'Is sudoku good for your brain? What the research says', paragraflar: [
        'The best-known study on this question comes from the University of Exeter and King’s College London. Published in 2019 in the **International Journal of Geriatric Psychiatry**, it was part of the PROTECT study and looked at 19,078 people aged 50 to 93.',
        'The researchers found that people who did number puzzles like sudoku more often scored better on tests of attention, reasoning and memory. That is an encouraging result, and it came from a very large group of people.',
        'It is just as important to know what the study did not show. It found an **association, not cause and effect**: people who solve puzzles more often did better on the tests, but that does not prove the puzzles are the reason. The researchers did not claim that puzzles prevent dementia, and nobody should present sudoku as a way to do so.',
      ] },
      { baslik: 'The skills sudoku trains', paragraflar: ['Even without big health claims, it is easy to see what your brain is doing while you solve. A single puzzle asks you to use several skills at once:'], liste: [
        '**Working memory:** keeping track of which numbers a row, column and box already contain while you look at a cell.',
        '**Selective attention:** focusing on one number or one unit and ignoring everything else on the grid.',
        '**Logical reasoning:** drawing a certain conclusion from the facts in front of you, step by step, with no guessing.',
        '**Patience:** staying with a hard puzzle when the next move is not obvious.',
        '**Handling mistakes:** noticing that something went wrong, finding the cause and fixing it calmly instead of giving up.',
      ] },
      { baslik: 'Sudoku for kids, adults and seniors', paragraflar: [
        '**Kids** can start long before they are ready for a 9×9 grid. [4×4 sudoku](seviye:mini4) and [6×6 sudoku](seviye:mini6) teach the same logic with fewer numbers, and our guide to [sudoku for kids](cocuk) explains which grid fits which age and how parents can help.',
        '**Adults** often use sudoku as a short focus break. Five or ten minutes on a puzzle is a way to step away from a screen full of messages and give your attention to one clear problem with a clear end.',
        '**Seniors** get an activity they can do every day and adjust as they like: easier on a tired day, harder when they feel sharp. If paper is more comfortable than a screen, the [printable sudoku](yazdir) page has free PDFs, including large-print 9×9 puzzles.',
      ] },
      { baslik: 'Do you need to be good at math?', paragraflar: [
        'Not at all, and that is one of sudoku’s quiet benefits. The numbers are just nine different symbols: you never add, subtract or multiply. You could play the same puzzle with letters, colors or shapes and the logic would not change.',
        'That makes sudoku a good fit for people who think they are “not a numbers person”. What it rewards is careful observation and step-by-step reasoning, skills anyone can build with practice. Many players find that a puzzle they could not touch a month ago now feels routine, simply because they learned to look at the grid in a more organized way.',
      ] },
      { baslik: 'How to get more out of sudoku', numarali: true, liste: [
        '**Play a little every day.** A few minutes daily is better than a long session once a week. The [daily sudoku](gunluk) gives you one new puzzle each day and a streak to keep going.',
        '**Raise the difficulty slowly.** When a level feels easy and you finish without mistakes, move up one step. Puzzles that are a little hard keep you engaged; puzzles that are far too hard just frustrate.',
        '**Do not guess.** The thinking happens when you work out why a number must go somewhere. Guessing skips exactly the part that exercises your reasoning.',
        '**Mix it up.** Switch between levels, try paper as well as the screen and learn a new technique from time to time, such as [hidden singles](yazi:gizli-tekli) or [pointing pairs](yazi:isaretleme).',
      ] },
      { baslik: 'Where to start', paragraflar: [
        'If you have never played, our guide on [how to play sudoku](yazi:sudoku-nasil-oynanir) explains the rules with a solved example. Then try an [easy sudoku](seviye:kolay): it can be solved with scanning alone, so you get the satisfaction of a finished grid on your first try.',
        'Every MaviSudoku puzzle is free, needs no sign-up and has exactly one solution, so there is always a logical next step waiting for you.',
      ], not: 'Sudoku is a fun game for the mind. It is not a treatment and does not replace medical advice. If you are worried about your memory or concentration, talk to a doctor.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'The history of sudoku: who invented it and what does sudoku mean?',
    seoBaslik: 'History of sudoku: who invented it and what it means',
    kisaAd: 'History of sudoku',
    seviye: 'kolay',
    ozet: 'From Euler’s Latin squares to a 1979 American magazine and a Japanese name: the surprising history of sudoku, who invented it and what it means.',
    giris: 'The history of sudoku is more international than its Japanese name suggests. The puzzle grew out of an 18th-century math idea, took its modern form in an American magazine, got its name in Japan and became a worldwide craze thanks to a British newspaper.',
    bolumler: [
      { baslik: 'What does sudoku mean?', paragraflar: [
        'Sudoku is a shortened Japanese name. In 1984 the Japanese publisher Nikoli ran the puzzle under the title **Sūji wa dokushin ni kagiru**, which means roughly “the digits must be single”, in other words each number may appear only once. That long title was shortened to **Sudoku**, made up of the words for “number” and “single”.',
        'So the name describes the rule itself. But even though the word is Japanese, the puzzle we play today was first published in the United States.',
      ] },
      { baslik: 'Before sudoku: Euler and Latin squares', paragraflar: [
        'In the 18th century, the Swiss mathematician Leonhard Euler studied what he called **Latin squares**: grids in which each symbol appears exactly once in every row and every column. That is two of the three sudoku rules. Sudoku adds the third one: each 3×3 box must also contain every number once.',
        'In the late 19th century, French newspapers printed number puzzles based on magic squares that looked a lot like sudoku. They were close relatives, but they were not the sudoku we know today.',
      ] },
      { baslik: 'Who invented sudoku? Howard Garns, Nikoli and Maki Kaji', paragraflar: [
        'The modern puzzle appeared in 1979 in the American magazine **Dell Pencil Puzzles and Word Games**, under the name **Number Place**. Its creator is generally credited as Howard Garns, a retired architect.',
        'Garns died in 1989, so he never saw his puzzle become famous around the world.',
        'In 1984, Nikoli introduced the puzzle in Japan and gave it the name that became Sudoku. Nikoli’s founder, Maki Kaji, is often called the **father of sudoku**; he died in 2021.',
        'Nikoli also popularized conventions that solvers now take for granted: every puzzle should have exactly one solution, and the given numbers are usually arranged symmetrically. Those two ideas helped turn a number grid into a carefully crafted puzzle.',
      ] },
      { baslik: 'Wayne Gould, The Times and the 2005 sudoku craze', paragraflar: [
        'The puzzle reached the rest of the world through Wayne Gould, a retired judge from New Zealand living in Hong Kong. He came across sudoku in Tokyo in 1997 and wrote a computer program to generate puzzles.',
        'On November 12, 2004, **The Times** in London began publishing sudoku. Other newspapers soon followed, and in 2005 sudoku took off around the world. The first World Sudoku Championship was held in March 2006 in Lucca, Italy, and was won by Jana Tylová of the Czech Republic.',
      ] },
      { baslik: 'Sudoku timeline at a glance', paragraflar: ['Here are the key moments in the history of sudoku, from a math problem to a newspaper classic:'], tablo: { basliklar: ['When', 'What happened'], satirlar: [
        ['18th century', 'Leonhard Euler studies Latin squares'],
        ['Late 19th century', 'French newspapers print sudoku-like puzzles based on magic squares'],
        ['1979', '“Number Place” appears in Dell Pencil Puzzles and Word Games'],
        ['1984', 'Nikoli publishes the puzzle in Japan; the name Sudoku is born'],
        ['1997', 'Wayne Gould discovers sudoku in Tokyo'],
        ['November 12, 2004', 'The Times in London starts printing sudoku'],
        ['2005', 'Sudoku becomes a worldwide craze'],
        ['March 2006', 'First World Sudoku Championship in Lucca, Italy'],
      ] } },
      { baslik: 'Sudoku by the numbers', paragraflar: ['Behind the simple rule there is some serious math. Two results stand out:'], tablo: { basliklar: ['Fact', 'Number'], satirlar: [
        ['Valid 9×9 sudoku grids (Felgenhauer and Jarvis, 2005)', '6,670,903,752,021,072,936,960'],
        ['Minimum clues for a puzzle with one solution (McGuire and team, 2012)', '17'],
      ] }, not: 'The 17-clue result was proved in 2012 by Gary McGuire and his team using a computer search: no sudoku with 16 or fewer given numbers has exactly one solution.' },
      { baslik: 'Why sudoku caught on, and where to play it today', paragraflar: [
        'Part of the appeal is how little you need to know to start. The whole rule fits in one sentence, there is no vocabulary to learn and no language barrier, so the same puzzle works in a London newspaper, a Tokyo magazine or a phone anywhere in the world.',
        'At the same time, the puzzle scales from gentle to fiendish without changing its rule. A beginner can finish an easy grid by scanning, while experienced solvers chase techniques like the X-Wing on the hardest puzzles. That range is a big reason sudoku stayed popular long after the 2005 boom faded from the headlines.',
        'Today sudoku is one of the most popular puzzles in the world, solved on paper, on phones and on computers. On MaviSudoku you can play a new [daily sudoku](gunluk), choose from eight levels from [easy](seviye:kolay) to [extreme](seviye:ekstrem) or download [printable sudoku](yazdir) PDFs.',
        'New to the game? Start with our guide on [how to play sudoku](yazi:sudoku-nasil-oynanir). For younger players, our [sudoku for kids](cocuk) guide shows how to start with small 4×4 and 6×6 grids that teach the same rule Euler, Garns and Nikoli built on.',
      ] },
    ],
  },
};
