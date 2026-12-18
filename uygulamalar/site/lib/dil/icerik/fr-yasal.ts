/** Fransızca gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların RGPD ve CNIL kurallarına göre anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `adresse : ${V.adres} (Turquie)` : ''].filter(Boolean).join(', ');

export const FR_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Politique de confidentialité',
    aciklama: 'Quelles données MaviSudoku traite, pourquoi et sur quelle base légale, combien de temps elles sont conservées et comment exercer vos droits (RGPD).',
    h1: 'Politique de confidentialité',
    ozet: 'Cette page explique quelles données nous traitons lorsque vous utilisez MaviSudoku, pourquoi et comment, conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.',
    bolumler: [
      { id: 'resume', baslik: 'En bref', liste: [
        'Vous pouvez jouer sans inscription. Nous ne demandons ni votre nom, ni votre téléphone, ni votre date de naissance. Si vous vous inscrivez par e-mail, nous conservons seulement **votre adresse e-mail** et une empreinte irréversible de votre mot de passe ; nous ne vous envoyons ni publicité ni newsletter.',
        'Avec votre première grille, vous recevez un **pseudo** aléatoire et un identifiant de joueur enregistré dans votre navigateur ; ils servent au classement et aux salons de jeu.',
        'Si vous choisissez « Continuer avec Google », nous recevons de Google uniquement le numéro d’identification fixe de votre compte. **Nous ne recevons ni votre e-mail ni votre nom.**',
        'Les statistiques comme les pages vues ne sont enregistrées chez nous que sous forme de totaux quotidiens. Nous utilisons aussi Google Analytics ; ses cookies ne sont déposés que si vous choisissez « Tout accepter ».',
        'Nous ne vendons pas vos données. Vous pouvez supprimer votre compte à tout moment depuis votre page de profil.',
      ] },
      { id: 'responsable', baslik: 'Responsable du traitement', paragraflar: [`Responsable du traitement : **${sorumlu}**. Pour toute question sur vos données, écrivez à : **${V.kvkkEposta}**.`] },
      { id: 'donnees', baslik: 'Données traitées', tablo: { basliklar: ['Données', 'Quand'], satirlar: [
        ['**Données de joueur :** identifiant aléatoire, pseudo, empreinte de votre clé de session (pas la clé elle-même), date de création et dernière visite', 'Quand vous terminez votre première grille, rejoignez un salon ou choisissez un pseudo'],
        ['**E-mail et empreinte du mot de passe** (jamais le mot de passe lui-même ; il est haché avec scrypt et un sel), et l’empreinte d’un lien à usage unique valable 1 heure si vous demandez à le réinitialiser', 'Seulement si vous vous inscrivez par e-mail et mot de passe ou demandez une réinitialisation'],
        ['**Numéro d’identification Google** (seulement le « sub », fixe pour votre compte)', 'Seulement si vous choisissez « Continuer avec Google »'],
        ['**Résultats :** numéro de grille, niveau, temps, erreurs, indices, points et date', 'Quand vous terminez une grille'],
        ['**Salons de jeu entre amis :** code du salon, participation, cases remplies, temps final, messages du chat et réactions emoji', 'Quand vous rejoignez un salon ou y écrivez'],
        ['**Données techniques :** adresse IP, navigateur, heure et adresse de la requête', 'À chaque requête, dans les journaux du serveur de l’hébergeur, pour prévenir les abus'],
      ] }, paragraflar: ['Les comptages de pages vues, de parties commencées et de PDF téléchargés sont enregistrés uniquement comme totaux quotidiens, sans lien avec une personne ; ce ne sont pas des données personnelles.'] },
      { id: 'finalites', baslik: 'Finalités et bases légales', tablo: { basliklar: ['Finalité', 'Base légale (art. 6 RGPD)'], satirlar: [
        ['Fournir le jeu, enregistrer les résultats, calculer points et classements, faire fonctionner les salons, rester le même joueur sur plusieurs appareils, se connecter et envoyer l’e-mail de réinitialisation du mot de passe', 'Exécution du service que vous demandez (art. 6, 1, b)'],
        ['Prévenir la triche et les abus, modifier les pseudos inappropriés et protéger la sécurité du site', 'Intérêt légitime (art. 6, 1, f)'],
        ['Respecter nos obligations légales (par exemple, les demandes des autorités)', 'Obligation légale (art. 6, 1, c)'],
        ['Publicité personnalisée et statistiques avec cookies', 'Consentement (art. 6, 1, a et art. 82 de la loi Informatique et Libertés) : seulement si vous choisissez « Tout accepter » dans le bandeau cookies'],
      ] } },
      { id: 'appareil', baslik: 'Données enregistrées sur votre appareil', paragraflar: ['Vos grilles en cours, meilleurs temps et votre série sont conservés dans le stockage local de votre navigateur (localStorage) et ne nous sont pas envoyés ; seul le résultat des grilles terminées l’est. Les cookies que nous utilisons sont décrits dans la [politique de cookies](cerezler).'] },
      { id: 'destinataires', baslik: 'Avec qui partageons-nous les données ?', liste: [
        '**Hébergement et base de données :** le site fonctionne sur Railway et les données sont stockées dans une base PostgreSQL fournie via Vercel. Leurs serveurs peuvent se trouver hors de l’Espace économique européen ; les données ne sont transférées que dans la mesure nécessaire au service et avec les garanties prévues par le RGPD (par exemple, les clauses contractuelles types).',
        '**Service d’envoi d’e-mails (Resend ou Hostinger) :** uniquement pour vous envoyer l’e-mail de réinitialisation du mot de passe.',
        '**Google :** pour la connexion si vous choisissez « Continuer avec Google » ; pour les services publicitaires de Google lorsque des annonces sont affichées (personnalisées seulement avec votre consentement) ; et pour les statistiques Google Analytics (cookies seulement avec votre consentement).',
        '**Autorités publiques :** seulement lorsque la loi l’exige.',
      ], paragraflar: ['Nous ne vendons ni ne louons vos données à des tiers à des fins commerciales.'] },
      { id: 'public', baslik: 'Informations visibles par tous', paragraflar: ['Dans les classements et les salons, seuls votre **pseudo**, vos points et votre temps sont affichés ; ce que vous écrivez dans le chat d’un salon est vu par les joueurs de ce salon. Les liens, numéros de téléphone, e-mails et comptes de réseaux sociaux sont bloqués dans le chat. Nous vous conseillons de ne pas utiliser votre vrai nom comme pseudo.'] },
      { id: 'enfants', baslik: 'Enfants', paragraflar: ['Les niveaux Mini 4×4 et 6×6 et les pages à imprimer sont conçus pour les enfants et n’affichent pas de publicité. Nous ne demandons ni âge, ni nom, ni coordonnées pour jouer ; l’inscription par e-mail est facultative et nous recommandons qu’un enfant de moins de 15 ans ne la fasse qu’avec l’accord d’un parent ou d’un tuteur.'] },
      { id: 'conservation', baslik: 'Durée de conservation et suppression', liste: [
        'Les données de joueur et les résultats sont conservés jusqu’à la suppression de votre compte ou jusqu’à ce que nous constations qu’il n’a pas été utilisé depuis 2 ans.',
        'Avec **« Supprimer mon compte »** sur votre page de profil, votre pseudo, votre e-mail, l’empreinte de votre mot de passe, le lien Google et tous vos résultats sont supprimés définitivement.',
        'Les salons de jeu sont supprimés automatiquement au bout de 7 jours, avec leurs messages.',
        'Les journaux du serveur sont conservés pendant la durée prévue par l’hébergeur (généralement quelques semaines).',
      ] },
      { id: 'securite', baslik: 'Sécurité', paragraflar: ['Les connexions sont chiffrées (HTTPS). Nous ne conservons qu’une empreinte de votre clé de session. L’accès à la base de données est limité aux personnes autorisées.'] },
      { id: 'droits', baslik: 'Vos droits', paragraflar: [
        'Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement ou leur portabilité, et vous opposer à leur traitement. Vous pouvez aussi définir des directives sur le sort de vos données après votre décès. Vous pouvez retirer votre consentement à tout moment, sans effet sur ce qui a été traité avant.',
        `Écrivez-nous à **${V.kvkkEposta}** ; votre pseudo suffit pour vous identifier. Nous répondons gratuitement dans un délai d’un mois. Si vous n’êtes pas satisfait, vous pouvez introduire une réclamation auprès de la CNIL (Commission nationale de l’informatique et des libertés) ou de l’autorité de protection des données de votre pays.`,
      ] },
      { id: 'modifications', baslik: 'Modifications', paragraflar: ['Lorsque nous mettons ce texte à jour, nous changeons la date de « Dernière mise à jour ». Nous annoncerons les changements importants sur le site.'] },
    ],
  },
  cerezler: {
    baslik: 'Politique de cookies',
    aciklama: 'Les cookies et le stockage du navigateur utilisés par MaviSudoku : à quoi ils servent, combien de temps ils durent et comment modifier votre choix.',
    h1: 'Politique de cookies',
    ozet: 'Nous utilisons quelques cookies indispensables au fonctionnement du site. Les cookies de publicité et de statistiques ne sont utilisés que si vous les acceptez.',
    bolumler: [
      { id: 'definition', baslik: 'Qu’est-ce qu’un cookie ?', paragraflar: ['Un cookie est un petit fichier texte qu’un site enregistre dans votre navigateur. Il sert à vous reconnaître, à mémoriser vos préférences ou à assurer la sécurité.'] },
      { id: 'necessaires', baslik: 'Cookies nécessaires', paragraflar: ['Sans ces cookies, le site ne fonctionne pas correctement ; ils ne dépendent pas de votre consentement.'], tablo: { basliklar: ['Cookie', 'Finalité', 'Durée'], satirlar: [
        ['ms_oyuncu', 'Votre identifiant de joueur : reconnaît que vos résultats et points sont les vôtres', '400 jours'],
        ['ms_cerez', 'Mémorise votre choix concernant les cookies', '180 jours'],
        ['ms_google_durum', 'Empêche les requêtes falsifiées lors de la connexion avec Google (seulement pendant la connexion)', '10 minutes'],
        ['ms_yonetim', 'Session du panneau d’administration, seulement pour les administrateurs du site', '12 heures'],
      ] } },
      { id: 'stockage', baslik: 'Stockage du navigateur', paragraflar: ['Les grilles en cours, les meilleurs temps et votre série quotidienne sont enregistrés dans le stockage local de votre navigateur (localStorage, entrées commençant par « ms: »). Ils ne nous sont pas envoyés ; vous pouvez les supprimer en effaçant les données de votre navigateur.'] },
      { id: 'publicite', baslik: 'Cookies publicitaires', paragraflar: ['Le site est financé par la publicité. Lorsque des annonces sont affichées, les services publicitaires de Google peuvent utiliser des cookies. Si vous choisissez **« Tout accepter »**, les annonces sont personnalisées selon vos centres d’intérêt ; si vous choisissez **« Nécessaires uniquement »**, des annonces non personnalisées sont demandées. Aucune annonce n’est demandée avant votre choix. Les pages pour enfants n’affichent pas de publicité.'] },
      { id: 'statistiques', baslik: 'Statistiques (Google Analytics)', paragraflar: ['Nous utilisons Google Analytics pour comprendre comment le site est utilisé (pages ouvertes, pays ou ville et appareil, sous forme de données agrégées). Si vous choisissez **« Tout accepter »**, Google Analytics utilise les cookies _ga et _ga_* (jusqu’à 2 ans). Si vous choisissez **« Nécessaires uniquement »** ou n’avez pas encore choisi, aucun cookie n’est déposé et Google ne reçoit que des signaux de comptage sans cookie ni identifiant. Nous n’utilisons pas ces données pour vous identifier et ne les vendons pas à des fins publicitaires.'] },
      { id: 'choix', baslik: 'Modifier votre choix', paragraflar: ['Vous pouvez modifier votre choix à tout moment avec ce bouton ou avec le lien « Cookies » en bas de chaque page.'], tercihDugmesi: true },
    ],
  },
};
