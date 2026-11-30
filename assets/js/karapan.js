/* Gambar karapan sapi: sepasang sapi Madura, kaleles, dan joki berbaju pesa'an. */
window.Karapan = (function () {
  function kaki(x, y, kelas, warna) {
    return '<g class="kaki ' + kelas + '" style="transform-origin:' + x + 'px ' + y + 'px">' +
      '<path d="M' + x + ' ' + y + 'l3 16" stroke="' + warna + '" stroke-width="9"/>' +
      '<path d="M' + (x + 3) + ' ' + (y + 15) + 'l-2 15" stroke="#fff" stroke-width="6"/>' +
      '<path d="M' + (x) + ' ' + (y + 31) + 'h4" stroke="#000" stroke-width="5"/></g>';
  }

  function sapi(dx, dy, warna, gelap) {
    return '<g transform="translate(' + dx + ' ' + dy + ')">' +
      kaki(118, 62, 'b', gelap) + kaki(206, 62, 'a', gelap) +
      '<path d="M98 34Q84 38 80 56Q77 64 72 66" fill="none" stroke="' + warna + '" stroke-width="4"/><path d="M73 62l-5 12 8-3z" fill="#000"/>' +
      '<path d="M98 36Q120 28 160 32Q182 33 190 25Q202 16 212 26Q222 31 234 30L246 33Q254 36 262 45Q266 51 260 55Q250 58 238 53Q230 68 214 72Q196 76 168 70Q138 76 114 70Q94 66 94 48Q94 40 98 36Z" fill="' + warna + '"/>' +
      '<path d="M98 37Q108 33 116 34Q104 46 108 68Q94 64 94 48Q94 40 98 37Z" fill="#fff" opacity=".85"/>' +
      '<path d="M241 31Q240 20 248 14Q247 24 250 32Z" fill="#fff"/>' +
      '<path d="M238 33Q228 34 226 41Q236 42 243 37Z" fill="' + gelap + '"/>' +
      '<circle cx="249" cy="41" r="2.4"/><path d="M256 52q4 1 6-2" stroke="#000" stroke-width="2" fill="none"/>' +
      '<path d="M216 29Q222 50 216 71" fill="none" stroke="#f7b500" stroke-width="7"/>' +
      '<circle cx="219" cy="64" r="4.5" fill="#d1122f"/>' +
      '<path d="M236 29L258 41" stroke="#f7b500" stroke-width="4"/>' +
      kaki(108, 62, 'a', warna) + kaki(198, 62, 'b', warna) + '</g>';
  }

  var joki =
    '<path d="M200 22L30 96" stroke="#6b3d14" stroke-width="8"/><path d="M22 99h20" stroke="#6b3d14" stroke-width="8"/>' +
    '<g class="joki">' +
    '<path d="M76 70L92 60L84 44" fill="none" stroke="#000" stroke-width="14" stroke-linejoin="round"/>' +
    '<path d="M74 12Q88 6 100 14L98 48H72Z" fill="#fff"/>' +
    '<path d="M73 20L99 18M72 30H99M72 40H98" stroke="#d1122f" stroke-width="5.5"/>' +
    '<path d="M94 20L116 32" stroke="#8d4f2a" stroke-width="7"/><path d="M78 20L58 4L50 -12" fill="none" stroke="#8d4f2a" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M50 -12Q62 -22 78 -14" fill="none" stroke="#000" stroke-width="2.5"/>' +
    '<circle cx="92" cy="-1" r="12" fill="#8d4f2a"/><path d="M79 -4Q82 -20 100 -15L108 -18 104 -5Q92 -9 79 -4Z" fill="#d1122f"/></g>';

  return '<svg class="karapan" viewBox="10 -26 290 128" aria-hidden="true" stroke-linecap="round">' +
    sapi(16, -6, '#7a3b18', '#5d2b10') + joki + sapi(0, 4, '#a9542a', '#8a4120') + '</svg>';
})();
