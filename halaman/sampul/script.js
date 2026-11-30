(function () {
  var p = CV.profil, el = Halaman.el, $ = function (id) { return document.getElementById(id); };
  var jam = new Date().getHours();
  var waktu = jam < 11 ? 'pagi' : jam < 15 ? 'siang' : jam < 18 ? 'sore' : 'malam';

  $('salam').textContent = 'Selamat ' + waktu + ', Bapak/Ibu guru!';
  $('nama').append(p.nama, el('small', '', p.gelar));
  $('sapaan').textContent = p.sapaan;
  p.peran.forEach(function (t) { $('peran').appendChild(el('li', '', t)); });

  /* Coba setiap berkas foto, lalu mundur ke maskot. */
  var foto = $('foto'), antre = p.foto.slice();
  function coba() {
    var src = antre.shift();
    $('sosok').classList.toggle('berbingkai', !!src && /\.jpe?g$/i.test(src));
    if (!src) foto.alt = 'Maskot Yuk Main melambaikan tangan';
    foto.onerror = src ? coba : null;
    foto.src = Halaman.AKAR + (src || p.fotoCadangan);
  }
  coba();

  var n = 0;
  function sapa() { $('balon').textContent = p.balon[n++ % p.balon.length]; Halaman.segarkan($('balon')); }
  $('sosok').addEventListener('click', sapa);
  sapa();

  Halaman.mulai({
    id: 'sampul',
    acara: function (a) {
      var kotak = $('acara'), rinci = [a.tempat, a.tanggal].filter(Boolean).join(', ');
      kotak.textContent = '';
      if (a.acara) kotak.appendChild(el('b', '', a.acara));
      if (rinci) kotak.appendChild(el('span', '', rinci));
      kotak.hidden = !a.acara && !rinci;
    }
  });
})();
