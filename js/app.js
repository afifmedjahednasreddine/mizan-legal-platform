/* ==========================================================================
   Avocat DZ — منطق التطبيق
   i18n (عربي/فرنسي) · وضع ليلي · دليل محامين · عقود · طلبات · لوحة بيانية
   ========================================================================== */
'use strict';

const { ALGERIA_WILAYAS, LAWYERS, CONTRACTS, ARTICLES } = window.AVOCAT_DATA;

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
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};

/* ==========================================================================
   1) الترجمة عربي / فرنسي
   ========================================================================== */
const I18N = {
  fr: {
    'skip': 'Aller au contenu',
    'brand.tag': 'Plateforme juridique algérienne',
    'mvp': 'Version MVP',
    'nav.problem': 'Problème & Solution',
    'nav.lawyers': 'Annuaire',
    'nav.contracts': 'Modèles',
    'nav.pricing': 'Offres',
    'nav.dashboard': 'Tableau de bord',
    'nav.toggle': 'Ouvrir le menu',
    'header.cta': 'Consultation',
    'hero.eyebrow': 'Données de démonstration · 58 wilayas',
    'hero.title': 'Trouvez un avocat,<br /><em>selon votre besoin</em>',
    'hero.desc': 'Avocat DZ présente un annuaire de démonstration classé par wilaya et spécialité, des modèles indicatifs et une interface de gestion pour cabinets.',
    'hero.cta1': 'Trouver un avocat ←',
    'hero.cta2': 'Pourquoi Avocat DZ ?',
    'problem.kicker': 'Pourquoi cette plateforme ?',
    'problem.title': 'Du chaos de la recherche… à la clarté du choix',
    'problem.before': 'Avant Avocat DZ',
    'problem.b1': 'Des heures d’appels pour trouver un avocat spécialisé.',
    'problem.b2': 'Aucun moyen de vérifier l’accréditation ou la spécialité réelle.',
    'problem.b3': 'Des modèles juridiques non fiables qui circulent.',
    'problem.b4': 'Des cabinets qui gèrent dossiers et rendez-vous sur papier.',
    'problem.after': 'Avec Avocat DZ',
    'problem.a1': 'Un annuaire de démonstration filtrable par wilaya et spécialité.',
    'problem.a2': 'Une indication claire : aucun contrôle d’accréditation n’est effectué dans cette démo.',
    'problem.a3': 'Des projets indicatifs à prévisualiser et imprimer en PDF.',
    'problem.a4': 'Un tableau de bord pour gérer demandes et dossiers.',
    'how.kicker': 'Fonctionnement',
    'how.title': 'Trois étapes vers votre avocat',
    'how.s1t': 'Recherchez et comparez',
    'how.s1d': 'Filtrez par wilaya, spécialité, expérience et note ; sauvegardez vos favoris.',
    'how.s2t': 'Demandez une consultation',
    'how.s2d': 'Envoyez les détails de votre affaire via un formulaire simple — sans affichage de prix ni paiement.',
    'how.s3t': 'Suivez votre dossier',
    'how.s3d': 'L’avocat reçoit votre demande sur son tableau de bord et coordonne directement avec vous.',
    'stats.wilayas': 'Wilayas dans le répertoire',
    'stats.lawyers': 'Profils de démonstration',
    'stats.templates': 'Projets indicatifs',
    'stats.satisfaction': 'Contrôles auprès des barreaux',
    'lawyers.kicker': 'Annuaire de démonstration',
    'lawyers.title': 'Profils de démonstration',
    'lawyers.sub': 'Les profils, grades, avis et distances sont des données de démonstration. Aucun contrôle auprès d’un barreau ni réservation réelle n’est effectué.',
    'filter.wilaya': 'Wilaya',
    'filter.specialty': 'Spécialité',
    'filter.allSpecs': 'Toutes les spécialités',
    'filter.keyword': 'Mot-clé',
    'filter.keywordPh': 'Nom, ville, sujet…',
    'filter.sort': 'Tri',
    'sort.rating': 'Mieux notés',
    'sort.experience': 'Plus expérimentés',
    'sort.distance': 'Distance (démo)',
    'filter.favorites': 'Favoris',
    'lawyers.join': 'Rejoindre comme avocat',
    'footer.register': 'Inscription avocat',
    'contracts.kicker': 'Outils pratiques',
    'contracts.title': 'Des modèles remplis et imprimés en minutes',
    'contracts.sub': 'Choisissez un modèle, remplissez les champs, prévisualisez en direct puis imprimez en PDF.',
    'contract.p1': 'Première partie',
    'contract.p2': 'Deuxième partie',
    'contract.subject': 'Objet du contrat',
    'contract.value': 'Valeur financière du contrat (DA)',
    'contract.duration': 'Durée légale',
    'contract.print': 'Imprimer / enregistrer en PDF',
    'contract.copy': 'Copier le texte',
    'contract.disclaimer': '<strong>Note professionnelle :</strong> ces projets sont indicatifs et non validés. Ils ne remplacent pas l’avis d’un avocat ; vérifiez leur conformité aux faits et au droit en vigueur avant toute signature.',
    'contract.ref': 'Document prêt à imprimer',
    'contract.sign1': 'Signature de la première partie (lu et approuvé)',
    'contract.sign2': 'Signature de la deuxième partie (lu et approuvé)',
    'pricing.kicker': 'Modèle économique',
    'pricing.title': 'Abonnements de la plateforme pour avocats',
    'pricing.sub': 'Les offres et tarifs affichés sont fictifs et présentés à titre de démonstration. Ils ne constituent ni une offre commerciale ni des honoraires d’avocat.',
    'pricing.month': 'DA / mois',
    'pricing.p1t': 'Découverte', 'pricing.p1f1': 'Profil dans l’annuaire', 'pricing.p1f2': 'Réception des demandes', 'pricing.p1f3': 'Badge après vérification',
    'pricing.p2t': 'Professionnel', 'pricing.popular': 'Le plus choisi', 'pricing.p2f1': 'Tout Découverte', 'pricing.p2f2': 'Tableau de bord analytique', 'pricing.p2f3': 'Priorité dans la recherche', 'pricing.p2f4': 'Publication d’articles',
    'pricing.p3t': 'Cabinet', 'pricing.p3f1': 'Comptes multi-utilisateurs', 'pricing.p3f2': 'Gestion avancée des dossiers', 'pricing.p3f3': 'Rapports mensuels', 'pricing.p3f4': 'Support prioritaire',
    'pricing.cta': 'Commencer', 'pricing.cta2': 'Choisir', 'pricing.cta3': 'Nous contacter',
    'roadmap.kicker': 'Où en sommes-nous ?',
    'roadmap.title': 'Feuille de route',
    'roadmap.r1t': 'Lancement du MVP', 'roadmap.r1d': 'Annuaire, modèles et demandes de consultation.',
    'roadmap.r2t': 'Vérification numérique', 'roadmap.r2d': 'Connexion aux listes des barreaux régionaux.',
    'roadmap.r3t': 'Application mobile', 'roadmap.r3d': 'Expérience PWA complète avec notifications.',
    'roadmap.r4t': 'Assistant juridique intelligent', 'roadmap.r4d': 'Réponses sourcées et orientation vers la bonne spécialité.',
    'team.kicker': 'Qui est derrière la plateforme ?',
    'team.title': 'L’équipe',
    'team.m1': 'Afif Medjahed', 'team.m1r': 'Fondateur · Produit & Tech', 'team.m1d': 'Vision, développement produit et expérience utilisateur.',
    'team.m2': 'Dr Soumia Haddad', 'team.m2r': 'Conseillère juridique', 'team.m2d': 'Professeure de droit, supervise les modèles et la vérification.',
    'team.m3': 'Youcef Benaouda', 'team.m3r': 'Ingénierie logicielle', 'team.m3d': 'Architecture, performance et protection des données.',
    'team.m4': 'Lina Gasmi', 'team.m4r': 'Partenariats & Croissance', 'team.m4d': 'Relations avec barreaux, cabinets et incubateurs.',
    'dash.kicker': 'Section secondaire · Avocats',
    'dash.title': 'Tableau de bord du cabinet',
    'dash.sub': 'Demandes reçues avec statuts modifiables et graphiques d’activité.',
    'dash.c1': 'Total des demandes', 'dash.c1h': 'Enregistrées dans ce navigateur',
    'dash.c2': 'En attente', 'dash.c2h': 'Réponse attendue',
    'dash.c3': 'Acceptées', 'dash.c3h': 'Rendez-vous en cours',
    'dash.c4': 'Terminées', 'dash.c4h': 'Dossiers clos',
    'dash.chart1': 'Répartition par statut', 'dash.chart2': 'Demandes par type de consultation',
    'dash.table': 'Demandes de consultation reçues',
    'dash.note': 'Données locales · exemples de démonstration',
    'dash.th1': 'Client', 'dash.th2': 'Wilaya', 'dash.th3': 'Sujet', 'dash.th4': 'Type', 'dash.th5': 'Statut',
    'articles.kicker': 'Section secondaire · Savoir',
    'articles.title': 'Bibliothèque juridique',
    'articles.sub': 'Contenus de démonstration, sans publication vérifiée ni valeur de référence juridique.',
    'articles.search': 'Rechercher', 'articles.searchPh': 'Titre, auteur, sujet…',
    'footer.about': 'Prototype algérien de démonstration pour explorer un annuaire, des modèles indicatifs et des outils de cabinet. Les profils et contenus ne sont pas vérifiés.',
    'footer.links': 'Liens', 'footer.legal': 'Légal', 'footer.privacy': 'Politique de confidentialité', 'footer.disclaimer': 'Avertissement',
    'footer.rights': 'Version MVP, tous droits réservés',
    'modal.title': 'Demande de consultation',
    'modal.context': 'La demande de démonstration restera dans ce navigateur.',
    'modal.note': 'Formulaire de démonstration : la demande reste dans ce navigateur et n’est transmise à aucun avocat ni serveur. N’y saisissez pas de faits confidentiels ni de données réelles sensibles.',
    'modal.name': 'Nom complet *',
    'modal.type': 'Type de consultation *',
    'modal.type1': 'Appel vidéo', 'modal.type2': 'Consultation écrite', 'modal.type3': 'Rendez-vous au cabinet',
    'modal.topic': 'Sujet de l’affaire *',
    'modal.topicPh': 'Décrivez brièvement les faits…',
    'modal.submit': 'Enregistrer la demande',
    'profile-demo.title': 'À quoi correspondent ces profils ?',
    'profile-demo.body': 'Les profils, grades, avis et distances sont des données de démonstration. Cette version ne vérifie pas les inscriptions auprès des barreaux et ne permet pas de confirmer l’identité ou l’agrément d’un avocat. Vérifiez ces éléments directement auprès des organismes compétents.',
  },
};

