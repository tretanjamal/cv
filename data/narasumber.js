/* Setiap baris: [tahun, tanggal, kelompok, penyelenggara, kegiatan]
   kelompok: pusat | dinas | sekolah | organisasi | komunitas
   Pelatihan baru: tambahkan di baris paling atas tahunnya. */
window.CV = window.CV || {};
CV.dampak = [
  { n: '75.000+', l: 'guru terjangkau pelatihan, 2024–2025' },
  { n: '16.500+', l: 'anggota Komunitas Belajar Bersama' },
  { n: '12.000+', l: 'anggota channel WhatsApp komunitas' }
];
CV.kelompok = {
  pusat: 'Kementerian', dinas: 'Dinas daerah', sekolah: 'Sekolah dan kampus',
  organisasi: 'Organisasi guru', komunitas: 'Komunitas Belajar Bersama'
};
(function () {
  var K = 'Komunitas Belajar Bersama', D = 'Dinas Pendidikan Kabupaten Sampang', S = 'Direktorat SD Kemendikdasmen';
  var M = 'MGMP Bahasa Inggris SMP Kabupaten Sampang', P = 'PGRI Kabupaten Sampang', I = 'Ikatan Guru Indonesia', R = 'Kemendikdasmen dan Refo Indonesia';
  CV.narasumber = [
    [2026, '30 Nov – 3 Des', 'dinas', D, 'Bimbingan Teknis Pemanfaatan Papan Interaktif Digital (PID) Jenjang SD'],
    [2026, '23–27 Nov', 'pusat', 'Kemendikdasmen', 'Fasilitator Daerah PKGSD-MBI Kabupaten Sampang, Kloter Sreseh'],
    [2026, '23–24 Nov', 'pusat', 'BBPMP Jawa Timur dan Direktorat SD', 'Advokasi Program Hasil Terbaik Cepat Digitalisasi Pembelajaran dan Revitalisasi Satuan Pendidikan Jenjang SD'],
    [2026, '5–8 Nov', 'pusat', 'Kemendikdasmen', 'Training of Trainers Advokasi Program Hasil Terbaik Cepat Digitalisasi Pembelajaran Jenjang SD'],
    [2026, 'Nov', 'organisasi', P, 'Juri Lomba Video Pembelajaran dengan Bantuan AI'],
    [2026, '31 Okt', 'sekolah', 'SMPN 1 Camplong', 'Workshop Digitalisasi Pembelajaran'],
    [2026, '24 Okt', 'organisasi', M, 'Pemanfaatan Papan Interaktif Digital'],
    [2026, 'Okt', 'organisasi', P, 'Pendampingan 3 Anugerah Guru Prima Kabupaten Sampang'],
    [2026, '21 Okt', 'pusat', 'Pusdatin Kemendikdasmen', 'Gelar Karya Inovasi Pejuang Digital'],
    [2026, '17 Okt', 'sekolah', 'SDN Kowel 3 Pamekasan', 'Workshop Digitalisasi Pembelajaran'],
    [2026, '14 Okt', 'sekolah', 'SMPN 2 Robatal', 'Pemanfaatan Papan Interaktif Digital dalam Pembelajaran'],
    [2026, '10 Okt', 'organisasi', P, 'Pendampingan 2 Anugerah Guru Prima Kabupaten Sampang'],
    [2026, '5–8 Okt', 'pusat', S, 'Bimbingan Teknis Daerah Digitalisasi Pembelajaran Tahap 7 Kab. Sampang'],
    [2026, '28 Sep – 1 Okt', 'pusat', S, 'Bimbingan Teknis Daerah Digitalisasi Pembelajaran Tahap 6 Kab. Tuban'],
    [2026, '26 Sep', 'organisasi', P, 'Pendampingan 1 Anugerah Guru Prima Kabupaten Sampang'],
    [2026, '7–10 Sep', 'pusat', S, 'Bimbingan Teknis Daerah Digitalisasi Pembelajaran Tahap 3 Kab. Tulungagung'],
    [2026, '26–29 Agu', 'pusat', S, 'Bimbingan Teknis Daerah Digitalisasi Pembelajaran Tahap 1 Kab. Sumenep'],
    [2026, '19 Agu', 'sekolah', 'SMPN 1 Sampang', 'Workshop Peningkatan Kreativitas dalam Menyusun Konten Edukatif dan Praktik Baik di Kelas'],
    [2026, '9–10 Mei', 'sekolah', 'SMPN 1 Sampang', 'Workshop TIK: Pembuatan Poster, Presentasi, dan Video'],

    [2025, '20 Des', 'komunitas', K, 'Pembelajaran Bahasa Inggris yang Menyenangkan di Sekolah Dasar'],
    [2025, '10–12 Nov', 'dinas', D, 'Membuat Media Pembelajaran Inovatif Berbasis AI dengan Gemini'],
    [2025, '8 Nov', 'komunitas', K, 'Maksimalkan Potensi Murid dengan Pembelajaran Berdiferensiasi'],
    [2025, '7 Nov', 'komunitas', K, 'Mendesain Pembelajaran Inovatif dengan AI di Gemini'],
    [2025, '9 Agu – 4 Okt', 'organisasi', 'KKKS Praseno Kecamatan Sampang', 'Pelatihan Bahasa Inggris untuk Guru SD'],
    [2025, '30 Jul – 1 Agu', 'dinas', D, 'Workshop Penguatan Kompetensi Guru Melalui Koding & Kecerdasan Artifisial'],
    [2025, '16 Jul', 'dinas', D, 'Integrasi Teachable Machine dan PictoBlox dalam Pembelajaran'],
    [2025, '4 Jul', 'komunitas', K, 'Transformasi Quizizz ke Wayground: Era Baru Pembelajaran Digital yang Interaktif'],
    [2025, '23 Jun', 'komunitas', K, 'Memahami Penilaian Kinerja Guru dan Kepala Sekolah'],
    [2025, '22 Mei', 'komunitas', K, 'Optimalisasi Quizizz untuk Mendukung Pembelajaran yang Menyenangkan'],
    [2025, '17 Mei', 'komunitas', K, 'Mudahnya Membuat Website Kelulusan dengan Canva AI'],
    [2025, '10 Apr', 'komunitas', K, 'Penerapan MFA dan Pengenalan Platform ASN Digital'],
    [2025, '5 Feb', 'sekolah', 'SMAN 3 Sampang', 'Optimalisasi Artificial Intelligence dalam Pendidikan'],
    [2025, '', 'organisasi', M, 'Sosialisasi Pengelolaan Kinerja 2025'],

    [2024, '2 Nov', 'komunitas', K, 'Nusantara Bergema: Dari Sabang Sampai Merauke, Menggerakkan Komunitas Belajar'],
    [2024, '18 Okt', 'komunitas', K, 'Tips Lolos Aksi Nyata PMM'],
    [2024, '24 Sep', 'sekolah', 'Universitas Negeri Malang', 'Mengenal 18 Tipe Soal Quizizz dengan Akun Belajar.id'],
    [2024, '19 Sep', 'sekolah', 'SMAN 1 Sampang', 'Workshop Pemanfaatan Teknologi dan Media Pembelajaran'],
    [2024, '23 Agu', 'komunitas', K, 'Nusantara Bergema: Maksimalkan PMM untuk Implementasi Kurikulum Merdeka'],
    [2024, '16 Agu', 'komunitas', K, 'Eksplorasi Fitur-Fitur Menarik di Platform Merdeka Mengajar'],
    [2024, '5 Agu', 'komunitas', K, 'Pengenalan Anak Kesulitan Belajar'],
    [2024, '3 Agu', 'komunitas', K, 'Memanfaatkan PMM untuk Inspirasi Kegiatan Komunitas Belajar'],
    [2024, '26 Jul', 'komunitas', K, 'Wujudkan Merdeka Belajar dengan Pembatik dan Ki Hajar STEM'],
    [2024, '23 Jul', 'komunitas', K, 'Transformasi Komunitas Belajar dalam Kurikulum Merdeka'],
    [2024, '20 Jul', 'sekolah', 'SMPN 1 Blega', 'In House Training: Sukses Implementasi Kurikulum Merdeka'],
    [2024, '5–6 Jul', 'komunitas', K, 'Pelatihan Pemanfaatan Quizizz dalam Pembelajaran'],
    [2024, '29 Jun', 'komunitas', K, 'Pemanfaatan Akun Belajar.id dan Chromebook dalam Pembelajaran'],
    [2024, '25 Jun', 'pusat', 'BBPMP Jawa Timur', 'Advokasi Pemerintah Daerah dan Satuan Pendidikan untuk Optimalisasi Chromebook Tahun 2024'],
    [2024, '25 Jun', 'komunitas', K, 'Sampang Bergema: Kupas Tuntas Penilaian Kinerja'],
    [2024, '24 Jun', 'komunitas', K, 'Madura Bergema: Ayo Pahami Proses Penilaian Kinerja'],
    [2024, '19 Jun', 'komunitas', K, 'Kupas Tuntas Penilaian Kinerja Guru'],
    [2024, '14 Jun', 'komunitas', K, 'Yuk Pahami Proses Penilaian Pengelolaan Kinerja'],
    [2024, '3 Jun', 'komunitas', K, 'Update Terbaru Kurikulum Merdeka'],
    [2024, '25 Mei', 'komunitas', K, 'Madura Bergema: Bersama Lanjutkan Merdeka Belajar'],
    [2024, '24 Mei', 'komunitas', K, 'Nusantara Bergema: Dari Sabang Sampai Merauke, Lanjutkan Merdeka Belajar'],
    [2024, '21 Mei', 'komunitas', K, 'Ngobrol Santai Seputar Komunitas Belajar'],
    [2024, '20 Mei', 'komunitas', K, 'Teknis Pengelolaan Kinerja Kepala Sekolah'],
    [2024, '19 Mei', 'komunitas', K, 'Yuk Kenalan Sama Komunitas Belajar'],
    [2024, '18 Mei', 'komunitas', K, 'Kurikulum Merdeka, Ada Pembaruan Apa Saja?'],
    [2024, '25 Apr', 'komunitas', K, 'Membangun Portofolio Digital yang Menginspirasi dan Memukau'],
    [2024, '24 Mar', 'komunitas', K, 'Strategi Efektif untuk Evaluasi dan Penilaian dengan Google Forms dan Google Classroom'],
    [2024, '21 Mar', 'komunitas', K, 'Membangun Kreativitas dalam Pembelajaran dengan Google Docs dan Google Slides'],
    [2024, '18 Mar', 'komunitas', K, 'Pengelolaan Kalender dan Penjadwalan dengan Google Calendar'],
    [2024, '17 Mar', 'komunitas', K, 'Pemanfaatan Google Drive untuk Penyimpanan dan Berbagi Materi Pembelajaran'],
    [2024, '23 Feb', 'komunitas', K, 'Membuat Website Gratis dan Mudah dengan Canva for Education'],
    [2024, '16 Feb', 'komunitas', K, 'Digitalisasi Pembelajaran dengan s.id'],
    [2024, '12 Feb', 'komunitas', K, 'Memahami Pelaksanaan Kinerja Platform Merdeka Mengajar'],
    [2024, '7 Feb', 'komunitas', K, 'Media Pembelajaran Interaktif dengan Canva for Education'],
    [2024, '5 Feb', 'komunitas', K, 'Mudahnya Membangun Komunitas Belajar dalam Sekolah'],
    [2024, '2 Feb', 'komunitas', K, 'Pemanfaatan Quizizz agar Kelas Menjadi Lebih Menyenangkan'],
    [2024, '29 Jan', 'komunitas', K, 'Praktik Baik Pembelajaran yang Berpihak pada Murid'],
    [2024, '18 Jan', 'komunitas', K, 'Mudahnya Mengisi RHK Pengelolaan Kinerja'],
    [2024, '17 Jan', 'komunitas', K, 'Mudahnya Membuat Portofolio Digital dengan Google Sites'],
    [2024, '16 Jan', 'komunitas', K, 'Membuat Aplikasi Android Tanpa Koding'],
    [2024, '12 Jan', 'komunitas', K, 'Teknis Pengisian Pengelolaan Kinerja'],
    [2024, '5 Jan', 'komunitas', K, 'Pengenalan Fitur Pengelolaan Kinerja PMM'],
    [2024, '', 'organisasi', M, 'Merdeka Belajar Bersama Quizizz x Belajar.id'],

    [2023, '', 'organisasi', 'Indonesia Edu Webinars REFO Indonesia', 'Membuat Website Pembelajaran di Canva Terintegrasi Akun belajar.id'],
    [2023, '', 'organisasi', I, 'Pelatih Workshop Satu Guru Satu Blog (Sagusablog) Kelas Dasar Angkatan 81'],

    [2022, '', 'dinas', 'Dinas Komunikasi dan Informatika Kabupaten Sampang', 'Metaverse: Era Baru Dunia Pendidikan'],
    [2022, '', 'pusat', R, 'Pengimbasan Google Master Trainer Level 3 Angkatan 2'],
    [2022, '', 'pusat', R, 'Pengimbasan Google Master Trainer Level 2 Angkatan 3'],
    [2022, '', 'pusat', R, 'Pengimbasan Google Master Trainer Level 1 Angkatan 6'],
    [2022, '', 'organisasi', I, 'Pelatih Training of Trainer Sagusablog Angkatan 3'],
    [2022, '', 'organisasi', I, 'Pelatih Training of Trainer Sagusablog Angkatan 2'],
    [2022, '', 'organisasi', I, 'Pelatih Workshop Sagusablog Kelas Dasar Angkatan 79']
  ].map(function (b) { return { tahun: b[0], tanggal: b[1], kelompok: b[2], oleh: b[3], nama: b[4] }; });
})();
