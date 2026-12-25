(() => {
'use strict';

const API = '/graphql';

/* ------------------------------------------------------------------ i18n */
const T = {
  en: {
    nav_home: 'Home', nav_explore: 'Explore', nav_plan: 'Plan a trip', nav_trips: 'My trips', nav_assistant: 'Assistant', nav_saved: 'Saved',
    menu: 'Menu', signin: 'Sign in', signout: 'Sign out', create_account: 'Create account',
    h_title: 'Tell us where. Get the days planned.',
    h_lead: 'TravelTech turns a country, a number of days and a budget into a day-by-day itinerary you can keep, adjust and print.',
    col_dest: 'Destination', col_days: 'Days', col_budget: 'Budget',
    pass_title: 'Plan a trip', f_country: 'Country', f_days: 'Days', f_budget: 'Budget (EUR)', f_budget_cur: 'Budget',
    f_currency: 'Currency', f_interests: 'What do you like?', f_start: 'Starting from (optional)', plan_cta: 'Plan this trip',
    country_ph: 'Turkey, Italy, Japan', start_ph: 'Tunis',
    do_title: 'What you can do',
    do1_t: 'Plan a trip', do1_p: 'Give a country, a number of days and a budget. You get a full itinerary with a cost for each day.', do1_l: 'Start planning',
    do2_t: 'Ask the assistant', do2_p: 'Ask anything about visas, seasons, transport or what to eat. Conversations are saved.', do2_l: 'Open the assistant',
    do3_t: 'Explore destinations', do3_p: 'Search the catalog or ask for ideas that match what you like and what you can spend.', do3_l: 'Browse destinations',
    do4_t: 'Keep your trips', do4_p: 'Every itinerary is saved to your account. Rename it, mark it as ongoing or completed, or print it.', do4_l: 'See my trips',
    how_title: 'How it works',
    how1_t: 'Describe the trip', how1_p: 'Country, days, budget and the things you like.',
    how2_t: 'Review the itinerary', how2_p: 'Each day has a place, activities and an estimated cost.',
    how3_t: 'Adjust and keep it', how3_p: 'Compare the total with your budget, then save or print it.',
    foot: 'TravelTech is a university project. Prices and plans come from an AI and are estimates: check them before you book.',
    auth_h: 'Your trips, in one place.', auth_p: 'Sign in to plan trips, chat with the assistant and save the places you like.',
    tab_in: 'Sign in', tab_up: 'Create account', f_email: 'Email', f_password: 'Password', f_name: 'Full name', pw_hint: 'At least 8 characters.',
    demo_note: 'Want to look around first?', demo_use: 'Use the demo account',
    ex_h: 'Explore destinations', ex_p: 'Search the catalog, or ask for ideas based on what you like.',
    ex_search: 'Search by city or country', ex_search_ph: 'Istanbul, Italy…',
    sg_h: 'Get ideas', sg_p: 'Pick what you like and we will suggest places that fit.', sg_budget: 'Budget (optional)', sg_cta: 'Suggest destinations',
    ex_catalog: 'In the catalog', ex_suggested: 'Suggested for you', ex_none: 'No destination matches this search.',
    per_day: 'per day', best: 'Best time', save: 'Save', unsave: 'Remove from saved', plan_here: 'Plan a trip',
    saved_h: 'Saved places', saved_p: 'Destinations you saved from Explore.', saved_empty_h: 'Nothing saved yet', saved_empty_p: 'Tap the heart on a destination to keep it here.', saved_empty_l: 'Explore destinations',
    pl_h: 'Plan a trip', pl_p: 'The itinerary takes up to a minute to write. You will land on it when it is ready.',
    pl_aside_h: 'What you will get', pl_a1: 'A plan for every day, with places and activities', pl_a2: 'An estimated cost per day and a total', pl_a3: 'Practical tips for the country', pl_a4: 'A saved trip you can rename and print',
    pl_note: 'The total does not include international flights. Prices are estimates.',
    w1: 'Choosing places…', w2: 'Balancing the budget…', w3: 'Writing the days…', w4: 'Checking the total…', w_note: 'Please keep this page open.',
    tr_h: 'My trips', tr_p: 'Everything you planned, in one list.', all: 'All', planned: 'Planned', ongoing: 'Ongoing', completed: 'Completed',
    tr_empty_h: 'No trips yet', tr_empty_p: 'Plan your first one: it only needs a country, days and a budget.', tr_empty_l: 'Plan a trip', tr_empty_f: 'No trip with this status.',
    of: 'of', delete: 'Delete', delete_trip_q: 'Delete this trip? This cannot be undone.', deleted: 'Trip deleted',
    back_trips: 'All trips', st_days: 'Days', st_budget: 'Budget', st_est: 'Estimated total', st_status: 'Status',
    within: 'The estimate fits your budget.', over: 'The estimate is above your budget.',
    d_expand: 'Expand all', d_collapse: 'Collapse all', rename: 'Rename', rename_q: 'New name for this trip', print: 'Print', renamed: 'Trip renamed', status_saved: 'Status updated',
    day: 'Day', tips_h: 'Tips for this trip',
    as_h: 'Assistant', as_new: 'New conversation', as_hist: 'History', as_none: 'No conversations yet.', as_ph: 'Ask about a destination, a budget, transport…', as_send: 'Send',
    as_start_h: 'What do you want to know?', as_del_q: 'Delete this conversation?',
    p1: 'What is the best time to visit Turkey?', p2: 'How much should I budget for 5 days in Italy?', p3: 'Is Lisbon a good choice for food and culture?', p4: 'What should I pack for a week in Morocco?',
    acc_h: 'Account', acc_name: 'Name', acc_email: 'Email', acc_since: 'Member since', acc_lang: 'Language',
    i_plage: 'Beach', i_culture: 'Culture', i_histoire: 'History', i_nature: 'Nature', i_gastronomie: 'Food', i_aventure: 'Adventure',
    signed_in: 'Signed in', signed_out: 'You are signed out.', session_over: 'Your session expired. Sign in again.',
    err_network: 'Cannot reach the server. Check that it is running on this address.', err_timeout: 'The request took too long. Try again.',
    err_session: 'Your session expired. Sign in again.', err_server: 'The server sent an unexpected answer.',
    retry: 'Try again', loading_failed: 'Could not load this page',
    s_ex: ['Istanbul', 'Rome', 'Lisbon', 'Djerba'], days_word: 'days', day_word: 'day',
  },
  fr: {
    nav_home: 'Accueil', nav_explore: 'Explorer', nav_plan: 'Planifier', nav_trips: 'Mes voyages', nav_assistant: 'Assistant', nav_saved: 'Favoris',
    menu: 'Menu', signin: 'Se connecter', signout: 'Se déconnecter', create_account: 'Créer un compte',
    h_title: 'Dites-nous où. On planifie les jours.',
    h_lead: 'TravelTech transforme un pays, un nombre de jours et un budget en programme jour par jour, à garder, ajuster et imprimer.',
    col_dest: 'Destination', col_days: 'Jours', col_budget: 'Budget',
    pass_title: 'Planifier un voyage', f_country: 'Pays', f_days: 'Jours', f_budget: 'Budget (EUR)', f_budget_cur: 'Budget',
    f_currency: 'Devise', f_interests: 'Vos centres d’intérêt', f_start: 'Départ de (facultatif)', plan_cta: 'Planifier ce voyage',
    country_ph: 'Turquie, Italie, Japon', start_ph: 'Tunis',
    do_title: 'Ce que vous pouvez faire',
    do1_t: 'Planifier un voyage', do1_p: 'Indiquez un pays, un nombre de jours et un budget. Vous recevez un programme complet avec un coût par jour.', do1_l: 'Commencer',
    do2_t: 'Demander à l’assistant', do2_p: 'Posez vos questions sur les visas, les saisons, le transport ou la cuisine. Les conversations sont conservées.', do2_l: 'Ouvrir l’assistant',
    do3_t: 'Explorer les destinations', do3_p: 'Cherchez dans le catalogue ou demandez des idées selon vos goûts et votre budget.', do3_l: 'Parcourir',
    do4_t: 'Garder vos voyages', do4_p: 'Chaque programme est enregistré dans votre compte. Renommez-le, marquez-le en cours ou terminé, ou imprimez-le.', do4_l: 'Voir mes voyages',
    how_title: 'Comment ça marche',
    how1_t: 'Décrivez le voyage', how1_p: 'Pays, jours, budget et ce que vous aimez.',
    how2_t: 'Consultez le programme', how2_p: 'Chaque jour a un lieu, des activités et un coût estimé.',
    how3_t: 'Ajustez et gardez-le', how3_p: 'Comparez le total à votre budget, puis enregistrez ou imprimez.',
    foot: 'TravelTech est un projet universitaire. Les prix et programmes sont générés par une IA et restent des estimations : vérifiez avant de réserver.',
    auth_h: 'Vos voyages, au même endroit.', auth_p: 'Connectez-vous pour planifier des voyages, discuter avec l’assistant et garder vos lieux préférés.',
    tab_in: 'Connexion', tab_up: 'Créer un compte', f_email: 'Email', f_password: 'Mot de passe', f_name: 'Nom complet', pw_hint: '8 caractères minimum.',
    demo_note: 'Envie de jeter un œil d’abord ?', demo_use: 'Utiliser le compte démo',
    ex_h: 'Explorer les destinations', ex_p: 'Cherchez dans le catalogue, ou demandez des idées selon vos goûts.',
    ex_search: 'Rechercher une ville ou un pays', ex_search_ph: 'Istanbul, Italie…',
    sg_h: 'Obtenir des idées', sg_p: 'Choisissez ce que vous aimez et nous proposons des lieux adaptés.', sg_budget: 'Budget (facultatif)', sg_cta: 'Suggérer des destinations',
    ex_catalog: 'Dans le catalogue', ex_suggested: 'Suggestions pour vous', ex_none: 'Aucune destination ne correspond à cette recherche.',
    per_day: 'par jour', best: 'Meilleure période', save: 'Enregistrer', unsave: 'Retirer des favoris', plan_here: 'Planifier',
    saved_h: 'Lieux enregistrés', saved_p: 'Les destinations enregistrées depuis Explorer.', saved_empty_h: 'Rien d’enregistré', saved_empty_p: 'Touchez le cœur d’une destination pour la garder ici.', saved_empty_l: 'Explorer les destinations',
    pl_h: 'Planifier un voyage', pl_p: 'Le programme peut prendre jusqu’à une minute. Vous y serez redirigé dès qu’il est prêt.',
    pl_aside_h: 'Ce que vous obtenez', pl_a1: 'Un programme pour chaque jour, avec lieux et activités', pl_a2: 'Un coût estimé par jour et un total', pl_a3: 'Des conseils pratiques sur le pays', pl_a4: 'Un voyage enregistré, à renommer et imprimer',
    pl_note: 'Le total n’inclut pas les vols internationaux. Les prix sont des estimations.',
    w1: 'Choix des lieux…', w2: 'Équilibrage du budget…', w3: 'Rédaction des journées…', w4: 'Vérification du total…', w_note: 'Gardez cette page ouverte.',
    tr_h: 'Mes voyages', tr_p: 'Tout ce que vous avez planifié, dans une liste.', all: 'Tous', planned: 'Prévu', ongoing: 'En cours', completed: 'Terminé',
    tr_empty_h: 'Aucun voyage', tr_empty_p: 'Planifiez le premier : il suffit d’un pays, de jours et d’un budget.', tr_empty_l: 'Planifier un voyage', tr_empty_f: 'Aucun voyage avec ce statut.',
    of: 'sur', delete: 'Supprimer', delete_trip_q: 'Supprimer ce voyage ? Cette action est définitive.', deleted: 'Voyage supprimé',
    back_trips: 'Tous les voyages', st_days: 'Jours', st_budget: 'Budget', st_est: 'Total estimé', st_status: 'Statut',
    within: 'L’estimation respecte votre budget.', over: 'L’estimation dépasse votre budget.',
    d_expand: 'Tout déplier', d_collapse: 'Tout replier', rename: 'Renommer', rename_q: 'Nouveau nom du voyage', print: 'Imprimer', renamed: 'Voyage renommé', status_saved: 'Statut mis à jour',
    day: 'Jour', tips_h: 'Conseils pour ce voyage',
    as_h: 'Assistant', as_new: 'Nouvelle conversation', as_hist: 'Historique', as_none: 'Aucune conversation.', as_ph: 'Posez une question sur une destination, un budget, le transport…', as_send: 'Envoyer',
    as_start_h: 'Que voulez-vous savoir ?', as_del_q: 'Supprimer cette conversation ?',
    p1: 'Quelle est la meilleure période pour visiter la Turquie ?', p2: 'Quel budget prévoir pour 5 jours en Italie ?', p3: 'Lisbonne est-elle un bon choix pour la cuisine et la culture ?', p4: 'Que mettre dans la valise pour une semaine au Maroc ?',
    acc_h: 'Compte', acc_name: 'Nom', acc_email: 'Email', acc_since: 'Membre depuis', acc_lang: 'Langue',
    i_plage: 'Plage', i_culture: 'Culture', i_histoire: 'Histoire', i_nature: 'Nature', i_gastronomie: 'Cuisine', i_aventure: 'Aventure',
    signed_in: 'Connecté', signed_out: 'Vous êtes déconnecté.', session_over: 'Votre session a expiré. Reconnectez-vous.',
    err_network: 'Serveur injoignable. Vérifiez qu’il tourne sur cette adresse.', err_timeout: 'La requête a pris trop de temps. Réessayez.',
    err_session: 'Votre session a expiré. Reconnectez-vous.', err_server: 'Le serveur a renvoyé une réponse inattendue.',
    retry: 'Réessayer', loading_failed: 'Impossible de charger cette page',
    s_ex: ['Istanbul', 'Rome', 'Lisbonne', 'Djerba'], days_word: 'jours', day_word: 'jour',
  },
};

/* ------------------------------------------------------------------ state & helpers */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* storage blocked */ } },
};
let lang = store.get('tt_lang') === 'fr' ? 'fr' : 'en';
let token = store.get('tt_token') || '';
let user = null;
try { user = JSON.parse(store.get('tt_user') || 'null'); } catch (e) { user = null; }
if (!token) user = null;
let nextHash = '';
let routeId = 0;
let cleanup = null;