let currentLang = store.get('avocat-lang', 'ar');
if (currentLang !== 'ar' && currentLang !== 'fr') currentLang = 'ar';

function applyLang(lang) {
  currentLang = lang;
  store.set('avocat-lang', lang);
  const isFr = lang === 'fr';
  document.documentElement.lang = isFr ? 'fr' : 'ar';
  document.documentElement.dir = isFr ? 'ltr' : 'rtl';
  $('#lang-toggle').textContent = isFr ? 'ع' : 'FR';
  $('#nav-toggle').setAttribute('aria-label', isFr ? 'Ouvrir le menu' : 'فتح القائمة');
  $('#primary-navigation').setAttribute('aria-label', isFr ? 'Navigation principale' : 'التنقل الرئيسي');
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

/* حفظ النص العربي الأصلي قبل أول ترجمة لاسترجاعه */
function snapshotArabic() {
  $$('[data-i18n]').forEach(el => { el.dataset.i18nAr = el.innerHTML; });
  $$('[data-i18n-ph]').forEach(el => { el.dataset.i18nArPh = el.placeholder; });
}

/* ==========================================================================
   2) الوضع الليلي
   ========================================================================== */
function initTheme() {
  const btn = $('#theme-toggle');
  const apply = dark => {
    document.documentElement.classList.toggle('dark', dark);
    btn.textContent = dark ? '☼' : '☾';
    btn.setAttribute('aria-pressed', String(dark));
    btn.title = dark ? 'الوضع النهاري' : 'الوضع الليلي';
  };
  apply(store.get('avocat-theme', 'light') === 'dark');
  btn.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    apply(dark);
    store.set('avocat-theme', dark ? 'dark' : 'light');
  });
}

