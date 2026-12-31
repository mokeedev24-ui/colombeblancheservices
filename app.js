{
/* ================= Colombe Blanche Services SARL — site ================= */
const SHELL = "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Colombe Blanche Services SARL</title>\n<meta name=\"claude:search\" content=\"Site officiel de Colombe Blanche Services SARL, entreprise multisectorielle de la R\u00e9publique D\u00e9mocratique du Congo. Il pr\u00e9sente cinq p\u00f4les (g\u00e9nie civil, transport, vente et services, commerce g\u00e9n\u00e9ral, import-export) avec leurs options, les r\u00e9alisations en photos, l'organigramme et les partenaires, plus un formulaire de devis. Un espace administration r\u00e9serv\u00e9 permet de g\u00e9rer les images et les publicit\u00e9s de l'accueil.\">\n<meta name=\"theme-color\" content=\"#0f172a\">\n<link rel=\"manifest\" href=\"manifest.webmanifest?v=202612310223\">\n<link rel=\"icon\" type=\"image/png\" href=\"img/favicon.png\">\n<link rel=\"apple-touch-icon\" href=\"img/apple-touch-icon.png\">\n<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-title\" content=\"Colombe Blanche\">\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@500;700&display=swap\">\n<link rel=\"stylesheet\" href=\"styles.css?v=202612310223\">\n</head>\n<body style=\"background:#DCE3ED\">\n<div id=\"app\"><div style=\"min-height:100vh;display:grid;place-items:center;background:#020617;color:#fff;font:700 20px sans-serif\">Colombe Blanche Services SARL</div></div>\n<script id=\"cb-state\" type=\"application/json\">__STATE__</script>\n<script src=\"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js\"></script>\n<script src=\"supa-config.js?v=202612310223\"></script>\n<script src=\"content.js?v=202612310223\"></script>\n<script src=\"app.js?v=202612310223\"></script>\n</body>\n</html>\n";
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const safeUrl = u => (typeof u === 'string' && (/^https:\/\//.test(u) || /^\/_blob\/[\w.-]+$/.test(u) || /^img\/[\w.-]+$/.test(u) || /^#[\w-]+$/.test(u))) ? u : '';

/* ---------- état publié (embarqué dans la page) ---------- */
let PUB = {};
try { PUB = JSON.parse($('#cb-state').textContent) || {}; } catch (e) { PUB = {}; }
const DEF_COMPANY = {
  name: 'COLOMBE BLANCHE SERVICES SARL',
  office: 'Immeuble Elite, 1er étage, N°167, Av. Kato / Huilerie, Kinshasa',
  siege: 'Avenue Kitega n°17 A, Quartier Mozindo, Commune de Barumbu, Kinshasa',
  phone1: '+243 858 122 258', phone2: '+243 821 818 543',
  email: 'contact@colombeblancheservices.tech', whatsapp: '243858122258',
  rccm: 'CD/KNG/RCCM/24-2-3254', idnat: '01-C1006-N61590E', nif: 'A2505199E', cnss: '1016367400',
  acte: '24/KNG/IM/453464', gerant: 'Ir. Elie INKAMBA MOYOKA'
};
const blank = () => ({ v: 1, company: {}, hidden: {}, captions: {}, replaced: {}, added: [], ads: [], jobs: [], reviews: [], links: {}, plinks: 'admin', log: [], org: { dg: '', div: {}, team: [] } });
const ART_TXT = window.CB_ARTICLES || {};
/* Supabase : connexion des administrateurs sur le domaine */
const SUPA_CFG = window.CB_SUPA || {};
const SB = (!window.claude && SUPA_CFG.url && SUPA_CFG.key && window.supabase) ? window.supabase.createClient(SUPA_CFG.url, SUPA_CFG.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' } }) : null;
let SB_EMAIL = '', login = { email: '', sent: false, busy: false, msg: '' };
function norm(s) { const b = blank(); s = s && typeof s === 'object' ? s : {}; for (const k in b) if (s[k] === undefined) s[k] = b[k]; s.org = Object.assign(b.org, s.org || {}); return s; }
PUB = norm(PUB);
let S = PUB; // état affiché (brouillon admin si présent)
const DRAFT_KEY = 'cb-draft-v1';
let draftDirty = false;
try { const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); if (d && d.state) { S = norm(d.state); draftDirty = JSON.stringify(S) !== JSON.stringify(PUB); if (!draftDirty) localStorage.removeItem(DRAFT_KEY); } } catch (e) {}
const C = () => Object.assign({}, DEF_COMPANY, S.company || {});

/* ---------- icônes ---------- */
const P = {
  crane: '<path d="M4 21h8M7 21V4l12 3M7 4l-3 4h3M19 7v5m-2 0h4v3h-4z"/><path d="M7 9l5-3M7 14l5-5M7 19l5-5"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  cart: '<path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  building: '<path d="M4 21V5l8-3v19M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',
  road: '<path d="M8 3L4 21M16 3l4 18M12 4v3M12 10v4M12 17v3"/>',
  cone: '<path d="M10 3h4l5 16H5zM7.5 11h9M6 16h12M3 21h18"/>',
  home: '<path d="M3 11l9-7 9 7M5 10v11h14V10M10 21v-6h4v6"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  inb: '<path d="M12 3v12m0 0l-5-5m5 5l5-5M4 17v4h16v-4"/>',
  outb: '<path d="M12 21V9m0 0l-5 5m5-5l5 5M4 7V3h16v4"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2.5.5 4 2.5 4 6"/>'
};
const ico = (n, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- images de la présentation (fidèles au fichier) ---------- */
const IMGS = [
  { id: 'p3', sec: 'accueil', src: 'img/p3.jpg', cap: 'Kinshasa — siège des activités de Colombe Blanche Services' },
  { id: 'p5', sec: 'presentation', src: 'img/p5.jpg', cap: 'Séance de travail de l’équipe' },
  { id: 'p6', sec: 'historique', src: 'img/p6.jpg', cap: 'Rencontre institutionnelle' },
  { id: 'p7', sec: 'historique', src: 'img/p7.jpg', cap: 'Nos équipes techniques sur chantier' },
  { id: 'p8', sec: 'mission', src: 'img/p8.jpg', cap: 'Engin de chantier en intervention' },
  { id: 'p9', sec: 'realisations', g: 'Matériaux', src: 'img/p9.jpg', cap: 'Manutention et stockage de ciment' },
  { id: 'p10', sec: 'realisations', g: 'Terrassement', src: 'img/p10.jpg', cap: 'Chargeuse en terrassement de terrain' },
  { id: 'p11', sec: 'realisations', g: 'Bâtiment', src: 'img/p11.jpg', cap: 'Finitions intérieures et faux plafond' },
  { id: 'p12', sec: 'realisations', g: 'Bâtiment', src: 'img/p12.jpg', cap: 'Bâtiment en élévation avec portail' },
  { id: 'p13', sec: 'realisations', g: 'Terrain', src: 'img/p13.jpg', cap: 'Visite et suivi sur le terrain' },
  { id: 'p14', sec: 'realisations', g: 'Construction', src: 'img/p14.jpg', cap: 'Structure en charpente métallique' },
  { id: 'p15', sec: 'realisations', g: 'Bâtiment', src: 'img/p15.jpg', cap: 'Guérite et aménagement d’entrée' },
  { id: 'p16', sec: 'realisations', g: 'Fondations', src: 'img/p16.jpg', cap: 'Fondations en moellons' },
  { id: 'p17', sec: 'realisations', g: 'Équipes', src: 'img/p17.jpg', cap: 'Équipe de chantier' },
  { id: 'p18', sec: 'realisations', g: 'Bâtiment', src: 'img/p18.jpg', cap: 'Élévation des murs sur échafaudage' },
  { id: 'p19', sec: 'realisations', g: 'Construction', src: 'img/p19.jpg', cap: 'Contrôle du ferraillage de dalle' },
  { id: 'p20', sec: 'realisations', g: 'Bâtiment', src: 'img/p20.jpg', cap: 'Escalier en béton armé' },
  { id: 'p21', sec: 'realisations', g: 'Matériaux', src: 'img/p21.jpg', cap: 'Approvisionnement du chantier en matériaux' },
  { id: 'p22', sec: 'realisations', g: 'Fondations', src: 'img/p22.jpg', cap: 'Implantation et fondations' },
  { id: 'p23', sec: 'realisations', g: 'Construction', src: 'img/p23.jpg', cap: 'Coffrage et ferraillage' },
  { id: 'p24', sec: 'realisations', g: 'Construction', src: 'img/p24.jpg', cap: 'Dalle ferraillée avant coulage' },
  { id: 'p25', sec: 'realisations', g: 'Matériaux', src: 'img/p25.jpg', cap: 'Stock de matériaux en entrepôt' },
  { id: 'p26', sec: 'realisations', g: 'Construction', src: 'img/p26.jpg', cap: 'Supervision technique de la dalle' },
  { id: 'p27', sec: 'realisations', g: 'Équipes', src: 'img/p27.jpg', cap: 'Équipe technique et encadrement' },
  { id: 'p28', sec: 'realisations', g: 'Fondations', src: 'img/p28.jpg', cap: 'Soubassement et murs de fondation' },
  { id: 'p30', sec: 'commandement', src: 'img/p30.jpg', cap: 'Ouvrage en cours d’élévation' },
  { id: 'v12', sec: 'vitrine', src: 'img/p12.jpg', cap: 'Bâtiment en élévation' },
  { id: 'v19', sec: 'vitrine', src: 'img/p19.jpg', cap: 'Contrôle du ferraillage sur chantier' },
  { id: 'v10', sec: 'vitrine', src: 'img/p10.jpg', cap: 'Engin de terrassement en action' },
  { id: 'v18', sec: 'vitrine', src: 'img/p18.jpg', cap: 'Élévation des murs' },
  { id: 'v20', sec: 'vitrine', src: 'img/p20.jpg', cap: 'Escalier en béton armé livré' },
  ...[['2','AS Capital'],['31','MOJES'],['32','Futuro-Tech Congo'],['33','AS Travel'],['34','AS Mining'],['35','AS Global Energy'],['36','AS Immo & Construction'],['37','AS Sport & Musique'],['38','AS Mode Style'],['39','AS Smart Agency'],['40','Max Italian Style Teamwear'],['41','Kisalu Santé'],['42','Anser'],['43','JP Silva Comércio & Serviços Lda'],['44','SATDL']]
    .map(([n, c]) => ({ id: 'l' + n, sec: 'partenaires', src: `img/partenaire${n}.jpg`, cap: c }))
];
const SECS = { accueil: 'Bannière d’accueil', presentation: 'Présentation', historique: 'Brève historique', mission: 'Mission et objectifs', vitrine: 'Bandeaux de l’accueil', realisations: 'Réalisations', commandement: 'Chaîne de commandement', partenaires: 'Partenaires' };
function allImgs() {
  return [...IMGS.map(i => ({ ...i, def: true })), ...(S.added || []).map(a => ({ ...a, def: false }))]
    .map(i => ({ ...i, src: safeUrl(S.replaced[i.id]) || safeUrl(i.src), cap: S.captions[i.id] ?? i.cap, off: !!S.hidden[i.id] }));
}
const imgs = sec => allImgs().filter(i => i.sec === sec && !i.off && i.src);
const img1 = id => allImgs().find(i => i.id === id && !i.off);

/* ---------- les 5 pôles ---------- */
const POLES = [
 { id: 'genie-civil', name: 'Génie civil', icon: 'crane', img: 'p14', short: 'Construction, travaux publics, routes et bâtiments, du bureau d’études à la livraison.',
   intro: 'Un bureau d’études, des ouvriers qualifiés et des engins pour mener vos projets de construction de la conception à la remise des clés, partout en RDC.',
   options: [
    { name: 'Construction', icon: 'building', desc: 'Construction neuve de bâtiments, de routes et de tout ouvrage, en entreprise générale ou par lots.',
      subs: [
       { t: 'Bureau d’études', d: 'La phase qui sécurise le projet avant le premier coup de pelle.', items: ['Études de faisabilité', 'Plans architecturaux et structurels', 'Devis quantitatif et estimatif', 'Topographie et implantation'], more: ['Études géotechniques (avec laboratoire partenaire)', 'Dossiers de permis de construire', 'Planning de travaux'] },
       { t: 'Gros œuvre', d: 'Structure et ossature de l’ouvrage.', items: ['Terrassement et fouilles', 'Fondations (semelles, radiers, moellons)', 'Béton armé : poteaux, poutres, dalles', 'Maçonnerie en blocs et briques'], more: ['Charpente métallique', 'Charpente bois et toiture', 'Étanchéité'] },
       { t: 'Ouvrages industriels', d: 'Bâtiments de grande portée pour l’activité économique.', items: ['Entrepôts et hangars', 'Ateliers et usines', 'Structures métalliques', 'Dalles industrielles'], more: ['Clôtures d’enceinte', 'Guérites et postes de garde', 'Parkings et aires de stockage'] },
       { t: 'Suivi et contrôle', d: 'Qualité, délais et budget tenus.', items: ['Direction et suivi de chantier', 'Contrôle qualité des matériaux', 'Contrôle du ferraillage avant coulage', 'Rapports d’avancement au client'] },
       { t: 'Clé en main', d: 'Un seul interlocuteur du plan à la livraison.', items: ['Conception + réalisation', 'Approvisionnement des matériaux', 'Réception et levée des réserves'] }
      ] },
    { name: 'Travaux publics', icon: 'cone', desc: 'Ouvrages d’intérêt collectif pour l’État, les provinces, les communes et les entreprises.',
      subs: [
       { t: 'Assainissement et drainage', items: ['Caniveaux et collecteurs', 'Dalots et buses', 'Lutte antiérosive', 'Bassins de rétention'] },
       { t: 'Ouvrages d’art', items: ['Ponts et passerelles', 'Murs de soutènement', 'Dalots de franchissement'], more: ['Réhabilitation d’ouvrages existants'] },
       { t: 'Eau et réseaux', items: ['Adduction d’eau potable', 'Forages et réservoirs', 'Réseaux enterrés', 'Branchements'] },
       { t: 'Aménagements', items: ['Viabilisation de terrains et lotissements', 'Aménagement de places publiques', 'Marchés et équipements collectifs', 'Terrassements de masse'] },
       { t: 'Équipements publics', items: ['Écoles', 'Centres de santé', 'Bâtiments administratifs'] }
      ] },
    { name: 'Routes', icon: 'road', desc: 'Création, revêtement et entretien des routes urbaines et rurales.',
      subs: [
       { t: 'Routes neuves', items: ['Études de tracé', 'Terrassement et plateforme', 'Couche de fondation et de base', 'Compactage'] },
       { t: 'Revêtements', items: ['Enrobés et bitume', 'Pavés autobloquants', 'Béton routier', 'Routes en terre stabilisée'] },
       { t: 'Voirie urbaine', items: ['Avenues et rues de quartier', 'Trottoirs et bordures', 'Carrefours', 'Parkings'] },
       { t: 'Entretien et réhabilitation', items: ['Rebouchage de nids-de-poule', 'Reprofilage', 'Curage des fossés', 'Réhabilitation de tronçons'] },
       { t: 'Sécurité routière', items: ['Signalisation verticale', 'Marquage au sol', 'Glissières', 'Ralentisseurs'] },
       { t: 'Pistes rurales', items: ['Pistes de desserte agricole', 'Ouvrages de franchissement', 'Désenclavement de villages'] }
      ] },
    { name: 'Bâtiment', icon: 'home', desc: 'Tout ce qui concerne le bâtiment : neuf, rénovation, finitions et entretien.',
      subs: [
       { t: 'Résidentiel', items: ['Maisons individuelles', 'Villas', 'Immeubles à appartements', 'Extensions et étages'] },
       { t: 'Tertiaire et commercial', items: ['Bureaux', 'Boutiques et galeries', 'Hôtels', 'Églises et salles polyvalentes'] },
       { t: 'Second œuvre', items: ['Électricité', 'Plomberie et sanitaires', 'Carrelage', 'Peinture'], more: ['Faux plafonds', 'Menuiserie bois, alu et métallique', 'Vitrerie'] },
       { t: 'Rénovation', items: ['Réhabilitation de bâtiments', 'Mise aux normes', 'Ravalement de façades', 'Réfection de toitures'] },
       { t: 'Clôtures et abords', items: ['Murs de clôture', 'Portails', 'Guérites', 'Pavage de cours'] },
       { t: 'Entretien', items: ['Maintenance préventive', 'Petits travaux', 'Contrats d’entretien'] }
      ] }
   ], gal: ['p14', 'p16', 'p19', 'p23', 'p24', 'p18', 'p20', 'p12', 'p11', 'p15', 'p22', 'p30'] },

 { id: 'transport', name: 'Transport', icon: 'truck', img: '', short: 'Transport de marchandises et transport de personnes, en ville comme entre provinces.',
   intro: 'Le transport de marchandises est notre activité principale : matériaux, conteneurs, engins et distribution. Nous disposons également d’une branche transport de personnes opérationnelle : mobilité à la demande, lignes de bus, navettes et transport du personnel.',
   options: [
    { name: 'Transport de marchandises', icon: 'truck', desc: 'Notre cœur de métier : déplacer vos biens en sécurité, à temps, en ville comme entre provinces.',
      subs: [
       { t: 'Fret routier', d: 'Camions adaptés à chaque charge.', items: ['Camions plateaux', 'Camions bennes', 'Camions bâchés', 'Porte-conteneurs'], more: ['Transport de charges lourdes', 'Convois exceptionnels (avec autorisations)'] },
       { t: 'Matériaux de construction', items: ['Ciment, fer à béton, tôles', 'Sable, gravier, moellons', 'Blocs et briques', 'Livraison directe sur chantier'] },
       { t: 'Conteneurs et port', items: ['Enlèvement au port ou à l’entrepôt', 'Acheminement vers Kinshasa et l’intérieur', 'Retour des conteneurs vides'] },
       { t: 'Distribution et logistique', items: ['Livraison urbaine', 'Distribution aux commerces', 'Stockage temporaire', 'Gestion des tournées'] },
       { t: 'Interprovincial', items: ['Liaisons Kinshasa – provinces', 'Groupage de marchandises', 'Suivi de l’expédition'] },
       { t: 'Engins et déménagement', items: ['Transport d’engins de chantier', 'Location d’engins avec chauffeur', 'Déménagement d’entreprises', 'Déménagement de particuliers'] }
      ] },
    { name: 'Transport de personnes', icon: 'bus', desc: 'Une branche opérationnelle : mobilité urbaine à la demande, grands bus et minibus, navettes et transport du personnel.',
      subs: [
       { t: 'Mobilité à la demande', d: 'Réservation de course par application mobile ou par téléphone.', items: ['Courses en ville', 'Véhicules confort', 'Paiement simple', 'Chauffeurs formés'] },
       { t: 'Lignes de bus', d: 'Grands bus et minibus pour le transport collectif.', items: ['Lignes urbaines', 'Lignes interurbaines', 'Horaires réguliers', 'Arrêts identifiés'] },
       { t: 'Transport du personnel', items: ['Navettes d’entreprise', 'Ramassage du personnel', 'Contrats mensuels'] },
       { t: 'Navettes et location', items: ['Transport scolaire', 'Événements et cérémonies', 'Location de bus avec chauffeur', 'Transferts aéroport'] }
      ] }
   ], gal: [] },

 { id: 'vente-services', name: 'Vente & services', icon: 'bag', img: 'p9', short: 'Vente de produits et prestations de services pour entreprises, institutions et particuliers.',
   intro: 'Deux métiers complémentaires : fournir les bons produits, et mettre à votre disposition des équipes et des moyens pour exécuter vos besoins.',
   options: [
    { name: 'Vente de produits', icon: 'cart', desc: 'Fourniture de produits de qualité, livrés à votre adresse.',
      subs: [
       { t: 'Matériaux de construction', items: ['Ciment', 'Fer à béton', 'Tôles et profilés', 'Agrégats : sable, gravier'], more: ['Blocs et pavés', 'Carreaux et sanitaires', 'Peintures'] },
       { t: 'Quincaillerie et outillage', items: ['Outillage manuel et électrique', 'Visserie et fixations', 'Plomberie et électricité', 'Équipements de protection individuelle'] },
       { t: 'Bureau et informatique', items: ['Fournitures de bureau', 'Matériel informatique', 'Mobilier de bureau', 'Consommables'] },
       { t: 'Grande consommation', items: ['Produits alimentaires', 'Boissons', 'Produits d’entretien', 'Hygiène'] },
       { t: 'Agricole', items: ['Semences et intrants', 'Petit matériel agricole', 'Produits agricoles locaux'] },
       { t: 'Modes de vente', items: ['Vente en gros', 'Demi-gros', 'Commande sur mesure', 'Livraison'] }
      ] },
    { name: 'Prestation de services', icon: 'tool', desc: 'Nos équipes et nos moyens au service de vos opérations.',
      subs: [
       { t: 'Main-d’œuvre qualifiée', items: ['Maçons, ferrailleurs, coffreurs', 'Électriciens, plombiers', 'Soudeurs, menuisiers', 'Chefs d’équipe'] },
       { t: 'Location de matériel', items: ['Engins de chantier', 'Bétonnières, vibreurs', 'Échafaudages', 'Groupes électrogènes'] },
       { t: 'Maintenance technique', items: ['Entretien de bâtiments', 'Maintenance électrique', 'Plomberie', 'Climatisation'] },
       { t: 'Nettoyage et entretien', items: ['Nettoyage de bureaux', 'Nettoyage de fin de chantier', 'Entretien d’espaces verts'] },
       { t: 'Conseil et accompagnement', items: ['Gestion de projets', 'Montage de dossiers d’appels d’offres', 'Accompagnement administratif d’entreprises'] },
       { t: 'Approvisionnement', items: ['Achats pour le compte de clients', 'Recherche de fournisseurs', 'Logistique de livraison'] }
      ] }
   ], gal: ['p9', 'p21', 'p25'] },

 { id: 'commerce', name: 'Commerce général', icon: 'cart', img: 'p25', short: 'Achat et revente de toutes sortes de marchandises légales en RDC.',
   intro: 'Achat et revente de toutes sortes de marchandises, en gros comme au détail, dans le respect des lois de la République Démocratique du Congo.',
   options: [
    { name: 'Achat et revente de marchandises', icon: 'box', desc: 'Nous achetons, stockons et revendons une large gamme de produits.',
      subs: [
       { t: 'Construction', items: ['Ciment, fer, tôles', 'Matériaux de finition', 'Sanitaires et carrelage'] },
       { t: 'Alimentaire', items: ['Denrées de base : riz, farine, sucre, huile', 'Conserves', 'Boissons'] },
       { t: 'Manufacturé', items: ['Électroménager', 'Électronique', 'Textile et habillement', 'Articles ménagers'] },
       { t: 'Véhicules et pièces', items: ['Pièces détachées', 'Pneumatiques', 'Lubrifiants'] },
       { t: 'Produits locaux', items: ['Produits agricoles congolais', 'Artisanat', 'Produits transformés localement'] },
       { t: 'Équipements', items: ['Équipements professionnels', 'Matériel de bureau', 'Groupes électrogènes et énergie solaire'] }
      ] },
    { name: 'Modes de commerce', icon: 'cart', desc: 'Des formules adaptées à chaque client.',
      subs: [
       { t: 'Gros et demi-gros', items: ['Grossistes et revendeurs', 'Tarifs dégressifs', 'Livraison par camion'] },
       { t: 'Détail', items: ['Particuliers', 'Petits commerces', 'Points de vente'] },
       { t: 'Sur commande', items: ['Recherche du produit demandé', 'Négociation des prix', 'Livraison à date convenue'] },
       { t: 'Marchés publics et institutions', items: ['Fournitures aux administrations', 'ONG et organisations', 'Entreprises'] }
      ] }
   ], gal: ['p25', 'p9', 'p21'] },

 { id: 'import-export', name: 'Import-export', icon: 'globe', img: '', short: 'Faire entrer des produits en RDC, et en faire sortir vers le monde.',
   intro: 'Nous relions la RDC au reste du monde : importation de ce dont le pays a besoin, exportation de ce que le pays produit, avec toutes les formalités prises en charge.',
   options: [
    { name: 'Faire entrer des produits en RDC', icon: 'inb', desc: 'Importation de bout en bout : du fournisseur étranger à votre porte.',
      subs: [
       { t: 'Recherche de fournisseurs', items: ['Asie', 'Moyen-Orient', 'Europe', 'Afrique'], more: ['Vérification des fournisseurs', 'Échantillons', 'Négociation des prix et délais'] },
       { t: 'Produits importés', items: ['Matériaux et équipements de construction', 'Engins et véhicules', 'Produits manufacturés', 'Denrées alimentaires'] },
       { t: 'Achat et paiement', items: ['Commande pour le compte du client', 'Contrôle avant expédition', 'Documents commerciaux'] },
       { t: 'Fret international', items: ['Maritime (conteneurs)', 'Aérien', 'Routier régional'] },
       { t: 'Dédouanement', items: ['Préparation des documents', 'Suivi avec commissionnaire agréé', 'Droits et taxes', 'Sortie des marchandises'] },
       { t: 'Livraison finale', items: ['Transport jusqu’à Kinshasa', 'Acheminement en province', 'Stockage'] }
      ] },
    { name: 'Faire sortir des produits de la RDC', icon: 'outb', desc: 'Exportation des produits congolais vers les marchés régionaux et internationaux.',
      subs: [
       { t: 'Produits agricoles', items: ['Café', 'Cacao', 'Huile de palme', 'Autres produits agricoles'] },
       { t: 'Produits transformés', items: ['Produits agroalimentaires', 'Artisanat congolais', 'Bois transformé (avec permis)'] },
       { t: 'Recherche d’acheteurs', items: ['Prospection de clients étrangers', 'Négociation des contrats', 'Échantillons'] },
       { t: 'Formalités d’exportation', items: ['Licences et autorisations', 'Certificats d’origine', 'Contrôles phytosanitaires', 'Déclaration en douane'] },
       { t: 'Expédition', items: ['Groupage et conditionnement', 'Fret maritime, aérien, routier', 'Suivi jusqu’à destination'] }
      ] }
   ], gal: ['p9', 'p25'] }
];
const STEPS = [['Demande', 'Vous décrivez votre besoin'], ['Étude', 'Visite, analyse, faisabilité'], ['Devis', 'Offre claire et détaillée'], ['Exécution', 'Réalisation suivie et contrôlée'], ['Livraison', 'Réception et suivi après livraison']];

/* ---------- divisions (présentation, diapo 10) ---------- */
const DIVS = [
  { id: 'gc', pole: 'genie-civil', name: 'Génie civil', hook: 'Bâtiments, routes et ouvrages publics : notre méthode, nos équipes, nos engagements.' },
  { id: 'tr', pole: 'transport', name: 'Transport', hook: 'Marchandises et personnes : notre organisation, notre flotte et nos règles de sécurité.' },
  { id: 'vs', pole: 'vente-services', name: 'Services et vente', hook: 'Produits et prestations : comment nous fournissons et intervenons pour vous.' },
  { id: 'cg', pole: 'commerce', name: 'Commerce général', hook: 'Achat, stockage et revente : un commerce légal, transparent et bien approvisionné.' },
  { id: 'ie', pole: 'import-export', name: 'Import et export', hook: 'De vos fournisseurs étrangers à votre porte, et des produits congolais vers le monde.' }
];

/* ---------- application installable (PWA) ---------- */
let installEvt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
const canInstall = () => !window.claude && !isStandalone() && (!!installEvt || isIOS());
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; render(true); });
addEventListener('appinstalled', () => { installEvt = null; render(true); });
if (!window.claude && 'serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => { navigator.serviceWorker.register('sw.js').then(r => setInterval(() => r.update(), 60 * 60 * 1000)).catch(() => {}); });

/* ---------- navigation ---------- */
let ADMIN = false, ART = null, ASSETS = null;
const MENU = [
  ['accueil', 'Accueil'],
  ['entreprise', 'L’entreprise', [['entreprise:e-qui', 'Qui sommes-nous'], ['entreprise:e-mission', 'Mission et valeurs'], ['entreprise:e-gouv', 'Gouvernance'], ['entreprise:e-id', 'Fiche juridique'], ['accueil:s-historique', 'Notre histoire']]],
  ['realisations', 'Réalisations'],
  ['partenaires', 'Partenaires'],
  ['actualites', 'Actualités'],
  ['carrieres', 'Carrières'],
  ['faq', 'FAQ'],
  ];
function header(route) {
  const on = h => route === h ? 'on' : '';
  return `<header class="top"><div class="wrap">
  <a class="brand" href="#accueil"><img src="img/logo-light.png" alt="Logo Colombe Blanche Services"><span><b>Colombe <em>Blanche</em></b><small>Services SARL · RDC</small></span></a>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
  <nav class="nav" id="nav">${MENU.map(([h, t, sub]) => sub
    ? `<div class="dd"><a href="#${h}" class="${on(h)}">${esc(t)} <span aria-hidden="true">▾</span></a><div class="ddm">${sub.map(([to, st]) => `<a href="#${to.split(':')[0]}" data-to="${to}">${esc(st)}</a>`).join('')}</div></div>`
    : `<a href="#${h}" class="${on(h)}">${esc(t)}</a>`).join('')}
  ${ADMIN ? `<a href="#admin" class="adm ${on('admin')}">Administration</a>` : ''}${canInstall() ? `<a href="#" class="inst" data-install="1">${ico('inb')} Installer l’app</a>` : ''}
  <a href="#contact" class="cta" data-general="1">Contactez-nous</a></nav></div></header>`;
}
function footer() {
  const c = C();
  return `<footer><div class="wrap"><div class="cols">
  <div><img src="img/logo-light.png" alt="" style="width:150px;margin-bottom:14px"><p>Entreprise multisectorielle de droit congolais, au service du développement de la RDC et au-delà : travail bien fait, respect des accords et transparence.</p></div>
  <div><h4>Entreprise</h4><ul><li><a href="#entreprise">Qui sommes-nous</a></li><li><a href="#entreprise" data-to="entreprise:e-gouv">Gouvernance</a></li><li><a href="#realisations">Réalisations</a></li><li><a href="#partenaires">Partenaires</a></li></ul></div>
  <div><h4>Ressources</h4><ul><li><a href="#actualites">Actualités</a></li><li><a href="#carrieres">Carrières</a></li><li><a href="#faq">Questions fréquentes</a></li><li><a href="#contact" data-general="1">Contactez-nous</a></li></ul></div>
  <div><h4>Contact</h4>${canInstall() ? `<button class="btn sm nuit" data-install="1" style="margin-bottom:10px">${ico('inb')} Installer l’application</button><br>` : ''}<a class="btn wa" href="${esc(waLink())}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a><ul style="margin-top:14px"><li style="overflow-wrap:anywhere">${esc(c.email)}</li><li>${esc(c.office)}</li></ul></div>
  </div><div class="base"><span>© ${new Date().getFullYear()} ${esc(c.name)} · RCCM ${esc(c.rccm)} · Id. Nat ${esc(c.idnat)}</span><span>Société à responsabilité limitée régie par l’Acte uniforme OHADA · <a href="#admin">Espace administration</a></span></div></div></footer>`;
}
const waLink = (txt) => 'https://wa.me/' + String(C().whatsapp).replace(/\D/g, '') + (txt ? '?text=' + encodeURIComponent(txt) : '');
const WA_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>';
const backBtn = () => `<button class="back" data-back="1">← Retour</button>`;
const crumb = (...parts) => `<div class="crumb">${backBtn()}<span><a href="#accueil">Accueil</a>${parts.filter(Boolean).map(p => ' / ' + p).join('')}</span></div>`;
const fig = (i, cls = '') => i ? `<figure class="${cls}" data-lb="${esc(i.id)}"><img src="${esc(i.src)}" alt="${esc(i.cap)}" loading="lazy"><figcaption>${esc(i.cap)}</figcaption></figure>` : '';
const photo = (i, ratio = '4/3') => i ? `<figure><div class="ph" style="aspect-ratio:${ratio}"><img src="${esc(i.src)}" alt="${esc(i.cap)}" loading="lazy"></div><figcaption>${esc(i.cap)}</figcaption></figure>` : '';
const adCard = a => { const im = safeUrl(a.img); const link = safeUrl(a.link); return `<article class="ad ${im ? '' : 'noimg'}">${im ? `<div class="ph"><img src="${esc(im)}" alt="${esc(a.title)}"></div>` : ''}<div class="tx"><span class="tag">${esc(a.tag || 'Annonce')}</span><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${a.cta ? `<a class="btn ${im ? 'red' : 'light'} sm" style="align-self:flex-start" href="${esc(link || '#contact')}">${esc(a.cta)}</a>` : ''}</div></article>`; };
const pageTop = (title, text, icon, ...cr) => `<section class="phero"><div class="big-ic">${ico(icon)}</div><div class="wrap">${crumb(...cr)}<h1>${esc(title)}</h1><p>${esc(text)}</p></div></section>`;

/* ---------- bandeaux vitrine (style « Mission et objectifs ») ---------- */
const VITRINE = [
 { id: 'v12', kick: 'Construire', title: 'Bâtir des ouvrages solides et durables', text: 'De la fondation à la toiture, nous réalisons des bâtiments qui résistent au temps : maisons, immeubles, bureaux, entrepôts et équipements publics.', pts: ['Plans et calculs par notre bureau d’études', 'Béton armé dosé et contrôlé', 'Finitions soignées'], link: 'metier-genie-civil' },
 { id: 'v19', kick: 'Contrôler', title: 'La qualité vérifiée à chaque étape', text: 'Avant chaque coulage, le ferraillage est inspecté. Les matériaux sont contrôlés à leur arrivée et l’avancement est suivi au quotidien, avec des comptes rendus réguliers au client.', pts: ['Contrôle du ferraillage avant coulage', 'Suivi de chantier quotidien', 'Rapports d’avancement photo à l’appui'], link: 'metier-genie-civil' },
 { id: 'v10', kick: 'Équiper', title: 'Des moyens matériels à la hauteur de vos projets', text: 'Engins de terrassement, camions et matériel de chantier : nous mobilisons les moyens nécessaires pour avancer vite et bien, en ville comme en province.', pts: ['Terrassement et nivellement', 'Transport des matériaux', 'Location d’engins avec chauffeur'], link: 'metier-transport' },
 { id: 'v18', kick: 'Élever', title: 'Des équipes qualifiées, encadrées et équipées', text: 'Maçons, ferrailleurs, coffreurs, électriciens et plombiers travaillent sous la conduite de chefs d’équipe expérimentés, dans le respect strict des règles de sécurité.', pts: ['Équipements de protection individuelle', 'Encadrement permanent sur chantier', 'Savoir-faire congolais'], link: 'metier-genie-civil' },
 { id: 'v20', kick: 'Livrer', title: 'Des ouvrages livrés, prêts à vivre', text: 'Réception avec le client, levée des réserves et suivi après livraison : notre engagement ne s’arrête pas à la remise des clés.', pts: ['Réception contradictoire', 'Levée des réserves', 'Suivi et entretien après livraison'], link: 'contact' }
];
const NOTES = [
 { kick: 'Le saviez-vous ?', title: 'Un seul partenaire, cinq métiers : ce que cela change pour vous', lead: 'Sur un projet classique, le client doit coordonner un entrepreneur, un fournisseur de matériaux, un transporteur et parfois un importateur. Chaque intermédiaire ajoute des délais, des coûts et des risques de malentendu.',
   p: ['Chez Colombe Blanche Services, ces métiers travaillent ensemble au quotidien. Le chantier est approvisionné par notre division Vente, livré par nos camions, et les équipements introuvables sur place sont importés par notre division Import-export.', 'Résultat : un interlocuteur unique, des délais mieux tenus et une responsabilité claire du début à la fin du projet.'],
   tips: [['Un seul contrat', 'Moins de démarches et de factures à suivre'], ['Des délais maîtrisés', 'Approvisionnement et transport coordonnés'], ['Une responsabilité claire', 'Un seul responsable face à vous']] },
 { kick: 'Conseil', title: 'Avant de construire : cinq vérifications indispensables sur votre terrain', lead: 'Un bon projet commence bien avant la première pierre. Quelques vérifications simples évitent des surcoûts importants et des litiges.',
   p: ['Assurez-vous d’abord que les documents fonciers sont en règle et que les limites de la parcelle sont clairement bornées. Observez ensuite la nature du sol, la pente et l’écoulement des eaux de pluie : ils déterminent le type de fondations et les ouvrages de drainage nécessaires.', 'Vérifiez enfin l’accès pour les camions, la disponibilité de l’eau et de l’électricité pour le chantier, et le voisinage immédiat. Notre bureau d’études réalise cette visite préalable avant toute proposition de devis.'],
   tips: [['Documents fonciers', 'Titre et limites vérifiés'], ['Sol et pente', 'Fondations adaptées'], ['Accès et réseaux', 'Camions, eau, électricité']] },
 { kick: 'Technique', title: 'Béton armé : les détails qui font la solidité d’un bâtiment', lead: 'Deux bâtiments construits avec les mêmes matériaux peuvent avoir une durée de vie très différente. La différence se joue souvent dans des détails invisibles une fois le béton coulé.',
   p: ['Le dosage du ciment, la propreté du sable et du gravier, et la quantité d’eau ajoutée conditionnent la résistance du béton. Les armatures doivent être correctement espacées, ligaturées et protégées par une épaisseur de béton suffisante pour ne pas rouiller.', 'Après le coulage, le béton doit être maintenu humide pendant plusieurs jours : c’est la cure, souvent négligée, qui évite les fissures. Sur nos chantiers, ces étapes sont vérifiées avant et après chaque coulage.'],
   tips: [['Dosage respecté', 'Ciment, agrégats et eau maîtrisés'], ['Armatures contrôlées', 'Espacement et enrobage vérifiés'], ['Cure du béton', 'Arrosage pendant plusieurs jours']] },
 { kick: 'Organisation', title: 'Saison des pluies : comment nous protégeons vos chantiers', lead: 'À Kinshasa comme dans de nombreuses provinces, les fortes pluies peuvent ralentir un chantier, abîmer les matériaux et provoquer des érosions.',
   p: ['Nous planifions les travaux de terrassement et de fondations en tenant compte de la météo, et nous réalisons tôt les ouvrages d’évacuation des eaux. Les matériaux sensibles comme le ciment sont stockés à l’abri et surélevés.', 'Le transport est organisé pour éviter les routes impraticables, et les fouilles sont protégées pour limiter les éboulements. Une bonne organisation permet de continuer à avancer, même pendant la saison des pluies.'],
   tips: [['Planning adapté', 'Travaux sensibles en période sèche'], ['Matériaux protégés', 'Ciment stocké à l’abri'], ['Drainage anticipé', 'Évacuation des eaux dès le départ']] },
 { kick: 'Sécurité', title: 'La sécurité sur chantier n’est pas une option', lead: 'Un chantier sûr est un chantier qui avance. Les accidents coûtent des vies, du temps et de l’argent : la prévention est la meilleure des économies.',
   p: ['Nos équipes portent casque, chaussures de sécurité, gants et tenue de travail. Les échafaudages sont montés et vérifiés avant usage, les tranchées profondes sont étayées et les zones dangereuses balisées.', 'Chaque matin, le chef d’équipe rappelle les consignes du jour. Les riverains et les passants sont protégés par des clôtures et une signalisation adaptée autour du chantier.'],
   tips: [['Équipements de protection', 'Obligatoires pour tous'], ['Échafaudages vérifiés', 'Avant chaque utilisation'], ['Chantier balisé', 'Riverains protégés']] },
 { kick: 'Après la livraison', title: 'Entretenir son bâtiment pour qu’il dure des décennies', lead: 'Un bâtiment bien construit dure longtemps s’il est entretenu régulièrement. Quelques gestes simples évitent des réparations coûteuses.',
   p: ['Faites inspecter la toiture et les gouttières avant chaque saison des pluies, et dégagez les caniveaux autour de la construction. Surveillez l’apparition de fissures ou de traces d’humidité, et traitez-les dès les premiers signes.', 'Repeignez les façades exposées régulièrement et faites vérifier les installations électriques et de plomberie. Nous proposons des contrats d’entretien pour les particuliers comme pour les entreprises.'],
   tips: [['Toiture et gouttières', 'Inspection avant les pluies'], ['Fissures et humidité', 'Traitées dès les premiers signes'], ['Contrat d’entretien', 'Sur demande']] }
];
const noteBand = n => `<section class="band note-band"><div class="wrap two" style="align-items:start"><div><span class="kick">${esc(n.kick)}</span><h2>${esc(n.title)}</h2><p class="lead">${esc(n.lead)}</p></div><div>${n.p.map(x => `<p>${esc(x)}</p>`).join('')}<div class="tips">${n.tips.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div></div></section>`;
function vitrineBands() {
  return VITRINE.map((v, n) => { const im = img1(v.id); if (!im) return ''; const ph = photo(im, '4/5');
    return `<section class="band vit dark"><div class="wrap two">${n % 2 ? '' : ph}<div><span class="kick">${esc(v.kick)}</span><h2>${esc(v.title)}</h2><p class="lead">${esc(v.text)}</p><ul class="vpts">${v.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn red" href="#${v.link}"${v.link === 'contact' ? ' data-general="1"' : ''}>${v.link === 'contact' ? 'Contactez-nous' : 'En savoir plus'}</a></div>${n % 2 ? ph : ''}</div></section>` + (NOTES[n + 1] ? noteBand(NOTES[n + 1]) : ''); }).join('');
}

/* ---------- ACCUEIL (fidèle à la présentation) ---------- */
let galFilter = 'Tout';
function pageHome() {
  const c = C(), hero = imgs('accueil')[0], ads = (S.ads || []).filter(a => a.active !== false);
  const pres = imgs('presentation'), hist = imgs('historique'), mis = imgs('mission'), cmd = imgs('commandement'), par = imgs('partenaires'), rea = imgs('realisations');
  return `
<section class="hero2">
 <div class="slides" aria-hidden="true">${heroSlides().map((src, i, all) => `<img src="${esc(src)}" alt="" style="animation-delay:${i * 6}s;animation-duration:${all.length * 6}s">`).join('')}</div>
 <div class="wrap hero-in">
  <span class="eyebrow">Génie civil · Transport · Vente &amp; services · Commerce · Import-export</span>
  <div class="wordmark"><i></i><h1 class="titre-zoom"><span>Colombe</span> <span>Blanche</span></h1><i></i></div>
  <p class="quote">“ Le travail bien fait, <b>le respect des accords</b>, la transparence ”</p>
  <span class="okchip">${ico('check')} Entreprise enregistrée en RDC · RCCM ${esc(c.rccm)}</span>
  <div class="hgrid"><h2 class="hl"><span class="mot" style="--d:.2s">Un projet à bâtir ?</span><br><span class="mot" style="--d:.45s">Des biens à transporter ?</span></h2><span class="hsep"></span>
   <p class="hr"><span class="mot texte-ciel" style="--d:.7s">Des produits</span> <span class="mot texte-ciel" style="--d:.85s">à importer ?</span><br><span class="mot texte-ciel" style="--d:1s">Parlons-en.</span></p></div>
  <p class="hlead">COLOMBE BLANCHE SERVICES SARL est une entreprise multisectorielle congolaise : génie civil, transport, vente et services, commerce général et import-export, sur toute l’étendue de la RDC et au-delà.</p>
  <div class="acts"><a class="btn" href="#contact" data-general="1">Contactez-nous</a><a class="btn nuit" href="#accueil" data-to="accueil:s-commandement">Découvrir nos activités</a></div>
 </div></section>
<section class="band idband"><div class="wrap"><div class="idgrid"><img src="img/logo-dark.png" alt="Logo Colombe Blanche Services SARL"><dl>
  <div><dt>Siège</dt><dd>${esc(c.office)}</dd></div><div><dt>Téléphones</dt><dd>${esc(c.phone1)} · ${esc(c.phone2)}</dd></div><div><dt>E-mail</dt><dd>${esc(c.email)}</dd></div>
  <div><dt>RCCM</dt><dd>${esc(c.rccm)}</dd></div><div><dt>N° impôt</dt><dd>${esc(c.nif)}</dd></div><div><dt>Id. Nat</dt><dd>${esc(c.idnat)}</dd></div><div><dt>Acte notarié</dt><dd>${esc(c.acte)}</dd></div><div><dt>CNSS</dt><dd>${esc(c.cnss)}</dd></div><div><dt>Responsable</dt><dd>${esc(c.gerant)}, Gérant statutaire</dd></div></dl></div></div></section>

${ads.length ? `<section class="band" style="padding-top:44px;padding-bottom:44px"><div class="wrap"><div class="rowhead"><span class="kick">À la une</span><a href="#actualites">Toutes les actualités →</a></div><div class="ads">${ads.map(adCard).join('')}</div></div></section>` : ''}

<section class="band alt" id="s-presentation"><div class="wrap two">
 <div><span class="kick">Présentation</span><h2>Une entreprise multisectorielle au service de la RDC</h2>
 <p class="lead">COLOMBE BLANCHE SERVICES SARL est une entreprise multisectorielle en République Démocratique du Congo qui œuvre dans cinq domaines complémentaires.</p>
 <p>Elle vise à soutenir la vision du Chef de l’État pour la facilitation de l’entrepreneuriat congolais, en prônant le travail bien fait, le respect des accords et la transparence, tout en assurant un développement durable et l’émergence.</p>
 <a class="btn" href="#entreprise">En savoir plus sur l’entreprise</a></div>
 ${pres.map(i => photo(i, '16/10')).join('')}
</div></section>

<section class="band" id="s-historique"><div class="wrap two">
 <div><span class="kick">Brève historique</span><h2>De l’expérience de terrain à l’entreprise structurée</h2>
 <div class="tl"><div class="st"><span class="n">1</span><div><h3>Année de création</h3><p>Colombe Blanche Services a longtemps travaillé dans l’informel avant l’obtention de ses documents officiels en 2024.</p></div></div>
 <div class="st"><span class="n">2</span><div><h3>Contexte</h3><p>Entreprise de droit congolais, elle exerce sur toute l’étendue de la RDC et même à l’extérieur du pays dans la construction, conformément au droit OHADA. Dans ses différents secteurs, elle prône un entrepreneuriat adapté aux enjeux technologiques de l’heure, pour un développement durable et la préservation de l’environnement.</p></div></div></div></div>
 <div style="display:grid;gap:14px">${hist.map(i => photo(i, '16/9')).join('')}</div>
</div></section>

<section class="band dark" id="s-mission"><div class="wrap two">
 ${mis.map(i => photo(i, '4/5')).join('') || '<div></div>'}
 <div><span class="kick">Mission et objectifs</span><h2>Réaliser, servir, développer</h2>
 <p class="lead">Conformément à ses statuts, Colombe Blanche Services SARL se donne pour mission de réaliser des travaux de génie civil et de transport, d’effectuer différents services et ventes, et de travailler dans l’import-export et le commerce général.</p>
 <p>Son objectif : contribuer, avec ses capacités avérées dans ces domaines, au développement de la République Démocratique du Congo et même à travers le monde.</p></div>
</div></section>

${noteBand(NOTES[0])}
${vitrineBands()}

<section class="band alt" id="s-commandement"><div class="wrap">
 <div class="two" style="align-items:start"><div><span class="kick">Chaîne de commandement</span><h2>Cinq divisions, une seule direction</h2>
 <p class="lead">Colombe Blanche Services dispose en son sein de cinq divisions qui s’occupent de toutes ses activités, sous les orientations de la Direction générale. Choisissez une division pour découvrir en détail ce que nous faisons et comment nous travaillons.</p></div>
 ${cmd.map(i => photo(i, '16/10')).join('')}</div>
 ${divCards()}
</div></section>

<section class="band" id="s-realisations"><div class="wrap"><div class="rowhead"><div><span class="kick">Réalisations</span><h2>Nos chantiers et nos équipes</h2></div><a class="btn ghost sm" href="#realisations">Voir toutes les réalisations</a></div>
 <p class="lead">Avec un personnel qualifié dans ses secteurs d’activité, Colombe Blanche Services SARL a réalisé de nombreux travaux et services à travers l’étendue du pays.</p>
 <div class="gal">${rea.slice(0, 8).map((i, n) => fig(i, n === 0 ? 'big' : '')).join('')}</div></div></section>

${par.length ? `<section class="band alt" id="s-partenaires"><div class="wrap"><div class="rowhead"><div><span class="kick">Partenaires</span><h2>Ils nous font confiance</h2></div><a class="btn ghost sm" href="#partenaires">Devenir partenaire</a></div>
 <div class="partners">${par.map(plogo).join('')}</div></div></section>` : ''}

${reviewsBlock()}
<section class="band"><div class="wrap"><div class="ctaband"><div><h3>Un projet en RDC ou depuis l’étranger ?</h3><p>Parlez-nous de votre besoin : notre équipe vous recontacte pour en discuter.</p></div><a class="btn light" href="#contact" data-general="1">Contactez-nous</a></div></div></section>`;
}
const plogo = i => { const u = safeUrl((S.links || {})[i.id]); const show = u && /^https:/.test(u) && (S.plinks === 'public' || ADMIN);
  const img = `<img src="${esc(i.src)}" alt="${esc(i.cap)}" loading="lazy">`;
  return show ? `<a class="plk" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(i.cap)} — ouvrir le site">${img}${ADMIN && S.plinks !== 'public' ? '<em>Lien visible par l’administration</em>' : ''}</a>` : `<div title="${esc(i.cap)}">${img}</div>`; };
const STARS = n => `<span class="stars" aria-label="${n} sur 5">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
function reviewsBlock(head = true) {
  const rv = (S.reviews || []).filter(r => r.active !== false && r.t); if (!rv.length) return '';
  return `<section class="band" id="s-avis"><div class="wrap">${head ? '<span class="kick">Avis de nos partenaires</span><h2>Ils ont travaillé avec nous</h2>' : ''}
   <div class="reviews">${rv.map(r => { const ph = safeUrl(r.ph); return `<figure class="rev"><div class="rtop">${STARS(Math.max(1, Math.min(5, +r.st || 5)))}<span class="vbadge">${ico('check')} Partenaire vérifié</span></div><blockquote>${esc(r.t)}</blockquote>
    <figcaption><span class="oph sm">${ph ? `<img src="${esc(ph)}" alt="">` : esc(initials(r.n))}</span><span><b>${esc(r.n)}</b><small>${esc([r.r, r.co].filter(Boolean).join(' · '))}</small></span></figcaption></figure>`; }).join('')}</div></div></section>`;
}
function heroSlides() { const ids = ['accueil', 'v12', 'v19', 'p14', 'p30']; return ids.map(k => k === 'accueil' ? (imgs('accueil')[0] || {}).src : (img1(k) || {}).src).filter(Boolean); }
function divCards() {
  return `<div class="divs">${DIVS.map((d, n) => { const p = POLES.find(x => x.id === d.pole); return `<a class="divc" href="#metier-${d.pole}"><span class="num">${n + 1}</span><span class="ic">${ico(p.icon)}</span><h3>${esc(d.name)}</h3><p>${esc(d.hook)}</p><span class="go">Lire le détail →</span></a>`; }).join('')}</div>`;
}
function orgChart() {
  const o = S.org || {}, c = C();
  const who = v => v ? `<span class="who">${esc(v)}</span>` : '<span class="who" style="opacity:.6">À renseigner</span>';
  return `<div class="org">
   <div class="box top"><b>Assemblée générale des associés</b><span>Organe souverain — décisions collectives</span></div><div class="ln"></div>
   <div class="box mid"><b>Gérant statutaire</b><span>Représente, gère et administre la société</span>${who(c.gerant)}</div><div class="ln"></div>
   <div class="box mid" style="background:var(--sky)"><b>Direction générale</b><span>Orientations et coordination</span>${who(o.dg)}</div><div class="ln"></div>
   <div class="lv">${DIVS.map(d => `<div class="box"><b>${esc(d.name)}</b>${who((o.div || {})[d.id])}</div>`).join('')}</div></div>`;
}
function renderGallery() {
  const all = imgs('realisations'), groups = ['Tout', ...new Set(all.map(i => i.g || 'Autres'))];
  if (!groups.includes(galFilter)) galFilter = 'Tout';
  const list = all.filter(i => galFilter === 'Tout' || (i.g || 'Autres') === galFilter);
  const f = $('#galf'), g = $('#gal'); if (!f || !g) return;
  f.innerHTML = groups.map(x => `<button class="chip ${x === galFilter ? 'on' : ''}" data-gf="${esc(x)}">${esc(x)}</button>`).join('');
  g.innerHTML = list.map((i, n) => fig(i, n === 0 || n === 7 ? 'big' : '')).join('');
}

/* ---------- ARTICLE DÉTAILLÉ D'UNE DIVISION ---------- */
function pageMetier(p) {
  const a = ART_TXT[p.id] || { title: p.name, lead: p.intro, sections: [], photos: [] };
  const ph = (a.photos || []).map(img1).filter(Boolean), d = DIVS.find(x => x.pole === p.id);
  const toc = a.sections.map((s, n) => `<a href="#metier-${p.id}" data-to="metier-${p.id}:m${n}">${esc(s.h)}</a>`).join('');
  return `<section class="phero">${ph[0] ? `<img class="bgimg" src="${esc(ph[0].src)}" alt="">` : `<div class="big-ic">${ico(p.icon)}</div>`}<div class="wrap">${crumb('<a href="#accueil" data-to="accueil:s-commandement">Nos divisions</a>', esc(d ? d.name : p.name))}
   <span class="kick" style="color:var(--gold)">Division ${esc(d ? d.name : p.name)}</span><h1>${esc(a.title)}</h1><p>${esc(a.lead)}</p>
   <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px"><a class="btn red" href="#contact-${p.id}">Contactez-nous</a><a class="btn ghost" href="#${p.id}">Voir toutes nos offres</a></div></div></section>
  <section class="band"><div class="wrap article">
   <aside class="toc"><b>Sommaire</b>${toc}<a class="btn sm" href="#${p.id}" style="margin-top:10px">Nos offres détaillées</a></aside>
   <div class="prose">${a.sections.map((s, n) => `<section id="m${n}"><h2>${esc(s.h)}</h2>${(s.p || []).map(x => `<p>${esc(x)}</p>`).join('')}${s.list ? `<ul>${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${n === 1 && ph[1] ? photo(ph[1], '16/9') : ''}${n === 3 && ph[2] ? photo(ph[2], '16/9') : ''}</section>`).join('')}
   <div class="ctaband" style="margin-top:34px"><div><h3>Un besoin en ${esc((d ? d.name : p.name).toLowerCase())} ?</h3><p>Écrivez-nous : notre équipe vous recontacte pour en discuter.</p></div><a class="btn light" href="#contact-${p.id}">Contactez-nous</a></div>
   <p style="margin-top:26px">${backBtn()}</p></div></div></section>`;
}

/* ---------- PAGES OFFRES ---------- */
const optSel = {};
function pagePole(p) {
  const k = optSel[p.id] || 0, o = p.options[k], hi = p.img && img1(p.img);
  const gal = p.gal.map(img1).filter(Boolean);
  return `<section class="phero">${hi ? `<img class="bgimg" src="${esc(hi.src)}" alt="">` : `<div class="big-ic">${ico(p.icon)}</div>`}<div class="wrap">
   ${crumb('<a href="#accueil" data-to="accueil:s-commandement">Nos divisions</a>', esc(p.name))}<h1>${esc(p.name)}</h1><p>${esc(p.intro)}</p>
   <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px"><a class="btn red" href="#contact-${p.id}">Contactez-nous</a><a class="btn ghost" href="#metier-${p.id}">Comment nous travaillons</a></div></div></section>
  <section class="band" style="padding-top:36px"><div class="wrap">
   <div class="tabs" role="tablist">${p.options.map((x, i) => `<button class="tab ${i === k ? 'on' : ''}" role="tab" aria-selected="${i === k}" data-opt="${i}"><span class="ic">${ico(x.icon)}</span>${esc(x.name)}</button>`).join('')}</div>
   <div class="opt"><div class="head"><div><span class="kick">Option ${k + 1} sur ${p.options.length}</span><h2>${esc(o.name)}</h2><p class="lead" style="margin:0">${esc(o.desc)}</p></div>
    <a class="btn" href="#contact-${p.id}" data-option="${esc(o.name)}">Contactez-nous pour cette option</a></div>
   <div class="subs">${o.subs.map(s => `<div class="sub"><h4><i></i>${esc(s.t)}</h4>${s.d ? `<p>${esc(s.d)}</p>` : ''}<ul>${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${s.more ? `<details><summary>Plus de services</summary><ul style="margin-top:8px">${s.more.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</div>`).join('')}</div></div>
  </div></section>
  <section class="band alt"><div class="wrap"><span class="kick">Notre méthode</span><h2>Comment nous travaillons</h2><div class="steps">${STEPS.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><p style="margin-top:20px"><a class="btn ghost sm" href="#metier-${p.id}">Lire le détail de notre fonctionnement</a></p></div></section>
  ${gal.length ? `<section class="band"><div class="wrap"><span class="kick">En images</span><h2>Sur le terrain</h2><div class="gal">${gal.map((i, n) => fig(i, n === 0 ? 'big' : '')).join('')}</div></div></section>` : ''}
  <section class="band ${gal.length ? 'alt' : ''}"><div class="wrap"><div class="ctaband"><div><h3>Parlons de votre projet</h3><p>Réponse rapide par WhatsApp, téléphone ou e-mail.</p></div><a class="btn light" href="#contact-${p.id}">Contactez-nous</a></div><p style="margin-top:22px">${backBtn()}</p></div></section>`;
}

/* ---------- L'ENTREPRISE (statuts) ---------- */
function pageEntreprise() {
  const c = C();
  const legal = [['Dénomination', c.name], ['Forme juridique', 'Société à responsabilité limitée (SARL), Acte uniforme OHADA'], ['RCCM', c.rccm], ['Identification nationale', c.idnat], ['Numéro d’impôt', c.nif], ['CNSS', c.cnss], ['Acte notarié', c.acte], ['Siège social statutaire', c.siege], ['Bureaux', c.office], ['Durée', '99 ans à compter de l’immatriculation au RCCM'], ['Exercice social', 'Du 1er janvier au 31 décembre'], ['Gérant statutaire', c.gerant + ' (mandat de 5 ans renouvelable)']];
  const gov = [
   ['Le Gérant', 'Représente, gère et administre la société. Il dispose de tous les pouvoirs pour agir au nom et pour le compte de la société, vis-à-vis des tiers et en justice. Il est responsable des infractions à la loi, aux statuts et des fautes de gestion.'],
   ['L’Assemblée générale ordinaire', 'Se réunit chaque année au plus tard le 31 mars. Elle statue sur les comptes et prend les décisions courantes à la majorité de plus de la moitié des parts sociales.'],
   ['L’Assemblée générale extraordinaire', 'Seule compétente pour modifier les statuts et agréer de nouveaux associés, à la majorité des trois quarts des parts sociales.'],
   ['Le contrôle', 'Tant que la société compte cinq associés ou moins, chaque associé exerce les pouvoirs de commissaire. Au-delà, un ou plusieurs commissaires aux comptes sont nommés.'],
   ['La transparence', 'Toute convention entre la société et un gérant ou un associé est soumise à l’autorisation de l’assemblée. Les prêts et cautions au profit des dirigeants sont interdits.'],
   ['Les résultats', 'Une part des bénéfices est mise en réserve chaque année, conformément au droit OHADA ; le reste est affecté selon la décision de l’assemblée.']];
  return `${pageTop('Une société en règle, gouvernée avec rigueur', 'Constituée en août 2024 par acte notarié et immatriculée au Registre du commerce et du crédit mobilier, Colombe Blanche Services SARL est régie par le droit OHADA.', 'shield', 'L’entreprise')}
  <section class="band" id="e-qui"><div class="wrap two"><div><span class="kick">Qui sommes-nous</span><h2>Une entreprise congolaise multisectorielle</h2>
   <p class="lead">COLOMBE BLANCHE SERVICES SARL réunit le génie civil, le transport, la vente et les services, le commerce général et l’import-export au sein d’une même organisation.</p>
   <p>Après de longues années d’activité sur le terrain, l’entreprise s’est dotée en 2024 de tous ses documents officiels. Elle exerce sur toute l’étendue de la République Démocratique du Congo et, dans la construction, également à l’extérieur du pays. Ses statuts l’autorisent à produire, transformer, importer, exporter et distribuer tous les produits reconnus légaux en RDC, pour son compte ou pour des tiers.</p>
   <a class="btn" href="#accueil" data-to="accueil:s-commandement">Découvrir nos divisions</a></div>${photo(img1('p27') || img1('p7'), '4/3')}</div></section>
  <section class="band dark" id="e-mission"><div class="wrap"><span class="kick">Mission et valeurs</span><h2>Ce qui guide chacune de nos actions</h2><p class="lead">Contribuer, avec nos capacités avérées, au développement de la RDC et au-delà, en soutenant l’entrepreneuriat congolais.</p>
   <div class="facts" style="margin-top:24px"><div><b>Travail bien fait</b><span>Qualité contrôlée à chaque étape</span></div><div><b>Respect des accords</b><span>Délais et engagements tenus</span></div><div><b>Transparence</b><span>Devis clairs, suivi partagé</span></div><div><b>Durabilité</b><span>Respect de l’environnement</span></div></div></div></section>
  <section class="band alt" id="e-gouv"><div class="wrap"><span class="kick">Gouvernance</span><h2>Pouvoirs et organes</h2><div class="cards" style="margin-top:24px">${gov.map(([a, b]) => `<div class="sub"><h3>${esc(a)}</h3><p style="margin:0">${esc(b)}</p></div>`).join('')}</div></div></section>
  <section class="band" id="e-id"><div class="wrap"><span class="kick">Fiche juridique</span><h2>Identité de l’entreprise</h2><dl class="legal" style="margin-top:20px">${legal.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p style="margin-top:26px">${backBtn()}</p></div></section>`;
}

/* ---------- RÉALISATIONS / PARTENAIRES / ACTUALITÉS / CARRIÈRES / FAQ ---------- */
function pageRealisations() {
  return `${pageTop('Nos réalisations', 'Chantiers, équipes et opérations menés par Colombe Blanche Services SARL à travers le pays.', 'building', 'Réalisations')}
  <section class="band"><div class="wrap"><div class="filters" id="galf"></div><div class="gal" id="gal"></div><p style="margin-top:26px">${backBtn()}</p></div></section>`;
}
function pagePartenaires() {
  const par = imgs('partenaires');
  return `${pageTop('Nos partenaires', 'Des entreprises et organisations avec lesquelles nous construisons des relations durables.', 'users', 'Partenaires')}
  <section class="band"><div class="wrap"><div class="partners">${par.map(plogo).join('')}</div></div></section>
  ${reviewsBlock()}
  <section class="band alt"><div class="wrap two"><div><span class="kick">Devenir partenaire</span><h2>Grandissons ensemble</h2>
   <p class="lead">Fournisseurs, sous-traitants, investisseurs, transporteurs, importateurs ou institutions : nous sommes ouverts aux partenariats sérieux et durables.</p>
   <ul class="plist"><li>Fournisseurs de matériaux, d’équipements et de marchandises</li><li>Sous-traitants spécialisés du bâtiment et des travaux publics</li><li>Partenaires logistiques et transitaires</li><li>Investisseurs et porteurs de projets en RDC</li><li>Institutions, ONG et organisations de développement</li></ul>
   <a class="btn" href="#contact" data-general="1">Proposer un partenariat</a></div>${photo(img1('p6'), '4/3')}</div><p class="wrap" style="margin-top:22px">${backBtn()}</p></section>`;
}
function pageActualites() {
  const ads = (S.ads || []).filter(a => a.active !== false);
  return `${pageTop('Actualités', 'Annonces, offres et nouvelles de Colombe Blanche Services SARL.', 'mail', 'Actualités')}
  <section class="band"><div class="wrap">${ads.length ? `<div class="newsgrid">${ads.map(adCard).join('')}</div>` : '<p class="lead">Aucune annonce pour le moment. Revenez bientôt ou contactez-nous directement.</p>'}<p style="margin-top:26px">${backBtn()}</p></div></section>`;
}
function pageCarrieres() {
  const jobs = (S.jobs || []).filter(j => j.active !== false);
  const prof = [['Génie civil', 'Ingénieurs, techniciens, chefs de chantier, maçons, ferrailleurs, coffreurs, électriciens, plombiers'], ['Transport', 'Chauffeurs poids lourds et transport en commun, mécaniciens, agents d’exploitation'], ['Vente et services', 'Commerciaux, magasiniers, techniciens de maintenance, agents d’entretien'], ['Commerce et import-export', 'Acheteurs, logisticiens, agents de transit, gestionnaires de stock'], ['Fonctions support', 'Comptabilité, administration, ressources humaines, secrétariat']];
  return `${pageTop('Carrières', 'Rejoignez une entreprise congolaise en croissance, qui valorise le travail bien fait.', 'users', 'Carrières')}
  <section class="band"><div class="wrap"><span class="kick">Offres d’emploi</span><h2>Postes ouverts</h2>
   ${jobs.length ? `<div class="cards" style="margin-top:20px">${jobs.map(j => `<div class="sub"><h3>${esc(j.t)}</h3><p class="note" style="margin-bottom:8px">${esc([j.l, j.c].filter(Boolean).join(' · '))}</p><p>${esc(j.d)}</p><a class="btn sm" href="#carrieres" data-apply="${esc(j.t)}">Postuler</a></div>`).join('')}</div>` : '<p class="lead">Aucune offre publiée pour le moment. Vous pouvez nous adresser une candidature spontanée.</p>'}</div></section>
  <section class="band alt"><div class="wrap"><span class="kick">Métiers</span><h2>Les profils qui nous rejoignent</h2><div class="cards" style="margin-top:20px">${prof.map(([a, b]) => `<div class="sub"><h3>${esc(a)}</h3><p style="margin:0">${esc(b)}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap two" style="align-items:start"><div><span class="kick">Candidature</span><h2>Envoyez votre candidature</h2><p class="lead">Votre message est préparé pour WhatsApp. Joignez ensuite votre CV dans la conversation ou envoyez-le par e-mail à ${esc(C().email)}.</p></div>
   <form class="form" id="cf"><label>Nom complet<input id="c-nom" required autocomplete="name"></label><label>Téléphone<input id="c-tel" type="tel" autocomplete="tel"></label><label class="full">Poste visé<input id="c-poste" value="${esc(applyFor)}"></label><label class="full">Présentation<textarea id="c-msg" placeholder="Expérience, qualifications, disponibilité…"></textarea></label><div class="full"><button class="btn red" type="submit">Préparer le message WhatsApp</button></div><p class="full note" id="c-out"></p></form></div>
   <p class="wrap" style="margin-top:22px">${backBtn()}</p></section>`;
}
const FAQ = [
 ['Dans quelles zones intervenez-vous ?', 'Nous intervenons à Kinshasa et sur toute l’étendue de la République Démocratique du Congo. Pour la construction, nous intervenons également à l’extérieur du pays.'],
 ['Comment vous contacter pour un projet ?', 'Utilisez le bouton « Contactez-nous » : remplissez le formulaire, puis envoyez votre message par WhatsApp ou par e-mail. Notre équipe vous recontacte pour discuter de votre projet, puis vous adresse une offre adaptée.'],
 ['Êtes-vous une entreprise officiellement enregistrée ?', 'Oui. Colombe Blanche Services SARL est une société à responsabilité limitée régie par le droit OHADA, constituée par acte notarié et immatriculée au Registre du commerce et du crédit mobilier. Nos numéros RCCM, d’identification nationale, d’impôt et CNSS figurent sur la page L’entreprise.'],
 ['Travaillez-vous avec des clients et partenaires étrangers ?', 'Oui. Notre division Import-export accompagne les entreprises étrangères qui veulent vendre en RDC ou acheter des produits congolais, et nous réalisons des projets pour des investisseurs basés à l’étranger.'],
 ['Pouvez-vous fournir les matériaux et les transporter jusqu’au chantier ?', 'Oui. Nos divisions Vente, Transport et Génie civil travaillent ensemble : nous pouvons fournir les matériaux, les livrer et réaliser les travaux, avec un seul interlocuteur.'],
 ['Comment se passent les paiements ?', 'Les modalités de paiement sont précisées dans le devis et le contrat, avant le démarrage des travaux ou de la livraison. Chaque paiement donne lieu à un document justificatif.'],
 ['Proposez-vous le transport de personnes ?', 'Oui. Notre branche transport de personnes est opérationnelle : courses à la demande, lignes de bus, navettes d’entreprise, transport scolaire et location de bus avec chauffeur.'],
 ['Comment postuler chez vous ?', 'Consultez la page Carrières : vous y trouverez les offres ouvertes et un formulaire de candidature spontanée.']
];
function pageFaq() {
  return `${pageTop('Questions fréquentes', 'Les réponses aux questions que nos clients nous posent le plus souvent.', 'shield', 'FAQ')}
  <section class="band"><div class="wrap" style="max-width:880px"><div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <div class="ctaband" style="margin-top:30px"><div><h3>Vous ne trouvez pas votre réponse ?</h3><p>Notre équipe vous répond directement.</p></div><a class="btn light" href="#contact" data-general="1">Nous contacter</a></div><p style="margin-top:22px">${backBtn()}</p></div></section>`;
}

/* ---------- CONTACT / DEVIS ---------- */
let pre = { option: '' }, applyFor = '';
const COUNTRIES = ['République Démocratique du Congo', 'République du Congo', 'Angola', 'Afrique du Sud', 'Belgique', 'Burundi', 'Cameroun', 'Canada', 'Chine', 'Côte d’Ivoire', 'Émirats arabes unis', 'États-Unis', 'France', 'Gabon', 'Kenya', 'Ouganda', 'Royaume-Uni', 'Rwanda', 'Sénégal', 'Suisse', 'Tanzanie', 'Turquie', 'Zambie'];
const CLIENT_TYPES = ['Particulier', 'Entreprise', 'Société', 'Institution publique', 'ONG / organisation'];
function pageContact(lock) {
  const c = C(), lp = lock && POLES.find(x => x.id === lock);
  return `${pageTop(lp ? 'Contactez-nous — ' + lp.name : 'Contactez-nous', 'Remplissez le formulaire, puis envoyez votre message par WhatsApp ou par e-mail. Notre équipe vous recontacte pour discuter de votre projet.', 'mail', lp ? `<a href="#${lp.id}">${esc(lp.name)}</a>` : '', 'Contact')}
  <section class="band"><div class="wrap two" style="align-items:start">
   <form class="form" id="qf" novalidate>
    <label class="full">Nom complet *<input id="q-nom" required autocomplete="name" placeholder="Prénom et nom"></label>
    <label>Vous êtes *<select id="q-type" required><option value="">Choisissez…</option>${CLIENT_TYPES.map(t => `<option>${t}</option>`).join('')}</select></label>
    <label id="q-soc-l" hidden>Nom de l’entreprise / organisation<input id="q-soc" autocomplete="organization"></label>
    <label>Pays *<input id="q-pays" list="q-pays-l" required value="République Démocratique du Congo" autocomplete="country-name"><datalist id="q-pays-l">${COUNTRIES.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label>
    <label>Ville *<input id="q-ville" required autocomplete="address-level2" placeholder="Kinshasa"></label>
    <label class="full">Adresse<input id="q-adr" autocomplete="street-address" placeholder="Avenue, numéro, quartier, commune"></label>
    <label>Téléphone *<input id="q-tel" type="tel" required autocomplete="tel" placeholder="+243 …"></label>
    <label>E-mail<input id="q-mail" type="email" autocomplete="email" placeholder="vous@exemple.com"></label>
    ${lp ? `<label>Pôle<input value="${esc(lp.name)}" readonly aria-readonly="true" class="locked"><input type="hidden" id="q-pole" value="${lp.id}"></label>`
      : `<label>Pôle *<select id="q-pole" required><option value="">Choisissez d’abord un pôle…</option>${POLES.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>`}
    <label>Service souhaité *<select id="q-opt" required disabled><option value="">Choisissez d’abord un pôle</option></select></label>
    <label class="full">Décrivez vos besoins *<textarea id="q-msg" required placeholder="Nature des travaux ou des produits, quantités, lieu, délai souhaité…"></textarea></label>
    <p class="full note" id="q-err" role="alert"></p>
    <div class="full" style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn red" type="submit">Envoyer le message</button><button class="btn ghost" type="button" id="q-copy">Copier le message</button></div>
    <div class="full sendbox" id="q-out" hidden></div>
   </form>
   <div class="cinfo">
    <div><b>Téléphone / WhatsApp</b><span>${esc(c.phone1)}</span></div>
    <div><b>Téléphone</b><span>${esc(c.phone2)}</span></div>
    <div><b>E-mail</b><span>${esc(c.email)}</span></div>
    <div><b>Bureaux</b><span>${esc(c.office)}</span></div>
    <div><b>Siège social</b><span>${esc(c.siege)}</span></div>
   </div></div><p class="wrap" style="margin-top:22px">${backBtn()}</p></section>`;
}
function fillOpts() {
  const s = $('#q-pole'), o = $('#q-opt'); if (!s || !o) return;
  const p = POLES.find(x => x.id === s.value);
  if (!p) { o.disabled = true; o.innerHTML = '<option value="">Choisissez d’abord un pôle</option>'; return; }
  o.disabled = false;
  o.innerHTML = '<option value="">Choisissez un service…</option>' + p.options.map(op => op.subs.map(sb => `<optgroup label="${esc(op.name + ' · ' + sb.t)}">${[...sb.items, ...(sb.more || [])].map(it => `<option>${esc(it)}</option>`).join('')}</optgroup>`).join('')).join('')
    + `<optgroup label="Autre"><option>Autre besoin (précisé dans la description)</option></optgroup>`;
  if (pre.option) { const g = [...o.querySelectorAll('optgroup')].find(x => x.label.startsWith(pre.option + ' · ')); if (g && g.firstElementChild) g.firstElementChild.selected = true; }
}
function quoteText() {
  const v = id => ($('#' + id)?.value || '').trim(); const p = POLES.find(x => x.id === v('q-pole'));
  const L = [['Nom', v('q-nom')], ['Profil', v('q-type')], ['Entreprise / organisation', v('q-soc')], ['Pays', v('q-pays')], ['Ville', v('q-ville')], ['Adresse', v('q-adr')], ['Téléphone', v('q-tel')], ['E-mail', v('q-mail')], ['Pôle', p ? p.name : ''], ['Service souhaité', v('q-opt')]].filter(([, x]) => x);
  return `Bonjour Colombe Blanche Services,\n\n${L.map(([a, b]) => a + ' : ' + b).join('\n')}\n\nMes besoins :\n${v('q-msg')}`;
}
function quoteCheck() {
  const miss = [['q-nom', 'nom complet'], ['q-type', 'profil'], ['q-pays', 'pays'], ['q-ville', 'ville'], ['q-tel', 'téléphone'], ['q-pole', 'pôle'], ['q-opt', 'service souhaité'], ['q-msg', 'description de vos besoins']].filter(([id]) => !($('#' + id)?.value || '').trim()).map(x => x[1]);
  const m = $('#q-mail')?.value.trim(); if (m && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) miss.push('e-mail valide');
  $('#q-err').textContent = miss.length ? 'À compléter : ' + miss.join(', ') + '.' : ''; return !miss.length;
}

/* ---------- ADMINISTRATION ---------- */
const AMODS = [
  ['admin', 'Tableau de bord', 'chart'], ['admin-ca', 'Chiffre d’affaires', 'money'], ['admin-images', 'Images du site', 'img'], ['admin-pubs', 'Publicités', 'mega'],
  ['admin-emplois', 'Offres d’emploi', 'users'], ['admin-avis', 'Avis partenaires', 'star'], ['admin-organigramme', 'Organigramme', 'org'], ['admin-acces', 'Accès et pouvoirs', 'shield'],
  ['admin-coordonnees', 'Coordonnées', 'phone'], ['admin-statuts', 'Fiche statutaire', 'doc']
];
Object.assign(P, {
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  mega: '<path d="M3 11v3l12 5V6L3 11zM15 8.5a4 4 0 0 1 0 7M6 15l1.5 5H10l-1-4.2"/>',
  org: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v4M5 16v-3h14v3"/>',
  doc: '<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.01M18 15v.01"/>', check: '<path d="M5 12l5 5L20 7"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>', plus: '<path d="M12 5v14M5 12h14"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
});
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const when = t => { if (!t) return '—'; const d = new Date(t); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
const PERSON = '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.6-4.4 4-7 8.5-7s7.9 2.6 8.5 7z"/></svg>';
const face = (ph, name, organ) => ph ? `<img src="${esc(ph)}" alt="">` : organ ? 'AG' : name ? esc(initials(name)) : PERSON;
const initials = n => String(n || '?').split(/\s+/).filter(w => /^[A-Za-zÀ-ÿ]/.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';

/* organigramme : arbre de postes, avec photo */
function orgNodes() {
  if (Array.isArray(S.org.nodes) && S.org.nodes.length) return S.org.nodes;
  const dv = S.org.div || {};
  return [
    { id: 'ag', p: '', t: 'Assemblée générale des associés', n: 'Elie INKAMBA MOYOKA · Patrick MOKUWA LIBGAKELO', organ: true },
    { id: 'pdg', p: 'ag', t: 'Gérant statutaire — PDG', n: C().gerant },
    { id: 'dg', p: 'pdg', t: 'Directeur général', n: S.org.dg || '' },
    { id: 'sec', p: 'dg', t: 'Secrétaire de direction', n: '' },
    { id: 'daf', p: 'dg', t: 'Responsable administratif et financier', n: '' },
    { id: 'cpt', p: 'daf', t: 'Comptable', n: '' },
    { id: 'cai', p: 'daf', t: 'Caissière', n: '' },
    { id: 'gc', p: 'dg', t: 'Chef de division Génie civil', n: dv.gc || '' },
    { id: 'gc1', p: 'gc', t: 'Chef de chantier', n: '' },
    { id: 'tr', p: 'dg', t: 'Chef de division Transport', n: dv.tr || '' },
    { id: 'tr1', p: 'tr', t: 'Responsable de flotte', n: '' },
    { id: 'vs', p: 'dg', t: 'Chef de division Services et vente', n: dv.vs || '' },
    { id: 'vs1', p: 'vs', t: 'Responsable commercial', n: '' },
    { id: 'cg', p: 'dg', t: 'Chef de division Commerce général', n: dv.cg || '' },
    { id: 'cg1', p: 'cg', t: 'Magasinier', n: '' },
    { id: 'ie', p: 'dg', t: 'Chef de division Import et export', n: dv.ie || '' },
    { id: 'ie1', p: 'ie', t: 'Agent de transit', n: '' }
  ];
}
function ensureNodes() { if (!Array.isArray(S.org.nodes) || !S.org.nodes.length) S.org.nodes = orgNodes().map(n => ({ ...n })); return S.org.nodes; }
function orgTree() {
  const ns = orgNodes(), kids = id => ns.filter(n => n.p === id);
  const card = n => { const ph = safeUrl(n.ph); return `<a class="onode ${n.organ ? 'organ' : ''} ${n.p === 'ag' ? 'chief' : ''}" href="#admin-poste-${esc(n.id)}"><span class="oph">${face(ph, n.n, n.organ)}</span><b>${esc(n.t)}</b><span>${esc(n.n || 'Poste à pourvoir')}</span></a>`; };
  const branch = n => { const k = kids(n.id); return `<li>${card(n)}${k.length ? `<ul>${k.map(branch).join('')}</ul>` : ''}</li>`; };
  const roots = ns.filter(n => !n.p || !ns.some(m => m.id === n.p));
  return `<div class="treewrap"><ul class="tree">${roots.map(branch).join('')}</ul></div>`;
}

/* journal */
function logIt(msg) { S.log = [{ at: Date.now(), m: msg }, ...(S.log || [])].slice(0, 30); }

/* structure commune des pages d'administration */
function aShell(r, crumbs, title, sub, actions, body) {
  const mod = r.startsWith('admin-poste') ? AMODS.find(m => m[0] === 'admin-organigramme') : AMODS.find(m => r === m[0] || (m[0] !== 'admin' && r.startsWith(m[0].replace(/s$/, '')))) || AMODS[0];
  return `<section class="adm"><div class="adm-shell">
   <nav class="side" aria-label="Administration"><div class="side-h"><img src="img/logo-dark.png" alt=""><span><b>Administration</b><small>Colombe Blanche</small></span></div>
    ${AMODS.map(([h, t, ic]) => `<a href="#${h}" class="${mod[0] === h ? 'on' : ''}"><span class="ic">${ico(ic)}</span>${esc(t)}</a>`).join('')}
    <a href="#accueil" class="out"><span class="ic">${ico('eye')}</span>Voir le site</a>${SB ? `<button class="outb" id="a-logout"><span class="ic">${ico('shield')}</span>Se déconnecter</button><small class="note" style="padding:4px 12px">${esc(SB_EMAIL)}</small>` : ''}</nav>
   <div class="amain">
    <div class="pubbar ${draftDirty ? '' : 'clean'}"><span>${draftDirty ? 'Modifications en brouillon : les clients voient encore la version précédente.' : 'Tout est publié. Le site public est à jour.'}</span>
     <span style="display:flex;gap:8px;flex-wrap:wrap">${draftDirty ? '<button class="btn sm ghost" id="a-discard">Annuler les modifications</button><button class="btn sm" id="a-publish">Publier sur le site</button>' : ''}</span></div>
    <div class="ahead">${r !== 'admin' ? backBtn() : ''}<div class="acrumb"><a href="#admin">Administration</a>${crumbs.map(c => ' / ' + c).join('')}</div></div>
    <div class="atitle"><div><h1>${esc(title)}</h1>${sub ? `<p class="lead" style="margin:0">${esc(sub)}</p>` : ''}</div><div class="aact">${actions || ''}</div></div>
    ${body}
   </div></div></section>`;
}
const lk = (h, t) => `<a href="#${h}">${esc(t)}</a>`;

/* chiffre d'affaires (table protégée, jamais dans le contenu public) */
let REV = null, caYear = new Date().getFullYear();
const money = (n, d = 'USD') => { try { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: d, maximumFractionDigits: d === 'CDF' ? 0 : 2 }).format(+n || 0); } catch (e) { return (+n || 0) + ' ' + d; } };
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
async function loadRev() { if (!SB || !ADMIN) return; const { data, error } = await SB.from('revenus').select('*').order('date', { ascending: false }).order('created_at', { ascending: false }); REV = error ? [] : data; if (error) toast('Chiffre d’affaires : ' + error.message); }
function caStats(year) {
  const rows = (REV || []).filter(x => +String(x.date).slice(0, 4) === year), tot = {}, byMonth = Array.from({ length: 12 }, () => 0), byPole = {};
  const m = new Date().getMonth(), y = new Date().getFullYear(); let month = 0;
  rows.forEach(x => { const d = x.devise || 'USD'; tot[d] = (tot[d] || 0) + +x.montant; if (d === 'USD') { byMonth[+String(x.date).slice(5, 7) - 1] += +x.montant; byPole[x.pole || 'Autre'] = (byPole[x.pole || 'Autre'] || 0) + +x.montant; if (year === y && +String(x.date).slice(5, 7) - 1 === m) month += +x.montant; } });
  return { rows, tot, byMonth, byPole, month };
}
function caCharts(st) {
  const mx = Math.max(1, ...st.byMonth), pmx = Math.max(1, ...Object.values(st.byPole));
  return `<div class="agrid2"><div class="panel"><h3>Par mois (USD)</h3><div class="mbars">${st.byMonth.map((v, i) => `<div title="${esc(MOIS[i] + ' : ' + money(v))}"><i style="height:${Math.round(v / mx * 100)}%"></i><span>${MOIS[i]}</span></div>`).join('')}</div></div>
   <div class="panel"><h3>Par pôle (USD)</h3>${Object.keys(st.byPole).length ? `<div class="bars">${Object.entries(st.byPole).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="bar"><span>${esc(k)}</span><i style="width:${Math.round(v / pmx * 100)}%"></i><b style="white-space:nowrap">${esc(money(v))}</b></div>`).join('')}</div>` : '<p class="note">Aucune recette en USD pour cette année.</p>'}</div></div>`;
}
function pageAdmin(r) {
  if (!ADMIN && SB) return `<section class="band"><div class="wrap" style="max-width:520px"><div class="panel login"><span class="ic" style="display:inline-grid;width:56px;height:56px;border-radius:14px;background:var(--blue);color:#fff;place-items:center">${ico('shield')}</span><h2 style="margin-top:14px">Espace administration</h2>
    ${login.sent ? `<p class="lead">Un e-mail de connexion a été envoyé à <b>${esc(login.email)}</b>.</p><p>L’e-mail vient de <b>Colombe Blanche Services</b> (contact@colombeblancheservices.tech). Saisissez le <b>code à 6 chiffres</b> qu’il contient :</p>
      <form class="form" id="lgc" style="grid-template-columns:minmax(0,1fr)"><label>Code reçu par e-mail<input id="lg-code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"></label><button class="btn" type="submit">Se connecter</button></form>
      <p class="note" style="margin-top:10px">Vous pouvez aussi toucher le bouton de l’e-mail, s’il est ouvert sur cet appareil. Pensez à regarder dans les courriers indésirables.</p><p style="margin-top:12px"><button class="btn ghost sm" id="lg-reset">Changer d’adresse</button></p>`
    : `<p class="lead">Saisissez votre adresse e-mail d’administrateur. Vous recevrez un lien de connexion, sans mot de passe.</p>
      <form class="form" id="lgf" style="grid-template-columns:minmax(0,1fr)"><label>Adresse e-mail<input id="lg-email" type="email" required autocomplete="email" value="${esc(login.email)}"></label><button class="btn" type="submit" ${login.busy ? 'disabled' : ''}>${login.busy ? 'Envoi…' : 'Recevoir le lien de connexion'}</button></form>`}
    ${login.msg ? `<p class="note" style="margin-top:12px">${esc(login.msg)}</p>` : ''}<p style="margin-top:20px">${backBtn()}</p></div></div></section>`;
  if (!ADMIN) return `<section class="band"><div class="wrap" style="text-align:center;max-width:620px"><span class="ic" style="display:inline-grid;width:64px;height:64px;border-radius:16px;background:var(--blue);color:#fff;place-items:center">${ico('shield')}</span><h2 style="margin-top:16px">Espace réservé à l’administration</h2><p class="lead" style="margin:0 auto">Cet espace est accessible uniquement aux personnes habilitées par la direction de Colombe Blanche Services SARL.</p><p style="margin-top:20px">${backBtn()}</p></div></section>`;
  const all = allImgs(), c = C();

  if (r === 'admin') {
    const vis = all.filter(i => !i.off).length, hid = all.length - vis, ads = S.ads || [], jobs = S.jobs || [], ns = orgNodes();
    const filled = ns.filter(n => n.n && !n.organ).length, posts = ns.filter(n => !n.organ).length, withPh = ns.filter(n => safeUrl(n.ph)).length;
    const checks = [
      ['Coordonnées de contact renseignées', !!(c.phone1 && c.email && c.office), 'admin-coordonnees'],
      ['Au moins une publicité active sur l’accueil', ads.some(a => a.active !== false), 'admin-pubs'],
      ['Responsables de l’organigramme nommés', filled >= Math.ceil(posts / 2), 'admin-organigramme'],
      ['Photos des responsables ajoutées', withPh >= 3, 'admin-organigramme'],
      ['Au moins un avis partenaire publié', (S.reviews || []).some(x => x.active !== false), 'admin-avis'],
      ['Au moins une offre d’emploi publiée', jobs.some(j => j.active !== false), 'admin-emplois'],
      ['Toutes les modifications publiées', !draftDirty, 'admin']];
    const pct = Math.round(checks.filter(x => x[1]).length / checks.length * 100);
    const kpi = [['Images visibles', vis, `${hid} masquée${hid > 1 ? 's' : ''}`, 'img', 'admin-images'], ['Publicités actives', ads.filter(a => a.active !== false).length, `${ads.length} au total`, 'mega', 'admin-pubs'],
      ['Offres d’emploi', jobs.filter(j => j.active !== false).length, `${jobs.length} au total`, 'users', 'admin-emplois'], ['Postes pourvus', `${filled}/${posts}`, `${withPh} avec photo`, 'org', 'admin-organigramme']];
    const secCount = Object.entries(SECS).map(([k, t]) => [k, t, all.filter(i => i.sec === k && !i.off).length]); const mx = Math.max(1, ...secCount.map(x => x[2]));
    const h = new Date().getHours();
    return aShell(r, [], (h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir') + ', bienvenue', new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), `<a class="btn sm" href="#admin-pub-new">${ico('plus')} Nouvelle publicité</a>`,
     (SB ? (REV === null ? `<div class="panel note">Chargement du chiffre d’affaires…</div>` : (() => { const st = caStats(new Date().getFullYear());
        return `<div class="panel cabox"><div class="rowhead"><h3 style="margin:0">Chiffre d’affaires ${new Date().getFullYear()}</h3><a class="btn sm ghost" href="#admin-ca">Voir le détail</a></div>
         <div class="cakpi"><div><span>Ce mois-ci</span><b>${esc(money(st.month))}</b></div><div><span>Depuis le 1er janvier</span><b>${esc(money(st.tot.USD || 0))}</b>${st.tot.CDF ? `<small>+ ${esc(money(st.tot.CDF, 'CDF'))}</small>` : ''}</div><div><span>Opérations enregistrées</span><b>${st.rows.length}</b></div></div>
         ${st.rows.length ? `<div class="mbars sm">${st.byMonth.map((v, i) => { const mx = Math.max(1, ...st.byMonth); return `<div title="${esc(MOIS[i] + ' : ' + money(v))}"><i style="height:${Math.round(v / mx * 100)}%"></i><span>${MOIS[i]}</span></div>`; }).join('')}</div>` : `<p class="note">Aucune recette enregistrée. <a href="#admin-ca-new">Ajouter la première</a>.</p>`}</div>`; })()) : '') +
     `<div class="kpis">${kpi.map(([t, v, s, ic, h]) => `<a class="kpi" href="#${h}"><span class="ic">${ico(ic)}</span><b>${esc(v)}</b><span>${esc(t)}</span><small>${esc(s)}</small></a>`).join('')}</div>
      <div class="agrid2">
       <div class="panel"><h3>État du site</h3><div class="ring" style="--p:${pct}"><b>${pct} %</b><span>complet</span></div>
        <ul class="checks">${checks.map(([t, ok, h]) => `<li class="${ok ? 'ok' : ''}"><a href="#${h}"><span class="ic">${ico(ok ? 'check' : 'clock')}</span>${esc(t)}</a></li>`).join('')}</ul></div>
       <div class="panel"><h3>Publication</h3><dl class="mini"><div><dt>Dernière publication</dt><dd>${esc(when(S.publishedAt))}</dd></div><div><dt>État</dt><dd>${draftDirty ? 'Brouillon en attente' : 'À jour'}</dd></div></dl>
        <h3 style="margin-top:22px">Contenu par rubrique</h3><div class="bars">${secCount.map(([k, t, n]) => `<a class="bar" href="#admin-images-${k}"><span>${esc(t)}</span><i style="width:${Math.round(n / mx * 100)}%"></i><b>${n}</b></a>`).join('')}</div></div>
      </div>
      <div class="agrid2">
       <div class="panel"><h3>Activité récente</h3>${(S.log || []).length ? `<ul class="log">${S.log.slice(0, 8).map(l => `<li><span>${esc(l.m)}</span><small>${esc(when(l.at))}</small></li>`).join('')}</ul>` : '<p class="note">Aucune modification enregistrée pour l’instant.</p>'}</div>
       <div class="panel"><h3>Accès rapides au site</h3><div class="qlinks">${[['accueil', 'Accueil'], ['realisations', 'Réalisations'], ['actualites', 'Actualités'], ['carrieres', 'Carrières'], ['entreprise', 'L’entreprise'], ['contact', 'Page contact']].map(([h, t]) => `<a href="#${h}">${ico('eye')}${esc(t)}</a>`).join('')}</div></div>
      </div>
      <div class="panel"><h3>Modules</h3><div class="mods">${AMODS.slice(1).map(([h, t, ic]) => `<a href="#${h}"><span class="ic">${ico(ic)}</span><b>${esc(t)}</b><span class="go">Ouvrir →</span></a>`).join('')}</div></div>`);
  }

  if (r === 'admin-ca' || r.startsWith('admin-ca-')) {
    if (!SB) return aShell(r, ['Chiffre d’affaires'], 'Chiffre d’affaires', '', '', `<div class="panel"><p class="lead" style="margin:0">Le chiffre d’affaires est enregistré dans une base protégée. Consultez-le sur colombeblancheservices.tech, connecté avec une adresse administrateur.</p></div>`);
    if (REV === null) return aShell(r, ['Chiffre d’affaires'], 'Chiffre d’affaires', '', '', `<div class="panel note">Chargement…</div>`);
    if (r === 'admin-ca') { const years = [...new Set([new Date().getFullYear(), ...REV.map(x => +String(x.date).slice(0, 4))])].sort((a, b) => b - a), st = caStats(caYear);
      return aShell(r, ['Chiffre d’affaires'], 'Chiffre d’affaires', 'Visible uniquement par les administrateurs connectés. Jamais affiché aux visiteurs.', `${st.rows.length ? '<button class="btn sm ghost" id="ca-csv">Exporter (CSV)</button>' : ''}<a class="btn sm" href="#admin-ca-new">${ico('plus')} Nouvelle recette</a>`,
       `<div class="seg" style="margin-bottom:14px">${years.map(y => `<button class="chip ${y === caYear ? 'on' : ''}" data-cay="${y}">${y}</button>`).join('')}</div>
        <div class="kpis">${[['Total ' + caYear + ' (USD)', money(st.tot.USD || 0)], ['Total ' + caYear + ' (CDF)', money(st.tot.CDF || 0, 'CDF')], ['Opérations', st.rows.length], ['Moyenne par opération (USD)', money(st.rows.filter(x => x.devise !== 'CDF').length ? (st.tot.USD || 0) / st.rows.filter(x => x.devise !== 'CDF').length : 0)]].map(([t, v]) => `<div class="kpi"><span class="ic">${ico('money')}</span><b style="font-size:24px">${esc(v)}</b><span>${esc(t)}</span></div>`).join('')}</div>
        ${caCharts(st)}
        <div class="panel"><h3>Recettes ${caYear}</h3>${st.rows.length ? `<div class="scroll"><table class="tbl stack"><thead><tr><th>Date</th><th>Pôle</th><th>Client</th><th>Libellé</th><th style="text-align:right">Montant</th><th></th></tr></thead><tbody>${st.rows.map(x => `<tr><td>${esc(new Date(x.date + 'T12:00').toLocaleDateString('fr-FR'))}</td><td>${esc(x.pole || '')}</td><td>${esc(x.client || '')}</td><td>${esc(x.libelle || '')}</td><td style="text-align:right;font-weight:700;white-space:nowrap">${esc(money(x.montant, x.devise))}</td><td><a class="btn sm ghost" href="#admin-ca-${esc(x.id)}">Ouvrir</a></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty"><span class="ic">${ico('money')}</span><h3>Aucune recette en ${caYear}</h3><p>Enregistrez chaque paiement reçu pour suivre le chiffre d’affaires.</p><a class="btn" href="#admin-ca-new">Ajouter une recette</a></div>`}</div>`); }
    const id = r.slice(9), isNew = id === 'new', x = isNew ? { date: todayISO(), devise: 'USD' } : REV.find(y => y.id === id);
    if (!x) return aShell(r, [lk('admin-ca', 'Chiffre d’affaires')], 'Recette introuvable', '', '', '');
    return aShell(r, [lk('admin-ca', 'Chiffre d’affaires'), isNew ? 'Nouvelle recette' : 'Recette'], isNew ? 'Nouvelle recette' : 'Modifier la recette', 'Enregistrée immédiatement dans la base protégée.', !isNew ? `<button class="btn sm red" data-cax="${esc(x.id)}">Supprimer</button>` : '',
      `<form class="panel form" id="caf" data-id="${esc(isNew ? '' : x.id)}"><label>Date *<input type="date" id="ca-date" required value="${esc(x.date)}"></label>
        <label>Pôle<select id="ca-pole">${[...POLES.map(p => p.name), 'Autre'].map(n => `<option ${n === x.pole ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
        <label>Client<input id="ca-client" value="${esc(x.client || '')}"></label><label>Libellé<input id="ca-lib" value="${esc(x.libelle || '')}" placeholder="Ex. Acompte construction villa"></label>
        <label>Montant *<input id="ca-mt" type="number" inputmode="decimal" min="0" step="0.01" required value="${esc(x.montant ?? '')}"></label>
        <label>Devise<select id="ca-dev">${['USD', 'CDF'].map(d => `<option ${d === x.devise ? 'selected' : ''}>${d}</option>`).join('')}</select></label>
        <div class="full"><button class="btn" type="submit">Enregistrer</button></div></form>`);
  }
  if (r === 'admin-images') return aShell(r, ['Images du site'], 'Images du site', 'Choisissez une rubrique pour gérer ses images.', '',
    `<div class="seccards">${Object.entries(SECS).map(([k, t]) => { const l = all.filter(i => i.sec === k); const v = l.filter(i => !i.off); return `<a class="seccard" href="#admin-images-${k}"><div class="mosaic">${v.slice(0, 3).map(i => `<img src="${esc(i.src)}" alt="" loading="lazy">`).join('')}</div><b>${esc(t)}</b><span>${v.length} visible${v.length > 1 ? 's' : ''}${l.length - v.length ? ` · ${l.length - v.length} masquée(s)` : ''}</span></a>`; }).join('')}</div>`);

  if (r.startsWith('admin-images-')) {
    const k = r.slice(13), t = SECS[k]; if (!t) return aShell(r, [lk('admin-images', 'Images du site')], 'Rubrique introuvable', '', '', '');
    const l = all.filter(i => i.sec === k);
    return aShell(r, [lk('admin-images', 'Images du site'), esc(t)], t, `${l.filter(i => !i.off).length} image(s) visibles. Touchez une image pour l’ouvrir.`, ASSETS ? `<label class="btn sm">${ico('plus')} Ajouter une image<input type="file" accept="image/*" data-add="${k}" hidden></label>` : '',
      (k === 'partenaires' ? `<div class="panel"><h3>Liens des logos partenaires</h3><p class="note">Ajoutez le site web de chaque partenaire en ouvrant son logo. Choisissez ensuite qui peut cliquer sur les logos.</p><div class="seg">${[['admin', 'Administration seulement'], ['public', 'Tous les visiteurs']].map(([v, t]) => `<button class="chip ${S.plinks === v || (!S.plinks && v === 'admin') ? 'on' : ''}" data-plinks="${v}">${t}</button>`).join('')}</div><p class="note" style="margin-top:10px">${Object.values(S.links || {}).filter(Boolean).length} logo(s) avec un lien. Avant de passer à « Tous les visiteurs », vérifiez que chaque partenariat est réel et que le partenaire accepte d’apparaître.</p></div>` : '') +
      `<div class="igrid">${l.map(i => `<a class="icard ${i.off ? 'off' : ''}" href="#admin-image-${esc(i.id)}"><div class="ph"><img src="${esc(i.src)}" alt="" loading="lazy"></div><span>${esc(i.cap)}</span>${i.off ? '<em>Masquée</em>' : ''}</a>`).join('')}</div>`);
  }

  if (r.startsWith('admin-image-')) {
    const id = r.slice(12), i = all.find(x => x.id === id); if (!i) return aShell(r, [lk('admin-images', 'Images du site')], 'Image introuvable', '', '', '');
    const sib = all.filter(x => x.sec === i.sec), n = sib.findIndex(x => x.id === id), pv = sib[(n - 1 + sib.length) % sib.length], nx = sib[(n + 1) % sib.length];
    return aShell(r, [lk('admin-images', 'Images du site'), lk('admin-images-' + i.sec, SECS[i.sec]), 'Image'], i.cap || 'Image', SECS[i.sec] + (i.off ? ' · masquée sur le site' : ' · visible sur le site'),
      `<a class="btn sm ghost" href="#admin-image-${esc(pv.id)}" data-replace="1">‹ Précédente</a><a class="btn sm ghost" href="#admin-image-${esc(nx.id)}" data-replace="1">Suivante ›</a>`,
      `<div class="edit2"><div class="ph big ${i.off ? 'offimg' : ''}"><img src="${esc(i.src)}" alt=""></div>
       <div class="panel"><div class="form" style="grid-template-columns:minmax(0,1fr)"><label>Légende<textarea data-cap="${esc(i.id)}">${esc(i.cap)}</textarea></label>
        ${i.sec === 'realisations' ? `<label>Catégorie<input data-grp="${esc(i.id)}" value="${esc(i.g || '')}"></label>` : ''}
        ${i.sec === 'partenaires' ? `<label>Site web du partenaire<input type="url" data-plink="${esc(i.id)}" value="${esc((S.links || {})[i.id] || '')}" placeholder="https://…"></label><p class="note" style="margin:0">Le logo devient cliquable et ouvre ce site. Adresse commençant par https:// uniquement.</p>` : ''}</div>
        <div class="row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">${i.off ? `<button class="btn sm" data-show="${esc(i.id)}">Rétablir sur le site</button>` : `<button class="btn sm red" data-hide="${esc(i.id)}">${i.def ? 'Supprimer du site' : 'Masquer'}</button>`}
        ${ASSETS ? `<label class="btn sm ghost">Remplacer l’image<input type="file" accept="image/*" data-rep="${esc(i.id)}" hidden></label>` : ''}${!i.def ? `<button class="btn sm ghost" data-del="${esc(i.id)}">Effacer définitivement</button>` : ''}</div>
        <p class="note" style="margin-top:14px">Une image d’origine supprimée reste récupérable avec « Rétablir ».</p></div></div>`);
  }

  if (r === 'admin-pubs') { const ads = S.ads || [];
    return aShell(r, ['Publicités'], 'Publicités', 'Elles s’affichent dans « À la une » sur l’accueil et sur la page Actualités.', `<a class="btn sm" href="#admin-pub-new">${ico('plus')} Nouvelle publicité</a>`,
      ads.length ? `<div class="alist">${ads.map((a, n) => `<div class="aitem"><a class="aimgs" href="#admin-pub-${esc(a.id)}">${safeUrl(a.img) ? `<img src="${esc(a.img)}" alt="">` : `<span class="ic">${ico('mega')}</span>`}</a><a class="atx" href="#admin-pub-${esc(a.id)}"><b>${esc(a.title)}</b><span>${esc(a.text)}</span></a><span class="badge ${a.active !== false ? 'on' : ''}">${a.active !== false ? 'Active' : 'En pause'}</span><div class="aops"><button class="btn sm ghost" data-adt="${n}">${a.active !== false ? 'Pause' : 'Activer'}</button>${n ? `<button class="btn sm ghost" data-adup="${n}" aria-label="Monter">↑</button>` : ''}<a class="btn sm" href="#admin-pub-${esc(a.id)}">Ouvrir</a></div></div>`).join('')}</div>`
       : `<div class="empty"><span class="ic">${ico('mega')}</span><h3>Aucune publicité</h3><p>Créez votre première annonce pour l’afficher sur l’accueil.</p><a class="btn" href="#admin-pub-new">Créer une publicité</a></div>`); }

  if (r.startsWith('admin-pub-')) { const id = r.slice(10), isNew = id === 'new', a = isNew ? {} : (S.ads || []).find(x => x.id === id);
    if (!a) return aShell(r, [lk('admin-pubs', 'Publicités')], 'Publicité introuvable', '', '', '');
    const links = [['#contact', 'Page contact'], ...POLES.map(p => ['#' + p.id, p.name]), ['wa', 'WhatsApp']], cur = a.link && /^https:\/\/wa\.me/.test(a.link) ? 'wa' : a.link;
    return aShell(r, [lk('admin-pubs', 'Publicités'), isNew ? 'Nouvelle' : esc(a.title)], isNew ? 'Nouvelle publicité' : 'Modifier la publicité', isNew ? 'Remplissez les champs puis enregistrez.' : '', !isNew ? `<button class="btn sm red" data-adx="${esc(a.id)}">Supprimer</button>` : '',
      `<div class="edit2"><form class="panel form" id="adf" data-id="${esc(isNew ? '' : a.id)}">
        <label>Étiquette<input id="ad-tag" value="${esc(a.tag || '')}" placeholder="Promotion, Nouveau service, Recrutement…"></label>
        <label>Titre<input id="ad-title" required value="${esc(a.title || '')}"></label>
        <label class="full">Texte<textarea id="ad-text" required>${esc(a.text || '')}</textarea></label>
        <label>Texte du bouton<input id="ad-cta" value="${esc(a.cta || '')}" placeholder="Contactez-nous"></label>
        <label>Lien du bouton<select id="ad-link">${links.map(([v, t]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        ${ASSETS ? `<label class="full">Image ${safeUrl(a.img) ? '(remplacer)' : '(facultative)'}<input type="file" accept="image/*" id="ad-img"></label>` : ''}
        <label class="full chk"><input type="checkbox" id="ad-on" ${a.active !== false ? 'checked' : ''}> Afficher sur le site</label>
        <div class="full"><button class="btn" type="submit">Enregistrer</button></div></form>
       <div><p class="note" style="margin:0 0 8px">Aperçu</p>${isNew ? '<div class="panel note">L’aperçu apparaît après l’enregistrement.</div>' : adCard(a)}</div></div>`); }

  if (r === 'admin-emplois') { const js = S.jobs || [];
    return aShell(r, ['Offres d’emploi'], 'Offres d’emploi', 'Les offres publiées apparaissent sur la page Carrières.', `<a class="btn sm" href="#admin-emploi-new">${ico('plus')} Nouvelle offre</a>`,
      js.length ? `<div class="alist">${js.map((j, n) => { if (!j.id) j.id = 'j' + n; return `<div class="aitem"><a class="aimgs" href="#admin-emploi-${esc(j.id)}"><span class="ic">${ico('users')}</span></a><a class="atx" href="#admin-emploi-${esc(j.id)}"><b>${esc(j.t)}</b><span>${esc([j.l, j.c].filter(Boolean).join(' · '))}</span></a><span class="badge ${j.active !== false ? 'on' : ''}">${j.active !== false ? 'Publiée' : 'Fermée'}</span><div class="aops"><button class="btn sm ghost" data-jbt="${n}">${j.active !== false ? 'Fermer' : 'Rouvrir'}</button><a class="btn sm" href="#admin-emploi-${esc(j.id)}">Ouvrir</a></div></div>`; }).join('')}</div>`
       : `<div class="empty"><span class="ic">${ico('users')}</span><h3>Aucune offre</h3><p>Publiez une offre pour recruter de nouveaux collaborateurs.</p><a class="btn" href="#admin-emploi-new">Créer une offre</a></div>`); }

  if (r.startsWith('admin-emploi-')) { const id = r.slice(13), isNew = id === 'new', j = isNew ? {} : (S.jobs || []).find((x, n) => (x.id || 'j' + n) === id);
    if (!j) return aShell(r, [lk('admin-emplois', 'Offres d’emploi')], 'Offre introuvable', '', '', '');
    return aShell(r, [lk('admin-emplois', 'Offres d’emploi'), isNew ? 'Nouvelle' : esc(j.t)], isNew ? 'Nouvelle offre d’emploi' : 'Modifier l’offre', '', !isNew ? `<button class="btn sm red" data-jbx="${esc(id)}">Supprimer</button>` : '',
      `<form class="panel form" id="jbf" data-id="${esc(isNew ? '' : id)}"><label>Intitulé du poste<input id="jb-t" required value="${esc(j.t || '')}"></label><label>Lieu<input id="jb-l" value="${esc(j.l || '')}" placeholder="Kinshasa"></label><label>Type de contrat<input id="jb-c" value="${esc(j.c || '')}" placeholder="CDI, CDD, journalier…"></label><label class="chk" style="align-self:end"><input type="checkbox" id="jb-on" ${j.active !== false ? 'checked' : ''}> Publiée sur le site</label><label class="full">Description<textarea id="jb-d" required>${esc(j.d || '')}</textarea></label><div class="full"><button class="btn" type="submit">Enregistrer</button></div></form>`); }

  if (r === 'admin-organigramme') { const ns = orgNodes();
    return aShell(r, ['Organigramme'], 'Organigramme', 'Touchez un poste pour ajouter la photo, le nom ou des postes subordonnés.', `<a class="btn sm" href="#admin-poste-new-dg">${ico('plus')} Ajouter un poste</a>`,
      `<div class="panel orgpanel">${orgTree()}</div><p class="note">${ns.filter(n => !n.organ).length} postes · ${ns.filter(n => n.n && !n.organ).length} pourvus · ${ns.filter(n => safeUrl(n.ph)).length} avec photo. Faites défiler horizontalement sur téléphone.</p>`); }

  if (r.startsWith('admin-poste-new-')) { const par = orgNodes().find(n => n.id === r.slice(16)) || orgNodes().find(n => n.id === 'dg');
    return aShell(r, [lk('admin-organigramme', 'Organigramme'), 'Nouveau poste'], 'Nouveau poste', par ? 'Rattaché à : ' + par.t : '', '', posteForm({ p: par ? par.id : '' }, true)); }
  if (r.startsWith('admin-poste-')) { const n = orgNodes().find(x => x.id === r.slice(12)); if (!n) return aShell(r, [lk('admin-organigramme', 'Organigramme')], 'Poste introuvable', '', '', '');
    const ch = orgNodes().filter(x => x.p === n.id), par = orgNodes().find(x => x.id === n.p);
    return aShell(r, [lk('admin-organigramme', 'Organigramme'), esc(n.t)], n.t, par ? 'Rattaché à : ' + par.t : 'Sommet de l’organigramme', `<a class="btn sm" href="#admin-poste-new-${esc(n.id)}">${ico('plus')} Ajouter un subordonné</a>${n.p && n.id !== 'pdg' ? `<button class="btn sm red" data-pox="${esc(n.id)}">Supprimer le poste</button>` : ''}`,
      posteForm(n, false) + (ch.length ? `<div class="panel"><h3>Postes subordonnés</h3><div class="mods">${ch.map(x => `<a href="#admin-poste-${esc(x.id)}"><span class="oph sm">${face(safeUrl(x.ph), x.n)}</span><b>${esc(x.t)}</b><span class="note">${esc(x.n || 'À pourvoir')}</span></a>`).join('')}</div></div>` : '')); }

  if (r === 'admin-avis') { const rv = S.reviews || [];
    return aShell(r, ['Avis partenaires'], 'Avis partenaires', 'Avis de partenaires et clients réels. Ils s’affichent sur l’accueil et la page Partenaires.', `<a class="btn sm" href="#admin-avis-new">${ico('plus')} Nouvel avis</a>`,
      `<div class="panel note" style="margin-bottom:14px">N’ajoutez que des avis réellement donnés par vos partenaires, avec leur accord pour publier leur nom, leur fonction et leur photo. Le badge « Partenaire vérifié » s’affiche sur chaque avis.</div>` +
      (rv.length ? `<div class="alist">${rv.map((x, n) => `<div class="aitem"><a class="aimgs" href="#admin-avis-${esc(x.id)}">${safeUrl(x.ph) ? `<img src="${esc(x.ph)}" alt="">` : `<span class="ic">${ico('star')}</span>`}</a><a class="atx" href="#admin-avis-${esc(x.id)}"><b>${esc(x.n)}${x.co ? ' · ' + esc(x.co) : ''}</b><span>${esc(x.t)}</span></a><span class="badge ${x.active !== false ? 'on' : ''}">${x.active !== false ? 'Affiché' : 'Masqué'}</span><div class="aops"><button class="btn sm ghost" data-rvt="${n}">${x.active !== false ? 'Masquer' : 'Afficher'}</button><a class="btn sm" href="#admin-avis-${esc(x.id)}">Ouvrir</a></div></div>`).join('')}</div>`
       : `<div class="empty"><span class="ic">${ico('star')}</span><h3>Aucun avis pour l’instant</h3><p>Ajoutez le premier avis d’un partenaire avec qui vous avez travaillé. La rubrique apparaît sur le site dès le premier avis publié.</p><a class="btn" href="#admin-avis-new">Ajouter un avis</a></div>`)); }
  if (r.startsWith('admin-avis-')) { const id = r.slice(11), isNew = id === 'new', x = isNew ? { st: 5 } : (S.reviews || []).find(y => y.id === id);
    if (!x) return aShell(r, [lk('admin-avis', 'Avis partenaires')], 'Avis introuvable', '', '', '');
    return aShell(r, [lk('admin-avis', 'Avis partenaires'), isNew ? 'Nouveau' : esc(x.n)], isNew ? 'Nouvel avis' : 'Modifier l’avis', '', !isNew ? `<button class="btn sm red" data-rvx="${esc(x.id)}">Supprimer</button>` : '',
      `<div class="edit2"><form class="panel form" id="rvf" data-id="${esc(isNew ? '' : x.id)}">
        <label>Nom de la personne<input id="rv-n" required value="${esc(x.n || '')}"></label>
        <label>Fonction<input id="rv-r" value="${esc(x.r || '')}" placeholder="Directeur, Gérant…"></label>
        <label>Entreprise / organisation<input id="rv-co" value="${esc(x.co || '')}"></label>
        <label>Note<select id="rv-st">${[5, 4, 3, 2, 1].map(k => `<option value="${k}" ${+x.st === k ? 'selected' : ''}>${k} étoile${k > 1 ? 's' : ''}</option>`).join('')}</select></label>
        <label class="full">Avis (texte exact du partenaire)<textarea id="rv-t" required>${esc(x.t || '')}</textarea></label>
        ${ASSETS ? `<label class="full">Photo ${safeUrl(x.ph) ? '(remplacer)' : '(facultative)'}<input type="file" accept="image/*" id="rv-ph"></label>` : ''}
        <label class="full chk"><input type="checkbox" id="rv-ok" required ${isNew ? '' : 'checked'}> Le partenaire a donné son accord pour publier cet avis</label>
        <label class="full chk"><input type="checkbox" id="rv-on" ${x.active !== false ? 'checked' : ''}> Afficher sur le site</label>
        <div class="full"><button class="btn" type="submit">Enregistrer</button></div></form>
       <div><p class="note" style="margin:0 0 8px">Aperçu</p>${isNew ? '<div class="panel note">L’aperçu apparaît après l’enregistrement.</div>' : `<div class="reviews one"><figure class="rev"><div class="rtop">${STARS(+x.st || 5)}<span class="vbadge">${ico('check')} Partenaire vérifié</span></div><blockquote>${esc(x.t)}</blockquote><figcaption><span class="oph sm">${safeUrl(x.ph) ? `<img src="${esc(x.ph)}" alt="">` : esc(initials(x.n))}</span><span><b>${esc(x.n)}</b><small>${esc([x.r, x.co].filter(Boolean).join(' · '))}</small></span></figcaption></figure></div>`}</div></div>`); }

  if (r === 'admin-acces') return aShell(r, ['Accès et pouvoirs'], 'Accès et pouvoirs', 'Qui décide quoi, selon les statuts d’août 2024, et qui accède à cet espace.', '', (SB ? `<div class="panel"><h3>Administrateurs du site</h3><p class="note">Ces adresses peuvent se connecter et tout gérer sur colombeblancheservices.tech.</p><div id="adm-list"><p class="note">Chargement…</p></div>
    <form class="form" id="admf" style="margin-top:14px"><label>Ajouter un administrateur<input id="adm-email" type="email" required placeholder="adresse@exemple.com"></label><div style="align-self:end"><button class="btn sm" type="submit">Ajouter</button></div></form></div>` : '') + `<div class="panel"><h3>Pouvoirs selon les statuts</h3><div class="scroll"><table class="tbl"><thead><tr><th>Organe</th><th>Pouvoirs</th><th>Articles</th></tr></thead><tbody>
    <tr><td><b>Assemblée générale ordinaire</b></td><td>Approuve les comptes (au plus tard le 31 mars), nomme et révoque le gérant, fixe sa rémunération, affecte les résultats. Majorité : plus de la moitié des parts ; en 2e convocation, majorité des votes émis.</td><td>18, 30, 33, 37</td></tr>
    <tr><td><b>Assemblée générale extraordinaire</b></td><td>Modifie les statuts, agrée les nouveaux associés, transfère le siège hors de Kinshasa. Majorité : trois quarts des parts (moitié pour une augmentation de capital par incorporation de réserves).</td><td>4, 31, 34</td></tr>
    <tr><td><b>Gérant statutaire</b></td><td>Représente, gère et administre la société ; agit en justice ; peut transférer le siège dans Kinshasa ; dresse l’inventaire, les comptes annuels et le rapport de gestion ; accomplit les formalités de publicité.</td><td>4, 17, 19, 36, 42</td></tr>
    <tr><td><b>Associés (commissaires)</b></td><td>Avec cinq associés ou moins, chaque associé exerce les pouvoirs de commissaire : contrôle de toutes les opérations, accès aux livres et procès-verbaux.</td><td>24, 25</td></tr>
    <tr><td><b>Conventions</b></td><td>Toute convention entre la société et un gérant ou un associé est soumise à l’assemblée, sauf opérations courantes. Prêts, découverts et cautions aux dirigeants interdits.</td><td>21, 23</td></tr></tbody></table></div></div>
   <div class="panel"><h3>Accès à l’administration</h3><div class="scroll"><table class="tbl"><thead><tr><th>Rôle</th><th>Ce qu’il peut faire</th></tr></thead><tbody>
    <tr><td><b>Propriétaire</b></td><td>Tout : images, publicités, offres, organigramme, coordonnées, publication, et choix des personnes habilitées.</td></tr>
    <tr><td><b>Éditeur</b></td><td>Accès complet à l’administration et à la publication.</td></tr>
    <tr><td><b>Visiteur / client</b></td><td>Consulte le site public. Ne voit pas l’administration.</td></tr></tbody></table></div><p class="note" style="margin-top:12px">Pour habiliter une personne, le propriétaire l’invite comme éditeur depuis le bouton Partager sur claude.ai.</p></div>`);

  if (r === 'admin-coordonnees') return aShell(r, ['Coordonnées'], 'Coordonnées', 'Affichées dans l’en-tête, le pied de page, la page L’entreprise et la page Devis.', '',
    `<div class="panel"><div class="form">${[['office', 'Adresse des bureaux'], ['siege', 'Siège social statutaire'], ['phone1', 'Téléphone principal'], ['phone2', 'Téléphone secondaire'], ['email', 'E-mail professionnel'], ['whatsapp', 'Numéro WhatsApp (chiffres, avec 243)'], ['gerant', 'Gérant statutaire']].map(([k, t]) => `<label class="${k === 'office' || k === 'siege' ? 'full' : ''}">${t}<input data-co="${k}" value="${esc(c[k])}"></label>`).join('')}</div><p class="note" style="margin-top:12px">Chaque champ est enregistré dès que vous le quittez.</p></div>`);

  if (r === 'admin-statuts') return aShell(r, ['Fiche statutaire'], 'Fiche statutaire', 'Résumé des statuts d’août 2024.', '', `<div class="panel"><dl class="legal">${[['Forme', 'SARL — Acte uniforme OHADA'], ['Capital', 'Voir les statuts originaux (montant volontairement absent du site)'], ['Associé', 'INKAMBA MOYOKA Elie — 15 parts (50 %)'], ['Associé', 'MOKUWA LIBGAKELO Patrick — 15 parts (50 %)'], ['Gérant', 'INKAMBA MOYOKA Elie — 5 ans renouvelables'], ['Siège statutaire', c.siege], ['Durée', '99 ans dès l’immatriculation'], ['Exercice', '1er janvier – 31 décembre'], ['Cession à un tiers', 'Agrément de la majorité des autres associés représentant 3/4 des parts'], ['Cession entre associés', 'Libre'], ['Consultation écrite', '15 jours pour voter ; absence de réponse = abstention'], ['Réserve légale', '10 % du bénéfice jusqu’à 1/5 du capital'], ['Pertes > 1/2 du capital', 'Consultation des associés dans les 4 mois sur la dissolution']].map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
   <p class="note" style="margin-top:14px">Points à faire relire par un juriste : renvois erronés aux articles 22 et 35, article 43 absent, contradiction entre les articles 24 et 27 sur le commissaire aux comptes, date de signature incomplète.</p></div>`);

  return aShell(r, [], 'Page introuvable', '', '', `<p><a class="btn" href="#admin">Retour au tableau de bord</a></p>`);
}
function posteForm(n, isNew) {
  const ns = orgNodes(), ph = safeUrl(n.ph);
  const opts = ns.filter(x => x.id !== n.id).map(x => `<option value="${esc(x.id)}" ${x.id === n.p ? 'selected' : ''}>${esc(x.t)}</option>`).join('');
  return `<div class="edit2"><div class="panel pcard"><span class="oph xl">${face(ph, n.n, n.organ)}</span>
    ${!isNew && ASSETS ? `<label class="btn sm">${ph ? 'Changer la photo' : 'Ajouter une photo'}<input type="file" accept="image/*" data-poph="${esc(n.id)}" hidden></label>` : ''}${!isNew && ph ? `<button class="btn sm ghost" data-porm="${esc(n.id)}">Retirer la photo</button>` : ''}${isNew ? '<p class="note">La photo s’ajoute après l’enregistrement du poste.</p>' : ''}</div>
   <form class="panel form" id="pof" data-id="${esc(isNew ? '' : n.id)}">
    <label class="full">Intitulé du poste<input id="po-t" required value="${esc(n.t || '')}" placeholder="Ex. Caissière, Chef de chantier…"></label>
    <label class="full">Nom de la personne<input id="po-n" value="${esc(n.n || '')}" placeholder="Laisser vide si le poste est à pourvoir"></label>
    <label>Téléphone<input id="po-tel" type="tel" value="${esc(n.tel || '')}"></label>
    ${n.organ ? '' : `<label>Rattaché à<select id="po-p">${opts}</select></label>`}
    <div class="full"><button class="btn" type="submit">Enregistrer</button></div></form></div>`;
}

/* ---------- brouillon et publication ---------- */
function commit(rerender = true, msg) {
  if (msg) logIt(msg);
  draftDirty = JSON.stringify(S) !== JSON.stringify(PUB);
  try { draftDirty ? localStorage.setItem(DRAFT_KEY, JSON.stringify({ state: S, at: Date.now() })) : localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  if (rerender) render(true); else refreshBar();
}
function buildDoc(state) { return SHELL.replace('__STATE__', () => JSON.stringify(state).replace(/</g, '\\u003c')); }
async function publish() {
  if (SB && ADMIN) { const btn = $('#a-publish'); if (btn) { btn.disabled = true; btn.textContent = 'Publication…'; }
    const out = JSON.parse(JSON.stringify(S)); out.publishedAt = Date.now(); out.log = [{ at: out.publishedAt, m: 'Site publié par ' + SB_EMAIL }, ...(out.log || [])].slice(0, 30);
    const { error } = await SB.from('site_state').update({ data: out, updated_at: new Date().toISOString(), updated_by: SB_EMAIL }).eq('id', 1);
    if (error) { toast('La publication a échoué : ' + error.message); if (btn) { btn.disabled = false; btn.textContent = 'Publier sur le site'; } return; }
    PUB = norm(out); S = norm(JSON.parse(JSON.stringify(out))); draftDirty = false; try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
    render(true); toast('Publié : le site est à jour pour tous les visiteurs.'); return; }
  if (!ART) return toast('Publication impossible depuis cet accès.');
  const btn = $('#a-publish'); if (btn) { btn.disabled = true; btn.textContent = 'Publication…'; }
  let saved = null; try { saved = localStorage.getItem(DRAFT_KEY); localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  const out = JSON.parse(JSON.stringify(S)); out.publishedAt = Date.now(); out.log = [{ at: out.publishedAt, m: 'Site publié' }, ...(out.log || [])].slice(0, 30);
  try { await ART.publish(buildDoc(out)); toast('Publié. La page se recharge…'); }
  catch (e) {
    try { if (saved) localStorage.setItem(DRAFT_KEY, saved); } catch (x) {}
    const code = e && (e.code || e.name || e.message);
    toast(code === 'conflict' ? 'Une autre publication a eu lieu : la page se recharge.' : 'La publication a échoué. Réessayez.');
    if (btn) { btn.disabled = false; btn.textContent = 'Publier sur le site'; }
  }
}
async function upload(file) {
  if (!ASSETS || !file) return null;
  if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) { toast('Format accepté : JPEG, PNG, WebP ou GIF.'); return null; }
  toast('Envoi de l’image…');
  if (SB) { const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg', path = uid('i') + '.' + ext;
    const { error } = await SB.storage.from('media').upload(path, file, { contentType: file.type, upsert: false });
    if (error) { toast('Échec de l’envoi : ' + error.message); return null; }
    toast('Image envoyée.'); return SB.storage.from('media').getPublicUrl(path).data.publicUrl; }
  try { const r = await ASSETS.upload(file); toast('Image envoyée.'); return '/_blob/' + r.id; }
  catch (e) { toast((e && e.message) || 'Échec de l’envoi.'); return null; }
}
let ttimer; function toast(t) { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(ttimer); ttimer = setTimeout(() => el.classList.remove('show'), 3200); }
function ask(text, ok) { const d = $('#dlg'); $('#dlg-t').textContent = text; d.classList.add('open'); $('#dlg-ok').onclick = () => { d.classList.remove('open'); ok(); }; $('#dlg-no').onclick = () => d.classList.remove('open'); }
function refreshBar() { const old = $('.pubbar'); if (!old) return; const tmp = document.createElement('div'); tmp.innerHTML = pageAdmin(route()); const nb = tmp.querySelector('.pubbar'); if (nb) old.replaceWith(nb); }

/* ---------- routeur, historique sans boucle ---------- */
const ROUTES = ['accueil', ...POLES.map(p => p.id), ...POLES.map(p => 'metier-' + p.id), ...POLES.map(p => 'contact-' + p.id), 'entreprise', 'realisations', 'partenaires', 'actualites', 'carrieres', 'faq', 'contact', 'admin'];
function route() { const h = location.hash.slice(1); return ROUTES.includes(h) || /^admin-[A-Za-z0-9-]+$/.test(h) ? h : 'accueil'; }
const parentOf = r => r.startsWith('admin-image-') ? 'admin-images-' + ((allImgs().find(i => i.id === r.slice(12)) || {}).sec || '') : r.startsWith('admin-images-') ? 'admin-images'
  : r.startsWith('admin-pub-') ? 'admin-pubs' : r.startsWith('admin-ca-') ? 'admin-ca' : r.startsWith('admin-avis-') ? 'admin-avis' : r.startsWith('admin-emploi-') ? 'admin-emplois' : r.startsWith('admin-poste-') ? 'admin-organigramme' : r.startsWith('admin-') ? 'admin' : r === 'admin' ? 'accueil' : 'accueil';
let lastRoute = '', pendingSec = '', replaceNav = false;
const nav = h => { replaceNav = true; location.hash = h; };
const histStack = [];
function render(keepScroll) {
  const r = route(), p = POLES.find(x => x.id === r);
  const mp = r.startsWith('metier-') && POLES.find(x => 'metier-' + x.id === r), dp = r.startsWith('contact-') && POLES.find(x => 'contact-' + x.id === r);
  const isAdm = r === 'admin' || r.startsWith('admin-');
  const body = r === 'accueil' ? pageHome() : p ? pagePole(p) : mp ? pageMetier(mp) : dp ? pageContact(dp.id) : r === 'contact' ? pageContact('')
    : r === 'entreprise' ? pageEntreprise() : r === 'realisations' ? pageRealisations() : r === 'partenaires' ? pagePartenaires() : r === 'actualites' ? pageActualites()
    : r === 'carrieres' ? pageCarrieres() : r === 'faq' ? pageFaq() : pageAdmin(r);
  const y = scrollY;
  $('#app').innerHTML = `<div id="filigrane" aria-hidden="true"><div class="haut"></div><div class="scene s1"></div><div class="scene s2"></div><div class="scene s3"></div></div>` + header(isAdm ? 'admin' : r) + `<main>${body}</main>` + (isAdm && ADMIN ? '' : footer()) +
    `<div class="lb" id="lb" role="dialog" aria-label="Photo"><button class="x" aria-label="Fermer">✕</button><button class="pv" aria-label="Précédente">‹</button><div><img id="lb-i" alt=""><p id="lb-c"></p></div><button class="nx" aria-label="Suivante">›</button></div>
     <div class="toast" id="toast" role="status"></div><div class="dlg" id="dlg"><div class="in"><p id="dlg-t"></p><div class="row"><button class="btn ghost sm" id="dlg-no">Annuler</button><button class="btn red sm" id="dlg-ok">Confirmer</button></div></div></div>`;
  if (r === 'realisations') renderGallery();
  if (r === 'admin-acces' && SB && ADMIN) loadAdmins();
  if (r === 'contact' || dp) fillOpts();
  let target = null;
  if (r !== lastRoute) {
    const at = histStack.findIndex(h => h.r === r);
    if (at >= 0) { target = histStack[at].y; histStack.length = at; }      // retour (bouton, navigateur ou lien) : on coupe la pile, jamais de boucle
    else if (lastRoute && !replaceNav) histStack.push({ r: lastRoute, y });
    replaceNav = false;
    if (histStack.length > 40) histStack.splice(0, histStack.length - 40);
  }
  if (keepScroll && r === lastRoute) scrollTo(0, y);
  else if (target !== null) { scrollTo(0, target); requestAnimationFrame(() => scrollTo(0, target)); setTimeout(() => scrollTo(0, target), 350); setTimeout(() => scrollTo(0, target), 900); }
  else if (pendingSec) { const el = document.getElementById(pendingSec); pendingSec = ''; if (el) el.scrollIntoView(); else scrollTo(0, 0); }
  else if (r !== lastRoute) scrollTo(0, 0);
  lastRoute = r;
  document.title = (p ? p.name + ' — ' : mp ? mp.name + ' — ' : isAdm ? 'Administration — ' : r === 'accueil' ? '' : (r.charAt(0).toUpperCase() + r.slice(1).replace(/-/g, ' ')) + ' — ') + 'Colombe Blanche Services SARL';
}
function goBack() {
  const top = histStack[histStack.length - 1];
  location.hash = top && top.r !== route() ? top.r : parentOf(route());
}
let lbList = [], lbIdx = 0;
function openLb(id) { lbList = $$('figure[data-lb]').map(f => f.dataset.lb); lbIdx = Math.max(0, lbList.indexOf(id)); showLb(); $('#lb').classList.add('open'); }
function showLb() { const i = img1(lbList[lbIdx]); if (!i) return; $('#lb-i').src = i.src; $('#lb-i').alt = i.cap; $('#lb-c').textContent = i.cap; }

addEventListener('hashchange', () => render());
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a,figure[data-lb],.lb'); if (!t) return;
  const d = t.dataset;
  if (t.id === 'burger') { const o = $('#nav').classList.toggle('open'); t.setAttribute('aria-expanded', o); return; }
  if (d.install) { e.preventDefault(); if (installEvt) { installEvt.prompt(); const ch = await installEvt.userChoice; installEvt = null; render(true); if (ch.outcome === 'accepted') toast('Application installée.'); }
    else if (isIOS()) ask('Sur iPhone ou iPad : touchez le bouton Partager (le carré avec une flèche), puis « Sur l’écran d’accueil ».', () => {}); return; }
  if (d.back) { e.preventDefault(); return goBack(); }
  if (d.replace) { e.preventDefault(); return nav(t.getAttribute('href').slice(1)); }
  if (d.to) { e.preventDefault(); $('#nav')?.classList.remove('open'); const [rt, sec] = d.to.split(':'); if (route() === rt) { document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' }); } else { pendingSec = sec; location.hash = rt; } return; }
  if (d.option !== undefined) pre = { option: d.option };
  if (d.general) pre = { option: '' };
  if (d.apply) { e.preventDefault(); applyFor = d.apply; const i = $('#c-poste'); if (i) { i.value = d.apply; i.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
  if (t.matches('.nav a')) $('#nav').classList.remove('open');
  if (d.gf) { galFilter = d.gf; renderGallery(); return; }
  if (d.opt) { const p = POLES.find(x => x.id === route()); optSel[p.id] = +d.opt; render(true); return; }
  if (d.lb) return openLb(d.lb);
  if (t.matches('.lb .x') || e.target.id === 'lb') return $('#lb').classList.remove('open');
  if (t.matches('.lb .pv')) { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; return showLb(); }
  if (t.matches('.lb .nx')) { lbIdx = (lbIdx + 1) % lbList.length; return showLb(); }
  if (t.id === 'q-copy') { try { await navigator.clipboard.writeText(quoteText()); toast('Message copié.'); } catch (x) { toast('Copie refusée par le navigateur.'); } return; }
  if (t.id === 'lg-reset') { login = { email: login.email, sent: false, busy: false, msg: '' }; return render(true); }
  if (!ADMIN) return;
  if (t.id === 'a-logout') { await SB.auth.signOut({ scope: 'local' }); ADMIN = false; REV = null; ART = ASSETS = null; login = { email: '', sent: false, busy: false, msg: '' }; nav('accueil'); return; }
  if (d.admx) return ask('Retirer l’accès administrateur de ' + d.admx + ' ?', async () => { const { error } = await SB.from('admins').delete().eq('email', d.admx); toast(error ? 'Échec : ' + error.message : 'Accès retiré.'); loadAdmins(); });
  if (t.id === 'a-publish') return publish();
  if (t.id === 'a-discard') return ask('Annuler toutes les modifications non publiées ?', () => { S = norm(JSON.parse(JSON.stringify(PUB))); commit(); });
  if (d.hide) return ask('Retirer cette image du site ? Vous pourrez la rétablir plus tard.', () => { S.hidden[d.hide] = true; commit(true, 'Image retirée du site'); });
  if (d.show) { delete S.hidden[d.show]; return commit(true, 'Image rétablie sur le site'); }
  if (d.del) return ask('Effacer définitivement cette image ajoutée ?', () => { const sec = (S.added.find(a => a.id === d.del) || {}).sec; S.added = S.added.filter(a => a.id !== d.del); delete S.hidden[d.del]; delete S.captions[d.del]; delete S.replaced[d.del]; commit(false, 'Image effacée'); nav('admin-images-' + (sec || '')); });
  if (d.adt) { const a = S.ads[+d.adt]; a.active = a.active === false; return commit(true, (a.active ? 'Publicité activée : ' : 'Publicité en pause : ') + a.title); }
  if (d.adup) { const n = +d.adup; [S.ads[n - 1], S.ads[n]] = [S.ads[n], S.ads[n - 1]]; return commit(true, 'Ordre des publicités modifié'); }
  if (d.adx) return ask('Supprimer cette publicité ?', () => { const a = S.ads.find(x => x.id === d.adx); S.ads = S.ads.filter(x => x.id !== d.adx); commit(false, 'Publicité supprimée : ' + (a ? a.title : '')); nav('admin-pubs'); });
  if (d.jbt) { const j = S.jobs[+d.jbt]; j.active = j.active === false; return commit(true, (j.active ? 'Offre rouverte : ' : 'Offre fermée : ') + j.t); }
  if (d.jbx) return ask('Supprimer cette offre d’emploi ?', () => { S.jobs = S.jobs.filter((x, n) => (x.id || 'j' + n) !== d.jbx); commit(false, 'Offre d’emploi supprimée'); nav('admin-emplois'); });
  if (d.cay) { caYear = +d.cay; return render(true); }
  if (d.cax) return ask('Supprimer définitivement cette recette ?', async () => { const { error } = await SB.from('revenus').delete().eq('id', d.cax); if (error) return toast('Échec : ' + error.message); await loadRev(); toast('Recette supprimée.'); nav('admin-ca'); });
  if (t.id === 'ca-csv') { const st = caStats(caYear), q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const csv = '\ufeffDate;Pôle;Client;Libellé;Montant;Devise\n' + st.rows.map(x => [x.date, x.pole, x.client, x.libelle, String(x.montant).replace('.', ','), x.devise].map(q).join(';')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'chiffre-affaires-' + caYear + '.csv'; document.body.appendChild(a); a.click(); a.remove(); return; }
  if (d.rvt) { const x = S.reviews[+d.rvt]; x.active = x.active === false; return commit(true, (x.active ? 'Avis affiché : ' : 'Avis masqué : ') + x.n); }
  if (d.rvx) return ask('Supprimer cet avis ?', () => { S.reviews = S.reviews.filter(y => y.id !== d.rvx); commit(false, 'Avis supprimé'); nav('admin-avis'); });
  if (d.plinks) { S.plinks = d.plinks; return commit(true, d.plinks === 'public' ? 'Liens partenaires visibles par tous' : 'Liens partenaires réservés à l’administration'); }
  if (d.pox) return ask('Supprimer ce poste ? Ses subordonnés seront rattachés au poste supérieur.', () => { const ns = ensureNodes(), n = ns.find(x => x.id === d.pox); if (!n) return; ns.forEach(x => { if (x.p === n.id) x.p = n.p; }); S.org.nodes = ns.filter(x => x.id !== n.id); commit(false, 'Poste supprimé : ' + n.t); nav('admin-organigramme'); });
  if (d.porm) { const n = ensureNodes().find(x => x.id === d.porm); if (n) { delete n.ph; commit(true, 'Photo retirée : ' + n.t); } return; }
});
document.addEventListener('keydown', e => { const lb = $('#lb'); if (!lb || !lb.classList.contains('open')) return; if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowLeft') $('.lb .pv').click(); if (e.key === 'ArrowRight') $('.lb .nx').click(); });
document.addEventListener('change', async e => {
  const t = e.target, d = t.dataset;
  if (t.id === 'q-pole') { pre.option = ''; return fillOpts(); }
  if (t.id === 'q-type') { const l = $('#q-soc-l'); if (l) l.hidden = !t.value || t.value === 'Particulier'; return; }
  if (!ADMIN) return;
  if (d.cap !== undefined) { S.captions[d.cap] = t.value.trim(); return commit(false, 'Légende modifiée'); }
  if (d.grp !== undefined) { const a = S.added.find(x => x.id === d.grp); if (a) a.g = t.value.trim(); else { const i = IMGS.find(x => x.id === d.grp); if (i) i.g = t.value.trim(); S.captions['g:' + d.grp] = t.value.trim(); } return commit(false, 'Catégorie modifiée'); }
  if (d.plink !== undefined) { const u = t.value.trim(); S.links = S.links || {}; if (!u) delete S.links[d.plink]; else if (/^https:\/\/[^\s"'<>]+$/.test(u)) S.links[d.plink] = u; else { toast('L’adresse doit commencer par https://'); return; } return commit(false, 'Lien partenaire modifié'); }
  if (d.co) { S.company[d.co] = t.value.trim(); return commit(false, 'Coordonnées modifiées'); }
  if (d.add) { const u = await upload(t.files[0]); if (u) { const id = uid('a'); S.added.push({ id, sec: d.add, g: d.add === 'realisations' ? 'Nouveautés' : '', src: u, cap: 'Nouvelle image' }); commit(false, 'Image ajoutée : ' + SECS[d.add]); nav('admin-image-' + id); } return; }
  if (d.rep) { const u = await upload(t.files[0]); if (u) { const a = S.added.find(x => x.id === d.rep); if (a) a.src = u; else S.replaced[d.rep] = u; delete S.hidden[d.rep]; commit(true, 'Image remplacée'); } return; }
  if (d.poph) { const u = await upload(t.files[0]); if (u) { const n = ensureNodes().find(x => x.id === d.poph); if (n) { n.ph = u; commit(true, 'Photo ajoutée : ' + n.t); } } return; }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'qf') { if (!quoteCheck()) return; const txt = quoteText(), c = C(), p = POLES.find(x => x.id === ($('#q-pole')?.value || ''));
    const subj = 'Prise de contact — ' + (p ? p.name : 'Colombe Blanche Services') + ' — ' + ($('#q-nom').value || '').trim();
    const mail = 'mailto:' + c.email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(txt);
    const out = $('#q-out'); out.hidden = false;
    out.innerHTML = `<b>Comment souhaitez-vous envoyer votre message ?</b><div class="sendrow"><a class="btn wa" href="${esc(waLink(txt))}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a><a class="btn" href="${esc(mail)}">${ico('mail')} E-mail</a></div><span class="note">WhatsApp : ${esc(c.phone1)} · E-mail : ${esc(c.email)}</span>`;
    out.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (f.id === 'cf') { const v = id => ($('#' + id)?.value || '').trim(); const txt = `Bonjour Colombe Blanche Services,\nCandidature : ${v('c-poste') || 'candidature spontanée'}\nNom : ${v('c-nom')}\nTéléphone : ${v('c-tel')}\n\n${v('c-msg')}`;
    $('#c-out').innerHTML = `<a class="btn red" href="${esc(waLink(txt))}" target="_blank" rel="noopener">Ouvrir WhatsApp et envoyer</a>`; return; }
  if (f.id === 'lgf' && SB) { login.email = ($('#lg-email').value || '').trim().toLowerCase(); login.busy = true; login.msg = ''; render(true);
    const { error } = await SB.auth.signInWithOtp({ email: login.email, options: { emailRedirectTo: location.origin + location.pathname + '?admin=1' } });
    login.busy = false; if (error) login.msg = 'Envoi impossible : ' + error.message; else login.sent = true; return render(true); }
  if (f.id === 'lgc' && SB) { const { error } = await SB.auth.verifyOtp({ email: login.email, token: ($('#lg-code').value || '').trim(), type: 'email' });
    if (error) { login.msg = 'Code incorrect ou expiré.'; return render(true); } return sbCheck(); }
  if (!ADMIN) return;
  if (f.id === 'admf' && SB) { const em = ($('#adm-email').value || '').trim().toLowerCase(); const { error } = await SB.from('admins').insert({ email: em }); toast(error ? 'Échec : ' + error.message : em + ' est maintenant administrateur.'); loadAdmins(); return; }
  const v = id => ($('#' + id)?.value || '').trim(), on = id => !!$('#' + id)?.checked;
  if (f.id === 'adf') { const fi = $('#ad-img'); let img = ''; if (fi && fi.files[0]) img = (await upload(fi.files[0])) || '';
    const l = v('ad-link'), link = l === 'wa' ? waLink() : l, id = f.dataset.id;
    if (id) { const a = S.ads.find(x => x.id === id); Object.assign(a, { tag: v('ad-tag'), title: v('ad-title'), text: v('ad-text'), cta: v('ad-cta'), link, active: on('ad-on') }); if (img) a.img = img; commit(true, 'Publicité modifiée : ' + a.title); toast('Enregistré. Pensez à publier.'); }
    else { const nid = uid('ad'); S.ads.unshift({ id: nid, tag: v('ad-tag'), title: v('ad-title'), text: v('ad-text'), cta: v('ad-cta'), link, img, active: on('ad-on') }); commit(false, 'Publicité créée : ' + v('ad-title')); toast('Publicité créée. Pensez à publier.'); nav('admin-pubs'); }
    return; }
  if (f.id === 'jbf') { const id = f.dataset.id, data = { t: v('jb-t'), l: v('jb-l'), c: v('jb-c'), d: v('jb-d'), active: on('jb-on') };
    if (id) { const j = S.jobs.find((x, n) => (x.id || 'j' + n) === id); Object.assign(j, data, { id }); commit(true, 'Offre modifiée : ' + data.t); toast('Enregistré. Pensez à publier.'); }
    else { S.jobs.unshift({ id: uid('j'), ...data }); commit(false, 'Offre créée : ' + data.t); toast('Offre créée. Pensez à publier.'); nav('admin-emplois'); }
    return; }
  if (f.id === 'caf') { const mt = parseFloat(String($('#ca-mt').value).replace(',', '.'));
    if (!v('ca-date') || !(mt >= 0)) return toast('Indiquez une date et un montant valides.');
    const row = { date: v('ca-date'), pole: v('ca-pole'), client: v('ca-client'), libelle: v('ca-lib'), montant: mt, devise: v('ca-dev') || 'USD' }, id = f.dataset.id;
    const { error } = id ? await SB.from('revenus').update(row).eq('id', id) : await SB.from('revenus').insert({ ...row, created_by: SB_EMAIL });
    if (error) return toast('Échec : ' + error.message);
    await loadRev(); caYear = +row.date.slice(0, 4); toast(id ? 'Recette modifiée.' : 'Recette enregistrée.'); nav('admin-ca'); return; }
  if (f.id === 'rvf') { const fi = $('#rv-ph'); let ph = ''; if (fi && fi.files[0]) ph = (await upload(fi.files[0])) || '';
    const id = f.dataset.id, data = { n: v('rv-n'), r: v('rv-r'), co: v('rv-co'), st: +v('rv-st') || 5, t: v('rv-t'), active: on('rv-on') };
    S.reviews = S.reviews || [];
    if (id) { const x = S.reviews.find(y => y.id === id); Object.assign(x, data); if (ph) x.ph = ph; commit(true, 'Avis modifié : ' + data.n); toast('Enregistré. Pensez à publier.'); }
    else { S.reviews.unshift({ id: uid('rv'), ...data, ph, at: Date.now() }); commit(false, 'Avis ajouté : ' + data.n); toast('Avis ajouté. Pensez à publier.'); nav('admin-avis'); }
    return; }
  if (f.id === 'pof') { const ns = ensureNodes(), id = f.dataset.id;
    if (id) { const n = ns.find(x => x.id === id); const np = $('#po-p') ? v('po-p') : n.p; let a = np, bad = false; while (a) { if (a === n.id) { bad = true; break; } a = (ns.find(x => x.id === a) || {}).p; }
      Object.assign(n, { t: v('po-t'), n: v('po-n'), tel: v('po-tel') }); if (!bad) n.p = np; else toast('Un poste ne peut pas dépendre de son propre subordonné.');
      if (n.id === 'pdg' && n.n) S.company.gerant = n.n; commit(true, 'Poste modifié : ' + n.t); toast('Enregistré.'); }
    else { const nid = uid('po'); ns.push({ id: nid, p: v('po-p') || 'dg', t: v('po-t'), n: v('po-n'), tel: v('po-tel') }); commit(false, 'Poste créé : ' + v('po-t')); nav('admin-poste-' + nid); }
    return; }
});

/* catégories personnalisées des images d'origine */
for (const i of IMGS) if (S.captions['g:' + i.id] !== undefined) i.g = S.captions['g:' + i.id];

try { history.scrollRestoration = 'manual'; } catch (e) {}
render();
scrollTo(0, 0);
async function loadAdmins() {
  const el = $('#adm-list'); if (!el || !SB) return;
  const { data, error } = await SB.from('admins').select('email,added_at').order('added_at');
  if (error) { el.innerHTML = `<p class="note">${esc(error.message)}</p>`; return; }
  el.innerHTML = `<div class="alist">${data.map(a => `<div class="aitem" style="grid-template-columns:minmax(0,1fr) auto"><span class="atx"><b>${esc(a.email)}</b><span>Depuis le ${esc(new Date(a.added_at).toLocaleDateString('fr-FR'))}</span></span>${a.email === SB_EMAIL ? '<span class="badge on">Vous</span>' : `<button class="btn sm ghost" data-admx="${esc(a.email)}">Retirer</button>`}</div>`).join('')}</div>`;
}
async function sbCheck() {
  const { data: { session } } = await SB.auth.getSession();
  if (!session) { ADMIN = false; ART = ASSETS = null; if (draftDirty) { S = norm(JSON.parse(JSON.stringify(PUB))); draftDirty = false; } return render(true); }
  SB_EMAIL = (session.user.email || '').toLowerCase();
  const { data: ok } = await SB.rpc('is_admin');
  if (ok) { ADMIN = true; ART = { sb: true }; ASSETS = { sb: true }; loadRev().then(() => render(true)); login = { email: '', sent: false, busy: false, msg: '' };
    if (/[?&](admin|code)=/.test(location.search)) { history.replaceState(null, '', location.pathname + '#admin'); } if (!route().startsWith('admin')) nav('admin'); else render(true); }
  else { await SB.auth.signOut({ scope: 'local' }); ADMIN = false; login = { email: SB_EMAIL, sent: false, busy: false, msg: 'Cette adresse n’est pas autorisée à administrer le site.' }; render(true); }
}
if (SB) (async () => {
  try { const { data, error } = await SB.from('site_state').select('data').eq('id', 1).single();
    if (!error && data && data.data && Object.keys(data.data).length) { PUB = norm(data.data); if (!draftDirty) S = norm(JSON.parse(JSON.stringify(PUB))); draftDirty = JSON.stringify(S) !== JSON.stringify(PUB); for (const i of IMGS) if (S.captions['g:' + i.id] !== undefined) i.g = S.captions['g:' + i.id]; render(true); } } catch (e) {}
  SB.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_IN') setTimeout(sbCheck, 0); });
  await sbCheck();
})();
else (async () => {
  try {
    const user = await window.claude?.use?.('user');
    ADMIN = !!(user && await user.canEdit());
  } catch (e) { ADMIN = false; }
  if (ADMIN) {
    try { ART = await window.claude.use('artifact'); } catch (e) {}
    try { ASSETS = await window.claude.use('assets'); } catch (e) {}
    render(true);
  } else if (draftDirty) { S = PUB; draftDirty = false; render(true); }
})();
}