const t = (k, v) => {
  let s = (T[lang] && T[lang][k] !== undefined) ? T[lang][k] : (T.en[k] !== undefined ? T.en[k] : k);
  if (v && typeof s === 'string') Object.keys(v).forEach((x) => { s = s.replace('{' + x + '}', v[x]); });
  return s;
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nav = $('#nav'), main = $('#main'), foot = $('#foot');

const fmt = (n, cur) => {
  const v = Number(n) || 0;
  try { return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: cur || 'EUR', maximumFractionDigits: 0 }).format(v); }
  catch (e) { return Math.round(v) + ' ' + (cur || ''); }
};
const fdate = (iso) => { try { return new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return ''; } };
const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const code = (name) => (String(name).normalize('NFD').replace(/[^A-Za-z]/g, '').slice(0, 3) || 'TRP').toUpperCase();
const tile = (name) => `<span class="tile t${hash(name) % 3}" aria-hidden="true">${esc(code(name))}</span>`;
const pad = (n) => String(n);
const plural = (n) => n === 1 ? t('day_word') : t('days_word');

const prefill = {
  get() { try { return JSON.parse(sessionStorage.getItem('tt_prefill') || 'null') || {}; } catch (e) { return {}; } },
  set(v) { try { sessionStorage.setItem('tt_prefill', JSON.stringify(v)); } catch (e) { /* blocked */ } },
  clear() { try { prefill.clear(); } catch (e) { /* blocked */ } },
};
const INTERESTS = ['plage', 'culture', 'histoire', 'nature', 'gastronomie', 'aventure'];
const chips = (sel = []) => `<div class="chips" role="group">${INTERESTS.map((v) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${sel.includes(v)}">${esc(t('i_' + v))}</button>`).join('')}</div>`;
const picked = (root) => $$('.chip[aria-pressed="true"]', root).map((b) => b.dataset.v);
const bindChips = (root) => root.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b && b.dataset.v) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });

const heartSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.8 4.5 6.4 4.5c2 0 3.6 1.1 5.6 3.2 2-2.1 3.6-3.2 5.6-3.2 3.6 0 5.5 3.8 4 7.2C19.5 16.4 12 21 12 21z"/></svg>';
const skeleton = (n = 4) => Array.from({ length: n }, () => '<div class="skel tall"></div>').join('');

function toast(msg, bad) {
  const el = document.createElement('div');
  el.className = 'toast' + (bad ? ' bad' : '');
  el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

function md(s) {
  const lines = esc(s).split('\n');
  let out = '', list = null;
  const close = () => { if (list) { out += '</' + list + '>'; list = null; } };
  lines.forEach((raw) => {
    const ln = raw.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    let m;
    if ((m = ln.match(/^\s*[-*•]\s+(.*)/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += '<li>' + m[1] + '</li>'; }
    else if ((m = ln.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += '<li>' + m[1] + '</li>'; }
    else if (/^\s*#{1,4}\s+/.test(ln)) { close(); out += '<p><strong>' + ln.replace(/^\s*#{1,4}\s+/, '') + '</strong></p>'; }
    else if (!ln.trim()) { close(); }
    else { close(); out += '<p>' + ln + '</p>'; }
  });
  close();
  return out;
}

/* ------------------------------------------------------------------ API */
const F_DEST = 'id name country description bestSeason averageDailyCost tags';
const F_TRIP_LIST = 'id title country days budget currency estimatedTotal withinBudget status createdAt';
const F_TRIP = F_TRIP_LIST + ' tips itinerary{ id summary days{ id dayNumber title location description activities estimatedCost } }';
const Q = {
  login: 'mutation($e:String!,$p:String!){login(email:$e,password:$p){token user{id fullName email}}}',
  register: 'mutation($i:RegisterInput!){register(input:$i){token user{id fullName email}}}',
  me: '{me{id email fullName createdAt}}',
  trips: '{trips{' + F_TRIP_LIST + '}}',
  trip: 'query($id:ID!){trip(id:$id){' + F_TRIP + '}}',
  plan: 'mutation($i:TripPlanInput!){createTripPlan(input:$i){id}}',
  updateTrip: 'mutation($id:ID!,$i:UpdateTripInput!){updateTrip(id:$id,input:$i){id status title}}',
  deleteTrip: 'mutation($id:ID!){deleteTrip(id:$id)}',
  convs: '{conversations{id title createdAt}}',
  conv: 'query($id:ID!){conversation(id:$id){id title messages{id role content createdAt}}}',
  send: 'mutation($i:SendMessageInput!){sendMessage(input:$i){id role content conversation{id title}}}',
  delConv: 'mutation($id:ID!){deleteConversation(id:$id)}',
  dests: 'query($s:String){destinations(search:$s){' + F_DEST + '}}',
  reco: 'query($i:RecommendInput!){recommendDestinations(input:$i){' + F_DEST + '}}',
  saved: '{savedDestinations{id savedAt destination{' + F_DEST + '}}}',
  save: 'mutation($id:ID!){saveDestination(destinationId:$id){id}}',
  unsave: 'mutation($id:ID!){removeSavedDestination(destinationId:$id)}',
};

async function gql(query, variables) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 600000);
  let res;
  try {
    res = await fetch(API, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}),
      body: JSON.stringify({ query, variables: variables || {} }),
      signal: ctl.signal,
    });
  } catch (e) {
    throw new Error(e.name === 'AbortError' ? t('err_timeout') : t('err_network'));
  } finally { clearTimeout(timer); }
  let json = null;
  try { json = await res.json(); } catch (e) { json = null; }
  if (res.status === 401 || (json && json.code === 401)) { logout(true); throw new Error(t('err_session')); }
  if (!json) throw new Error(t('err_server'));
  if (json.errors && json.errors.length) {
    const msg = json.errors.map((x) => x.message).join(' ');
    if (/Authentification requise/i.test(msg)) logout(true);
    throw new Error(msg);
  }
  return json.data;
}

/* ------------------------------------------------------------------ auth */
function setSession(payload) {
  token = payload.token; user = payload.user;
  store.set('tt_token', token); store.set('tt_user', JSON.stringify(user));
}
function logout(expired) {
  token = ''; user = null; store.del('tt_token'); store.del('tt_user');
  if (expired) { nextHash = location.hash; toast(t('session_over'), true); }
  if (location.hash !== '#/login') location.hash = '#/login'; else route();
}

/* ------------------------------------------------------------------ chrome */
const langToggle = () => `<div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" aria-pressed="${lang === 'en'}">EN</button><button type="button" data-l="fr" aria-pressed="${lang === 'fr'}">FR</button></div>`;

