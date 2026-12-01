/* ==========================================================================
   Avocat DZ | منصة المحاماة — منطق التطبيق
   i18n (AR/FR) · وضع ليلي · دليل محامين (public_lawyers) · عقود · طلبات · لوحة
   ========================================================================== */
'use strict';

const { ALGERIA_WILAYAS, LAWYERS, CONTRACTS, ARTICLES } = window.MAHAMAT_DATA;

/* ---------- أدوات مساعدة ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
};

/* ---------- Supabase (يُستخدم فقط عند ضبط config.js) ---------- */
function supabaseClient() {
  if (!window.MAHAMAT_CONFIGURED || typeof window.supabase === 'undefined') return null;
  if (!window.__mahamatSb) {
    window.__mahamatSb = window.supabase.createClient(
      window.MAHAMAT_CONFIG.SUPABASE_URL,
      window.MAHAMAT_CONFIG.SUPABASE_ANON_KEY
    );
  }
  return window.__mahamatSb;
}

/* ==========================================================================
   0) شريط وضع التجربة (PILOT_MODE)
   ========================================================================== */
function initPilotBanner() {
  if (!window.MAHAMAT_CONFIG?.PILOT_MODE) return;
  const bar = document.createElement('div');
  bar.className = 'pilot-banner';
  bar.setAttribute('role', 'note');
  bar.textContent = 'نسخة تجريبية — لا تُدخل بيانات مهنية حقيقية حتى استكمال المتطلبات القانونية.';
  document.body.prepend(bar);
}

/* ==========================================================================
   1) الترجمة عربي / فرنسي
   ========================================================================== */
