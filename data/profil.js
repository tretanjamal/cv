window.CV = window.CV || {};

CV.profil = {
  nama: 'Jamaluddin',
  gelar: 'S.Pd.I, M.Pd.',
  sapaan: 'Panggil saja Tretan Jamal. Di Madura, tretan berarti saudara.',
  peran: [
    'Guru Bahasa Inggris, SMPN 2 Robatal, Sampang',
    'Fasilitator digitalisasi pembelajaran, Direktorat SD Kemendikdasmen',
    'Ketua Komunitas Belajar Bersama'
  ],
  /* Berkas pertama yang ditemukan akan dipakai. Tanpa latar (webp/png) paling bagus. */
  foto: ['assets/img/foto.webp', 'assets/img/foto.png', 'assets/img/foto.jpg'],
  fotoCadangan: 'assets/img/yukmain/maskot-sapa.webp',
  /* Balon sapaan: berganti setiap foto atau maskot diketuk. */
  balon: ['Halo! Ketuk aku.', 'Assalamualaikum!', 'Hello, teachers!', 'Dâ’ remma kabhârrâ?', 'Siap belajar bareng?']
};

CV.kontak = {
  qr: [
    { nama: 'WhatsApp', teks: '0823-3273-4002', url: 'https://wa.me/6282332734002', isi: 'Chat langsung' },
    { nama: 'Yuk Main', teks: 'yukmain.id', url: 'https://yukmain.id', isi: 'Game edukasi gratis' },
    { nama: 'Linktree', teks: 'linktr.ee/tretanjamal', url: 'https://linktr.ee/tretanjamal', isi: 'Portofolio digital' },
    { nama: 'Komunitas', teks: 's.id/kbbpmm', url: 'https://s.id/kbbpmm', isi: 'Belajar Bersama di Ruang GTK' }
  ],
  /* url boleh dikosongkan: teksnya tetap tampil, tetapi tidak bisa diklik. */
  sosial: [
    { nama: 'Instagram', teks: '@tretanjamal', url: 'https://www.instagram.com/tretanjamal' },
    { nama: 'YouTube', teks: '@tretanjamalkbb', url: 'https://www.youtube.com/@tretanjamalkbb' },
    { nama: 'Blog', teks: 'tretanjamal.blogspot.com', url: 'https://tretanjamal.blogspot.com' }
  ]
};