function renderNav(path) {
  const links = [['/', 'nav_home'], ['/explore', 'nav_explore'], ['/plan', 'nav_plan'], ['/trips', 'nav_trips'], ['/assistant', 'nav_assistant']];
  if (user) links.push(['/saved', 'nav_saved']);
  const on = (h) => h === '/' ? path === '/' : path === h || path.startsWith(h + '/');
  const first = user ? String(user.fullName || user.email).split(' ')[0] : '';
  nav.innerHTML = `<div class="wrap bar">
    <a class="brand" href="#/"><span class="mark" aria-hidden="true"></span>TravelTech</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="links">${esc(t('menu'))}</button>
    <nav id="links" class="links" aria-label="Main">${links.map(([h, k]) => `<a href="#${h}"${on(h) ? ' aria-current="page"' : ''}>${esc(t(k))}</a>`).join('')}${langToggle()}</nav>
    <div class="who">
      ${langToggle()}
      ${user ? `<a class="me" href="#/account">${esc(first)}</a>` : `<a class="btn sm" href="#/login">${esc(t('signin'))}</a>`}
    </div></div>`;
  foot.innerHTML = '';
  document.documentElement.lang = lang;
}
nav.addEventListener('click', (e) => {
  const lb = e.target.closest('.lang button');
  if (lb) { lang = lb.dataset.l; store.set('tt_lang', lang); route(); return; }
  const mb = e.target.closest('.menu-btn');
  if (mb) { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); return; }
  if (e.target.closest('.links a')) nav.classList.remove('open');
});