const I18N = {
  fr: {
    'skip': 'Aller au contenu',
    'brand.tag': 'Plateforme juridique algérienne',
    'mvp': 'Version pilote',
    'nav.problem': 'Problème & Solution',
    'nav.lawyers': 'Annuaire',
    'nav.contracts': 'Modèles',
    'nav.pricing': 'Abonnement',
    'nav.dashboard': 'Tableau de bord',
    'nav.toggle': 'Ouvrir le menu',
    'header.cta': 'Consultation',
    'header.login': 'Espace avocat',
    'hero.eyebrow': 'Zone pilote : wilaya de Tiaret · 69 wilayas',
    'hero.title': 'Trouvez un avocat,<br /><em>selon votre besoin</em>',
    'hero.desc': 'Avocat DZ présente un annuaire filtrable par wilaya et spécialité, des projets indicatifs de documents et des outils numériques pour les cabinets.',
    'hero.cta1': 'Trouver un avocat ←',
    'hero.cta2': 'Pourquoi Avocat DZ ?',
    'problem.kicker': 'Pourquoi cette plateforme ?',
    'problem.title': 'Du chaos de la recherche… à la clarté du choix',
    'problem.before': 'Avant Avocat DZ',
    'problem.b1': 'Des heures d’appels pour trouver un avocat spécialisé.',
    'problem.b2': 'Aucun moyen simple de comparer par wilaya et spécialité.',
    'problem.b3': 'Des modèles juridiques non fiables qui circulent.',
    'problem.b4': 'Des cabinets qui gèrent dossiers et rendez-vous sur papier.',
    'problem.after': 'Avec Avocat DZ',
    'problem.a1': 'Un annuaire filtrable par wilaya et spécialité.',
    'problem.a2': 'Des profils publiés uniquement après revue administrative.',
    'problem.a3': 'Des projets indicatifs à prévisualiser et imprimer en PDF.',
    'problem.a4': 'Un tableau de bord local pour suivre les demandes.',
    'how.kicker': 'Fonctionnement',
    'how.title': 'Trois étapes vers votre avocat',
    'how.s1t': 'Recherchez et comparez',
    'how.s1d': 'Filtrez par wilaya et spécialité ; l’ordre alphabétique ne constitue aucune recommandation.',
    'how.s2t': 'Demandez une consultation',
    'how.s2d': 'Un formulaire simple : coordonnées, wilaya, spécialité, date souhaitée — sans faits confidentiels.',
    'how.s3t': 'Suivez votre demande',
    'how.s3d': 'La demande apparaît dans le tableau de bord local de démonstration.',
    'stats.wilayas': 'Wilayas (découpage 2026)',
    'stats.lawyers': 'Profils de démonstration',
    'stats.templates': 'Projets indicatifs',
    'stats.zone': 'Zone pilote : Tiaret',
    'lawyers.kicker': 'Annuaire',
    'lawyers.title': 'Annuaire des avocats',
    'lawyers.sub': 'Seuls les profils revus par l’administration apparaissent. L’ordre alphabétique ne constitue aucune recommandation.',
    'lawyers.join': 'S’inscrire comme avocat',
    'lawyers.demo': 'données de démonstration',
    'lawyers.live': 'profils publiés après revue',
    'lawyers.reviewed': 'Profil revu',
    'filter.wilaya': 'Wilaya',
    'filter.specialty': 'Spécialité',
    'filter.allSpecs': 'Toutes les spécialités',
    'filter.keyword': 'Mot-clé',
    'filter.keywordPh': 'Nom, wilaya, sujet…',
    'filter.sort': 'Tri',
    'sort.alpha': 'Ordre alphabétique (sans recommandation)',
    'filter.favorites': 'Favoris',
    'contracts.kicker': 'Outils pratiques',
    'contracts.title': 'Des projets remplis et imprimés en minutes',
    'contracts.sub': 'Choisissez un modèle, remplissez les champs, prévisualisez en direct puis imprimez en PDF.',
    'contract.p1': 'Première partie',
    'contract.p2': 'Deuxième partie',
    'contract.subject': 'Objet du contrat',
    'contract.value': 'Valeur financière du contrat (DA)',
    'contract.duration': 'Durée légale',
    'contract.print': 'Imprimer / enregistrer en PDF',
    'contract.copy': 'Copier le texte',
    'contract.disclaimer': '<strong>Note professionnelle :</strong> projets indicatifs non validés. Vérifiez leur conformité aux faits et au droit en vigueur avant toute signature.',
    'contract.ref': 'Projet indicatif non officiel',
    'contract.version': 'Version',
    'contract.sign1': 'Signature de la première partie (lu et approuvé)',
    'contract.sign2': 'Signature de la deuxième partie (lu et approuvé)',
    'pricing.kicker': 'Abonnement',
    'pricing.title': 'Abonnement du cabinet',
    'pricing.sub': 'Un abonnement unique pour les outils numériques du cabinet — ce ne sont ni des honoraires ni une tarification des services d’avocat.',
    'pricing.p1t': 'Abonnement du cabinet',
    'pricing.month': 'DA / mois',
    'pricing.p1f1': 'Profil professionnel publié après revue',
    'pricing.p1f2': 'Réception des demandes de consultation',
    'pricing.p1f3': 'Tableau de bord du cabinet',
    'pricing.p1f4': 'Accès aux modèles de documents',
    'pricing.cta': 'Demander l’abonnement',
    'roadmap.kicker': 'Feuille de route (mémoire)',
    'roadmap.title': 'Étapes du projet',
    'roadmap.m1': 'Mois 1', 'roadmap.r1t': 'Cadrage', 'roadmap.r1d': 'Définition du périmètre et des exigences.',
    'roadmap.m2': 'Mois 2–3', 'roadmap.r2t': 'Recherche et vérification', 'roadmap.r2d': 'Étude juridique et technique.',
    'roadmap.m3': 'Mois 4–6', 'roadmap.r3t': 'Développement', 'roadmap.r3d': 'Annuaire, inscription, documents.',
    'roadmap.m4': 'Mois 7–8', 'roadmap.r4t': 'Expérimentation', 'roadmap.r4d': 'Pilote sur la wilaya de Tiaret.',
    'roadmap.m5': 'Mois 9+', 'roadmap.r5t': 'Décision de lancement', 'roadmap.r5d': 'Évaluation puis décision.',
    'team.kicker': 'Qui est derrière la plateforme ?',
    'team.title': 'L’équipe',
    'team.m1': 'Afif Medjahed Nasreddine', 'team.m1r': 'Fondateur · Produit & Tech', 'team.m1d': 'Vision, développement produit et expérience utilisateur.',
    'team.wanted': 'Rôle recherché',
    'team.w1r': 'Conseil juridique', 'team.w1d': 'Revue des modèles et de la conformité.',
    'team.w2r': 'Ingénierie logicielle', 'team.w2d': 'Architecture et protection des données.',
    'team.w3r': 'Partenariats', 'team.w3d': 'Relations avec barreaux et institutions.',
    'dash.kicker': 'Section secondaire · Avocats',
    'dash.title': 'Tableau de bord du cabinet',
    'dash.sub': 'Demandes de démonstration avec statuts modifiables et graphiques.',
    'dash.c1': 'Total des demandes', 'dash.c1h': 'Données de démonstration',
    'dash.c2': 'En attente', 'dash.c2h': 'Réponse attendue',
    'dash.c3': 'Acceptées', 'dash.c3h': 'Rendez-vous en cours',
    'dash.c4': 'Terminées', 'dash.c4h': 'Dossiers clos',
    'dash.chart1': 'Répartition par statut', 'dash.chart2': 'Demandes par spécialité',
    'dash.table': 'Demandes de consultation (démo)',
    'dash.note': 'Données fictives · navigateur local',
    'dash.th1': 'Client', 'dash.th2': 'Wilaya', 'dash.th3': 'Spécialité', 'dash.th4': 'Date souhaitée', 'dash.th5': 'Statut',
    'articles.kicker': 'Section secondaire · Savoir',
    'articles.title': 'Bibliothèque juridique',
    'articles.sub': 'Contenus de démonstration, sans valeur de référence juridique.',
    'articles.search': 'Rechercher', 'articles.searchPh': 'Titre, auteur, sujet…',
    'footer.about': 'Prototype algérien de démonstration : annuaire, modèles indicatifs et outils de cabinet. Zone pilote : Tiaret.',
    'footer.links': 'Liens', 'footer.legal': 'Légal',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions d’utilisation',
    'footer.disclaimer': 'Avertissement',
    'footer.complaints': 'Réclamations',
    'footer.register': 'Inscription avocat',
    'footer.contact': 'Contact',
    'footer.rights': 'Version pilote, tous droits réservés',
    'modal.title': 'Demande de consultation',
    'modal.context': 'La demande de démonstration restera dans ce navigateur.',
    'modal.note': 'Formulaire de démonstration : la demande reste dans ce navigateur. Ne saisissez pas de faits confidentiels ni de données sensibles réelles.',
    'modal.name': 'Nom complet *',
    'modal.contact': 'Moyen de contact *',
    'modal.contactPh': 'Téléphone ou e-mail',
    'modal.wilaya': 'Wilaya *',
    'modal.specialty': 'Spécialité *',
    'modal.date': 'Date souhaitée *',
    'modal.submit': 'Enregistrer la demande',
    'modal.saved': 'Demande enregistrée dans le tableau de bord local.',
    'modal.error': 'Impossible d’enregistrer la demande dans ce navigateur.',
    'profile-demo.title': 'À quoi correspondent ces profils ?',
    'profile-demo.body': 'Ces profils sont des données de démonstration clairement fictives. Les profils réels n’apparaissent dans l’annuaire qu’après revue administrative ; la mention « profil revu » ne signifie pas une accréditation par le barreau.',
  },
};

