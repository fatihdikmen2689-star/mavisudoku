/** İngilizce gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların GDPR/UK GDPR ve ABD okurları için anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `address: ${V.adres} (Turkey)` : ''].filter(Boolean).join(', ');

export const EN_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Privacy policy',
    aciklama: 'What personal data MaviSudoku processes, why and on what legal basis, who it is shared with, how long it is kept and how to exercise your rights.',
    h1: 'Privacy policy',
    ozet: 'This page explains what data we process when you use MaviSudoku, why and how, in line with the EU and UK General Data Protection Regulation (GDPR) and other applicable privacy laws.',
    bolumler: [
      { id: 'summary', baslik: 'In short', liste: [
        'You can play without signing up. We do not ask for your name, phone number or date of birth. If you sign up with email, we only store **your email address** and an irreversible hash of your password; we do not send you ads or newsletters.',
        'With your first puzzle you get a random **nickname** and a player ID stored in your browser; these power the leaderboard and game rooms.',
        'If you choose “Continue with Google”, we only receive your account’s fixed ID number from Google. **We do not receive your email or your name.**',
        'Statistics such as page views are stored in our system only as daily totals. We also use Google Analytics; its cookies are only set if you choose “Accept all”.',
        'We do not sell your data. You can delete your account at any time from your profile page.',
      ] },
      { id: 'controller', baslik: 'Data controller', paragraflar: [`Controller: **${sorumlu}**. For any privacy question, contact: **${V.kvkkEposta}**.`] },
      { id: 'data', baslik: 'Data we process', tablo: { basliklar: ['Data', 'When'], satirlar: [
        ['**Player data:** random ID, nickname, a hash of your session key (not the key itself), creation date and last visit', 'When you finish your first puzzle, join a room or choose a nickname'],
        ['**Email and password hash** (never the password itself; it is hashed with scrypt and a salt), and the hash of a one-time link valid for 1 hour if you ask to reset it', 'Only if you sign up with email and password or ask for a reset'],
        ['**Google ID number** (only the so-called “sub”, fixed for your account)', 'Only if you choose “Continue with Google”'],
        ['**Results:** puzzle number, level, time, mistakes, hints, points and date', 'When you finish a puzzle'],
        ['**Game rooms with friends:** room code, participation, filled cells, final time, room chat messages and emoji reactions', 'When you join a room or write in it'],
        ['**Technical data:** IP address, browser, time and address of the request', 'With every request, in the hosting provider’s server logs, to prevent abuse'],
      ] }, paragraflar: ['Counts of page views, games started and PDFs downloaded are stored only as daily totals, without linking them to anyone; they are not personal data.'] },
      { id: 'purposes', baslik: 'Purposes and legal bases', tablo: { basliklar: ['Purpose', 'Legal basis (Art. 6 GDPR)'], satirlar: [
        ['Providing the game, saving results, calculating points and leaderboards, running rooms, continuing as the same player on several devices, signing in and sending the password reset email', 'Performance of the service you request (Art. 6(1)(b))'],
        ['Preventing cheating and abuse, changing inappropriate nicknames and protecting the site’s security', 'Legitimate interests (Art. 6(1)(f))'],
        ['Meeting legal obligations (for example, requests from authorities)', 'Legal obligation (Art. 6(1)(c))'],
        ['Personalized advertising and statistics with cookies', 'Consent (Art. 6(1)(a)): only if you choose “Accept all” in the cookie notice'],
      ] } },
      { id: 'device', baslik: 'Data stored on your device', paragraflar: ['Your unfinished puzzles, best times and streak are kept in your browser’s local storage (localStorage) and are not sent to us; only the result of puzzles you finish is sent. The cookies we use are listed in the [cookie policy](cerezler).'] },
      { id: 'recipients', baslik: 'Who we share data with', liste: [
        '**Hosting and database providers:** the site runs on Railway and data is stored in a PostgreSQL database provided through Vercel. Their servers may be outside the European Economic Area and the UK; data is transferred only as far as needed to provide the service and with the safeguards the GDPR requires (such as standard contractual clauses).',
        '**Email delivery service (Resend or Hostinger):** only to send you the password reset email.',
        '**Google:** for sign-in if you choose “Continue with Google”; for Google’s advertising services when ads are shown (personalized only with your consent); and for Google Analytics statistics (cookies only with your consent).',
        '**Public authorities:** only when the law requires it.',
      ], paragraflar: ['We do not sell or rent your data to third parties for commercial purposes, and we do not “sell” or “share” personal information as those terms are defined in US state privacy laws.'] },
      { id: 'public', baslik: 'Information visible to everyone', paragraflar: ['On leaderboards and in rooms, only your **nickname**, points and time are shown; what you write in a room’s chat is seen by the players in that room. Links, phone numbers, emails and social media handles are blocked in chat. We recommend not using your real name as a nickname.'] },
      { id: 'children', baslik: 'Children', paragraflar: ['The Mini 4×4 and 6×6 levels and the printable pages are designed for kids and show no ads. We do not ask for age, name or contact details to play; signing up with email is optional, and we recommend that children under 16 (under 13 in the US) do so only with a parent’s or guardian’s knowledge.'] },
      { id: 'retention', baslik: 'Retention and deletion', liste: [
        'Player data and results are kept until you delete your account or until we find it has not been used for 2 years.',
        'With **“Delete my account”** on your profile page, your nickname, email, password hash, Google link and all your results are permanently deleted.',
        'Game rooms are deleted automatically after 7 days, together with their messages.',
        'Server logs are kept for the hosting provider’s retention period (usually a few weeks).',
      ] },
      { id: 'security', baslik: 'Security', paragraflar: ['Connections are encrypted (HTTPS). We only store a hash of your session key. Access to the database is limited to authorized people.'] },
      { id: 'rights', baslik: 'Your rights', paragraflar: [
        'Depending on where you live, you can ask to access, correct, delete, restrict or port your data, and object to its processing. You can withdraw your consent at any time without affecting what was processed before.',
        `Write to us at **${V.kvkkEposta}**; your nickname is enough to identify you. We reply free of charge within one month. If you are not satisfied, you can complain to the data protection authority in your country (in the UK, the Information Commissioner’s Office).`,
      ] },
      { id: 'changes', baslik: 'Changes', paragraflar: ['When we update this text we change the “Last updated” date. We will announce important changes on the site.'] },
    ],
  },
  cerezler: {
    baslik: 'Cookie policy',
    aciklama: 'The cookies and browser storage MaviSudoku uses: what they are for, how long they last and how to change your choice.',
    h1: 'Cookie policy',
    ozet: 'We use a few cookies that the site needs to work. Advertising and statistics cookies are only used if you accept them.',
    bolumler: [
      { id: 'what', baslik: 'What is a cookie?', paragraflar: ['A cookie is a small text file that a site stores in your browser. It is used to recognize you, remember your preferences or protect security.'] },
      { id: 'necessary', baslik: 'Necessary cookies', paragraflar: ['Without these cookies the site does not work properly; they do not depend on your consent.'], tablo: { basliklar: ['Cookie', 'Purpose', 'Duration'], satirlar: [
        ['ms_oyuncu', 'Your player ID: recognizes that your results and points are yours', '400 days'],
        ['ms_cerez', 'Remembers your cookie choice', '180 days'],
        ['ms_google_durum', 'Prevents forged requests when signing in with Google (only during sign-in)', '10 minutes'],
        ['ms_yonetim', 'Admin panel session, only for the site’s administrators', '12 hours'],
      ] } },
      { id: 'storage', baslik: 'Browser storage', paragraflar: ['Unfinished puzzles, best times and your daily streak are stored in your browser’s local storage (localStorage, entries starting with “ms:”). They are not sent to us; you can remove them by clearing your browser data.'] },
      { id: 'advertising', baslik: 'Advertising cookies', paragraflar: ['The site is funded by ads. When ads are shown, Google’s advertising services may use cookies. If you choose **“Accept all”**, ads are personalized to your interests; if you choose **“Necessary only”**, non-personalized ads are requested. No ads are requested until you choose. The kids’ pages show no ads.'] },
      { id: 'analytics', baslik: 'Statistics (Google Analytics)', paragraflar: ['We use Google Analytics to understand how the site is used (which pages are opened, from which country or city and on which device, as aggregated data). If you choose **“Accept all”**, Google Analytics uses the _ga and _ga_* cookies (up to 2 years). If you choose **“Necessary only”** or have not chosen yet, no cookie is set and Google only receives cookieless count signals with no identifiers. We do not use this data to identify you, and we do not sell it for advertising.'] },
      { id: 'choice', baslik: 'Changing your choice', paragraflar: ['You can change your choice at any time with this button or with the “Cookies” link at the bottom of every page.'], tercihDugmesi: true },
    ],
  },
};