function errBox(e, retry) {
  return `<div class="empty"><h3>${esc(t('loading_failed'))}</h3><p>${esc(e.message || e)}</p>${retry ? `<button class="btn" data-retry>${esc(t('retry'))}</button>` : ''}</div>`;
}

/* ------------------------------------------------------------------ pages */
function flapText(text, base) {
  return Array.from(String(text)).map((c, i) => `<span class="ch" style="--d:${base + i * 38 + ((i * 37) % 7) * 26}ms">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
}

function pageHome() {
  const rows = [['IST', 'Istanbul', 7, 1200], ['ROM', 'Rome', 5, 1000], ['LIS', 'Lisbon', 4, 800], ['DJE', 'Djerba', 6, 650]];
  if (lang === 'fr') rows[2][1] = 'Lisbonne';
  const pre = prefill.get();
  main.innerHTML = `
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <h1>${esc(t('h_title'))}</h1>
      <p class="lead">${esc(t('h_lead'))}</p>
      <div class="board flap" role="img" aria-label="${esc(rows.map((r) => r[1] + ' ' + r[2] + ' ' + t('days_word') + ' ' + r[3] + ' EUR').join(', '))}">
        <div class="brow head" aria-hidden="true"><span>&nbsp;</span><span>${esc(t('col_dest'))}</span><span>${esc(t('col_days'))}</span><span>${esc(t('col_budget'))}</span></div>
        ${rows.map((r, i) => `<div class="brow" aria-hidden="true"><span>${flapText(r[0], i * 260)}</span><span>${flapText(r[1], i * 260 + 160)}</span><span>${flapText(String(r[2]), i * 260 + 420)}</span><span>${flapText(String(r[3]), i * 260 + 520)}</span></div>`).join('')}
      </div>
    </div>
    <form class="pass" id="quick" novalidate>
      <h2>${esc(t('pass_title'))}</h2>
      <label class="field"><span>${esc(t('f_country'))}</span><input class="big" name="country" required maxlength="100" placeholder="${esc(t('country_ph'))}" value="${esc(pre.country || '')}"></label>
      <div class="row2">
        <label class="field"><span>${esc(t('f_days'))}</span><input class="big" name="days" type="number" min="1" max="21" value="${esc(pre.days || 5)}"></label>
        <label class="field"><span>${esc(t('f_budget'))}</span><input class="big" name="budget" type="number" min="1" step="50" value="${esc(pre.budget || 1000)}"></label>
      </div>
      <div class="stub"><button class="btn amber" type="submit">${esc(t('plan_cta'))}</button></div>
    </form>
  </div></section>
  <section class="section"><div class="wrap"><h2>${esc(t('do_title'))}</h2><div class="do-grid">
    ${[['plan', 1], ['assistant', 2], ['explore', 3], ['trips', 4]].map(([h, n]) => `<div class="do"><h3>${esc(t('do' + n + '_t'))}</h3><p>${esc(t('do' + n + '_p'))}</p><a href="#/${h}">${esc(t('do' + n + '_l'))}</a></div>`).join('')}
  </div></div></section>
  <section class="section"><div class="wrap"><h2>${esc(t('how_title'))}</h2><ol class="steps">
    ${[1, 2, 3].map((n) => `<li><span class="n" aria-hidden="true">${n}</span><h3>${esc(t('how' + n + '_t'))}</h3><p>${esc(t('how' + n + '_p'))}</p></li>`).join('')}
  </ol></div></section>`;
  $('#quick').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const country = String(f.get('country') || '').trim();
    if (!country) { $('input[name=country]', e.target).focus(); return; }
    prefill.set({ country, days: f.get('days'), budget: f.get('budget'), currency: 'EUR' });
    if (!token) nextHash = '#/plan';
    location.hash = token ? '#/plan' : '#/login';
  });
}

function pageLogin(ctx) {
  if (token) { location.hash = '#/trips'; return; }
  let mode = 'in';
  const draw = (error) => {
    main.innerHTML = `<div class="wrap auth">
      <div><h1>${esc(t('auth_h'))}</h1><p class="lead">${esc(t('auth_p'))}</p></div>
      <form id="af" novalidate>
        <div class="tabs" role="tablist"><button type="button" role="tab" data-m="in" aria-selected="${mode === 'in'}">${esc(t('tab_in'))}</button><button type="button" role="tab" data-m="up" aria-selected="${mode === 'up'}">${esc(t('tab_up'))}</button></div>
        ${error ? `<p class="msg" role="alert">${esc(error)}</p>` : '<div style="height:18px"></div>'}
        ${mode === 'up' ? `<label class="field"><span>${esc(t('f_name'))}</span><input name="fullName" autocomplete="name" required maxlength="120"></label>` : ''}
        <label class="field"><span>${esc(t('f_email'))}</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="field"><span>${esc(t('f_password'))}</span><input name="password" type="password" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" required></label>
        ${mode === 'up' ? `<p class="hint">${esc(t('pw_hint'))}</p>` : ''}
        <button class="btn" type="submit" style="width:100%">${esc(mode === 'in' ? t('signin') : t('create_account'))}</button>
        <p class="demo-note">${esc(t('demo_note'))} <button type="button" id="demo">${esc(t('demo_use'))}</button></p>
      </form></div>`;
    const f = $('#af');
    $$('.tabs button', f).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; draw(''); }));
    $('#demo').addEventListener('click', () => { f.email.value = 'demo@traveltech.tn'; f.password.value = 'Demo1234!'; if (mode !== 'in') { mode = 'in'; draw(''); $('#af').email.value = 'demo@traveltech.tn'; $('#af').password.value = 'Demo1234!'; } });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = $('button[type=submit]', f); btn.disabled = true;
      try {
        let d;
        if (mode === 'in') d = (await gql(Q.login, { e: f.email.value.trim(), p: f.password.value })).login;
        else d = (await gql(Q.register, { i: { email: f.email.value.trim(), password: f.password.value, fullName: f.fullName.value.trim() } })).register;
        setSession(d);
        const to = nextHash || '#/trips'; nextHash = '';
        toast(t('signed_in'));
        location.hash = to;
      } catch (err) { btn.disabled = false; draw(err.message); }
    });
  };
  draw('');
}

/* ---- destinations ---- */
function destRow(d, savedIds, opts = {}) {
  const on = savedIds.has(String(d.id));
  return `<article class="item" data-id="${esc(d.id)}" data-country="${esc(d.country)}">
    ${tile(d.name)}
    <div class="body"><h3>${esc(d.name)}</h3><div class="sub">${esc(d.country)}${d.bestSeason ? ' — ' + esc(t('best')) + ': ' + esc(d.bestSeason) : ''}</div>
      ${d.description ? `<p>${esc(d.description)}</p>` : ''}
      ${(d.tags || []).length ? `<div class="sub" style="margin-top:6px">${esc(d.tags.join(', '))}</div>` : ''}</div>
    <div class="meta">${d.averageDailyCost != null ? `<span><strong>${esc(fmt(d.averageDailyCost, 'EUR'))}</strong> ${esc(t('per_day'))}</span>` : ''}
      <div class="actions"><button class="btn ghost sm" data-act="plan">${esc(t('plan_here'))}</button>
      <button class="heart" data-act="save" aria-pressed="${on}" aria-label="${esc(on ? t('unsave') : t('save'))}: ${esc(d.name)}">${heartSvg}</button></div></div>
  </article>`;
}

function bindDestList(root, savedIds, onRemoved) {
  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const row = b.closest('.item');
    if (b.dataset.act === 'plan') {
      prefill.set({ country: row.dataset.country, days: 5, budget: 1000, currency: 'EUR' });
      location.hash = '#/plan'; return;
    }
    const id = row.dataset.id; const was = b.getAttribute('aria-pressed') === 'true';
    b.disabled = true;
    try {
      if (was) { await gql(Q.unsave, { id }); savedIds.delete(String(id)); if (onRemoved) onRemoved(row); }
      else { await gql(Q.save, { id }); savedIds.add(String(id)); }
      b.setAttribute('aria-pressed', String(!was));
    } catch (err) { toast(err.message, true); }
    b.disabled = false;
  });
}

async function pageExplore(ctx) {
  main.innerHTML = `<div class="wrap page">
    <div class="page-head"><h1>${esc(t('ex_h'))}</h1><p>${esc(t('ex_p'))}</p></div>
    <div class="searchbar"><label class="field"><span class="sr">${esc(t('ex_search'))}</span><input id="q" type="search" placeholder="${esc(t('ex_search_ph'))}" aria-label="${esc(t('ex_search'))}"></label></div>
    <div class="suggest" id="sg"><h3>${esc(t('sg_h'))}</h3><p>${esc(t('sg_p'))}</p>${chips()}
      <div class="line"><label class="field"><span>${esc(t('sg_budget'))}</span><input id="sgb" type="number" min="1" step="50" placeholder="1000"></label><button class="btn" id="sgo">${esc(t('sg_cta'))}</button></div></div>
    <div class="results-title" id="rt">${esc(t('ex_catalog'))}</div>
    <div class="list" id="dl">${skeleton()}</div></div>`;
  bindChips($('#sg'));
  const savedIds = new Set();
  try { (await gql(Q.saved)).savedDestinations.forEach((s) => savedIds.add(String(s.destination.id))); } catch (e) { if (ctx.stale()) return; }
  if (ctx.stale()) return;
  const list = $('#dl');
  const show = (arr, title) => { $('#rt').textContent = title; list.innerHTML = arr.length ? arr.map((d) => destRow(d, savedIds)).join('') : `<div class="empty"><p>${esc(t('ex_none'))}</p></div>`; };
  const load = async (s) => { list.innerHTML = skeleton(); try { show((await gql(Q.dests, { s: s || null })).destinations, t('ex_catalog')); } catch (e) { list.innerHTML = errBox(e); } };
  bindDestList(list, savedIds);
  let timer; $('#q').addEventListener('input', (e) => { clearTimeout(timer); timer = setTimeout(() => load(e.target.value.trim()), 300); });
  $('#sgo').addEventListener('click', async (e) => {
    const btn = e.currentTarget; const interests = picked($('#sg')); const b = parseFloat($('#sgb').value);
    if (!interests.length) { toast(t('sg_p'), true); return; }
    btn.disabled = true; list.innerHTML = skeleton();
    try { show((await gql(Q.reco, { i: Object.assign({ interests, limit: 4, language: lang }, b > 0 ? { budget: b } : {}) })).recommendDestinations, t('ex_suggested')); }
    catch (err) { list.innerHTML = errBox(err); }
    btn.disabled = false;
  });
  load('');
}

async function pageSaved(ctx) {
  main.innerHTML = `<div class="wrap page"><div class="page-head"><h1>${esc(t('saved_h'))}</h1><p>${esc(t('saved_p'))}</p></div><div class="list" id="dl">${skeleton(3)}</div></div>`;
  try {
    const arr = (await gql(Q.saved)).savedDestinations; if (ctx.stale()) return;
    const ids = new Set(arr.map((s) => String(s.destination.id)));
    const list = $('#dl');
    const empty = () => { list.outerHTML = `<div class="empty"><h3>${esc(t('saved_empty_h'))}</h3><p>${esc(t('saved_empty_p'))}</p><a class="btn" href="#/explore">${esc(t('saved_empty_l'))}</a></div>`; };
    if (!arr.length) { empty(); return; }
    list.innerHTML = arr.map((s) => destRow(s.destination, ids)).join('');
    bindDestList(list, ids, (row) => { row.remove(); if (!$('.item', list)) empty(); });
  } catch (e) { if (!ctx.stale()) $('#dl').innerHTML = errBox(e); }
}

/* ---- plan ---- */
function pagePlan(ctx) {
  const pre = prefill.get();
  main.innerHTML = `<div class="wrap page"><div class="page-head"><h1>${esc(t('pl_h'))}</h1><p>${esc(t('pl_p'))}</p></div>
  <div class="plan-grid">
    <form id="pf" novalidate>
      <label class="field"><span>${esc(t('f_country'))}</span><input name="country" required maxlength="100" placeholder="${esc(t('country_ph'))}" value="${esc(pre.country || '')}"></label>
      <div class="field"><span>${esc(t('f_days'))}</span><div class="stepper"><button type="button" data-s="-1" aria-label="-">&minus;</button><input name="days" type="number" min="1" max="21" value="${esc(pre.days || 5)}" aria-label="${esc(t('f_days'))}"><button type="button" data-s="1" aria-label="+">+</button></div></div>
      <div class="row2">
        <label class="field"><span>${esc(t('f_budget_cur'))}</span><input name="budget" type="number" min="1" step="50" required value="${esc(pre.budget || 1000)}"></label>
        <label class="field"><span>${esc(t('f_currency'))}</span><select name="currency">${['EUR', 'USD', 'TND', 'GBP'].map((c) => `<option${(pre.currency || 'EUR') === c ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
      </div>
      <div class="field"><span>${esc(t('f_interests'))}</span>${chips(pre.interests || [])}</div>
      <label class="field"><span>${esc(t('f_start'))}</span><input name="start" maxlength="100" placeholder="${esc(t('start_ph'))}"></label>
      <p id="perr" class="msg" role="alert" hidden></p>
      <button class="btn amber" type="submit" style="width:100%;font-size:18px;padding:14px">${esc(t('plan_cta'))}</button>
    </form>
    <div class="aside" id="aside"><h3>${esc(t('pl_aside_h'))}</h3><ul>${[1, 2, 3, 4].map((n) => `<li>${esc(t('pl_a' + n))}</li>`).join('')}</ul><p class="muted small">${esc(t('pl_note'))}</p></div>
  </div></div>`;
  const f = $('#pf'); bindChips(f);
  $$('.stepper button', f).forEach((b) => b.addEventListener('click', () => { const i = f.days; i.value = Math.min(21, Math.max(1, (parseInt(i.value, 10) || 1) + Number(b.dataset.s))); }));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('#perr'); err.hidden = true;
    const country = f.country.value.trim(); const days = parseInt(f.days.value, 10); const budget = parseFloat(f.budget.value);
    if (!country || !(days >= 1 && days <= 21) || !(budget > 0)) { err.textContent = t('pl_p'); err.hidden = false; return; }
    const nice = country.split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const input = { country: nice, days, budget, currency: f.currency.value, interests: picked(f), language: lang };
    if (f.start.value.trim()) input.startingPoint = f.start.value.trim();
    const btn = $('button[type=submit]', f); btn.disabled = true;
    const aside = $('#aside'); const msgs = [t('w1'), t('w2'), t('w3'), t('w4')]; let i = 0;
    aside.innerHTML = `<div class="working" role="status"><div class="big" id="wm">${esc(msgs[0])}</div><div class="bar2"><i></i></div><small>${esc(t('w_note'))}</small></div>`;
    const iv = setInterval(() => { i = Math.min(i + 1, msgs.length - 1); const w = $('#wm'); if (w) w.textContent = msgs[i]; }, 3500);
    cleanup = () => clearInterval(iv);
    try {
      const d = await gql(Q.plan, { i: input });
      clearInterval(iv); prefill.clear();
      if (!ctx.stale()) location.hash = '#/trips/' + d.createTripPlan.id;
    } catch (ex) {
      clearInterval(iv); if (ctx.stale()) return;
      btn.disabled = false; err.textContent = ex.message; err.hidden = false;
      aside.innerHTML = `<h3>${esc(t('pl_aside_h'))}</h3><ul>${[1, 2, 3, 4].map((n) => `<li>${esc(t('pl_a' + n))}</li>`).join('')}</ul>`;
    }
  });
}

/* ---- trips ---- */
const statusLabel = (s) => t(s);
const meter = (trip) => {
  const pct = Math.min(100, Math.round((trip.estimatedTotal / Math.max(trip.budget, 1)) * 100));
  return `<div class="meter${trip.withinBudget ? '' : ' over'}"><div class="track"><i style="width:${pct}%"></i></div>${esc(fmt(trip.estimatedTotal, trip.currency))} ${esc(t('of'))} ${esc(fmt(trip.budget, trip.currency))}</div>`;
};

async function pageTrips(ctx) {
  main.innerHTML = `<div class="wrap page"><div class="page-head split"><div><h1>${esc(t('tr_h'))}</h1><p>${esc(t('tr_p'))}</p></div><a class="btn amber" href="#/plan">${esc(t('nav_plan'))}</a></div>
    <div class="tabs" id="tt" role="tablist">${['all', 'planned', 'ongoing', 'completed'].map((s, i) => `<button role="tab" data-s="${s}" aria-selected="${i === 0}">${esc(t(s))}</button>`).join('')}</div>
    <div class="list" id="tl">${skeleton(3)}</div></div>`;
  let trips = [], filter = 'all';
  const draw = () => {
    const list = $('#tl'); const arr = trips.filter((x) => filter === 'all' || x.status === filter);
    if (!trips.length) { list.outerHTML = `<div class="empty" id="tl"><h3>${esc(t('tr_empty_h'))}</h3><p>${esc(t('tr_empty_p'))}</p><a class="btn" href="#/plan">${esc(t('tr_empty_l'))}</a></div>`; return; }
    list.innerHTML = arr.length ? arr.map((x) => `<article class="item trip" data-id="${esc(x.id)}">
      ${tile(x.country)}
      <div class="body"><h3><a href="#/trips/${esc(x.id)}">${esc(x.title)}</a></h3><div class="sub">${esc(x.country)} — ${x.days} ${esc(plural(x.days))}, ${esc(fdate(x.createdAt))}</div></div>
      ${meter(x)}
      <div class="status-cell"><span class="status ${esc(x.status)}">${esc(statusLabel(x.status))}</span></div>
      <button class="icon-btn" data-del aria-label="${esc(t('delete'))}: ${esc(x.title)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button>
    </article>`).join('') : `<div class="empty"><p>${esc(t('tr_empty_f'))}</p></div>`;
  };
  try { trips = (await gql(Q.trips)).trips; } catch (e) { if (!ctx.stale()) $('#tl').innerHTML = errBox(e); return; }
  if (ctx.stale()) return;
  draw();
  $('#tt').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.s; $$('#tt button').forEach((x) => x.setAttribute('aria-selected', String(x === b))); draw(); });
  $('.page', main).addEventListener('click', async (e) => {
    const d = e.target.closest('[data-del]'); if (!d) return;
    if (!confirm(t('delete_trip_q'))) return;
    const id = d.closest('.trip').dataset.id;
    try { await gql(Q.deleteTrip, { id }); trips = trips.filter((x) => String(x.id) !== String(id)); toast(t('deleted')); draw(); } catch (err) { toast(err.message, true); }
  });
}

