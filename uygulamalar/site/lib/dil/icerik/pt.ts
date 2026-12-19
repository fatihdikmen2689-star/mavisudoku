/** Portekizce içerik paketi (Brezilya Portekizcesi) */
import type { Icerik } from './tip.ts';
import { PT_YAZILAR } from './pt-yazilar.ts';
import { PT_YASAL } from './pt-yasal.ts';

export const PT_ICERIK: Icerik = {
  site: {
    baslik: 'Sudoku online grátis: jogar sudoku · MaviSudoku',
    aciklama: 'Jogue sudoku online grátis: um sudoku diário novo todo dia, 8 níveis do fácil ao extremo, dicas explicadas e anotações. Sem cadastro, no celular ou no computador.',
    anahtar: ['sudoku', 'sudoku online', 'sudoku grátis', 'sudoku online grátis', 'jogar sudoku', 'jogo de sudoku', 'sudoku fácil', 'sudoku médio', 'sudoku difícil', 'sudoku especialista', 'sudoku muito difícil', 'sudoku diário', 'sudoku do dia', 'sudoku para imprimir', 'sudoku pdf', 'sudoku infantil', 'sudoku 4x4', 'sudoku 6x6', 'regras do sudoku', 'como jogar sudoku', 'como resolver sudoku', 'técnicas de sudoku', 'dicas de sudoku'],
    sonGuncelleme: '18 de dezembro de 2026',
  },

  ana: {
    baslik: 'Sudoku online grátis: jogar sudoku · MaviSudoku',
    aciklama: 'Jogue sudoku online grátis: 8 níveis do fácil ao extremo, um sudoku diário novo, dicas explicadas e anotações. Sem cadastro e sem download.',
    h1: 'Sudoku online grátis',
    alt: 'Jogue sudoku sem cadastro: do fácil ao extremo, com um sudoku novo todo dia.',
    gunlukEtiket: 'Sudoku diário',
    gunlukOyna: 'Jogar o sudoku de hoje',
    bento: {
      etiket: 'Mais sudoku', herkesAyni: 'o mesmo sudoku para todos', yeniOnce: 'Novo em ', yeniSonra: '', hemenCoz: 'Resolver agora',
      cocukUst: '4×4 e 6×6', cocukBas: 'Sudoku infantil', cocukM: 'Grades pequenas para aprender brincando, sem anúncios.', cocukDugme: 'Começar',
      zorUst: 'Para experts', zorBas: 'Sudoku difícil', zorM: 'Especialista, Mestre e Extremo: sudokus que pedem técnicas avançadas.', zorBag: 'Experimente ›',
      siraUst: 'Ranking',
      ogrenUst: 'Aprenda', ogrenBas: 'Técnicas de sudoku', ornekBas: 'Candidato único', ornekM: 'Se falta só um número em um quadrado, aquela casa está resolvida.', tumYontemler: 'Todas as técnicas ›',
      yazdirUst: 'Imprimir', yazdirBas: 'Sudoku em PDF', yazdirM: 'Com respostas, prontos para imprimir. Para crianças, 4×4 e 6×6.', yazdirDugme: 'Criar PDF',
    },
    nasilUst: 'Para quem está começando',
    nasilBaslik: 'Como jogar sudoku',
    nasilMetin: 'Só existe uma regra: na grade 9×9, cada linha, cada coluna e cada quadrado 3×3 contém os números de 1 a 9 uma única vez. Sem contas e sem chutes, só lógica.',
    kurallar: [
      { b: 'Cada linha', m: 'Os números de 1 a 9 aparecem uma vez em cada linha horizontal.' },
      { b: 'Cada coluna', m: 'Nenhum número pode se repetir em uma coluna vertical.' },
      { b: 'Cada quadrado 3×3', m: 'Cada um dos nove quadrados de borda grossa tem de 1 a 9 uma vez.' },
    ],
    kurallarBag: 'Regras do sudoku',
    ornekBag: 'Um exemplo resolvido passo a passo',
    siraBaslik: 'Os melhores de hoje',
    siraMetin: 'Jogadores que resolveram o sudoku de hoje com mais pontos. A pontuação depende do nível, do seu tempo e de quantos erros e dicas você usou.',
    senDe: 'Resolva você também',
    nedirBaslik: 'O que é sudoku?',
    nedir: [
      'Sudoku é um quebra-cabeça de lógica em que você coloca números em uma grade 9×9 seguindo uma regra simples. O nome é japonês e quer dizer mais ou menos «cada número, uma só vez».',
      'Cada sudoku do MaviSudoku é gerado pelo nosso próprio motor, tem uma única solução e pode ser resolvido sem chutar. Enquanto joga, você pode anotar candidatos, pedir uma dica que explica qual técnica usar e, se preferir papel, [baixar sudoku para imprimir](yazdir). Para os pequenos há o [sudoku 4×4](seviye:mini4) e o [sudoku 6×6](seviye:mini6).',
    ],
    yazilar: [
      { hedef: 'yazi:sudoku-nasil-oynanir', b: 'Como jogar sudoku', m: 'As regras e um exemplo passo a passo' },
      { hedef: 'ogren', b: 'Técnicas de sudoku', m: 'Candidato único, único oculto, X-Wing' },
      { hedef: 'yazi:sudoku-ipuclari', b: 'Dicas de sudoku', m: '10 dicas para resolver mais rápido' },
      { hedef: 'cocuk', b: 'Sudoku infantil', m: 'Qual grade escolher para cada idade' },
    ],
    tumYazilar: 'Todas as técnicas',
    sss: [
      { s: 'O que é sudoku?', c: 'Sudoku é um quebra-cabeça de lógica: você coloca os números de 1 a 9 em uma grade 9×9 de modo que cada linha, cada coluna e cada quadrado 3×3 tenha cada número uma única vez. Não precisa fazer contas; os números são só símbolos. O nome é japonês.' },
      { s: 'O MaviSudoku é grátis?', c: 'Sim. Todos os sudokus, os oito níveis, o sudoku diário e os PDFs para imprimir são grátis. Você pode jogar sem conta; seu progresso e seus melhores tempos ficam salvos neste aparelho.' },
      { s: 'Como se joga sudoku?', c: 'Na grade 9×9, cada linha, cada coluna e cada quadrado 3×3 precisa ter os números de 1 a 9 uma única vez. A partir dos números já dados, você preenche as casas vazias com lógica; nunca é preciso chutar.' },
      { s: 'Como resolver um sudoku?', c: 'Primeiro procure, em linhas, colunas e quadrados, o único lugar possível para um número. Quando isso não bastar, anote os candidatos de cada casa e vá eliminando. Os sudokus mais difíceis usam técnicas como apontamento, par nu e X-Wing; nenhuma exige chute.' },
      { s: 'Quais níveis existem?', c: 'Para crianças e iniciantes há o Mini 4×4 e o Mini 6×6, seguidos de Fácil, Médio, Difícil, Especialista, Mestre e Extremo: oito níveis no total. Cada sudoku tem uma única solução.' },
      { s: 'O que é o sudoku diário?', c: 'Todo dia, todo mundo resolve o mesmo sudoku. Ele muda à meia-noite (horário de Brasília): é mais fácil no começo da semana e mais difícil no fim de semana. Quanto mais dias seguidos você resolve, maior fica a sua sequência.' },
      { s: 'Dá para jogar sudoku no celular?', c: 'Sim. O MaviSudoku funciona no navegador do celular, do tablet e do computador, sem app para baixar. Digite os números com o teclado abaixo da grade ou, no computador, com o teclado. Se você deixar um sudoku pela metade, ele continua de onde parou.' },
      { s: 'Sudoku faz bem para o cérebro?', c: 'O sudoku pede concentração, raciocínio passo a passo e paciência, por isso muita gente resolve um por dia como exercício mental. Ainda assim é um jogo e não substitui nenhuma orientação ou tratamento médico.' },
      { s: 'Posso imprimir os sudokus?', c: 'Sim. Você pode baixar grátis PDFs de sudoku 9×9 nos níveis fácil, médio, difícil, especialista e mestre e, para crianças, sudokus 4×4, 6×6 e 9×9 com letra grande, todos com gabarito.' },
      { s: 'Preciso me cadastrar?', c: 'Não. Você pode jogar todos os níveis sem conta. Para aparecer no ranking você recebe um apelido aleatório; não pedimos seu nome nem seu e-mail.' },
    ],
    sonBaslik: 'Mais um sudoku?',
    sonDugme: 'Sudoku diário',
    sonBag: 'Jogar um sudoku médio',
  },

  seviye: {
    mini4: {
      baslik: 'Sudoku 4x4 infantil: mini sudoku online grátis',
      aciklama: 'Sudoku 4x4 para crianças e para quem joga pela primeira vez: só os números de 1 a 4 e partidas de poucos minutos. Grátis, sem cadastro e sem anúncios.',
      h1: 'Sudoku 4×4 (mini sudoku infantil)',
      paragraflar: [
        'O sudoku 4×4 é o melhor começo para crianças que vão experimentar o sudoku pela primeira vez. A grade usa só os números 1, 2, 3 e 4; cada linha, cada coluna e cada quadrado 2×2 tem cada um deles uma vez. Uma partida costuma durar poucos minutos.',
        'Crianças da educação infantil e do primeiro ano aprendem a regra já na primeira grade. Quando o 4×4 ficar fácil, elas podem passar para o [sudoku 6×6](seviye:mini6). Nos níveis mini não há pressa: a criança pode pensar no seu ritmo.',
      ],
      baglantilar: [['Sudoku infantil', 'cocuk', 'Guia por idade'], ['Como jogar sudoku', 'yazi:sudoku-nasil-oynanir', 'Passo a passo'], ['Sudoku 4×4 para imprimir', 'yazdir', 'Com gabarito']],
      ek: [
        { baslik: 'Para quem é o sudoku 4×4?', paragraflar: ['É ideal para crianças de 5 a 7 anos. Como a grade é pequena, a criança vê o jogo todo de uma vez e entende a regra na hora.', 'Também é o jeito mais rápido de explicar o sudoku para um adulto que nunca jogou.'] },
        { baslik: 'Sudoku 4×4 passo a passo com seu filho', numarali: true, liste: ['Digam juntos a regra: em cada linha, cada coluna e cada quadrado pequeno, 1, 2, 3 e 4 aparecem uma só vez.', 'Procurem uma linha que já tenha três números. Contem qual falta e escrevam.', 'Façam o mesmo com colunas e quadrados. Muitos sudokus 4×4 terminam só assim.', 'Se travarem, escolham um número e perguntem: «Este número já está nesta linha?»'] },
        { baslik: 'Perguntas frequentes sobre o sudoku 4×4', liste: ['Para que idade é? Normalmente de 5 a 7 anos, mas qualquer criança que reconheça os números pode tentar.', 'E se errar? Nos níveis mini há 5 erros e 5 dicas, então as crianças tentam e aprendem sem pressão.', 'E depois? Quando seu filho resolver o 4×4 com facilidade, passem para o sudoku 6×6.'] },
      ],
    },
    mini6: {
      baslik: 'Sudoku 6x6 infantil: jogar online grátis',
      aciklama: 'Sudoku 6x6 com os números de 1 a 6 e quadrados 2×3: o passo seguinte ao 4×4 para crianças. Jogue online grátis, sem cadastro e sem anúncios.',
      h1: 'Sudoku 6×6 infantil',
      paragraflar: [
        'O sudoku 6×6 usa os números de 1 a 6 e seus quadrados são 2×3. É o próximo passo para crianças que já resolvem o 4×4 sem dificuldade, ideal para o segundo e o terceiro ano.',
        'As regras são as mesmas do sudoku 9×9, por isso é o jeito mais fácil de aprender a varrer linhas e colunas antes de passar para o [sudoku fácil](seviye:kolay).',
      ],
      baglantilar: [['Sudoku infantil', 'cocuk', 'Guia por idade'], ['Candidato único', 'yazi:tek-aday', 'Passo a passo'], ['Sudoku 6×6 para imprimir', 'yazdir', 'Com gabarito']],
      ek: [
        { baslik: 'Para quem é o sudoku 6×6?', paragraflar: ['Para crianças de uns 7 a 9 anos que já dominam o 4×4. Cada quadrado tem duas linhas e três colunas; essa pequena diferença ajuda a pensar separadamente em linhas, colunas e quadrados.'] },
        { baslik: 'Como resolver um sudoku 6×6', numarali: true, liste: ['Procure linhas, colunas ou quadrados com cinco números e escreva o que falta.', 'Escolha um número, por exemplo o 1, e veja onde ele já está. Se em um quadrado sobrar só um lugar possível para o 1, coloque-o ali.', 'Repita com cada número de 2 a 6.', 'Depois de cada número novo, olhe de novo a linha, a coluna e o quadrado dele: outra casa pode ter ficado fácil.'] },
      ],
    },
    kolay: {
      baslik: 'Sudoku fácil online grátis para iniciantes',
      aciklama: 'Sudokus fáceis para iniciantes: grades novas todo dia, dicas explicadas e anotações. Jogue online grátis, sem cadastro.',
      h1: 'Sudoku fácil',
      paragraflar: [
        'Os sudokus fáceis são feitos para iniciantes: começam com muitos números e cada passo se encontra varrendo linhas e colunas ou com o candidato único. Dá para resolver sem anotações em poucos minutos.',
        'Se você está aprendendo, leia primeiro [como jogar sudoku](yazi:sudoku-nasil-oynanir). Quando o fácil ficar natural, passe para o [sudoku médio](seviye:orta), onde entram os únicos ocultos.',
      ],
      baglantilar: [['Como jogar sudoku', 'yazi:sudoku-nasil-oynanir', 'Passo a passo'], ['Candidato único', 'yazi:tek-aday', 'Passo a passo'], ['Sudoku fácil para imprimir', 'yazdir', 'Com gabarito']],
      ek: [
        { baslik: 'Para quem é o sudoku fácil?', paragraflar: ['Para quem experimenta uma grade 9×9 pela primeira vez, para quem volta ao sudoku depois de muito tempo e para quem quer uma pausa curta. Crianças que já resolvem o mini 4×4 e 6×6 também podem passar para o fácil.', 'Neste nível nunca é preciso chutar. Cada sudoku tem uma única solução e cada número se encontra com lógica.'] },
        { baslik: 'Como resolver um sudoku fácil passo a passo', numarali: true, liste: ['Comece pela linha, coluna ou quadrado mais cheio: com poucas casas vazias, a resposta aparece antes.', 'Escolha um número, por exemplo o 1, e varra a grade. Veja em quais linhas e colunas ele já está; se em um quadrado sobrar uma única casa possível, coloque-o ali.', 'Repita a varredura com cada número de 2 a 9. A maioria dos sudokus fáceis termina só com isso.', 'Se travar, foque em uma casa vazia: quais números há na linha, na coluna e no quadrado dela? Se sobrar só um, essa é a resposta.', 'Cada número novo abre caminho para outros: olhe de novo a linha, a coluna e o quadrado dele.'] },
        { baslik: 'Tempo, erros e pontos', paragraflar: ['No MaviSudoku o tempo-alvo de um sudoku fácil é de 6 minutos. Se terminar antes, você ganha mais pontos; mas não precisa correr, porque cada erro e cada dica custam um pouco. No fácil você tem 3 erros e 3 dicas.', 'Quando você terminar os fáceis em menos de 6 minutos e sem erros, é hora de subir para o médio.'] },
      ],
    },
    orta: {
      baslik: 'Sudoku médio online grátis',
      aciklama: 'Sudoku de dificuldade média: você vai precisar de únicos ocultos e de algumas anotações. Jogue online grátis e compare seu tempo no ranking.',
      h1: 'Sudoku médio',
      paragraflar: [
        'Os sudokus médios dão menos números no começo e olhar uma única casa já não basta: o passo-chave muitas vezes é um único oculto, um número que só cabe em um lugar de um quadrado, uma linha ou uma coluna.',
        'Use as anotações para marcar candidatos quando estiver em dúvida entre dois números. Se este nível parecer fácil, experimente o [sudoku difícil](seviye:zor).',
      ],
      baglantilar: [['Único oculto', 'yazi:gizli-tekli', 'Passo a passo'], ['Dicas de sudoku', 'yazi:sudoku-ipuclari', '10 dicas'], ['Sudoku médio para imprimir', 'yazdir', 'Com gabarito']],
      ek: [
        { baslik: 'Como avançar em um sudoku médio', numarali: true, liste: ['Passe pelos números de 1 a 9 quadrado por quadrado: onde cada um pode ir?', 'Quando um número tiver um único lugar possível em um quadrado, uma linha ou uma coluna, escreva-o mesmo que aquela casa tenha outros candidatos.', 'Anote os candidatos das casas com duas ou três opções e atualize depois de cada número novo.'] },
      ],
    },
    zor: {
      baslik: 'Sudoku difícil online grátis',
      aciklama: 'Sudokus difíceis que pedem apontamento e par nu. Jogue online grátis e entre no ranking dos mais rápidos.',
      h1: 'Sudoku difícil',
      paragraflar: [
        'Um sudoku difícil não se resolve só colocando números: às vezes é preciso eliminar candidatos. As duas técnicas mais úteis neste nível são o apontamento e o par nu.',
        'Mantenha as anotações em dia; um único candidato esquecido pode levar você pelo caminho errado. Se travar, a dica mostra primeiro onde olhar e depois o porquê.',
      ],
      baglantilar: [['Apontamento', 'yazi:isaretleme', 'Passo a passo'], ['Par nu', 'yazi:ciplak-cift', 'Passo a passo'], ['Sudoku difícil para imprimir', 'yazdir', 'Com gabarito']],
      ek: [
        { baslik: 'Quando passar para o difícil?', paragraflar: ['Quando você resolver os médios sem dicas e estiver à vontade com as anotações. No MaviSudoku um sudoku difícil vale cerca de 1,5 vez os pontos de um fácil.'] },
      ],
    },
    uzman: {
      baslik: 'Sudoku especialista online grátis',
      aciklama: 'Sudoku nível especialista: pares e trios ocultos para jogadores experientes. Grades online grátis, cada uma com uma única solução.',
      h1: 'Sudoku especialista',
      paragraflar: [
        'O nível especialista é para quem já domina o par nu e o apontamento. Aqui entram os pares e trios ocultos, e anotações organizadas viram essenciais.',
        'Cada sudoku tem uma única solução e se resolve sem chutar, mesmo que às vezes o próximo passo seja difícil de achar.',
      ],
      baglantilar: [['Par nu', 'yazi:ciplak-cift', 'Passo a passo'], ['Técnicas de sudoku', 'ogren', 'Todas as técnicas'], ['Sudoku especialista para imprimir', 'yazdir', 'Com gabarito']],
    },
    usta: {
      baslik: 'Sudoku mestre: sudoku muito difícil online',
      aciklama: 'Sudokus muito difíceis do nível mestre: pedem X-Wing, XY-Wing e Swordfish. Online grátis, cada sudoku com uma única solução.',
      h1: 'Sudoku mestre (muito difícil)',
      paragraflar: [
        'O nível mestre reúne sudokus muito difíceis em que as técnicas básicas não bastam. Você vai precisar de padrões como o X-Wing, o XY-Wing ou o Swordfish para eliminar candidatos.',
        'Vá com calma: anote todos os candidatos e procure os padrões um número de cada vez.',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Passo a passo'], ['Técnicas de sudoku', 'ogren', 'Todas as técnicas'], ['Sudoku mestre para imprimir', 'yazdir', 'Com gabarito']],
    },
    ekstrem: {
      baslik: 'Sudoku extremo: os sudokus mais difíceis',
      aciklama: 'Sudoku extremo: as grades mais difíceis, onde as técnicas de sempre não bastam. Teste-se e acompanhe seu recorde no ranking. Online grátis.',
      h1: 'Sudoku extremo',
      paragraflar: [
        'Os sudokus extremos são os mais difíceis do MaviSudoku. Muitas vezes pedem longas cadeias de raciocínio e várias técnicas avançadas combinadas.',
        'Mesmo assim têm uma única solução e não exigem chute, mas cada passo pode levar vários minutos. Se parecerem demais, volte ao [nível mestre](seviye:usta).',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Passo a passo'], ['Dicas de sudoku', 'yazi:sudoku-ipuclari', '10 dicas'], ['Técnicas de sudoku', 'ogren', 'Todas as técnicas']],
    },
  },
  seviyeOrtak: {
    nasil: (ad) => `Como resolver um sudoku nível ${ad}`,
    rehberler: (ad) => `Guias para o nível ${ad}`,
    kurallar: 'Regras do sudoku',
    gunluk: 'Sudoku diário',
  },

  gunluk: {
    baslik: 'Sudoku diário: um sudoku grátis novo todo dia',
    aciklama: 'Sudoku diário grátis: todo mundo resolve o mesmo sudoku do dia e à meia-noite chega um novo. Jogue online sem cadastro e aumente sua sequência.',
    h1: 'Sudoku diário',
    yeniBulmacaya: 'Novo sudoku em',
    siraBaslik: 'Ranking de hoje',
    seriMetin: 'A cada dia que você resolve o sudoku diário, sua sequência cresce. Se pular um dia, ela começa de novo.',
    nedirBaslik: 'O que é o sudoku diário?',
    nedir: ['É um único sudoku que todo mundo resolve naquele dia. Ele muda toda meia-noite (horário de Brasília). Tem uma única solução e se resolve só com lógica, sem chute.'],
    gunlerBaslik: 'Qual a dificuldade de cada dia?',
    gunlerMetin: 'Começa mais fácil no início da semana e fica mais difícil perto do fim de semana:',
    gunler: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
    seriUst: 'Sua sequência', siraUst: 'Ranking', bugun: 'Hoje', nasilDugme: 'Como jogar sudoku',
    son: 'Se o sudoku de hoje parecer fácil ou difícil demais, abra um novo no nível que preferir: [fácil](seviye:kolay), [médio](seviye:orta), [difícil](seviye:zor) ou [especialista](seviye:uzman).',
  },

  kurallar: {
    baslik: 'Regras do sudoku: como jogar sudoku',
    aciklama: 'Regras do sudoku: cada linha, coluna e quadrado 3×3 tem os números de 1 a 9 uma vez. Regras do sudoku 4×4 e 6×6, dicas e erros explicados.',
    h1: 'Regras do sudoku',
    ozet: 'Só existe uma regra: cada linha, cada coluna e cada quadrado de borda grossa contém cada número uma única vez.',
    sekiller: ['Linha: de 1 a 9 uma vez', 'Coluna: de 1 a 9 uma vez', 'Quadrado: de 1 a 9 uma vez'],
    bolumler: [
      { baslik: 'Sudoku 9×9', paragraflar: ['A grade tem 9 linhas, 9 colunas e 9 quadrados 3×3. Cada um deles contém os números de 1 a 9 uma única vez. Abaixo há uma grade resolvida com uma linha, uma coluna e um quadrado destacados.'] },
      { baslik: 'Sem chutes', paragraflar: ['Um bom sudoku tem uma única solução e se chega a ela só com lógica. Cada sudoku do MaviSudoku é gerado assim: você nunca vai precisar tentar ao acaso e voltar atrás. Também não precisa de contas; os números são só nove símbolos diferentes.'] },
      { baslik: 'Mini sudoku (4×4 e 6×6)', paragraflar: ['A regra é a mesma, só muda a quantidade de números. O [sudoku 4×4](seviye:mini4) usa de 1 a 4 e quadrados 2×2; o [sudoku 6×6](seviye:mini6) usa de 1 a 6 e quadrados 2×3. São perfeitos para crianças e iniciantes, e você também pode [baixá-los para imprimir](yazdir).'] },
      { baslik: 'Como funciona no MaviSudoku', liste: [
        '**Erros e dicas:** cada sudoku dá 3 erros e 3 dicas; os mini 4×4 e 6×6 dão 5 de cada. Se acabarem, você pode ver um anúncio curto para ganhar mais 1.',
        '**Pontos:** dependem do nível e do seu tempo. Se terminar antes do tempo-alvo, ganha mais; cada erro e cada dica custam um pouco. Um sudoku difícil vale cerca de 1,5 vez os pontos de um fácil.',
        '**Dica:** não entrega a resposta de cara; primeiro diz qual linha, coluna ou quadrado olhar, depois por que aquele número vai ali.',
        '**Anotações:** você pode escrever vários candidatos em uma casa. Quando coloca o número certo, as anotações desse número na linha, coluna e quadrado somem sozinhas.',
        '**Salvamento:** um sudoku não terminado fica salvo neste aparelho e continua de onde você parou.',
      ] },
      { paragraflar: ['Para aprender a resolvê-los, dê uma olhada nas [técnicas de sudoku](ogren).'] },
    ],
    dugme: 'Começar com um sudoku fácil',
  },

  ogren: {
    kisaAd: 'Técnicas de sudoku',
    baslik: 'Técnicas de sudoku: como resolver um sudoku',
    aciklama: 'Como resolver sudoku passo a passo: candidato único, único oculto, apontamento, par nu e X-Wing, com grades de exemplo.',
    h1: 'Como resolver um sudoku?',
    ozet: 'Do Fácil ao Mestre, uma técnica a cada passo. Leia na ordem e você vai aprender cada método bem quando o seu nível precisar.',
    teknikler: 'Técnicas',
    rehberBaslik: 'Guias.',
    kurallarKart: { b: 'Regras do sudoku', m: 'A regra, um exemplo e os erros mais comuns.' },
    deneBaslik: 'Agora experimente.', deneMetin: 'Coloque em prática o que você leu com um sudoku fácil.', deneDugme: 'Jogar um sudoku fácil',
  },

  yazilar: PT_YAZILAR,
  yaziOrtak: {
    rehber: 'Guia',
    teknik: (s) => `Técnica do nível ${s}`,
    simdiDene: 'Experimente agora.',
    simdiMetin: (s) => `Resolva um sudoku nível ${s}; se travar, a dica vai mostrar esta técnica.`,
    oyna: (s) => `Jogar nível ${s}`,
    siradakiYazi: 'Próximo artigo',
    siradakiTeknik: 'Próxima técnica',
  },

  yazdir: {
    baslik: 'Sudoku para imprimir grátis: sudoku em PDF com respostas',
    aciklama: 'Baixe grátis sudoku para imprimir em PDF: fácil, médio, difícil, especialista e mestre, além de sudoku 4×4 e 6×6 infantil. Com gabarito e grades novas todo dia.',
    h1: 'Sudoku para imprimir em PDF.',
    ozet: 'Baixe e imprima sudoku em PDF. Grátis e sem cadastro. Cada sudoku tem uma única solução e as respostas ficam no fim de cada PDF.',
    cocukUst: 'Para crianças',
    cocukBaslik: '4×4, 6×6 e 9×9 com letra grande',
    cocukMetin: 'Com espaço para nome e data, do mais fácil ao mais difícil, e o Kübi para colorir.',
    seviyeUst: '9×9 · todas as idades',
    seviyeBaslik: 'Do Fácil ao Mestre',
    seviyeMetin: '4 sudokus por página e espaço para anotar o tempo.',
    bugun: 'Dos PDFs de hoje',
    kolay: '9×9 Fácil',
    kagit: 'Fácil · Página 1', yenilenir: 'Novos todo dia',
    bolumler: [
      { baslik: 'Um livro de sudoku grátis em PDF', paragraflar: ['Os sudokus mudam todo dia e com o botão «Outros sudokus» você pode baixar quantos conjuntos diferentes quiser. Leve para a viagem, para a sala de espera ou para a aula sem comprar uma revista de sudoku. Se travar no papel, dê uma olhada nas [técnicas de sudoku](ogren).'] },
      { baslik: 'Para pais e professores', liste: [
        'No primeiro sudoku, digam juntos a regra: «em cada linha, cada coluna e cada quadrado grosso, cada número uma vez».',
        'Quando a criança travar, perguntar qual número falta ensina mais do que dar a resposta.',
        'Lápis e borracha tiram o medo de errar.',
        'Quando o 4×4 ficar fácil, passem para o 6×6 e depois para o 9×9 com casas grandes. Na tela também há o [Mini 4×4](seviye:mini4) e o [Mini 6×6](seviye:mini6).',
      ] },
    ],
  },

  cocuk: {
    baslik: 'Sudoku infantil: 4×4, 6×6 e para imprimir',
    aciklama: 'Sudoku infantil por idade: comece pelo 4×4, passe para o 6×6 e depois para o 9×9 fácil. Jogue online grátis sem anúncios ou imprima atividades com gabarito.',
    yazi: PT_YAZILAR['cocuklar-icin-sudoku'],
    oynaBaslik: 'Jogar agora',
    oynaMetin: 'Os níveis infantis não têm anúncios e o tempo não pesa no resultado.',
  },

  ...PT_YASAL,
  yasal: { sonGuncelleme: 'Última atualização', icindekiler: 'Índice', diger: 'Outras páginas' },
  bulmaca: { baslik: (no) => `Sudoku nº ${no}`, aciklama: 'Sudoku online grátis com uma única solução.', ekstrem: 'Tem uma única solução, mas em algum momento as técnicas conhecidas não bastam: você vai precisar montar cadeias de candidatos.' },
  bulunamadi: { h1: 'Esta casa está vazia.', metin: 'Não encontramos a página que você procura. Talvez tenha mudado de lugar ou nunca tenha existido.', ana: 'Início', gunluk: 'Sudoku diário' },
};