let currentLang = store.get('mahamat-lang', 'ar');
if (currentLang !== 'ar' && currentLang !== 'fr') currentLang = 'ar';

function applyLang(lang) {
  currentLang = lang;
  store.set('mahamat-lang', lang);
  const isFr = lang === 'fr';
  document.documentElement.lang = isFr ? 'fr' : 'ar';
  document.documentElement.dir = isFr ? 'ltr' : 'rtl';
  $('#lang-toggle').textContent = isFr ? 'ع' : 'FR';
  $('#nav-toggle')?.setAttribute('aria-label', isFr ? 'Ouvrir le menu' : 'فتح القائمة');
  $('#primary-navigation')?.setAttribute('aria-label', isFr ? 'Navigation principale' : 'التنقل الرئيسي');
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N.fr[key] && isFr) el.innerHTML = I18N.fr[key];
    else if (el.dataset.i18nAr) el.innerHTML = el.dataset.i18nAr;
  });
  $$('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (isFr && I18N.fr[key]) el.placeholder = I18N.fr[key];
    else if (el.dataset.i18nArPh) el.placeholder = el.dataset.i18nArPh;
  });
}

function snapshotArabic() {
  $$('[data-i18n]').forEach(el => { el.dataset.i18nAr = el.innerHTML; });
  $$('[data-i18n-ph]').forEach(el => { el.dataset.i18nArPh = el.placeholder; });
}

/* ==========================================================================
   2) الوضع الليلي
   ========================================================================== */