async function pageTrip(m, q, ctx) {
  main.innerHTML = `<div class="wrap page">${skeleton(5)}</div>`;
  let trip;
  try { trip = (await gql(Q.trip, { id: m[1] })).trip; } catch (e) { if (!ctx.stale()) main.innerHTML = `<div class="wrap page">${errBox(e)}<a href="#/trips">${esc(t('back_trips'))}</a></div>`; return; }
  if (ctx.stale()) return;
  const days = (trip.itinerary && trip.itinerary.days) || [];
  const max = Math.max(1, ...days.map((d) => d.estimatedCost));
  main.innerHTML = `<div class="wrap page">
    <a class="crumb" href="#/trips">${esc(t('back_trips'))}</a>
    <div class="trip-head"><h1 id="tt">${esc(trip.title)}</h1>${trip.itinerary && trip.itinerary.summary ? `<p class="lead">${esc(trip.itinerary.summary)}</p>` : ''}</div>
    <div class="stats">
      <div class="stat"><b>${trip.days}</b><span>${esc(t('st_days'))}</span></div>
      <div class="stat"><b>${esc(fmt(trip.budget, trip.currency))}</b><span>${esc(t('st_budget'))}</span></div>
      <div class="stat"><b>${esc(fmt(trip.estimatedTotal, trip.currency))}</b><span>${esc(t('st_est'))}</span></div>
      <div class="stat"><label><span>${esc(t('st_status'))}</span><br><select id="st">${['planned', 'ongoing', 'completed'].map((s) => `<option value="${s}"${trip.status === s ? ' selected' : ''}>${esc(t(s))}</option>`).join('')}</select></label></div>
    </div>
    <p class="verdict ${trip.withinBudget ? 'ok' : 'bad'}">${esc(trip.withinBudget ? t('within') : t('over'))}</p>
    <div class="board days" id="days">${days.map((d, i) => `<div class="day${i === 0 ? ' open' : ''}">
      <button class="dhead" type="button" aria-expanded="${i === 0}"><span class="dn">${pad(d.dayNumber)}</span><span class="dl">${esc(d.location || '')}</span><span class="dt">${esc(d.title)}</span><span class="dc">${esc(fmt(d.estimatedCost, trip.currency))}</span><span class="chev" aria-hidden="true"></span><span class="dbar" aria-hidden="true"><i style="width:${Math.round((d.estimatedCost / max) * 100)}%"></i></span></button>
      <div class="dbody">${d.description ? `<p>${esc(d.description)}</p>` : ''}${(d.activities || []).length ? `<ul>${d.activities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}</div></div>`).join('')}</div>
    <div class="tools"><button class="btn ghost sm" id="ex">${esc(t('d_expand'))}</button><button class="btn ghost sm" id="rn">${esc(t('rename'))}</button><button class="btn ghost sm" id="pr">${esc(t('print'))}</button><button class="btn danger sm" id="dl">${esc(t('delete'))}</button></div>
    ${(trip.tips || []).length ? `<section class="tips"><h2>${esc(t('tips_h'))}</h2><ul>${trip.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
  </div>`;
  const wrap = $('#days'); let all = false;
  wrap.addEventListener('click', (e) => { const h = e.target.closest('.dhead'); if (!h) return; const d = h.parentElement; const o = d.classList.toggle('open'); h.setAttribute('aria-expanded', String(o)); });
  $('#ex').addEventListener('click', (e) => { all = !all; $$('.day', wrap).forEach((d) => { d.classList.toggle('open', all); $('.dhead', d).setAttribute('aria-expanded', String(all)); }); e.target.textContent = all ? t('d_collapse') : t('d_expand'); });
  $('#st').addEventListener('change', async (e) => { try { await gql(Q.updateTrip, { id: trip.id, i: { status: e.target.value } }); toast(t('status_saved')); } catch (err) { toast(err.message, true); } });
  $('#rn').addEventListener('click', async () => { const v = prompt(t('rename_q'), trip.title); if (!v || !v.trim() || v.trim() === trip.title) return; try { await gql(Q.updateTrip, { id: trip.id, i: { title: v.trim() } }); trip.title = v.trim(); $('#tt').textContent = trip.title; toast(t('renamed')); } catch (err) { toast(err.message, true); } });
  $('#pr').addEventListener('click', () => { $$('.day', wrap).forEach((d) => d.classList.add('open')); window.print(); });
  $('#dl').addEventListener('click', async () => { if (!confirm(t('delete_trip_q'))) return; try { await gql(Q.deleteTrip, { id: trip.id }); toast(t('deleted')); location.hash = '#/trips'; } catch (err) { toast(err.message, true); } });
}

