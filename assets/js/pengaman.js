/* Pengaman ringan: menahan klik kanan, seret gambar, pilih teks, dan pintasan
   lihat kode (F12, Ctrl+Shift+I/J/C/K, Ctrl+U, Ctrl+S).
   Ini hanya penghalang untuk pengunjung biasa. Menu peramban tetap bisa membuka
   alat pengembang, dan kode CV ini memang terbuka di repo GitHub. */
(function () {
  function isian(t) {
    return t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]');
  }

  document.addEventListener('contextmenu', function (e) { if (!isian(e.target)) e.preventDefault(); }, true);
  document.addEventListener('dragstart', function (e) { if (!isian(e.target)) e.preventDefault(); }, true);
  document.addEventListener('selectstart', function (e) { if (!isian(e.target)) e.preventDefault(); }, true);

  window.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
    var tahan = k === 'f12' ||
      (ctrl && e.shiftKey && ['i', 'j', 'c', 'k'].indexOf(k) >= 0) ||   // Windows: Ctrl+Shift+I dst.
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].indexOf(k) >= 0) || // Mac: Cmd+Option+I dst.
      (ctrl && !e.shiftKey && (k === 'u' || k === 's'));                 // lihat sumber, simpan halaman
    if (tahan) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
})();
