/* Catalogue : exploitation des données de stock (simulation de la copie GESTOCK).
   En production, ces filtres deviennent une requête SQL sur article + stock_magasin. */
(function () {
  var D = window.GESTOCK;
  var $ = function (id) { return document.getElementById(id); };
  var els = { q: $('f-q'), cat: $('f-cat'), mag: $('f-mag'), prix: $('f-prix'), prixVal: $('f-prix-val'), dispo: $('f-dispo'), sort: $('f-sort'), list: $('list'), count: $('count'), tech: $('tech-req'), sync: $('sync-date') };
  var favKey = 'vs_favoris';

  var favs = (function () { try { return JSON.parse(localStorage.getItem(favKey) || '[]'); } catch (e) { return []; } })();
  function saveFavs() { try { localStorage.setItem(favKey, JSON.stringify(favs)); } catch (e) {} }

  els.sync.textContent = VS.fmtSync(D.synchro);
  D.categories.forEach(function (c) { els.cat.insertAdjacentHTML('beforeend', '<option>' + c + '</option>'); });
  D.magasins.forEach(function (m) { els.mag.insertAdjacentHTML('beforeend', '<option value="' + m.id + '">' + m.ville + '</option>'); });

  var params = new URLSearchParams(location.search);
  if (params.get('q')) els.q.value = params.get('q');
  if (params.get('cat')) els.cat.value = params.get('cat');
  if (params.get('magasin')) els.mag.value = params.get('magasin');

  var heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9.1C1 8.5 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.600 5 15.600 5 19 5 21 8.500 19.300 11.900 17 16.400 12 21 12 21z"/></svg>';
  var tent = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3 2 20h20L12 3zm0 6 5.500 11h-11L12 9z"/></svg>';

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function filtered() {
    var q = norm(els.q.value.trim()), cat = els.cat.value, mag = els.mag.value, max = Number(els.prix.value), dispo = els.dispo.checked;
    var res = D.articles.filter(function (a) {
      if (q && norm(a.libelle + ' ' + a.ref).indexOf(q) === -1) return false;
      if (cat && a.categorie !== cat) return false;
      if (a.prix > max) return false;
      if (dispo) {
        if (mag) { if (a.stock[mag] <= 0) return false; }
        else if (!Object.keys(a.stock).some(function (k) { return a.stock[k] > 0; })) return false;
      }
      return true;
    });
    var s = els.sort.value;
    res.sort(function (a, b) {
      if (s === 'prix-asc') return a.prix - b.prix;
      if (s === 'prix-desc') return b.prix - a.prix;
      return a.libelle.localeCompare(b.libelle, 'fr');
    });
    return res;
  }

  function card(a) {
    var mag = els.mag.value;
    var main;
    if (mag) {
      var st = VS.status(a.stock[mag]);
      var ville = D.magasins.filter(function (m) { return m.id === mag; })[0].ville;
      main = '<span class="stock ' + st.cls + '">' + st.txt + '</span><span class="small">à ' + ville + '</span>';
    } else {
      var total = Object.keys(a.stock).filter(function (k) { return a.stock[k] > 0; }).length;
      var cls = total === 0 ? 'out' : (total < 3 ? 'low' : 'ok');
      main = '<span class="stock ' + cls + '">' + (total === 0 ? 'Rupture partout' : 'Disponible dans ' + total + ' magasin' + (total > 1 ? 's' : '')) + '</span>';
    }
    var mini = D.magasins.map(function (m) {
      var q = a.stock[m.id], c = q <= 0 ? 'out' : (q <= 3 ? 'low' : 'ok');
      return '<li class="' + c + '" title="' + m.ville + ' : ' + VS.status(q).txt + '">' + m.ville + ' ' + (q > 0 ? q : '0') + '</li>';
    }).join('');
    var isFav = favs.indexOf(a.ref) !== -1;
    var anyStock = Object.keys(a.stock).some(function (k) { return a.stock[k] > 0; });
    var action = a.location
      ? '<button type="button" class="btn alt sm" data-resa="' + a.ref + '"' + (anyStock ? '' : ' disabled') + '>Réserver</button>'
      : '<a class="btn ghost sm" href="#" aria-label="Voir la fiche : ' + a.libelle + '">Voir la fiche</a>';
    return '<li class="card" style="list-style:none">' +
      '<div class="ph ' + VS.catClass(a.categorie) + '" role="img" aria-label="Emplacement photo : ' + a.libelle + '">' + tent + '<span>' + a.categorie + '</span></div>' +
      '<div class="body"><span class="ref">Réf. ' + a.ref + '</span><h3>' + a.libelle + '</h3>' +
      '<div class="price">' + VS.euro(a.prix) + '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + main + '</div>' +
      '<ul class="stores-mini" aria-label="Stock dans les 6 magasins">' + mini + '</ul>' +
      '<div class="actions">' + action +
      '<button type="button" class="fav" data-fav="' + a.ref + '" aria-pressed="' + isFav + '" aria-label="Ajouter aux favoris : ' + a.libelle + '">' + heart + '</button></div></div></li>';
  }

  function render() {
    els.prixVal.textContent = els.prix.value + ' €';
    var res = filtered();
    els.count.textContent = res.length + ' article' + (res.length > 1 ? 's' : '') + ' trouvé' + (res.length > 1 ? 's' : '');
    els.list.innerHTML = res.length ? res.map(card).join('') : '<li class="empty" style="list-style:none;grid-column:1/-1">Aucun article ne correspond à votre recherche. Essayez d\'élargir les filtres.</li>';
    var qs = [];
    if (els.mag.value) qs.push('magasin=' + els.mag.value);
    if (els.cat.value) qs.push('categorie=' + encodeURIComponent(els.cat.value));
    if (els.q.value.trim()) qs.push('q=' + encodeURIComponent(els.q.value.trim()));
    if (els.dispo.checked) qs.push('disponible=1');
    qs.push('prix_max=' + els.prix.value);
    els.tech.textContent =
      'Requête exécutée côté serveur (base du site, copie de GESTOCK) :\n' +
      'GET /api/articles?' + qs.join('&') + '\n\n' +
      'SELECT a.ref, a.libelle, a.prix, s.magasin_id, s.quantite\n' +
      'FROM article a JOIN stock_magasin s ON s.article_ref = a.ref\n' +
      'WHERE a.prix <= ' + els.prix.value +
      (els.cat.value ? '\n  AND a.categorie = \'' + els.cat.value + '\'' : '') +
      (els.mag.value ? '\n  AND s.magasin_id = \'' + els.mag.value + '\'' : '') +
      (els.dispo.checked ? '\n  AND s.quantite > 0' : '') +
      ';\n\n→ ' + res.length + ' article(s) · dernière synchronisation : ' + VS.fmtSync(D.synchro);
  }

  ['input', 'change'].forEach(function (ev) {
    [els.q, els.cat, els.mag, els.prix, els.dispo, els.sort].forEach(function (e) { e.addEventListener(ev, render); });
  });
  $('f-reset').addEventListener('click', function () {
    els.q.value = ''; els.cat.value = ''; els.mag.value = ''; els.prix.value = els.prix.max; els.dispo.checked = false; els.sort.value = 'nom'; render();
  });

  els.list.addEventListener('click', function (ev) {
    var f = ev.target.closest('[data-fav]');
    if (f) {
      var r = f.getAttribute('data-fav'), i = favs.indexOf(r);
      if (i === -1) favs.push(r); else favs.splice(i, 1);
      saveFavs();
      f.setAttribute('aria-pressed', i === -1);
      VS.toast(i === -1 ? 'Ajouté aux favoris (en production : enregistré dans votre compte)' : 'Retiré des favoris');
      return;
    }
    var b = ev.target.closest('[data-resa]');
    if (b) openResa(b.getAttribute('data-resa'));
  });

  /* Réservation de matériel de location (BF06) */
  var dlg = $('resa'), art = null;
  function openResa(ref) {
    art = D.articles.filter(function (a) { return a.ref === ref; })[0];
    $('resa-title').textContent = art.libelle;
    var sel = $('resa-mag'); sel.innerHTML = '';
    D.magasins.forEach(function (m) {
      var q = art.stock[m.id];
      sel.insertAdjacentHTML('beforeend', '<option value="' + m.id + '"' + (q <= 0 ? ' disabled' : '') + '>' + m.ville + ' – ' + (q > 0 ? q + ' disponible(s)' : 'indisponible') + '</option>');
    });
    var t = new Date(); t.setDate(t.getDate() + 2);
    $('resa-date').value = t.toISOString().slice(0, 10);
    $('resa-date').min = new Date().toISOString().slice(0, 10);
    dlg.showModal();
  }
  $('resa-cancel').addEventListener('click', function () { dlg.close(); });
  $('resa-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    dlg.close();
    VS.toast('Demande envoyée : confirmation par e-mail. Retrait et paiement en magasin.');
  });

  render();
})();