/* ==========================================================================
   3) النوافذ المنبثقة (فتح/إغلاق + Escape + النقر خارجاً)
   ========================================================================== */
let selectedLawyer = null;

function openModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  const focusable = modal.querySelector('input, select, textarea, button');
  if (focusable) focusable.focus();
}
function closeModal(el) {
  el.closest('.modal-backdrop').hidden = true;
}
function initModals() {
  $$('[data-open-modal]').forEach(btn =>
    btn.addEventListener('click', () => {
      selectedLawyer = btn.dataset.lawyer || null;
      const ctx = $('#modal-lawyer-context');
      ctx.textContent = selectedLawyer
        ? `${currentLang === 'fr' ? 'Profil sélectionné (démo)' : 'الملف المحدد (تجريبي)'}: ${selectedLawyer}`
        : (currentLang === 'fr' ? I18N.fr['modal.context'] : ctx.dataset.i18nAr || ctx.textContent);
      openModal(btn.dataset.openModal);
    })
  );
  $$('[data-close-modal]').forEach(btn => btn.addEventListener('click', () => closeModal(btn)));
  $$('.modal-backdrop').forEach(backdrop =>
    backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.hidden = true; })
  );
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('.modal-backdrop:not([hidden])').forEach(m => (m.hidden = true));
  });
}

