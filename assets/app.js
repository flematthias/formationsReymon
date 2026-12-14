// Chargé avec « defer » AVANT Alpine : injecte l'en-tête/pied de page, la section d'accueil
// (code des réglages) et le mode maintenance, puis déclare les composants Alpine.
const isVisible = (f) => f && f.visible !== false;
const phareSlug = (isVisible(window.phare) && window.phare.slug)
  || ((formations.find(isVisible) || {}).slug || '');
const NAV = [['catalogue.html', 'Catalogue'], ['activites.html', 'Activités'], ['formation.html?slug=' + phareSlug, 'Formation phare'], ['a-propos.html', 'À propos']];
const page = location.pathname.split('/').pop() || 'index.html';
const isOn = (h) => h.split('?')[0] === page;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Affiche le mode « site en construction » : bandeau + contenu remplacé par le message des réglages
function showMaintenance(main, m) {
  if (main) main.style.visibility = '';
  const banner = document.createElement('div');
  banner.setAttribute('style', 'position:sticky;top:0;z-index:60;background:#0B5FD8;color:#fff;text-align:center;padding:10px 16px;font:600 14px/1.4 "Public Sans",system-ui,sans-serif');
  banner.textContent = m.message || 'Site en construction — revenez bientôt.';
  document.body.insertBefore(banner, document.body.firstChild);
  if (main) {
    main.innerHTML = '';
    const box = document.createElement('div');
    box.setAttribute('style', 'max-width:640px;margin:0 auto;padding:90px 20px;text-align:center');
    const h1 = document.createElement('h1');
    h1.setAttribute('style', 'font-size:34px;font-weight:800;margin:0;font-family:"Bricolage Grotesque",system-ui,sans-serif');
    h1.textContent = 'Site en construction';
    const p = document.createElement('p');
    p.setAttribute('style', 'margin-top:14px;color:#55524a;font-size:16px');
    p.textContent = m.message || '';
    box.appendChild(h1); box.appendChild(p);
    main.appendChild(box);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Première section de index.html : remplacée par le code HTML des réglages (hero_html)
  const slot = document.getElementById('hero-slot');
  if (slot && window.reglages && window.reglages.hero_html) slot.outerHTML = window.reglages.hero_html;

  // Bloc « data-hero-exp » du hero : rempli avec la première expérience de la formation phare
  // (HTML autonome avec x-data inline — initialisé par l'observateur de mutations d'Alpine)
  const expSlot = document.querySelector('[data-hero-exp]');
  if (expSlot) {
    const exp = (window.phare && Array.isArray(window.phare.experiences) && window.phare.experiences[0]) || null;
    if (exp && exp.html) {
      expSlot.insertAdjacentHTML('beforebegin', exp.html);
      const expNode = expSlot.previousElementSibling;
      expSlot.remove();
      // Initialisation explicite si Alpine tourne déjà (l'observeur de mutations couvre le cas contraire)
      if (expNode && window.Alpine && typeof window.Alpine.initTree === 'function') window.Alpine.initTree(expNode);
    } else expSlot.remove();
  }

  const h = document.getElementById('site-header');
  if (h) h.innerHTML = `
    <div class="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
      <a href="index.html" class="font-display font-extrabold text-lg leading-tight">Rémi RL<span class="block text-xs font-medium text-ink/60">Formation continue</span></a>
      <nav class="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Navigation principale">
        ${NAV.map(([u, l]) => `<a href="${u}" class="hover:text-cher ${isOn(u) ? 'text-cher underline underline-offset-8 decoration-2' : ''}">${l}</a>`).join('')}
        <a href="contact.html" class="rounded-full bg-ink text-paper px-5 py-2 hover:bg-cher">Demander un devis</a>
      </nav>
      <button class="md:hidden p-2" @click="open=!open" :aria-expanded="open" aria-label="Menu"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
    </div>
    <nav x-cloak x-show="open" class="md:hidden border-t border-line px-5 py-3 flex flex-col gap-3 font-medium" aria-label="Navigation mobile">
      ${NAV.map(([u, l]) => `<a href="${u}">${l}</a>`).join('')}
      <a href="contact.html" class="rounded-full bg-ink text-paper px-5 py-2 text-center">Demander un devis</a>
    </nav>`;
  const f = document.getElementById('site-footer');
  if (f) f.innerHTML = `
    <div class="mx-auto max-w-6xl px-5 py-12 grid gap-8 md:grid-cols-3 text-sm">
      <div><p class="font-display text-paper text-lg font-bold">Rémi RL</p><p class="mt-2 max-w-xs">Formations scientifiques et techniques pour entreprises, écoles et associations.</p></div>
      <div><p class="text-paper font-semibold mb-2">Explorer</p><ul class="space-y-1"><li><a class="hover:text-glow" href="catalogue.html">Catalogue</a></li><li><a class="hover:text-glow" href="activites.html">Activités</a></li>${phareSlug ? `<li><a class="hover:text-glow" href="formation.html?slug=${phareSlug}">${esc(window.phare.titre || 'Formation phare')}</a></li>` : ''}<li><a class="hover:text-glow" href="a-propos.html">À propos</a></li></ul></div>
      <div><p class="text-paper font-semibold mb-2">Contact</p><p>Auvergne-Rhône-Alpes, France<br>Interventions en France et à l’international</p><a href="contact.html" class="inline-block mt-3 text-glow underline">Demander un devis</a></div>
    </div>
    <p class="border-t border-paper/15 py-4 text-center text-xs">© 2026 Rémi RL</p>`;

  // Mode « site en construction » : ignoré si le visiteur est connecté au back office
  // (session PHP vérifiée via admin/session.php), avec une petite mention dans ce cas.
  const m = (window.reglages && window.reglages.maintenance) || {};
  const main = document.getElementById('main');
  if (m.actif) {
    if (main) main.style.visibility = 'hidden'; // évite le flash avant la réponse
    fetch('admin/session.php', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j) => {
        if (j && j.logged) {
          if (main) main.style.visibility = '';
          const tag = document.createElement('div');
          tag.setAttribute('style', 'position:sticky;top:0;z-index:60;background:#12202A;color:#F2F4F1;text-align:center;padding:6px 16px;font:500 12px/1.4 "Public Sans",system-ui,sans-serif');
          tag.textContent = 'Connecté au back office — le mode « site en construction » est actif pour les visiteurs.';
          document.body.insertBefore(tag, document.body.firstChild);
        } else {
          showMaintenance(main, m);
        }
      })
      .catch(() => showMaintenance(main, m));
  }
});