function initTheme() {
  const btn = $('#theme-toggle');
  if (!btn) return;
  const apply = dark => {
    document.documentElement.classList.toggle('dark', dark);
    btn.textContent = dark ? '☼' : '☾';
    btn.setAttribute('aria-pressed', String(dark));
    btn.title = dark ? 'الوضع النهاري' : 'الوضع الليلي';
  };
  apply(store.get('mahamat-theme', 'light') === 'dark');
  btn.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    apply(dark);
    store.set('mahamat-theme', dark ? 'dark' : 'light');
  });
}

/* ==========================================================================
   3) النوافذ المنبثقة + تنقل الجوال
   ========================================================================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  const focusable = modal.querySelector('input, select, textarea, button');
  if (focusable) focusable.focus();
}
function closeModal(el) {
  el.closest('.modal-backdrop').hidden = true;
}
function initModals() {
  $$('[data-open-modal]').forEach(btn =>
    btn.addEventListener('click', () => openModal(btn.dataset.openModal)));
  $$('[data-close-modal]').forEach(btn => btn.addEventListener('click', () => closeModal(btn)));
  $$('.modal-backdrop').forEach(backdrop =>
    backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.hidden = true; }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('.modal-backdrop:not([hidden])').forEach(m => (m.hidden = true));
  });
}

function initMobileNav() {
  const toggle = $('#nav-toggle');
  const nav = $('#primary-navigation');
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  });
  $$('a, [data-open-modal]', nav).forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ==========================================================================
   4) دليل المحامين: يقرأ من public_lawyers، مع عينات توضيحية عند الفراغ
   ========================================================================== */
const FAV_KEY = 'mahamat-favorites';
const savedFavorites = store.get(FAV_KEY, []);
let favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites : []);
let showFavoritesOnly = false;
let lawyersSkeletonTimer = null;
let directorySource = 'demo'; // 'live' | 'demo'
let directoryList = [];

async function loadDirectory() {
  const sb = supabaseClient();
  if (sb) {
    try {
      const { data, error } = await sb
        .from('public_lawyers')
        .select('id,full_name,wilaya,specialty,years_experience,bio');
      if (!error && data && data.length) {
        directorySource = 'live';
        directoryList = data.map(r => ({
          name: r.full_name,
          grade: null,
          wilaya: r.wilaya,
          city: '',
          specialties: [r.specialty],
          experience: r.years_experience,
          bio: r.bio,
        }));
        return;
      }
    } catch { /* fallback to demo */ }
  }
  directorySource = 'demo';
  directoryList = LAWYERS;
}

function initials(name) {
  return name.replace(/^الأستاذة?\s*/, '').split(' ').slice(0, 2).map(p => p[0]).join('');
}

function renderLawyerSkeletons() {
  const grid = $('#lawyers-grid');
  grid.setAttribute('aria-busy', 'true');
  grid.innerHTML = Array.from({ length: 6 }, () => `
    <div class="skeleton-card" aria-hidden="true">
      <div style="display:flex;gap:.8rem">
        <div class="sk" style="width:56px;height:56px"></div>
        <div style="flex:1;display:grid;gap:.5rem">
          <div class="sk" style="height:16px;width:70%"></div>
          <div class="sk" style="height:12px;width:50%"></div>
        </div>
      </div>
      <div class="sk" style="height:34px;margin-top:1rem"></div>
      <div class="sk" style="height:14px;margin-top:.8rem;width:85%"></div>
    </div>`).join('');
}

