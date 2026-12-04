/* Tombol maju dan mundur dari papan ketik dan pointer presentasi (clicker).
   Tiap merek pointer mengirim tombol berbeda, jadi semua yang lazim diterima:
   PageDown/PageUp, panah kanan/kiri, panah bawah/atas, Enter, Backspace,
   N/P, dan tombol media lagu berikut/sebelumnya. */
window.Arah = (function () {
  var maju = ['PageDown', 'ArrowRight', 'ArrowDown', ' ', 'Enter', 'n', 'N', 'MediaTrackNext'];
  var mundur = ['PageUp', 'ArrowLeft', 'ArrowUp', 'Backspace', 'p', 'P', 'MediaTrackPrevious'];

  function dari(e) {
    if (maju.indexOf(e.key) >= 0) return 1;
    if (mundur.indexOf(e.key) >= 0) return -1;
    return 0;
  }

  /* Spasi dan Enter tetap menekan tombol yang dipilih lewat Tab.
     Tombol yang terakhir diklik dengan tetikus tidak ikut menahannya,
     sehingga Enter atau Spasi dari pointer tetap berarti maju.
     (:focus-visible tidak bisa dipakai: Chrome menyalakannya begitu tombol apa pun ditekan.) */
  var lewatTetikus = false;
  document.addEventListener('pointerdown', function () { lewatTetikus = true; }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') lewatTetikus = false; }, true);

  function milikTombol(e) {
    if (e.key !== ' ' && e.key !== 'Enter') return false;
    var b = e.target && e.target.closest ? e.target.closest('button, a, summary') : null;
    return !!b && !lewatTetikus;
  }

  return { dari: dari, milikTombol: milikTombol };
})();
