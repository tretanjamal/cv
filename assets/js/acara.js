/* Data acara dan pilihan halaman. Sumber: tautan (?acara=...) lalu penyimpanan perangkat. */
window.Acara = (function () {
  var KUNCI = 'cv-tretanjamal';
  var semua = CV.halaman.map(function (h) { return h.id; });

  function rapikan(d) {
    d = d || {};
    var dipilih = Array.isArray(d.halaman) ? semua.filter(function (id) { return d.halaman.indexOf(id) >= 0; }) : [];
    function teks(v) { return typeof v === 'string' ? v.trim().slice(0, 90) : ''; }
    return { acara: teks(d.acara), tempat: teks(d.tempat), tanggal: teks(d.tanggal), halaman: dipilih.length ? dipilih : semua.slice() };
  }

  function muat() {
    var q = new URLSearchParams(location.search), simpanan = {};
    try { simpanan = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { /* penyimpanan dimatikan */ }
    ['acara', 'tempat', 'tanggal'].forEach(function (k) { if (q.has(k)) simpanan[k] = q.get(k); });
    if (q.has('halaman')) simpanan.halaman = q.get('halaman').split(',');
    return rapikan(simpanan);
  }

  function simpan(d) {
    d = rapikan(d);
    try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch (e) { /* tetap berlaku sampai tab ditutup */ }
    return d;
  }

  function tautan(d) {
    d = rapikan(d);
    var q = new URLSearchParams();
    ['acara', 'tempat', 'tanggal'].forEach(function (k) { if (d[k]) q.set(k, d[k]); });
    if (d.halaman.length < semua.length) q.set('halaman', d.halaman.join(','));
    var s = q.toString();
    return location.href.split(/[?#]/)[0] + (s ? '?' + s : '');
  }

  return { muat: muat, simpan: simpan, tautan: tautan };
})();