/* ---- assistant ---- */
async function pageAssistant(m, q, ctx) {
  let convId = m[1] || null; let msgs = []; let convs = [];
  main.innerHTML = `<div class="wrap chat"><aside class="side" id="side"></aside><section class="main-chat">
    <button class="btn ghost sm hist-btn" id="hb" type="button">${esc(t('as_hist'))}</button>
    <div class="log" id="log" aria-live="polite"></div>
    <form class="composer" id="cf"><label class="sr" for="ci">${esc(t('as_ph'))}</label><textarea id="ci" rows="1" placeholder="${esc(t('as_ph'))}" maxlength="2000"></textarea><button class="btn" type="submit" id="cs">${esc(t('as_send'))}</button></form></section></div>`;
  const side = $('#side'), log = $('#log'), ci = $('#ci');
  const drawSide = () => {
    side.innerHTML = `<a class="btn" href="#/assistant" style="display:flex">${esc(t('as_new'))}</a>${convs.length ? convs.map((c) => `<div class="conv${String(c.id) === String(convId) ? ' on' : ''}"><a href="#/assistant/${esc(c.id)}">${esc(c.title)}</a><button class="icon-btn" data-del="${esc(c.id)}" aria-label="${esc(t('delete'))}: ${esc(c.title)}">&times;</button></div>`).join('') : `<p class="muted small">${esc(t('as_none'))}</p>`}`;
  };
  const drawLog = (typing) => {
    if (!msgs.length && !typing) {
      log.innerHTML = `<div class="starter"><h2>${esc(t('as_start_h'))}</h2><div class="chips">${[1, 2, 3, 4].map((n) => `<button type="button" class="chip" data-p="${n}">${esc(t('p' + n))}</button>`).join('')}</div></div>`;
    } else {
      log.innerHTML = msgs.map((x) => x.role === 'user' ? `<div class="m user">${esc(x.content)}</div>` : `<div class="m bot${x.err ? ' err' : ''}">${md(x.content)}</div>`).join('') + (typing ? '<div class="m bot"><span class="typing" aria-label="…"><i></i><i></i><i></i></span></div>' : '');
    }
    log.scrollTop = log.scrollHeight;
  };
  try {
    const [c, conv] = await Promise.all([gql(Q.convs), convId ? gql(Q.conv, { id: convId }) : Promise.resolve(null)]);
    if (ctx.stale()) return;
    convs = c.conversations; if (conv) msgs = conv.conversation.messages.map((x) => ({ role: x.role, content: x.content }));
  } catch (e) { if (!ctx.stale()) { if (convId) { location.hash = '#/assistant'; return; } main.innerHTML = `<div class="wrap page">${errBox(e)}</div>`; } return; }
  drawSide(); drawLog();
  let busy = false;
  const send = async (text) => {
    text = text.trim(); if (!text || busy) return; busy = true; $('#cs').disabled = true;
    msgs.push({ role: 'user', content: text }); ci.value = ''; ci.style.height = 'auto'; drawLog(true);
    try {
      const r = (await gql(Q.send, { i: { message: text, conversationId: convId || null } })).sendMessage;
      msgs.push({ role: 'assistant', content: r.content });
      if (!convId) { convId = String(r.conversation.id); history.replaceState(null, '', '#/assistant/' + convId); convs.unshift({ id: convId, title: r.conversation.title }); drawSide(); }
    } catch (e) { msgs.push({ role: 'assistant', content: e.message, err: true }); }
    busy = false; $('#cs').disabled = false; drawLog(); ci.focus();
  };
  $('#cf').addEventListener('submit', (e) => { e.preventDefault(); send(ci.value); });
  ci.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ci.value); } });
  ci.addEventListener('input', () => { ci.style.height = 'auto'; ci.style.height = Math.min(ci.scrollHeight, 140) + 'px'; });
  log.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) send(t('p' + b.dataset.p)); });
  $('#hb').addEventListener('click', () => side.classList.toggle('show'));
  side.addEventListener('click', async (e) => {
    const d = e.target.closest('[data-del]'); if (!d) return;
    if (!confirm(t('as_del_q'))) return;
    try { await gql(Q.delConv, { id: d.dataset.del }); if (String(d.dataset.del) === String(convId)) location.hash = '#/assistant'; else { convs = convs.filter((c) => String(c.id) !== d.dataset.del); drawSide(); } } catch (err) { toast(err.message, true); }
  });
  if (!convId) ci.focus();
}

