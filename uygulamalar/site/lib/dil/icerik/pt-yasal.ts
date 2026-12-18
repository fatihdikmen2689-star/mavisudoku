/** Portekizce (Brezilya) gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların LGPD'ye (Lei 13.709/2018) göre anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `endereço: ${V.adres} (Turquia)` : ''].filter(Boolean).join(', ');

export const PT_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Política de privacidade',
    aciklama: 'Quais dados pessoais o MaviSudoku trata, por quê e com qual base legal, com quem compartilha, por quanto tempo guarda e como exercer seus direitos.',
    h1: 'Política de privacidade',
    ozet: 'Esta página explica quais dados tratamos quando você usa o MaviSudoku, por quê e como, de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018) e, para quem está na Europa, com o RGPD.',
    bolumler: [
      { id: 'resumo', baslik: 'Em resumo', liste: [
        'Você pode jogar sem cadastro. Não pedimos seu nome, telefone nem data de nascimento. Se você se cadastrar com e-mail, guardamos só **seu endereço de e-mail** e uma impressão irreversível da sua senha; não enviamos publicidade nem newsletter.',
        'Com o primeiro sudoku você recebe um **apelido** aleatório e um identificador de jogador salvo no seu navegador; eles servem para o ranking e as salas de jogo.',
        'Se você escolher «Continuar com o Google», recebemos do Google só o número de identificação fixo da sua conta. **Não recebemos seu e-mail nem seu nome.**',
        'Estatísticas como visualizações de página ficam no nosso sistema só como totais diários. Também usamos o Google Analytics; os cookies dele só são gravados se você escolher «Aceitar todos».',
        'Não vendemos seus dados. Você pode excluir sua conta a qualquer momento na página do seu perfil.',
      ] },
      { id: 'controlador', baslik: 'Controlador', paragraflar: [`Controlador dos dados: **${sorumlu}**. Para qualquer dúvida sobre seus dados, escreva para: **${V.kvkkEposta}**.`] },
      { id: 'dados', baslik: 'Dados que tratamos', tablo: { basliklar: ['Dados', 'Quando'], satirlar: [
        ['**Dados de jogador:** identificador aleatório, apelido, impressão da sua chave de sessão (não a chave em si), data de criação e última visita', 'Quando você termina o primeiro sudoku, entra em uma sala ou escolhe um apelido'],
        ['**E-mail e impressão da senha** (nunca a senha em si; ela é transformada com scrypt e um sal), e a impressão de um link de uso único válido por 1 hora se você pedir para redefini-la', 'Só se você se cadastrar com e-mail e senha ou pedir uma redefinição'],
        ['**Número de identificação do Google** (só o chamado «sub», fixo para a sua conta)', 'Só se você escolher «Continuar com o Google»'],
        ['**Resultados:** número do sudoku, nível, tempo, erros, dicas, pontos e data', 'Quando você termina um sudoku'],
        ['**Salas de jogo com amigos:** código da sala, participação, casas preenchidas, tempo final, mensagens do chat e reações com emoji', 'Quando você entra em uma sala ou escreve nela'],
        ['**Dados técnicos:** endereço IP, navegador, horário e endereço da solicitação', 'A cada solicitação, nos registros do servidor do provedor de hospedagem, para evitar abusos'],
      ] }, paragraflar: ['As contagens de páginas vistas, partidas iniciadas e PDFs baixados ficam só como totais diários, sem ligação com ninguém; não são dados pessoais.'] },
      { id: 'finalidades', baslik: 'Finalidades e bases legais', tablo: { basliklar: ['Finalidade', 'Base legal (art. 7º da LGPD)'], satirlar: [
        ['Oferecer o jogo, salvar resultados, calcular pontos e rankings, manter as salas, continuar como o mesmo jogador em vários aparelhos, entrar na conta e enviar o e-mail de redefinição de senha', 'Execução do serviço que você pede (art. 7º, V)'],
        ['Evitar trapaças e abusos, mudar apelidos inadequados e proteger a segurança do site', 'Legítimo interesse (art. 7º, IX)'],
        ['Cumprir obrigações legais (por exemplo, pedidos de autoridades)', 'Cumprimento de obrigação legal (art. 7º, II)'],
        ['Publicidade personalizada e estatísticas com cookies', 'Consentimento (art. 7º, I): só se você escolher «Aceitar todos» no aviso de cookies'],
      ] } },
      { id: 'aparelho', baslik: 'Dados salvos no seu aparelho', paragraflar: ['Seus sudokus em andamento, melhores tempos e sua sequência ficam no armazenamento local do navegador (localStorage) e não são enviados para nós; só o resultado dos sudokus que você termina é enviado. Os cookies que usamos estão descritos na [política de cookies](cerezler).'] },
      { id: 'compartilhamento', baslik: 'Com quem compartilhamos dados', liste: [
        '**Hospedagem e banco de dados:** o site roda na Railway e os dados ficam em um banco PostgreSQL fornecido pela Vercel. Os servidores podem ficar fora do Brasil; os dados são transferidos só na medida necessária para prestar o serviço e com as garantias exigidas pela LGPD e pelo RGPD (como cláusulas contratuais padrão).',
        '**Serviço de envio de e-mails (Resend ou Hostinger):** só para enviar o e-mail de redefinição de senha.',
        '**Google:** para entrar na conta se você escolher «Continuar com o Google»; para os serviços de publicidade do Google quando há anúncios (personalizados só com seu consentimento); e para as estatísticas do Google Analytics (cookies só com seu consentimento).',
        '**Autoridades públicas:** só quando a lei exige.',
      ], paragraflar: ['Não vendemos nem alugamos seus dados a terceiros para fins comerciais.'] },
      { id: 'publico', baslik: 'Informações visíveis para todos', paragraflar: ['Nos rankings e nas salas aparecem só seu **apelido**, seus pontos e seu tempo; o que você escreve no chat de uma sala é visto pelos jogadores dessa sala. Links, telefones, e-mails e perfis de redes sociais são bloqueados no chat. Recomendamos não usar seu nome verdadeiro como apelido.'] },
      { id: 'criancas', baslik: 'Crianças e adolescentes', paragraflar: ['Os níveis Mini 4×4 e 6×6 e as páginas para imprimir são feitos para crianças e não mostram anúncios. Não pedimos idade, nome nem contato para jogar; o cadastro com e-mail é opcional e recomendamos que crianças e adolescentes só o façam com o conhecimento e o consentimento de um dos pais ou responsável, como prevê o art. 14 da LGPD.'] },
      { id: 'retencao', baslik: 'Prazo de guarda e exclusão', liste: [
        'Os dados de jogador e os resultados ficam guardados até você excluir a conta ou até verificarmos que ela não foi usada por 2 anos.',
        'Com **«Excluir minha conta»** na página do perfil, seu apelido, e-mail, impressão da senha, vínculo com o Google e todos os seus resultados são apagados definitivamente.',
        'As salas de jogo são apagadas automaticamente depois de 7 dias, junto com as mensagens.',
        'Os registros do servidor ficam guardados pelo prazo do provedor de hospedagem (normalmente algumas semanas).',
      ] },
      { id: 'seguranca', baslik: 'Segurança', paragraflar: ['As conexões são criptografadas (HTTPS). Guardamos só uma impressão da sua chave de sessão. O acesso ao banco de dados é limitado a pessoas autorizadas.'] },
      { id: 'direitos', baslik: 'Seus direitos', paragraflar: [
        'Pelo art. 18 da LGPD, você pode pedir a confirmação do tratamento, o acesso, a correção, a anonimização, o bloqueio ou a eliminação de dados, a portabilidade, a informação sobre com quem compartilhamos e a revogação do consentimento. Revogar o consentimento não afeta o que foi tratado antes.',
        `Escreva para **${V.kvkkEposta}**; seu apelido basta para identificar você. Respondemos sem custo em até 15 dias. Se não ficar satisfeito, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD) ou, se estiver na Europa, à autoridade de proteção de dados do seu país.`,
      ] },
      { id: 'alteracoes', baslik: 'Alterações', paragraflar: ['Quando atualizamos este texto, mudamos a data de «Última atualização». Mudanças importantes serão avisadas no site.'] },
    ],
  },
  cerezler: {
    baslik: 'Política de cookies',
    aciklama: 'Os cookies e o armazenamento do navegador que o MaviSudoku usa: para que servem, quanto tempo duram e como mudar sua escolha.',
    h1: 'Política de cookies',
    ozet: 'Usamos poucos cookies necessários para o site funcionar. Os cookies de publicidade e de estatísticas só são usados se você aceitar.',
    bolumler: [
      { id: 'o-que-e', baslik: 'O que é um cookie?', paragraflar: ['Um cookie é um pequeno arquivo de texto que um site salva no seu navegador. Ele serve para reconhecer você, lembrar suas preferências ou garantir a segurança.'] },
      { id: 'necessarios', baslik: 'Cookies necessários', paragraflar: ['Sem esses cookies o site não funciona direito; eles não dependem do seu consentimento.'], tablo: { basliklar: ['Cookie', 'Finalidade', 'Duração'], satirlar: [
        ['ms_oyuncu', 'Seu identificador de jogador: reconhece que seus resultados e pontos são seus', '400 dias'],
        ['ms_cerez', 'Lembra sua escolha sobre cookies', '180 dias'],
        ['ms_google_durum', 'Evita solicitações falsificadas ao entrar com o Google (só durante o login)', '10 minutos'],
        ['ms_yonetim', 'Sessão do painel de administração, só para os administradores do site', '12 horas'],
      ] } },
      { id: 'armazenamento', baslik: 'Armazenamento do navegador', paragraflar: ['Os sudokus em andamento, os melhores tempos e sua sequência diária ficam no armazenamento local do navegador (localStorage, entradas que começam com «ms:»). Eles não são enviados para nós; você pode removê-los limpando os dados do navegador.'] },
      { id: 'publicidade', baslik: 'Cookies de publicidade', paragraflar: ['O site é mantido por anúncios. Quando há anúncios, os serviços de publicidade do Google podem usar cookies. Se você escolher **«Aceitar todos»**, os anúncios são personalizados de acordo com seus interesses; se escolher **«Só os necessários»**, são pedidos anúncios não personalizados. Nenhum anúncio é pedido antes da sua escolha. As páginas infantis não mostram anúncios.'] },
      { id: 'estatisticas', baslik: 'Estatísticas (Google Analytics)', paragraflar: ['Usamos o Google Analytics para entender como o site é usado (quais páginas são abertas, de qual país ou cidade e em qual aparelho, como dados agregados). Se você escolher **«Aceitar todos»**, o Google Analytics usa os cookies _ga e _ga_* (até 2 anos). Se escolher **«Só os necessários»** ou ainda não tiver escolhido, nenhum cookie é gravado e o Google recebe só sinais de contagem sem cookies nem identificadores. Não usamos esses dados para identificar você e não os vendemos para publicidade.'] },
      { id: 'escolha', baslik: 'Mudar sua escolha', paragraflar: ['Você pode mudar sua escolha a qualquer momento com este botão ou com o link «Cookies» no rodapé de cada página.'], tercihDugmesi: true },
    ],
  },
};
