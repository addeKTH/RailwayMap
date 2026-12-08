// Start data loader: reads web/data/banor.json (map, railway network, km boards and stations, Trafikverket's banor) and
// web/data/broar_jvg_bas.json (bridge base data), sets the globals app.js expects, then loads app.js.
// Both files are built by scripts/bygg_webbdata.py. fetch needs the local server (starta.cmd); file:// cannot load them.
(function () {
  'use strict';
  function get(f) {
    return fetch(f).then(function (r) {
      if (!r.ok) throw new Error(f + ': HTTP ' + r.status);
      return r.json();
    });
  }
  // The app starts with web/data/broar_jvg_bas.json only (renamed from broar_jvg.json by me 2026-12-08).
  // broar_jvg_bas.json has no knr and no bridges under projektering (my wish 2026-12-08); all data: open
  // web/data/broar_jvg_tot.json (scripts/bygg_tot.py) with the symbol Open
  Promise.all([get('data/banor.json'), get('data/broar_jvg_bas.json'), null]).then(function (v) {
    var b = v[0];
    window.MAPS_DEFAULT_MAP = b.karta;
    window.MAPS_DEFAULT_RAIL = b.jarnvag;
    window.MAPS_DEFAULT_PTS = b.punkter;
    window.MAPS_BANOR = b.banor;
    window.MAPS_DEFAULT_DATA = { namn: 'broar_jvg_bas.json', data: v[1], allt: v[2] };
    var s = document.createElement('script');
    s.src = 'app.js';
    document.body.appendChild(s);
  }).catch(function (e) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;top:40%;left:50%;transform:translateX(-50%);z-index:9999;padding:12px 16px;' +
      'background:#fff;border:2px solid #c00;font:14px sans-serif;max-width:480px';
    d.textContent = 'Kunde inte läsa data/banor.json och data/broar_jvg_bas.json (' + e.message + '). ' +
      'Starta appen med starta.cmd (lokal server), inte genom att öppna index.html direkt.';
    document.body.appendChild(d);
  });
})();