function renderLawyers(withSkeleton = true) {
  clearTimeout(lawyersSkeletonTimer);
  if (withSkeleton) {
    renderLawyerSkeletons();
    lawyersSkeletonTimer = setTimeout(() => renderLawyers(false), 350);
    return;
  }

  const wVal = $('#wilaya-filter').value;
  const sVal = $('#specialty-filter').value;
  const kVal = $('#keyword-filter').value.trim().toLowerCase();

  const list = directoryList.filter(l => {
    const matchW = wVal === 'all' || l.wilaya === wVal;
    const matchS = sVal === 'all' || l.specialties.includes(sVal);
    const matchK = !kVal || [l.name, l.wilaya, l.city || '', ...(l.specialties || [])].join(' ').toLowerCase().includes(kVal);
    const matchFav = !showFavoritesOnly || favorites.has(l.name);
    return matchW && matchS && matchK && matchFav;
  });

  // ترتيب أبجدي فقط — الترتيب لا يعني تزكية
  list.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  const fr = currentLang === 'fr';
  const note = directorySource === 'live'
    ? (fr ? I18N.fr['lawyers.live'] : 'ملفات منشورة بعد المراجعة')
    : (fr ? I18N.fr['lawyers.demo'] : 'بيانات توضيحية');
  $('#results-counter').textContent = fr
    ? `${list.length} profil(s) — ${note}`
    : `${list.length} ملف — ${note}`;
  $('#favorite-count').textContent = favorites.size;

  const grid = $('#lawyers-grid');
  grid.setAttribute('aria-busy', 'false');
  if (!list.length) {
    grid.innerHTML = `<p class="empty-state">${fr ? 'Aucun résultat. Modifiez vos filtres.' : 'لا توجد نتائج مطابقة — جرّب تعديل البحث.'}</p>`;
    return;
  }

  grid.innerHTML = list.map(l => {
    const isFav = favorites.has(l.name);
    const name = escapeHTML(l.name);
    const badge = directorySource === 'live'
      ? `<span class="demo-badge reviewed">${fr ? 'Profil revu' : 'ملف مُراجَع'}</span>`
      : `<button type="button" class="demo-badge" data-open-modal="profile-demo-modal"
          title="${fr ? 'Données de démonstration' : 'بيانات توضيحية'}">${fr ? 'Démo' : 'توضيحي'}</button>`;
    return `
    <article class="lawyer-card">
      <div class="lc-head">
        <div class="lawyer-avatar" aria-hidden="true">${escapeHTML(initials(l.name))}</div>
        <div style="min-width:0;flex:1">
          <h3 class="lawyer-name">${name} ${badge}</h3>
          ${l.grade ? `<p class="lawyer-grade">${escapeHTML(l.grade)}</p>` : ''}
          <p class="lawyer-loc">${escapeHTML(l.wilaya)}${l.city ? ` · ${escapeHTML(l.city)}` : ''}</p>
        </div>
      </div>
      <div class="lc-meta">
        <span>${fr ? 'Expérience' : 'سنوات الخبرة'}: <strong>${escapeHTML(l.experience ?? 0)}</strong></span>
      </div>
      ${l.bio ? `<p class="lawyer-bio">${escapeHTML(l.bio)}</p>` : ''}
      <div class="lawyer-tags">${(l.specialties || []).map(s => `<span>${escapeHTML(s)}</span>`).join('')}</div>
      <div class="lc-foot">
        <button type="button" class="btn btn-dark" data-open-modal="request-modal">${fr ? 'Consultation' : 'اطلب استشارة'}</button>
        <button type="button" class="save-btn" data-fav="${name}" aria-pressed="${isFav}"
          aria-label="${isFav
            ? (fr ? 'Retirer des favoris' : 'إزالة من المحفوظات')
            : (fr ? 'Ajouter aux favoris' : 'حفظ في المفضلة')}">${isFav ? (fr ? 'Enregistré' : 'محفوظ') : (fr ? 'Enregistrer' : 'حفظ')}</button>
      </div>
    </article>`;
  }).join('');

  $$('[data-fav]', grid).forEach(btn => btn.addEventListener('click', () => {
    const name = btn.dataset.fav;
    favorites.has(name) ? favorites.delete(name) : favorites.add(name);
    store.set(FAV_KEY, [...favorites]);
    renderLawyers(false);
  }));
  $$('[data-open-modal]', grid).forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.openModal)));
}

function initDirectory() {
  const wilayaSelect = $('#wilaya-filter');
  wilayaSelect.innerHTML = `<option value="all">كل الولايات (69)</option>` +
    ALGERIA_WILAYAS.map(w => `<option value="${w}">${w}</option>`).join('');
  // منطقة تجريبية: ولاية تيارت كافتراضي
  wilayaSelect.value = '14 - تيارت';

  $('#filters-form').addEventListener('submit', e => e.preventDefault());
  ['wilaya-filter', 'specialty-filter'].forEach(id =>
    document.getElementById(id).addEventListener('change', () => renderLawyers()));
  $('#keyword-filter').addEventListener('input', () => renderLawyers());

  $('#favorites-filter').addEventListener('click', e => {
    showFavoritesOnly = !showFavoritesOnly;
    e.currentTarget.setAttribute('aria-pressed', String(showFavoritesOnly));
    renderLawyers();
  });

  loadDirectory().then(() => renderLawyers());
}