function initMobileNav() {
  const toggle = $('#nav-toggle');
  const nav = $('#primary-navigation');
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
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
}

/* ==========================================================================
   4) دليل المحامين: بحث + فلترة + ترتيب + مفضلة + skeleton
   ========================================================================== */
const FAV_KEY = 'avocat-favorites';
const savedFavorites = store.get(FAV_KEY, []);
let favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites : []);
let showFavoritesOnly = false;
let lawyersSkeletonTimer = null;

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
      <div class="sk" style="height:42px;margin-top:1rem"></div>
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
  const sortVal = $('#lawyer-sort').value;

  let list = LAWYERS.filter(l => {
    const matchW = wVal === 'all' || l.wilaya === wVal;
    const matchS = sVal === 'all' || l.specialties.includes(sVal);
    const matchK = !kVal || [l.name, l.wilaya, l.city, ...l.specialties].join(' ').toLowerCase().includes(kVal);
    const matchFav = !showFavoritesOnly || favorites.has(l.name);
    return matchW && matchS && matchK && matchFav;
  });

  if (sortVal === 'distance') list.sort((a, b) => a.distanceKm - b.distanceKm);
  else if (sortVal === 'experience') list.sort((a, b) => b.experience - a.experience);
  else list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

  const fr = currentLang === 'fr';
  $('#results-counter').textContent = fr
    ? `${list.length} avocat(s) vérifié(s) trouvé(s)`
    : `عدد ملفات المحامين التجريبية: ${list.length}`;
  $('#favorite-count').textContent = favorites.size;

  const grid = $('#lawyers-grid');
  grid.setAttribute('aria-busy', 'false');
  if (!list.length) {
    grid.innerHTML = `<p class="empty-state">${fr ? 'Aucun résultat. Modifiez vos filtres.' : 'لا توجد نتائج مطابقة — جرّب تعديل البحث أو إلغاء تصفية المحفوظين.'}</p>`;
    return;
  }

  grid.innerHTML = list.map(l => {
    const isFav = favorites.has(l.name);
    const name = escapeHTML(l.name);
    return `
    <article class="lawyer-card">
      <div class="lc-head">
        <div class="lawyer-avatar" aria-hidden="true">${escapeHTML(initials(l.name))}</div>
        <div style="min-width:0;flex:1">
          <h3 class="lawyer-name">${name}
            <button type="button" class="demo-badge" data-open-modal="sample-profile-modal"
              title="${fr ? 'Données de démonstration, sans vérification' : 'بيانات توضيحية غير متحقق منها'}">${fr ? 'Démo' : 'تجريبي'}</button>
          </h3>
          <p class="lawyer-grade">${escapeHTML(l.grade)}</p>
          <p class="lawyer-loc">${escapeHTML(l.wilaya)} · ${escapeHTML(l.city)} · ${escapeHTML(l.distanceKm)} km</p>
        </div>
      </div>
      <div class="lc-meta">
        <span>${fr ? 'Note' : 'التقييم'}: <strong>${escapeHTML(l.rating)}</strong> (${escapeHTML(l.reviews)})</span>
        <span>${fr ? 'Expérience' : 'الخبرة'}: <strong>${escapeHTML(l.experience)} ${fr ? 'ans' : 'سنة'}</strong></span>
      </div>
      <div class="lawyer-tags">${l.specialties.map(s => `<span>${escapeHTML(s)}</span>`).join('')}</div>
      <div class="lc-foot">
        <button type="button" class="btn btn-dark" data-open-modal="request-modal" data-lawyer="${name}">${fr ? 'Consultation' : 'اطلب استشارة'}</button>
        <button type="button" class="save-btn" data-fav="${name}" aria-pressed="${isFav}"
          aria-label="${isFav
            ? (fr ? 'Retirer cet avocat des favoris' : 'إزالة المحامي من المحفوظات')
            : (fr ? 'Ajouter cet avocat aux favoris' : 'حفظ المحامي في المفضلة')}">${isFav ? (fr ? 'Enregistré' : 'محفوظ') : (fr ? 'Enregistrer' : 'حفظ')}</button>
      </div>
    </article>`;
  }).join('');

  // ربط أزرار البطاقات المولّدة ديناميكياً
  $$('[data-fav]', grid).forEach(btn => btn.addEventListener('click', () => {
    const name = btn.dataset.fav;
    favorites.has(name) ? favorites.delete(name) : favorites.add(name);
    store.set(FAV_KEY, [...favorites]);
    renderLawyers(false);
  }));
  $$('[data-open-modal]', grid).forEach(btn => btn.addEventListener('click', () => {
    selectedLawyer = btn.dataset.lawyer || null;
    const ctx = $('#modal-lawyer-context');
    if (selectedLawyer) {
      ctx.textContent = `${currentLang === 'fr' ? 'Profil sélectionné (démo)' : 'الملف المحدد (تجريبي)'}: ${selectedLawyer}`;
    }
    openModal(btn.dataset.openModal);
  }));
}

