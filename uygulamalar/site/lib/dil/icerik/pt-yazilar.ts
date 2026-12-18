/** Portekizce (Brezilya) yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const PT_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'Como jogar sudoku: as regras e um exemplo passo a passo',
    seoBaslik: 'Como jogar sudoku: regras e exemplo passo a passo',
    kisaAd: 'Guia para começar',
    seviye: 'kolay',
    ozet: 'As regras do sudoku, um exemplo resolvido passo a passo, os primeiros movimentos e três hábitos para não travar.',
    giris: 'Para jogar sudoku não é preciso ser bom em matemática. Aqui os números são só nove símbolos diferentes: nada de somar ou subtrair, só lógica.',
    bolumler: [
      { baslik: 'Uma única regra', paragraflar: [
        'Em uma grade 9×9, cada linha, cada coluna e cada quadrado 3×3 delimitado pelas linhas grossas precisa ter os números de 1 a 9 uma única vez. No começo alguns números já vêm dados; os outros quem coloca é você.',
        'Um bom sudoku tem uma única solução. Todos os sudokus do MaviSudoku são verificados para isso, então você nunca vai precisar chutar: cada número se encontra com lógica.',
      ] },
      { baslik: 'O primeiro movimento: a varredura', paragraflar: [
        'Escolha um número, por exemplo o 5. Olhe os 5 que já estão na grade e imagine uma linha passando pela linha e pela coluna deles. Depois foque em um quadrado: se sobrar só uma casa vazia que essas linhas não cobrem, o 5 vai ali.',
        'Isso se chama varredura, e a maioria dos sudokus fáceis se resolve só com ela. Passar pelos números de 1 a 9 em ordem é um bom hábito.',
      ], sekil: 'gizliTekli', sekilAciklama: 'Os 5 em azul-escuro cobrem duas linhas e duas colunas do quadrado de cima à esquerda. No quadrado sobra um único lugar para o 5.' },
      { baslik: 'Exemplo passo a passo: vamos resolver uma casa', paragraflar: [
        'Na grade abaixo, observe a casa vazia do centro. Olhe primeiro a linha dela: há 1, 3 e 9. Depois a coluna: 2 e 6. Por fim o quadrado: 4, 5 e 8. Você descartou oito números para essa casa.',
        'Contando de 1 a 9, sobra só um: o 7. Quando só um número é possível em uma casa, você escreve com segurança. Resolver um sudoku é repetir com paciência essas pequenas eliminações.',
      ], sekil: 'tekAday', sekilAciklama: 'Na linha da casa central há 1, 3 e 9; na coluna dela, 2 e 6; no quadrado dela, 4, 5 e 8. Sobra só o 7.' },
      { baslik: 'Resolver um sudoku em quatro passos', numarali: true, liste: [
        'Escolha um número e varra a grade: ele tem um único lugar possível em algum quadrado?',
        'Olhe as casas vazias das linhas, colunas e quadrados mais cheios e elimine até sobrar um único número.',
        'Anote os candidatos nas casas em que você não tem certeza.',
        'Depois de cada número novo, varra a grade de novo; muitas vezes a solução avança em cadeia.',
      ] },
      { baslik: 'Para crianças e iniciantes: primeiro o 4×4', paragraflar: [
        'Se a grade 9×9 assusta, comece pelo [sudoku 4×4](seviye:mini4). A regra é a mesma, mas só se usam os números de 1 a 4 e uma partida dura poucos minutos. É o melhor começo para crianças do ensino fundamental; depois vem o [6×6](seviye:mini6) e então o [nível fácil](seviye:kolay).',
      ], not: 'No MaviSudoku você pode jogar grátis os níveis Mini 4×4 e Mini 6×6 e [baixar atividades para imprimir](yazdir) em PDF.' },
      { baslik: 'Três hábitos para não travar', numarali: true, liste: [
        'Olhe primeiro as linhas, colunas e quadrados mais cheios. Poucos buracos, poucas possibilidades.',
        'Não escreva número de que você não tem certeza. Se vir duas opções para uma casa, use o modo de anotações (tecla N ou botão Notas).',
        'Depois de cada número novo, olhe de novo a linha, a coluna e o quadrado dele. Uma jogada costuma abrir outra.',
      ] },
      { baslik: 'O que aprender depois?', paragraflar: ['Quando a varredura não bastar, o próximo passo é encontrar o [candidato único](yazi:tek-aday) de uma casa. Depois vêm o [único oculto](yazi:gizli-tekli), o apontamento e os pares. Essa ordem é exatamente o caminho do Fácil ao Difícil.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Candidato único: resolver olhando uma casa',
    kisaAd: 'Candidato único',
    seviye: 'kolay',
    ozet: 'Leia juntas a linha, a coluna e o quadrado de uma casa; se sobrar um único número possível, a casa está resolvida.',
    giris: 'Na varredura você escolhe um número e procura o lugar dele. No candidato único é o contrário: você escolhe uma casa e conta os números que não podem ir nela.',
    bolumler: [
      { baslik: 'Como se faz?', paragraflar: [
        'Escolha uma casa vazia. Junte todos os números da linha, da coluna e do quadrado dela. Se no total você vir oito números diferentes, o nono que falta é o da casa.',
        'No exemplo, a área azul representa todas as casas que a casa central «enxerga». Na linha há 1, 3 e 9; na coluna, 2 e 6; no quadrado, 4, 5 e 8. Aparecem oito números; falta o 7.',
      ], sekil: 'tekAday', sekilAciklama: 'Na linha da casa central há 1, 3 e 9; na coluna dela, 2 e 6; no quadrado dela, 4, 5 e 8. Sobra só o 7.' },
      { baslik: 'Onde procurar?', liste: [
        'Nas casas cercadas de números por três lados: onde se cruzam uma linha cheia e uma coluna cheia.',
        'Ao lado da casa em que você acabou de colocar um número. Cada número novo tira um candidato das casas vizinhas.',
      ], not: 'A opção de destacar números iguais ajuda a ver o candidato único: quando você seleciona uma casa preenchida, todas as cópias desse número ficam marcadas na grade.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Único oculto: o método passo a passo',
    kisaAd: 'Único oculto',
    seviye: 'orta',
    ozet: 'Mesmo que uma casa tenha vários candidatos, quando um número só tem um lugar possível em um quadrado, ele vai ali.',
    giris: 'Às vezes parece que 3 ou 4 números diferentes poderiam ir em uma casa. Mesmo assim a resposta dela é certa, porque um número não tem outro lugar no quadrado.',
    bolumler: [
      { baslik: 'A ideia', paragraflar: ['Cada quadrado, linha e coluna precisa ter todos os números de 1 a 9. Se um número só pode ir em uma casa dessa unidade, essa é a resposta da casa, mesmo que ela tenha outros candidatos. Por isso se diz «oculto»: você não o vê olhando a casa, e sim olhando onde o número pode ir.'] },
      { baslik: 'Exemplo', paragraflar: ['Onde o 5 pode ir no quadrado de cima à esquerda? Os 5 em azul-escuro cobrem a segunda e a terceira linha e a primeira e a segunda coluna. Entre as casas vazias do quadrado, só a de cima à direita fica livre; o 5 vai ali.'], sekil: 'gizliTekli', sekilAciklama: 'Os 5 em azul-escuro cobrem duas linhas e duas colunas do quadrado de cima à esquerda. No quadrado sobra um único lugar para o 5.' },
      { baslik: 'Passo a passo', numarali: true, liste: [
        'Escolha um número e um quadrado.',
        'Prolongue sobre o quadrado as linhas e colunas desse mesmo número que ficam fora dele.',
        'Conte as casas vazias que não foram cobertas. Se sobrar só uma, escreva o número.',
        'Faça a mesma pergunta para linhas e colunas: «Onde o 7 pode ir nesta linha?»',
      ], not: 'Na maioria dos sudokus médios, o lance decisivo é um único oculto. Quando não achar um candidato único, faça essa pergunta número por número.' },
    ],
  },
  isaretleme: {
    baslik: 'Apontamento: eliminar candidatos de uma linha',
    kisaAd: 'Apontamento',
    seviye: 'zor',
    ozet: 'Se, em um quadrado, um número só pode ir em uma linha (ou coluna), dá para eliminá-lo do resto dessa linha.',
    giris: 'No nível difícil aumentam os momentos em que não dá para colocar um número diretamente. Aí entram as anotações, e o objetivo passa a ser eliminar candidatos em vez de escrever números.',
    bolumler: [
      { baslik: 'A regra', paragraflar: ['Se, em um quadrado, todos os candidatos de um número estão na mesma linha, esse número precisa ir nessa linha dentro do quadrado. Então ele não pode ir nas casas dessa linha fora do quadrado, e ali você pode apagar os candidatos dele. O mesmo vale para as colunas.'] },
      { baslik: 'Exemplo', paragraflar: ['No quadrado central, as linhas de cima e de baixo estão cheias: o 6 só pode ir em uma das três casas da linha do meio. Ainda não sabemos qual, mas o 6 dessa linha está obrigatoriamente neste quadrado. Então apagamos o candidato 6 das casas à esquerda e à direita na linha: à esquerda sobra só o 2, à direita só o 8.'], sekil: 'isaretleme', sekilAciklama: 'No quadrado central, o 6 só pode ir na linha do meio. Por isso apagamos o candidato 6 das casas dessa linha fora do quadrado.' },
      { baslik: 'Também funciona ao contrário', paragraflar: ['Se, em uma linha, todos os candidatos de um número estão em um mesmo quadrado, esse número é apagado das outras linhas do quadrado. Usar os dois sentidos juntos costuma destravar os sudokus difíceis.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Par nu: duas casas, dois números',
    kisaAd: 'Par nu',
    seviye: 'zor',
    ozet: 'Se duas casas de uma mesma unidade têm os mesmos dois candidatos, esses números são eliminados do resto da unidade.',
    giris: 'Se as anotações estão em dia, os pares saltam aos olhos. Os pares são o jeito mais comum de eliminar vários candidatos de uma vez.',
    bolumler: [
      { baslik: 'Por que funciona?', paragraflar: ['Se, em uma linha, duas casas só aceitam o 2 e o 7, uma será o 2 e a outra o 7. Mesmo sem saber qual é qual, o 2 e o 7 ficam reservados para essas duas casas. Nenhuma outra casa da linha pode ser 2 ou 7.'], sekil: 'ciplakCift', sekilAciklama: 'Duas casas só podem ter um 2 e um 7. Esses dois números ficam reservados para elas; são apagados do resto da linha e aparecem o 4 e o 9.' },
      { baslik: 'O que aconteceu no exemplo?', paragraflar: ['Os candidatos das casas em azul-escuro são {2, 7}. Depois da eliminação, a casa do meio fica só com o 4 e a da direita só com o 9. Graças a um único par, duas casas se resolvem de uma vez.'] },
      { baslik: 'Técnicas parecidas', liste: [
        'Trio nu: se três casas têm no total só três candidatos diferentes (por exemplo {1,4}, {1,8}, {4,8}), vale a mesma lógica.',
        'Par oculto: se dois números só podem ir nas mesmas duas casas de uma unidade, apagam-se os outros candidatos dessas duas casas.',
      ], not: 'O nível especialista pede os trios, e o nível mestre padrões como o X-Wing. É difícil chegar lá sem enxergar os pares com facilidade.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing: a técnica dos sudokus mais difíceis',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'Se, em duas linhas, um número só pode ir nas mesmas duas colunas, ele é eliminado do resto dessas colunas.',
    giris: 'O X-Wing leva esse nome pelo retângulo que seus quatro cantos formam. Ele envolve um único número: esquecer os outros números durante a busca deixa mais fácil de ver.',
    bolumler: [
      { baslik: 'O padrão', paragraflar: [
        'Pegue duas linhas. Nas duas, o 3 só pode ir em duas casas, e essas casas estão nas mesmas duas colunas. Se o 3 da primeira linha estiver na coluna da esquerda, o da segunda precisa estar na da direita, ou o contrário. Nos dois casos, os 3 dessas duas colunas ficam reservados para essas duas linhas.',
        'Resultado: todos os candidatos 3 dessas duas colunas são apagados nas outras linhas.',
      ], sekil: 'xWing', sekilAciklama: 'Em duas linhas, o 3 só pode ir nas mesmas duas colunas (cantos em azul-escuro). Os 3 dessas colunas ficam reservados para essas linhas; o 3 é apagado do resto das colunas.' },
      { baslik: 'Como encontrar?', numarali: true, liste: [
        'Escolha um número e olhe só os candidatos dele.',
        'Procure as linhas em que esse número tem exatamente dois candidatos.',
        'Se duas dessas linhas têm os candidatos nas mesmas colunas, você achou um X-Wing.',
        'Faça a mesma busca por colunas; nesse caso você vai eliminar nas linhas.',
      ] },
      { baslik: 'Um passo além', paragraflar: ['A mesma ideia funciona com três linhas e três colunas; isso se chama Swordfish. Os sudokus do nível extremo às vezes pedem cadeias desse tipo.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Dicas de sudoku: 10 dicas para resolver mais rápido',
    seoBaslik: 'Dicas de sudoku: 10 dicas para resolver mais rápido',
    kisaAd: 'Dicas de sudoku',
    seviye: 'orta',
    ozet: 'Da varredura às anotações: dez hábitos que reduzem seu tempo e seus erros.',
    giris: 'Quem resolve rápido não é mais inteligente; olha a grade em outra ordem. Esses hábitos reduzem seu tempo e o risco de escrever um número errado.',
    bolumler: [
      { baslik: 'No começo', numarali: true, liste: [
        'Comece pelo número que mais aparece. Se há sete 4 na grade, o lugar dos dois que faltam costuma aparecer em segundos.',
        'Passe pelos números de 1 a 9 em ordem. Olhar ao acaso faz esquecer um quadrado ou um número.',
        'Foque primeiro nas linhas, colunas e quadrados mais cheios. Se sete das nove casas estão ocupadas, sobram só duas possibilidades.',
      ] },
      { baslik: 'Durante a resolução', numarali: true, liste: [
        'Depois de cada número novo, olhe de novo a linha, a coluna e o quadrado dele. Uma jogada costuma abrir outra.',
        'Se vir dois candidatos em uma casa, não chute: anote. No MaviSudoku o modo de anotações se ativa com a tecla N ou o botão Notas.',
        'Mantenha as anotações em dia. Quando colocar um número, apague-o das anotações da linha, da coluna e do quadrado; anotações velhas enganam.',
        'Fique de olho nos segmentos de três casas. Se, em um quadrado, um número só pode ir em casas de uma mesma linha, dá para eliminá-lo do resto dessa linha. É a técnica do [apontamento](yazi:isaretleme).',
      ] },
      { baslik: 'Quando travar', numarali: true, liste: [
        'Mude o ponto de vista. Se estava olhando as linhas, passe para as colunas; se olhava as casas, passe para os números.',
        'Procure pares de candidatos. Se duas casas de uma mesma linha só têm o 3 e o 7, nenhuma outra casa da linha pode ser 3 ou 7.',
        'Faça uma pausa curta. Voltando à grade alguns minutos depois, muitas vezes você vê na hora o número que escapava.',
      ] },
      { baslik: 'Velocidade ou precisão?', paragraflar: [
        'No ranking o que conta é o tempo, mas um número errado custa um erro e leva você pelo caminho errado. Não escrever o que você não tem certeza é sempre mais rápido no longo prazo.',
        'Resolver todo dia o [sudoku diário](gunluk) é o jeito mais simples de fixar esses hábitos. Seu tempo entra no ranking do dia e você vê sua evolução dia após dia.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku infantil: como começar de acordo com a idade',
    kisaAd: 'Sudoku infantil',
    seviye: 'mini4',
    ozet: 'Começar pelo 4×4 e chegar ao 9×9: qual grade para cada idade, e dicas para pais e professores.',
    giris: 'Mesmo usando números, o sudoku não é um jogo de contas: é um jogo de ordem e lógica. Por isso até uma criança que ainda não sabe somar pode começar sem dificuldade com uma grade pequena.',
    bolumler: [
      { baslik: 'Qual grade para cada idade?', paragraflar: ['Cada criança tem seu ritmo; as idades abaixo são só uma referência. O importante é que a criança sinta cedo e com frequência o gostinho de terminar uma grade.'], liste: [
        '5–7 anos: [sudoku 4×4](seviye:mini4). Só 1, 2, 3 e 4: quatro linhas, quatro colunas e quatro quadrados pequenos.',
        '7–9 anos: [sudoku 6×6](seviye:mini6). Seis números e quadrados 2×3. Toda criança que termina o 4×4 com facilidade está pronta.',
        'A partir de 9 anos: [sudoku 9×9 fácil](seviye:kolay). Grades com casas grandes e muitos números iniciais são ideais para começar.',
      ] },
      { baslik: 'Resolvam o primeiro juntos', paragraflar: [
        'Explique a regra em uma frase: em cada linha, cada coluna e cada quadrado, cada número uma só vez. Depois leiam juntos uma linha: quais números há e qual está faltando?',
        'Para os menores, cores ou adesivos de bichinhos no lugar dos números funcionam bem. A lógica é a mesma; só mudam os símbolos.',
      ] },
      { baslik: 'Dicas para pais e professores', liste: [
        'Sessões curtas. Uma ou duas grades valem mais do que dez feitas sem vontade.',
        'Não castigue o erro. Perguntar «Tem dois 3 nesta linha?» ensina mais do que dar a resposta.',
        'O papel vale tanto quanto a tela. Os [sudokus para imprimir](yazdir) servem na sala de aula, na viagem e nos dias em que se quer menos tela.',
        'Deixe o progresso à vista. Guardar as grades terminadas em uma pasta motiva muito.',
      ] },
      { baslik: 'Por onde começar?', paragraflar: ['No MaviSudoku você pode jogar os níveis Mini 4×4 e Mini 6×6 grátis e sem cadastro. Se preferir papel, na página [sudoku para imprimir](yazdir) há PDFs com gabarito.'], not: 'Se seu filho já termina o 4×4 em poucos minutos, é hora de passar para o 6×6.' },
    ],
  },
};