/* ==========================================================================
   5) مولد العقود: معاينة لحظية + طباعة PDF + نسخ
   ========================================================================== */
let activeContractIdx = 0;

function renderContractTabs() {
  $('#contract-tabs').innerHTML = CONTRACTS.map((c, i) => `
    <button type="button" role="tab" class="contract-tab ${i === activeContractIdx ? 'active' : ''}"
      aria-selected="${i === activeContractIdx}" data-contract="${i}">${escapeHTML(c.category)}</button>`).join('');
  $$('#contract-tabs [data-contract]').forEach(btn =>
    btn.addEventListener('click', () => { activeContractIdx = +btn.dataset.contract; renderContractTabs(); updateContractPreview(); }));
}

function updateContractPreview() {
  const tpl = CONTRACTS[activeContractIdx];
  $('#contract-form-title').textContent = tpl.title;
  $('#contract-form-desc').textContent = tpl.desc;
  $('#contract-template-name').textContent = tpl.title;
  const v = id => $(id).value;
  $('#contract-live-preview').textContent = tpl.body
    .replaceAll('{{partyOne}}', v('#input-partyOne') || '........................')
    .replaceAll('{{partyTwo}}', v('#input-partyTwo') || '........................')
    .replaceAll('{{jobTitle}}', v('#input-jobTitle') || '........................')
    .replaceAll('{{salary}}', v('#input-salary') || '............ د.ج')
    .replaceAll('{{duration}}', v('#input-duration') || '............');
}

function initContracts() {
  $('#contract-date-label').textContent = new Date().toLocaleDateString('ar-DZ');
  renderContractTabs();
  updateContractPreview();
  $$('.contract-input').forEach(inp => inp.addEventListener('input', updateContractPreview));
  $('#print-contract').addEventListener('click', () => window.print());
  $('#copy-contract').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#contract-live-preview').textContent);
      $('#copy-contract').textContent = currentLang === 'fr' ? 'Copié' : 'تم النسخ';
    } catch {
      $('#copy-contract').textContent = currentLang === 'fr' ? 'Copie impossible' : 'تعذّر النسخ';
    }
    setTimeout(() => {
      $('#copy-contract').textContent = currentLang === 'fr' ? I18N.fr['contract.copy'] : 'نسخ النص';
    }, 1600);
  });
}

/* ==========================================================================
   6) طلبات الاستشارة (تجريبية محلية): الاسم، الاتصال، الولاية، التخصص، التاريخ
   ========================================================================== */
const REQ_KEY = 'mahamat-requests';
const STATUSES = ['قيد المراجعة', 'مقبول', 'مكتمل', 'مرفوض'];
const SPECIALTIES = [
  'القانون المدني والعقود', 'القانون التجاري والشركات', 'قانون الأسرة والتركات',
  'القانون الجزائي والجنايات', 'القانون العقاري والمسح', 'القانون الإداري والصفقات العمومية',
  'قانون العمل والضمان الاجتماعي', 'الملكية الفكرية والشركات الناشئة', 'التحكيم التجاري الدولي',
];

// بيانات عينة واضحة الخيال للوحة المكتب
const seedRequests = [
  { id: 'seed-1', client: 'موكّل توضيحي خيالي 01', wilaya: '14 - تيارت', specialty: 'القانون المدني والعقود', date: '2026-12-10', status: 'قيد المراجعة' },
  { id: 'seed-2', client: 'موكّل توضيحي خيالي 02', wilaya: '14 - تيارت', specialty: 'قانون الأسرة والتركات', date: '2026-12-12', status: 'مقبول' },
  { id: 'seed-3', client: 'موكّل توضيحي خيالي 03', wilaya: '16 - الجزائر العاصمة', specialty: 'قانون العمل والضمان الاجتماعي', date: '2026-12-08', status: 'مكتمل' },
];

function getRequests() {
  const saved = store.get(REQ_KEY, null);
  return Array.isArray(saved) && saved.length ? saved.filter(r => r && typeof r === 'object') : seedRequests;
}