function initDirectory() {
  const wilayaSelect = $('#wilaya-filter');
  wilayaSelect.innerHTML = `<option value="all">كل الولايات (58)</option>` +
    ALGERIA_WILAYAS.map(w => `<option value="${w}">${w}</option>`).join('');

  $('#filters-form').addEventListener('submit', e => e.preventDefault());
  ['wilaya-filter', 'specialty-filter', 'lawyer-sort'].forEach(id =>
    document.getElementById(id).addEventListener('change', () => renderLawyers()));
  $('#keyword-filter').addEventListener('input', () => renderLawyers());

  $('#favorites-filter').addEventListener('click', e => {
    showFavoritesOnly = !showFavoritesOnly;
    e.currentTarget.setAttribute('aria-pressed', String(showFavoritesOnly));
    renderLawyers();
  });

  renderLawyers();
}

/* ==========================================================================
   5) مولد العقود: معاينة لحظية + طباعة PDF + نسخ
   ========================================================================== */
let activeContractIdx = 0;

function renderContractTabs() {
  $('#contract-tabs').innerHTML = CONTRACTS.map((c, i) => `
    <button type="button" role="tab" class="contract-tab ${i === activeContractIdx ? 'active' : ''}"
      aria-selected="${i === activeContractIdx}" data-contract="${i}">${c.category}</button>`).join('');
  $$('#contract-tabs [data-contract]').forEach(btn =>
    btn.addEventListener('click', () => { activeContractIdx = +btn.dataset.contract; renderContractTabs(); updateContractPreview(); }));
}