document.addEventListener('alpine:init', () => {
  // Page « Activités » : toutes les expériences des formations (même masquées),
  // avec recherche sur titre, sous-titre et nom de la formation associée.
  Alpine.data('acts', () => ({
    q: '',
    get items() {
      const q = this.q.trim().toLowerCase();
      const out = [];
      for (const f of formations) {
        for (const e of (f.experiences || [])) {
          const hay = (e.titre + ' ' + (e.sousTitre || '') + ' ' + f.titre).toLowerCase();
          if (!q || hay.includes(q)) out.push({ titre: e.titre, sousTitre: e.sousTitre || '', html: e.html || '', slug: f.slug, ftitre: f.titre, visible: f.visible !== false });
        }
      }
      return out;
    },
    fs: false, cur: 0, pseudo: false,
    init() {
      const sync = () => { this.fs = !!(document.fullscreenElement || document.webkitFullscreenElement) || this.pseudo; this.cur = 0; };
      document.addEventListener('fullscreenchange', sync);
      document.addEventListener('webkitfullscreenchange', sync);
    },
    get shown() { return this.fs ? this.items.slice(this.cur, this.cur + 1) : this.items; },
    toggleFs(el) {
      const active = document.fullscreenElement || document.webkitFullscreenElement;
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (active) return exit.call(document);
      if (this.pseudo) { this.pseudo = false; this.fs = false; return; }
      if (req) return req.call(el);
      this.pseudo = true; this.fs = true; // iPhone : plein écran simulé en CSS
    },
  }));

  // Catalogue filtrable (formations visibles uniquement)
  Alpine.data('cat', () => ({
    themes, items: formations.filter(isVisible), q: '', theme: '', format: '', pub: '',
    publics: [...new Set(formations.filter(isVisible).map((i) => i.publicCourt))],
    get list() {
      const q = this.q.toLowerCase();
      return this.items.filter((i) => (!q || i.titre.toLowerCase().includes(q)) && (!this.theme || i.theme === this.theme) && (!this.format || i.formats.includes(this.format)) && (!this.pub || i.publicCourt === this.pub));
    },
    byTheme(t) { return this.list.filter((i) => i.theme === t); },
    reset() { this.q = this.theme = this.format = this.pub = ''; },
  }));

  // Fiche formation : ?slug=… (une formation masquée est traitée comme introuvable)
  Alpine.data('fiche', () => ({
    open: 0, f: null,
    init() {
      this.f = formations.find((x) => x.slug === new URLSearchParams(location.search).get('slug') && isVisible(x)) || null;
      if (this.f) document.title = this.f.titre + ' · Rémi RL, formation continue';
    },
    get prerequis() { return this.f.prerequis || ['Aucun prérequis : la formation est accessible à tous.']; },
    get modalites() { return this.f.modalites || ['Exposé interactif avec démonstrations et expériences simples', 'Temps d’échange avec les participants', 'Supports remis à l’issue de la séance']; },
  }));

  // Formulaire de devis (formations visibles uniquement)
  Alpine.data('devis', () => ({
    // Renseignez un endpoint (Formspree, Getform…) pour un envoi direct ; sinon le message s’ouvre dans la messagerie
    endpoint: '', email: 'contact@example.fr', formations: formations.filter(isVisible),
    f: { formation: '', besoin: '', participants: '', format: 'Présentiel', lieu: '', nom: '', organisme: '', email: '', tel: '', ok: false },
    err: {}, sent: false, fail: false,
    init() { const s = new URLSearchParams(location.search).get('formation'); if (s && this.formations.some((o) => o.slug === s)) this.f.formation = s; },
    check() {
      this.err = {};
      if (!this.f.nom.trim()) this.err.nom = 'Indiquez votre nom.';
      if (!/^\S+@\S+\.\S+$/.test(this.f.email)) this.err.email = 'Indiquez une adresse e-mail valide, par exemple nom@organisme.fr.';
      if (!this.f.besoin.trim()) this.err.besoin = 'Décrivez brièvement votre besoin.';
      if (!(this.f.participants > 0)) this.err.participants = 'Indiquez un nombre de participants supérieur à 0.';
      if (!this.f.ok) this.err.ok = 'Acceptez le traitement de vos données pour envoyer la demande.';
      return Object.keys(this.err).length === 0;
    },
    async submit() {
      if (!this.check()) return;
      const titre = (this.formations.find((o) => o.slug === this.f.formation) || {}).titre || 'Sur mesure';
      const txt = `Formation : ${titre}\nParticipants : ${this.f.participants}\nFormat : ${this.f.format}\nLieu : ${this.f.lieu}\n\nBesoin :\n${this.f.besoin}\n\n${this.f.nom} (${this.f.organisme})\n${this.f.email} ${this.f.tel}`;
      if (!this.endpoint) { location.href = `mailto:${this.email}?subject=${encodeURIComponent('Demande de devis : ' + titre)}&body=${encodeURIComponent(txt)}`; this.sent = true; return; }
      try { const r = await fetch(this.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(this.f) }); r.ok ? (this.sent = true) : (this.fail = true); } catch { this.fail = true; }
    },
  }));
});