/* ---- account ---- */
async function pageAccount(ctx) {
  main.innerHTML = `<div class="wrap page"><div class="page-head"><h1>${esc(t('acc_h'))}</h1></div>${skeleton(2)}</div>`;
  try {
    const me = (await gql(Q.me)).me; if (ctx.stale()) return;
    main.innerHTML = `<div class="wrap page"><div class="page-head"><h1>${esc(t('acc_h'))}</h1></div>
      <dl class="kv"><div><dt>${esc(t('acc_name'))}</dt><dd>${esc(me.fullName)}</dd></div><div><dt>${esc(t('acc_email'))}</dt><dd>${esc(me.email)}</dd></div><div><dt>${esc(t('acc_since'))}</dt><dd>${esc(fdate(me.createdAt))}</dd></div><div><dt>${esc(t('acc_lang'))}</dt><dd>${lang === 'fr' ? 'Français' : 'English'}</dd></div></dl>
      <button class="btn ghost" id="lo">${esc(t('signout'))}</button></div>`;
    $('#lo').addEventListener('click', () => { logout(false); toast(t('signed_out')); });
  } catch (e) { if (!ctx.stale()) main.innerHTML = `<div class="wrap page">${errBox(e)}</div>`; }
}

/* ------------------------------------------------------------------ router */
const routes = [
  [/^\/$/, (m, q, c) => pageHome(c), false],
  [/^\/login$/, (m, q, c) => pageLogin(c), false],
  [/^\/explore$/, (m, q, c) => pageExplore(c), true],
  [/^\/saved$/, (m, q, c) => pageSaved(c), true],
  [/^\/plan$/, (m, q, c) => pagePlan(c), true],
  [/^\/trips$/, (m, q, c) => pageTrips(c), true],
  [/^\/trips\/(\d+)$/, (m, q, c) => pageTrip(m, q, c), true],
  [/^\/assistant(?:\/(\d+))?$/, (m, q, c) => pageAssistant(m, q, c), true],
  [/^\/account$/, (m, q, c) => pageAccount(c), true],
];
const titles = { '/': '', '/login': 'signin', '/explore': 'nav_explore', '/saved': 'nav_saved', '/plan': 'nav_plan', '/trips': 'nav_trips', '/assistant': 'nav_assistant', '/account': 'acc_h' };

async function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const id = ++routeId; const ctx = { id, stale: () => id !== routeId };
  const raw = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const found = routes.map((r) => ({ r, m: raw.match(r[0]) })).find((x) => x.m);
  const path = found ? raw : '/';
  if (found && found.r[2] && !token) { nextHash = location.hash; location.hash = '#/login'; return; }
  nav.classList.remove('open');
  renderNav(path);
  const base = '/' + (raw.split('/')[1] || '');
  document.title = titles[base] ? t(titles[base]) + ' — TravelTech' : 'TravelTech';
  main.setAttribute('aria-busy', 'true');
  try {
    if (!found) { location.hash = '#/'; return; }
    await found.r[1](found.m, null, ctx);
  } catch (e) {
    if (!ctx.stale()) { main.innerHTML = `<div class="wrap page">${errBox(e, true)}</div>`; const b = $('[data-retry]'); if (b) b.addEventListener('click', route); }
  }
  main.removeAttribute('aria-busy');
  if (!ctx.stale()) { window.scrollTo(0, 0); }
}
window.addEventListener('hashchange', route);
route();
})();
