/* Éléments communs : en-tête, pied de page, bandeau cookies (maquette). */
(function () {
  var page = document.body.getAttribute('data-page') || '';
  var root = document.body.getAttribute('data-root') || '';

  var nav = [
    ['accueil', 'index.html', 'Accueil'],
    ['catalogue', 'catalogue.html', 'Catalogue'],
    ['magasins', 'index.html#magasins', 'Magasins'],
    ['blog', 'index.html#blog', 'Conseils'],
    ['compte', '#', 'Mon compte']
  ];
  var navHtml = nav.map(function (n) {
    return '<li><a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[2] + '</a></li>';
  }).join('');

  var header =
    '<a class="skip" href="#contenu">Aller au contenu</a>' +
    '<div class="mq"><b>MAQUETTE</b> · Projet Vertigo Sport – DigitalCraft · données et textes fictifs, non contractuels</div>' +
    '<header class="site"><div class="wrap bar">' +
    '<a class="logo" href="index.html" aria-label="Vertigo Sport, accueil"><i aria-hidden="true"></i>VERTIGO SPORT</a>' +
    '<nav class="main" aria-label="Navigation principale"><ul>' + navHtml + '</ul></nav>' +
    '</div></header>';

  var footer =
    '<footer class="site"><div class="wrap">' +
    '<div class="cols">' +
    '<div><h2>Vertigo Sport</h2><p>6 magasins de sport en Pays de la Loire : running, fitness, sports collectifs et location de matériel outdoor.</p></div>' +
    '<div><h2>Nos magasins</h2><ul><li>Angers</li><li>Nantes</li><li>Le Mans</li><li>Cholet</li><li>La Roche-sur-Yon</li><li>Saumur</li></ul></div>' +
    '<div><h2>Informations</h2><ul>' +
    '<li><a href="mentions-legales.html">Mentions légales</a></li>' +
    '<li><a href="mentions-legales.html#donnees">Politique de confidentialité</a></li>' +
    '<li><button type="button" class="linkbtn" id="open-cookies">Gérer mes cookies</button></li>' +
    '</ul></div></div>' +
    '<div class="legal">© 2026 Vertigo Sport – Maquette réalisée par DigitalCraft</div>' +
    '</div></footer>';

  var cookies =
    '<div id="cookies" role="dialog" aria-modal="false" aria-labelledby="ck-t" hidden><div class="wrap">' +
    '<div class="in"><p><strong id="ck-t">Cookies</strong><br>Ce site utilise des cookies pour mesurer l\'audience et afficher certains contenus (cartes, vidéos). Vous pouvez accepter, refuser ou choisir. ' +
    '<a href="mentions-legales.html#donnees">En savoir plus</a></p>' +
    '<div class="btns">' +
    '<button type="button" class="btn ghost" data-ck="refuse">Tout refuser</button>' +
    '<button type="button" class="btn ghost" data-ck="custom">Personnaliser</button>' +
    '<button type="button" class="btn ghost" data-ck="accept">Tout accepter</button>' +
    '</div></div>' +
    '<div id="prefs" hidden>' +
    '<p class="small">Les cookies strictement nécessaires (session, favoris) ne demandent pas d\'accord. Les autres sont désactivés tant que vous ne les autorisez pas.</p>' +
    '<label class="chk"><input type="checkbox" id="ck-audience"> Mesure d\'audience</label><br>' +
    '<label class="chk"><input type="checkbox" id="ck-media"> Contenus externes (cartes Google Maps, vidéos)</label><br>' +
    '<button type="button" class="btn sm" data-ck="save" style="margin-top:8px">Enregistrer mon choix</button>' +
    '</div></div></div>';

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer + cookies);

  /* Choix mémorisé 6 mois (durée du dossier de cadrage, partie 4.3) */
  var KEY = 'vs_cookie_choice';
  var SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;
  var box = document.getElementById('cookies');
  var prefs = document.getElementById('prefs');

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.exp > Date.now()) return v;
    } catch (e) {}
    return null;
  }
  function save(audience, media) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ audience: audience, media: media, exp: Date.now() + SIX_MONTHS }));
    } catch (e) {}
    box.hidden = true;
    document.dispatchEvent(new CustomEvent('cookies:changed'));
  }
  if (!read()) box.hidden = false;

  box.addEventListener('click', function (ev) {
    var a = ev.target.getAttribute && ev.target.getAttribute('data-ck');
    if (!a) return;
    if (a === 'refuse') save(false, false);
    if (a === 'accept') save(true, true);
    if (a === 'custom') prefs.hidden = !prefs.hidden;
    if (a === 'save') save(document.getElementById('ck-audience').checked, document.getElementById('ck-media').checked);
  });
  document.getElementById('open-cookies').addEventListener('click', function () {
    var c = read() || {};
    document.getElementById('ck-audience').checked = !!c.audience;
    document.getElementById('ck-media').checked = !!c.media;
    prefs.hidden = false;
    box.hidden = false;
  });

  window.VS = {
    toast: function (msg) {
      var t = document.createElement('div');
      t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 3500);
    },
    fmtSync: function (iso) {
      var d = new Date(iso);
      var p = function (n) { return String(n).padStart(2, '0'); };
      return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' à ' + p(d.getHours()) + ':' + p(d.getMinutes());
    },
    euro: function (n) { return n.toFixed(2).replace('.', ',') + ' €'; },
    status: function (q) {
      if (q <= 0) return { cls: 'out', txt: 'Rupture' };
      if (q <= 3) return { cls: 'low', txt: 'Derniers exemplaires (' + q + ')' };
      return { cls: 'ok', txt: 'En stock (' + q + ')' };
    },
    catClass: function (c) {
      return { 'Running': 'c-Running', 'Fitness': 'c-Fitness', 'Sports collectifs': 'c-Collectifs', 'Location outdoor': 'c-Location' }[c];
    }
  };
})();
