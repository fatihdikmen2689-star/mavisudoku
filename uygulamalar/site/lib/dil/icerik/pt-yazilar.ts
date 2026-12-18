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
  'zor-sudoku-nasil-cozulur': {
    baslik: 'Como resolver sudoku difícil: o método passo a passo para não travar',
    seoBaslik: 'Como resolver sudoku difícil: método passo a passo',
    kisaAd: 'Sudoku difícil',
    seviye: 'zor',
    ozet: 'Travou em um sudoku difícil? Veja o método completo: anotações, único oculto, apontamento, pares e X-Wing, sem nunca precisar chutar.',
    giris: 'Saber como resolver sudoku difícil não é questão de talento, e sim de método. Quando a varredura para de render, quem termina as grades mais duras muda de estratégia: anota todos os candidatos e passa a eliminar números em vez de procurar onde colocá-los. Neste guia você vê a ordem das técnicas, os erros que mais atrapalham e um plano de treino do nível médio ao mestre.',
    bolumler: [
      { baslik: 'Por que o sudoku difícil trava', paragraflar: [
        'Nos sudokus fáceis, quase toda casa se resolve olhando a linha, a coluna e o quadrado dela. No difícil a grade começa com menos números e, depois de alguns minutos, chega um momento em que nenhuma casa tem resposta óbvia. É aí que a maioria das pessoas trava e começa a olhar a grade sem rumo.',
        'A saída é mudar a pergunta. Em vez de «qual número vai aqui?», você passa a perguntar «qual número **não pode** ir aqui?». Cada candidato eliminado deixa a grade mais simples, até que alguma casa fique com uma única opção.',
      ] },
      { baslik: 'Primeiro passo: anote todos os candidatos', paragraflar: [
        'Anotar só algumas casas é o erro mais comum. Para resolver um sudoku difícil, o ideal é preencher os candidatos de todas as casas vazias, de uma vez. Leva alguns minutos, mas é o que torna visíveis os padrões que você vai usar depois.',
        'No MaviSudoku, ative o modo de anotações com a tecla N ou o botão Notas e escreva em cada casa os números possíveis, olhando a linha, a coluna e o quadrado dela.',
      ], numarali: true, liste: [
        'Passe pelas casas vazias quadrado por quadrado, para não pular nenhuma.',
        'Em cada casa, escreva só os números que ainda não aparecem na linha, na coluna e no quadrado dela.',
        'Depois de colocar um número, apague-o das anotações da linha, da coluna e do quadrado. Anotações velhas são a principal fonte de erro.',
      ] },
      { baslik: 'A ordem das técnicas: do simples ao avançado', paragraflar: [
        'Com as anotações prontas, aplique as técnicas sempre nesta ordem. Volte ao primeiro item da lista a cada número novo: muitas vezes uma eliminação avançada abre caminho para um simples candidato único.',
      ], numarali: true, liste: [
        '[Candidato único](yazi:tek-aday): uma casa ficou com um único número nas anotações. Escreva-o.',
        '[Único oculto](yazi:gizli-tekli): um número só aparece em uma casa de uma linha, coluna ou quadrado, mesmo que essa casa tenha outros candidatos.',
        '[Apontamento](yazi:isaretleme): dentro de um quadrado, um número só pode ir em uma linha (ou coluna). Apague esse número do resto da linha, fora do quadrado.',
        '[Par nu](yazi:ciplak-cift) e par oculto: duas casas de uma mesma unidade reservam os mesmos dois números, que saem do resto da unidade.',
        '[X-Wing](yazi:x-wing): em duas linhas, um número só pode ir nas mesmas duas colunas. Ele é eliminado do resto dessas colunas.',
      ] },
      { baslik: 'Dicas para sudoku difícil: aprenda a enxergar os pares', paragraflar: [
        'Na prática, a técnica que mais destrava sudokus difíceis é o par. Quando duas casas de uma linha só aceitam o 2 e o 7, um vai em cada uma, e nenhuma outra casa dessa linha pode ter 2 ou 7. Um único par pode resolver duas ou três casas de uma vez.',
        'Para encontrar pares, percorra as anotações procurando casas com exatamente dois candidatos e veja se existe outra casa igual na mesma linha, coluna ou quadrado.',
      ], sekil: 'ciplakCift', sekilAciklama: 'Duas casas só podem ter um 2 e um 7. Esses dois números ficam reservados para elas; são apagados do resto da linha e aparecem o 4 e o 9.' },
      { baslik: 'Vale a pena chutar em um sudoku difícil?', paragraflar: [
        'Não. Todo sudoku do MaviSudoku tem uma única solução e pode ser resolvido só com lógica, então sempre existe um próximo passo certo, mesmo quando ele está bem escondido. Chutar e apagar depois costuma bagunçar as anotações e custa mais tempo do que procurar com calma.',
        'Se travar de verdade, use o botão de dica. Em vez de entregar um número qualquer, a dica mostra qual casa dá para resolver e com qual técnica: primeiro onde olhar, depois o porquê. É bem mais didático, porque na próxima grade você vai reconhecer o mesmo padrão sozinho.',
      ] },
      { baslik: 'Os erros mais comuns', liste: [
        '**Anotações incompletas:** faltou um candidato em uma casa e uma eliminação «perfeita» leva você ao erro.',
        '**Anotações velhas:** você colocou um número e esqueceu de apagá-lo das casas vizinhas.',
        '**Esquecer uma unidade:** conferiu a linha e a coluna, mas não o quadrado (ou o contrário).',
        '**Pressa:** escrever um número sem ter certeza para «ver se dá certo». No difícil, um erro desses só aparece muitas jogadas depois.',
      ] },
      { baslik: 'Plano de treino: do médio ao mestre', paragraflar: [
        'Ninguém pula direto para o nível mestre. Comece resolvendo o [sudoku médio](seviye:orta) já com anotações completas, mesmo que não sejam necessárias: assim o hábito fica automático. Quando terminar os médios sem dica, passe para o [sudoku difícil](seviye:zor), onde o apontamento e os pares viram rotina.',
        'O passo seguinte é o [nível especialista](seviye:uzman), com pares e trios ocultos, e depois o [nível mestre](seviye:usta), onde aparece o X-Wing. Para manter o ritmo, resolva todo dia o [sudoku diário](gunluk) e, se gosta de papel, [baixe sudokus para imprimir](yazdir) com gabarito.',
      ] },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Benefícios do sudoku: faz bem para o cérebro? O que diz a ciência',
    seoBaslik: 'Benefícios do sudoku: faz bem para o cérebro?',
    kisaAd: 'Benefícios do sudoku',
    seviye: 'kolay',
    ozet: 'Sudoku faz bem para o cérebro? Veja o que um estudo com mais de 19 mil pessoas encontrou, quais habilidades o jogo treina e como aproveitar.',
    giris: 'Os benefícios do sudoku vão além da diversão: o jogo pede atenção, memória e raciocínio lógico ao mesmo tempo. Mas será que sudoku faz bem para o cérebro de verdade? Veja o que a pesquisa realmente diz, sem exageros, e como tirar mais proveito de alguns minutos por dia.',
    bolumler: [
      { baslik: 'Sudoku faz bem para o cérebro? O que diz a pesquisa', paragraflar: [
        'Um dos estudos mais citados sobre o tema foi feito pela Universidade de Exeter e pelo King\'s College London e publicado em 2019 no International Journal of Geriatric Psychiatry. Ele faz parte do estudo PROTECT e analisou 19.078 pessoas entre 50 e 93 anos.',
        'O resultado: quem resolvia quebra-cabeças numéricos, como o sudoku, com mais frequência teve desempenho melhor em testes de atenção, raciocínio e memória.',
        'É importante entender o que isso significa. O estudo mostra uma **associação**, não uma relação de causa e efeito: pode ser que o sudoku ajude o cérebro, mas também pode ser que pessoas com a mente mais ágil simplesmente gostem mais de jogar. Os próprios pesquisadores não afirmam que quebra-cabeças previnem a demência.',
      ] },
      { baslik: 'Quais habilidades o sudoku treina', paragraflar: ['Mesmo sem prometer milagres, dá para dizer com segurança o que você exercita durante uma partida:'], liste: [
        '**Memória de trabalho:** guardar na cabeça quais números já estão em uma linha enquanto você olha a coluna e o quadrado.',
        '**Atenção seletiva:** focar em um único número ou em uma área da grade e ignorar o resto.',
        '**Raciocínio lógico:** chegar a uma conclusão eliminando possibilidades, passo a passo.',
        '**Paciência:** num sudoku difícil, a resposta aparece para quem não desiste nos primeiros minutos.',
        '**Lidar com o erro:** errar, encontrar onde foi e corrigir faz parte do jogo, sem drama.',
      ], not: 'Repare que nenhuma dessas habilidades depende de matemática. No sudoku os números são só símbolos: daria para jogar com letras ou cores.' },
      { baslik: 'Benefícios do sudoku para crianças e adultos', paragraflar: [
        'Para as crianças, o sudoku é uma forma leve de treinar lógica e concentração, e não exige saber fazer contas. O ideal é começar pela grade [4×4](seviye:mini4) e depois passar para a [6×6](seviye:mini6). No guia de [sudoku infantil](cocuk) você encontra a grade certa para cada idade e dicas para pais e professores.',
        'Para os adultos, uma partida rápida funciona como uma pausa de foco: dez minutos longe das notificações, com a cabeça ocupada em uma única tarefa. Muita gente usa o sudoku no intervalo do trabalho ou no transporte, como alternativa a rolar a tela do celular.',
        'Outro ponto a favor: o sudoku dá uma sensação clara de progresso. Você termina a grade, vê seu tempo e percebe, semana após semana, que resolve mais rápido ou consegue encarar um nível acima. Essa pequena conquista diária ajuda a manter o hábito.',
      ] },
      { baslik: 'Sudoku todo dia: quanto tempo basta?', paragraflar: [
        'Não existe um número mágico. Para a maioria das pessoas, uma ou duas grades por dia, algo entre 10 e 20 minutos, já formam uma rotina agradável e fácil de manter. Mais importante do que o tempo é a regularidade e o nível certo de desafio.',
        'Um bom sinal é terminar a partida com a sensação de ter pensado, mas sem estresse. Se o sudoku virou obrigação ou causa irritação, diminua o nível; se ficou fácil demais e você resolve no automático, suba um degrau.',
      ] },
      { baslik: 'Sudoku para idosos: um exercício diário e ajustável', paragraflar: [
        'Para quem tem mais idade, o sudoku tem duas vantagens práticas: dá para jogar todo dia, em poucos minutos, e a dificuldade se ajusta do nível fácil ao extremo. Assim o desafio continua estimulante sem virar frustração.',
        'Quem prefere papel pode [baixar sudokus para imprimir](yazdir) em PDF, inclusive grades 9×9 com letra grande, todas com gabarito. É uma ótima opção para quem cansa a vista na tela.',
      ] },
      { baslik: 'Como aproveitar mais os benefícios do sudoku', numarali: true, liste: [
        'Jogue um pouco todo dia. Alguns minutos diários valem mais do que uma maratona de vez em quando.',
        'Crie uma rotina com o [sudoku diário](gunluk): uma grade nova por dia, a mesma para todos, com ranking.',
        'Aumente a dificuldade aos poucos. Quando o [nível fácil](seviye:kolay) ficar automático, passe para o [médio](seviye:orta).',
        'Não chute. O benefício está justamente no raciocínio; se travar, a dica explica qual técnica usar.',
        'Varie: alterne níveis, experimente o papel e aprenda uma técnica nova de vez em quando.',
      ] },
      { baslik: 'Por onde começar', paragraflar: [
        'Se você nunca jogou, leia primeiro [como jogar sudoku](yazi:sudoku-nasil-oynanir): em poucos minutos você entende a regra e resolve a primeira casa. Depois é só escolher um nível e começar, grátis e sem cadastro.',
      ], not: 'O sudoku é um jogo divertido para a mente e não substitui tratamento nem orientação médica. Se você tem preocupações com memória ou atenção, converse com um médico.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'História do sudoku: origem, significado do nome e quem inventou',
    seoBaslik: 'História do sudoku: origem e quem inventou o jogo',
    kisaAd: 'História do sudoku',
    seviye: 'kolay',
    ozet: 'O que significa sudoku e quem inventou o jogo? Da matemática de Euler ao Japão e ao The Times de Londres: a origem do sudoku em poucos minutos.',
    giris: 'A história do sudoku começa bem antes do nome japonês: passa pela matemática do século 18, por uma revista americana e por uma editora de Tóquio. Aqui você descobre o que significa sudoku, quem inventou o jogo e como ele virou um dos quebra-cabeças mais populares do mundo.',
    bolumler: [
      { baslik: 'O que significa sudoku?', paragraflar: [
        'Sudoku é a abreviação da expressão japonesa «Sūji wa dokushin ni kagiru», algo como «os números devem ser únicos» (ao pé da letra, «dokushin» quer dizer solteiro). O nome resume a regra: em cada linha, coluna e quadrado, cada número aparece uma só vez.',
        'Curiosamente, apesar do nome japonês, o jogo como conhecemos hoje nasceu nos Estados Unidos. O Japão deu o nome e a fama; o mundo inteiro veio depois.',
      ] },
      { baslik: 'A origem do sudoku: dos quadrados latinos de Euler', paragraflar: [
        'No século 18, o matemático Leonhard Euler estudou os chamados «quadrados latinos»: grades em que cada símbolo aparece uma única vez em cada linha e em cada coluna. O sudoku é um quadrado latino com uma regra a mais, a dos quadrados 3×3.',
        'Na prática, a diferença é grande. Um quadrado latino 9×9 só exige que as linhas e as colunas não repitam números; o sudoku obriga também cada um dos nove quadrados menores a ter os números de 1 a 9. É essa regra extra que cria as técnicas de varredura e eliminação que tornam o jogo tão interessante.',
        'No fim do século 19, jornais franceses publicaram passatempos numéricos baseados em quadrados mágicos que lembravam o sudoku. Eram parentes próximos, mas ainda não o jogo de hoje.',
      ] },
      { baslik: 'Quem inventou o sudoku? Howard Garns e o «Number Place»', paragraflar: [
        'O sudoku moderno apareceu em 1979, nos Estados Unidos, na revista Dell Pencil Puzzles and Word Games, com o nome «Number Place». O criador costuma ser apontado como Howard Garns, um arquiteto aposentado.',
        'Repare que o nome original não tinha nada de japonês: «Number Place» quer dizer algo como «lugar do número», uma descrição direta do que o jogador faz. Garns morreu em 1989 e não chegou a ver seu quebra-cabeça fazer sucesso no mundo todo.',
      ] },
      { baslik: 'Japão: a Nikoli e o nome sudoku', paragraflar: [
        'Em 1984, a editora japonesa Nikoli publicou o jogo no Japão com o nome «Sūji wa dokushin ni kagiru», que logo foi encurtado para «Sudoku». O fundador da Nikoli, Maki Kaji, ficou conhecido como «o pai do sudoku»; ele morreu em 2021.',
        'Foi a Nikoli que popularizou regras que hoje parecem óbvias: cada sudoku deve ter uma única solução e os números dados no início costumam ficar em posições simétricas.',
      ] },
      { baslik: 'Do Japão para o mundo: Wayne Gould e o The Times', paragraflar: [
        'Em 1997, Wayne Gould, um juiz aposentado neozelandês que morava em Hong Kong, conheceu o sudoku em Tóquio. Ele escreveu um programa de computador capaz de gerar as grades e levou a ideia aos jornais.',
        'Em 12 de novembro de 2004, o The Times, de Londres, começou a publicar sudokus. Outros jornais seguiram rapidamente, e em 2005 o jogo virou uma febre mundial. O primeiro Campeonato Mundial de Sudoku aconteceu em março de 2006, em Lucca, na Itália, e foi vencido pela tcheca Jana Tylová.',
        'Por que o sudoku conquistou tanta gente tão rápido? A regra cabe em uma frase, não depende de idioma nem de matemática, funciona em um pedaço de papel e oferece desafios para todos os níveis, do iniciante ao especialista.',
      ] },
      { baslik: 'Quantos sudokus existem?', paragraflar: [
        'Muitos. Em 2005, Bertram Felgenhauer e Frazer Jarvis calcularam que existem **6.670.903.752.021.072.936.960** grades de sudoku 9×9 válidas. Ou seja: não dá para acabar os sudokus.',
        'Outra pergunta famosa era quantos números, no mínimo, um sudoku precisa ter no início para ter uma única solução. Em 2012, Gary McGuire e sua equipe provaram com a ajuda de computadores que a resposta é **17**: com 16 números dados, nenhum sudoku tem solução única.',
      ] },
      { baslik: 'Linha do tempo e o sudoku hoje', tablo: { basliklar: ['Ano', 'Acontecimento'], satirlar: [
        ['Século 18', 'Euler estuda os quadrados latinos'],
        ['1979', '«Number Place» sai na revista Dell, nos EUA'],
        ['1984', 'A Nikoli publica o jogo no Japão e cria o nome sudoku'],
        ['2004', 'O The Times, de Londres, começa a publicar sudokus'],
        ['2006', 'Primeiro Campeonato Mundial, em Lucca'],
        ['2012', 'Provado que um sudoku precisa de pelo menos 17 números'],
      ] }, paragraflar: [
        'Hoje o sudoku é um dos quebra-cabeças mais jogados no papel, no celular e no computador. No MaviSudoku você pode resolver o [sudoku diário](gunluk), escolher entre oito níveis, do [fácil](seviye:kolay) ao [extremo](seviye:ekstrem), ou [baixar sudokus para imprimir](yazdir).',
        'Se ainda não conhece as regras, comece por [como jogar sudoku](yazi:sudoku-nasil-oynanir). E, para os pequenos, veja o guia de [sudoku infantil](cocuk).',
      ] },
    ],
  },
};