function renderRequests() {
  const requests = getRequests();
  const fr = currentLang === 'fr';
  const tbody = $('#requests-tbody');
  tbody.innerHTML = requests.length ? requests.map(r => `
    <tr>
      <td><strong>${escapeHTML(r.client)}</strong></td>
      <td>${escapeHTML(r.wilaya || '—')}</td>
      <td>${escapeHTML(r.specialty)}</td>
      <td>${escapeHTML(r.date || '—')}</td>
      <td>
        <select class="status-select" data-req="${escapeHTML(r.id)}" data-status="${escapeHTML(r.status)}" aria-label="${fr ? 'Changer le statut' : 'تغيير حالة الطلب'}">
          ${STATUSES.map(s => `<option ${s === r.status ? 'selected' : ''}>${escapeHTML(s)}</option>`).join('')}
        </select>
      </td>
    </tr>`).join('')
    : `<tr><td colspan="5" class="empty-state">${fr ? 'Aucune demande enregistrée.' : 'لا توجد طلبات محفوظة بعد.'}</td></tr>`;

  $$('[data-req]', tbody).forEach(sel => sel.addEventListener('change', () => {
    const all = getRequests().map(r => r.id === sel.dataset.req ? { ...r, status: sel.value } : r);
    const status = $('#dash-status');
    if (!store.set(REQ_KEY, all)) {
      sel.value = sel.dataset.status;
      status.classList.add('error');
      status.hidden = false;
      status.textContent = fr ? 'Impossible d’enregistrer ce changement.' : 'تعذّر حفظ التغيير.';
      return;
    }
    status.hidden = true;
    status.classList.remove('error');
    sel.dataset.status = sel.value;
    updateDashStats();
    updateCharts();
  }));

  updateDashStats();
}

function updateDashStats() {
  const requests = getRequests();
  const count = s => requests.filter(r => r.status === s).length;
  $('#dash-total').textContent = requests.length;
  $('#dash-pending').textContent = count('قيد المراجعة');
  $('#dash-accepted').textContent = count('مقبول');
  $('#dash-done').textContent = count('مكتمل');
}

function initRequestForm() {
  const wilayaSel = $('#req-wilaya');
  if (wilayaSel) {
    wilayaSel.innerHTML = ALGERIA_WILAYAS.map(w => `<option>${w}</option>`).join('');
    wilayaSel.value = '14 - تيارت';
  }
  const specSel = $('#req-specialty');
  if (specSel) specSel.innerHTML = SPECIALTIES.map(s => `<option>${s}</option>`).join('');

  $('#request-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    // honeypot: تجاهل صامت عند امتلاء الحقل المخفي
    if (form.querySelector('.hp-field')?.value) { form.reset(); return; }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const all = getRequests();
    all.unshift({
      id: `req-${Date.now()}`,
      client: $('#req-name').value.trim(),
      wilaya: $('#req-wilaya').value,
      specialty: $('#req-specialty').value,
      date: $('#req-date').value,
      status: 'قيد المراجعة',
    });
    const status = $('#request-status');
    if (!store.set(REQ_KEY, all)) {
      status.classList.add('error');
      status.hidden = false;
      status.textContent = currentLang === 'fr' ? I18N.fr['modal.error'] : 'تعذّر حفظ الطلب في هذا المتصفح.';
      return;
    }
    status.classList.remove('error');
    renderRequests();
    updateCharts();
    status.hidden = false;
    status.textContent = currentLang === 'fr' ? I18N.fr['modal.saved'] : 'حُفظ الطلب في لوحة العرض المحلية.';
    setTimeout(() => { closeModal(form); form.reset(); status.hidden = true; }, 1400);
  });
}

/* ==========================================================================
   7) الرسوم البيانية (Chart.js) مع احتياط عند الحجب
   ========================================================================== */
let chartStatus = null, chartType = null;

function updateCharts() {
  if (typeof Chart === 'undefined') return;
  const requests = getRequests();
  const counts = STATUSES.map(s => requests.filter(r => r.status === s).length);
  const fr = currentLang === 'fr';
  const statusLabels = fr ? ['En attente', 'Acceptées', 'Terminées', 'Rejetées'] : STATUSES;

  if (chartStatus) {
    chartStatus.data.labels = statusLabels;
    chartStatus.data.datasets[0].data = counts;
    chartStatus.update();
  } else {
    chartStatus = new Chart($('#chart-status'), {
      type: 'doughnut',
      data: { labels: statusLabels, datasets: [{ data: counts, backgroundColor: ['#c7a55c', '#226b4f', '#667085', '#a43e32'], borderWidth: 0 }] },
      options: { plugins: { legend: { position: 'bottom', labels: { font: { family: 'IBM Plex Sans Arabic' } } } }, cutout: '62%' },
    });
  }

  const types = [...new Set(requests.map(r => r.specialty))];
  const typeCounts = types.map(t => requests.filter(r => r.specialty === t).length);
  if (!chartType) {
    chartType = new Chart($('#chart-week'), {
      type: 'bar',
      data: { labels: types, datasets: [{ data: typeCounts, backgroundColor: '#c7a55c', borderRadius: 4 }] },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } },
    });
  } else {
    chartType.data.labels = types;
    chartType.data.datasets[0].data = typeCounts;
    chartType.update();
  }
}

