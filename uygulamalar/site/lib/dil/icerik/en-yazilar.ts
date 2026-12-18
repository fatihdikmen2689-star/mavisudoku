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
};