function updateContractPreview() {
  const tpl = CONTRACTS[activeContractIdx];
  $('#contract-form-title').textContent = tpl.title;
  $('#contract-form-desc').textContent = tpl.desc;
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
      setTimeout(() => {
        $('#copy-contract').textContent = currentLang === 'fr' ? I18N.fr['contract.copy'] : 'نسخ النص';
      }, 1600);
    } catch {
      $('#copy-contract').textContent = currentLang === 'fr' ? 'Copie impossible' : 'تعذّر النسخ';
      setTimeout(() => {
        $('#copy-contract').textContent = currentLang === 'fr' ? I18N.fr['contract.copy'] : 'نسخ النص';
      }, 2400);
    }
  });
}

/* ==========================================================================
   6) طلبات الاستشارة: حفظ محلي + لوحة بحالات قابلة للتغيير
   ========================================================================== */
const REQ_KEY = 'avocat-requests';
const STATUSES = ['قيد المراجعة', 'مقبول', 'مكتمل', 'مرفوض'];

const seedRequests = [
  { id: 'seed-1', client: 'شركة الأفق للتجارة ذ.م.م', wilaya: '16 - الجزائر العاصمة', topic: 'مراجعة وتدقيق عقد شراكة تجارية', type: 'استشارة مكتوبة', status: 'قيد المراجعة' },
  { id: 'seed-2', client: 'السيد رياض بوعلام', wilaya: '14 - تيارت', topic: 'تسوية عقارية وقسمة عقار موروث', type: 'مكالمة مرئية', status: 'مقبول' },
  { id: 'seed-3', client: 'مؤسسة النور للخدمات', wilaya: '31 - وهران', topic: 'نزاع عقد عمل', type: 'موعد حضوري', status: 'مكتمل' },
];

function getRequests() {
  const saved = store.get(REQ_KEY, null);
  return Array.isArray(saved) && saved.length ? saved.filter(request => request && typeof request === 'object') : seedRequests;
}

