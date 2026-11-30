/* Urutan halaman. Pindahkan baris untuk mengubah urutan tampil. */
window.CV = window.CV || {};
CV.halaman = [
  { id: 'sampul',      nama: 'Kenalan',     isi: 'Nama, peran, dan acara hari ini' },
  { id: 'tebak',       nama: 'Tebak',       isi: 'Pemecah suasana: fakta atau tipuan' },
  { id: 'perjalanan',  nama: 'Perjalanan',  isi: 'Dari kuliah sampai sekarang' },
  { id: 'keahlian',    nama: 'Keahlian',    isi: 'Enam bidang yang ditekuni' },
  { id: 'penghargaan', nama: 'Penghargaan', isi: 'Prestasi dan sertifikasi' },
  { id: 'narasumber',  nama: 'Narasumber',  isi: 'Riwayat pelatihan dan dampaknya' },
  { id: 'tulisan',     nama: 'Tulisan',     isi: 'Buku, jurnal, dan artikel' },
  { id: 'yukmain',     nama: 'Yuk Main',    isi: 'Semua karya inovasi di yukmain.id' },
  { id: 'penutup',     nama: 'Terhubung',   isi: 'Kode QR dan media sosial' }
];

/* Pilihan cepat di panel "Atur acara". */
CV.paket = {
  lengkap: CV.halaman.map(function (h) { return h.id; }),
  sedang: ['sampul', 'tebak', 'perjalanan', 'narasumber', 'yukmain', 'penutup'],
  kilat: ['sampul', 'yukmain', 'penutup']
};