function renderChartFallback() {
  const requests = getRequests();
  const counts = STATUSES.map(s => requests.filter(r => r.status === s).length);
  const max = Math.max(...counts, 1);
  const bars = STATUSES.map((s, i) => `
    <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.5rem;font-size:.78rem">
      <span style="min-width:80px">${escapeHTML(s)}</span>
      <span style="flex:1;background:var(--beige-soft);border-radius:99px;height:14px;overflow:hidden">
        <span style="display:block;height:100%;width:${(counts[i] / max) * 100}%;background:${['#c7a55c', '#226b4f', '#667085', '#a43e32'][i]}"></span>
      </span>
      <strong>${counts[i]}</strong>
    </div>`).join('');
  const box1 = $('#chart-status')?.closest('.chart-box');
  if (box1) box1.insertAdjacentHTML('beforeend', bars);
}

/* ==========================================================================
   8) المقالات
   ========================================================================== */
function renderArticles() {
  const q = $('#articles-search').value.trim().toLowerCase();
  const fr = currentLang === 'fr';
  const list = ARTICLES.filter(a => !q || `${a.title} ${a.excerpt} ${a.author} ${a.inst}`.toLowerCase().includes(q));
  const grid = $('#articles-grid');
  if (!list.length) {
    grid.innerHTML = `<p class="empty-state">${fr ? 'Aucun article trouvé.' : 'لم نعثر على مقالات مطابقة.'}</p>`;
    return;
  }
  grid.innerHTML = list.map(a => `
    <article class="article-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:.6rem">
        <span class="article-badge ${a.role === 'أستاذ تعليم عالي' ? 'academic' : 'lawyer'}">
          ${a.role === 'أستاذ تعليم عالي' ? (fr ? 'Professeur' : 'أستاذ جامعي') : (fr ? 'Avocat' : 'محامٍ')}
        </span>
        <small style="color:var(--muted)">${escapeHTML(a.readTime)}</small>
      </div>
      <h3>${escapeHTML(a.title)}</h3>
      <p class="excerpt">${escapeHTML(a.excerpt)}</p>
      <footer>
        <div><p class="author">${escapeHTML(a.author)}</p><p class="inst">${escapeHTML(a.inst)}</p></div>
      </footer>
    </article>`).join('');
}

/* ==========================================================================
   9) المراقبون + PWA
   ========================================================================== */
function initObservers() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('reveal-ready');
  const counterIO = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    counterIO.unobserve(entry.target);
    const el = entry.target, target = +el.dataset.counter, dur = 1200, t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: .6 });
  $$('[data-counter]').forEach(el => counterIO.observe(el));

  const revealIO = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealIO.unobserve(entry.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => revealIO.observe(el));
}

function initPwa() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
}

/* ---------- الإقلاع ---------- */
document.addEventListener('DOMContentLoaded', () => {
  snapshotArabic();
  initPilotBanner();
  initTheme();
  initModals();
  initMobileNav();
  initDirectory();
  initContracts();
  initRequestForm();
  renderRequests();
  renderArticles();
  initObservers();
  initPwa();

  $('#articles-search').addEventListener('input', renderArticles);
  $('#lang-toggle').addEventListener('click', () => {
    applyLang(currentLang === 'ar' ? 'fr' : 'ar');
    renderLawyers(false);
    renderArticles();
    renderRequests();
    updateCharts();
  });
  if (currentLang === 'fr') applyLang('fr');

  const chartTimer = setInterval(() => {
    if (typeof Chart !== 'undefined') { updateCharts(); clearInterval(chartTimer); }
  }, 200);
  setTimeout(() => {
    clearInterval(chartTimer);
    if (typeof Chart === 'undefined') renderChartFallback();
  }, 8000);
});