function renderRequests() {
  const requests = getRequests();
  const fr = currentLang === 'fr';
  const tbody = $('#requests-tbody');
  tbody.innerHTML = requests.length ? requests.map(r => `
    <tr>
      <td><strong>${escapeHTML(r.client)}</strong>${r.lawyer ? `<br><small style="color:var(--muted)">${escapeHTML(r.lawyer)}</small>` : ''}</td>
      <td>${escapeHTML(r.wilaya || '—')}</td>
      <td>${escapeHTML(r.topic)}</td>
      <td>${escapeHTML(r.type)}</td>
      <td>
        <select class="status-select" data-req="${escapeHTML(r.id)}" data-status="${escapeHTML(r.status)}" aria-label="${fr ? 'Changer le statut' : 'تغيير حالة الطلب'}">
          ${STATUSES.map(s => `<option ${s === r.status ? 'selected' : ''}>${escapeHTML(s)}</option>`).join('')}
        </select>
      </td>
    </tr>`).join('')
    : `<tr><td colspan="5" class="empty-state">${fr ? 'Aucune demande enregistrée.' : 'لا توجد طلبات استشارة محفوظة بعد.'}</td></tr>`;

  // تحديث الحالة وحفظها
  $$('[data-req]', tbody).forEach(sel => sel.addEventListener('change', () => {
    const all = getRequests().map(r => r.id === sel.dataset.req ? { ...r, status: sel.value } : r);
    const status = $('#dash-status');
    if (!store.set(REQ_KEY, all)) {
      sel.value = sel.dataset.status;
      status.classList.add('error');
      status.hidden = false;
      status.textContent = fr
        ? 'Impossible d’enregistrer ce changement dans le navigateur.'
        : 'تعذّر حفظ التغيير في هذا المتصفح.';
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
  $('#request-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const all = getRequests();
    all.unshift({
      id: `req-${Date.now()}`,
      client: $('#req-name').value.trim(),
      lawyer: selectedLawyer,
      wilaya: selectedLawyer ? (LAWYERS.find(l => l.name === selectedLawyer)?.wilaya || '—') : '—',
      topic: $('#req-topic').value.trim(),
      type: $('#req-type').value,
      status: 'قيد المراجعة',
    });
    const status = $('#request-status');
    if (!store.set(REQ_KEY, all)) {
      status.classList.add('error');
      status.hidden = false;
      status.textContent = currentLang === 'fr'
        ? 'Impossible d’enregistrer la demande dans ce navigateur. Vérifiez son espace de stockage.'
        : 'تعذّر حفظ الطلب في هذا المتصفح. تحقّق من مساحة التخزين المتاحة.';
      return;
    }
    status.classList.remove('error');
    renderRequests();
    updateCharts();
    status.hidden = false;
    status.textContent = currentLang === 'fr'
      ? 'Demande enregistrée dans le tableau de bord local.'
      : 'حُفظ الطلب في لوحة العرض المحلية.';
    setTimeout(() => { closeModal(form); form.reset(); status.hidden = true; }, 1400);
  });
}

/* ==========================================================================
   7) الرسوم البيانية (Chart.js) مع احتياط عند حجب CDN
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

  const types = [...new Set(requests.map(request => request.type))];
  const typeLabels = fr ? types.map(type => ({
    'مكالمة مرئية': 'Appel vidéo',
    'استشارة مكتوبة': 'Consultation écrite',
    'موعد حضوري': 'Rendez-vous au cabinet',
  }[type] || type)) : types;
  const typeCounts = types.map(type => requests.filter(request => request.type === type).length);
  if (!chartType) {
    chartType = new Chart($('#chart-week'), {
      type: 'bar',
      data: {
        labels: typeLabels,
        datasets: [{ data: typeCounts, backgroundColor: '#c7a55c', borderRadius: 4 }],
      },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } },
    });
  } else {
    chartType.data.labels = typeLabels;
    chartType.data.datasets[0].data = typeCounts;
    chartType.update();
  }
}

/* رسوم CSS بديلة عند غياب Chart.js */
function renderChartFallback() {
  const requests = getRequests();
  const counts = STATUSES.map(s => requests.filter(r => r.status === s).length);
  const max = Math.max(...counts, 1);
  const bars = STATUSES.map((s, i) => `
    <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.5rem;font-size:.78rem">
      <span style="min-width:80px">${s}</span>
      <span style="flex:1;background:var(--beige-soft);border-radius:99px;height:14px;overflow:hidden">
        <span style="display:block;height:100%;width:${(counts[i] / max) * 100}%;background:${['#c7a55c', '#226b4f', '#667085', '#a43e32'][i]}"></span>
      </span>
      <strong>${counts[i]}</strong>
    </div>`).join('');
  const box1 = $('#chart-status')?.closest('.chart-box');
  if (box1) box1.insertAdjacentHTML('beforeend', bars);
  const box2 = $('#chart-week')?.closest('.chart-box');
  if (box2) {
    const typeCounts = [...new Set(requests.map(request => request.type))]
      .map(type => ({ type, count: requests.filter(request => request.type === type).length }));
    const typeBars = typeCounts.map(({ type, count }) => `
      <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.5rem;font-size:.78rem">
        <span>${escapeHTML(type)}</span><strong>${count}</strong>
      </div>`).join('');
    box2.insertAdjacentHTML('beforeend', typeBars || '<p style="font-size:.78rem;color:var(--muted)">لا توجد بيانات كافية للعرض.</p>');
  }
}

/* ==========================================================================
   8) المقالات: عرض + بحث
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
   9) الأرقام المتحركة + حركات الظهور
   ========================================================================== */
function initObservers() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('reveal-ready');
  const counters = $$('[data-counter]');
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
  counters.forEach(el => counterIO.observe(el));

  const revealIO = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealIO.unobserve(entry.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => revealIO.observe(el));
}

/* ==========================================================================
   10) تسجيل عامل الخدمة (PWA)
   ========================================================================== */
function initPwa() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => { /* بيئة لا تدعم SW */ });
  }
}

/* ---------- الإقلاع ---------- */
document.addEventListener('DOMContentLoaded', () => {
  snapshotArabic();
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

  // Chart.js يُحمَّل بتأجيل؛ نهيئ الرسوم بعد توفره
  const chartTimer = setInterval(() => {
    if (typeof Chart !== 'undefined') { updateCharts(); clearInterval(chartTimer); }
  }, 200);
  // بديل CSS بسيط إن تعذر تحميل المكتبة (شبكة ضعيفة أو حاجب إعلانات)
  setTimeout(() => {
    clearInterval(chartTimer);
    if (typeof Chart === 'undefined') renderChartFallback();
  }, 8000);
});
