# CV interaktif Tretan Jamal

Perkenalan narasumber berukuran 16:9 untuk layar, proyektor, dan papan interaktif. Tanpa build dan tanpa internet, kecuali demo langsung yukmain.id.

## Cara memakai

1. Buka `index.html` di Chrome atau Edge.
2. Pilih **Mulai layar penuh** (atau tekan tombol maju pada clicker). Keluar dengan `Esc` atau tombol di kanan bawah.
3. Tekan `A` untuk mengisi nama acara, tempat, dan tanggal, lalu memilih halaman yang tampil.

| Tombol | Fungsi |
| --- | --- |
| `PageDown` `→` `↓` `Spasi` `Enter` `N` | Maju (tombol Next pada pointer) |
| `PageUp` `←` `↑` `Backspace` `P` | Mundur (tombol Previous pada pointer) |
| `1` sampai `9` | Langsung ke halaman tertentu |
| `Home` `End` | Halaman pertama, halaman terakhir |
| `M` | Daftar halaman |
| `A` | Atur acara |
| `B` atau `.` | Layar jeda |
| `F` `F5` | Masuk atau keluar layar penuh (`F5` adalah tombol mulai tayang pada pointer, tidak memuat ulang) |
| `Esc` | Tutup demo, QR, atau daftar |

Pointer presentasi (clicker) dikenali tanpa pengaturan, apa pun mereknya, selama ia mengirim salah satu tombol di atas. Di halaman yang punya langkah, tombol Next membuka langkah berikutnya dulu, baru pindah halaman setelah langkahnya habis:

- **Tebak**: buka jawaban, lalu pernyataan berikutnya.
- **Perjalanan**: tahun demi tahun.
- **Keahlian**: bidang demi bidang sampai Kepemimpinan.
- **Penghargaan**: penghargaan satu per satu dari tahun terlama, lalu sertifikasi satu per satu dari tahun terlama.
- **Yuk Main**: tampilkan QR, tutup QR, buka yukmain.id, lalu ke Terhubung.

Tombol Previous menempuh urutan yang sama dari belakang. Datang ke halaman lewat Previous langsung berada di langkah terakhirnya. Tekanan saat tirai masih bergerak tetap dijalankan. Bila demo Yuk Main sedang diklik, tombol pointer masuk ke situs itu: klik di luar situs atau tekan Tutup agar pointer aktif lagi.

Isian acara juga bisa dibawa lewat tautan:

```
index.html?acara=Workshop+Digitalisasi&tempat=SMPN+1+Camplong&tanggal=31+Oktober+2026&halaman=sampul,yukmain,penutup
```

## Mengganti foto

Timpa `assets/img/foto.webp`. Bisa juga memakai `foto.png` atau `foto.jpg` setelah `foto.webp` dihapus. Bila tidak ada foto sama sekali, maskot Yuk Main yang tampil.

## Struktur

```
index.html              Panggung: navigasi, tirai, dialog
assets/
  css/  token.css       Warna dan huruf
        dasar.css       Dasar semua halaman
        panggung.css    Tampilan panggung
  js/   panggung.js     Pindah halaman dan pintasan
        acara.js        Simpan dan baca data acara
        halaman.js      Penghubung halaman dengan panggung
        karapan.js      Gambar karapan sapi
  fonts/ img/ vendor/
data/                   Semua isi CV. Ubah di sini saja
halaman/                Satu folder per halaman (html, css, js)
```

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Nama, peran, kontak, QR | `data/profil.js` |
| Pelatihan baru | `data/narasumber.js` |
| Penghargaan dan sertifikat | `data/penghargaan.js` |
| Pertanyaan tebakan | `data/tebak.js` |
| Game dan angka Yuk Main | `data/yukmain.js` |
| Urutan halaman | `data/halaman.js` |

## Lisensi pihak ketiga

Dela Gothic One dan Atkinson Hyperlegible Next: SIL Open Font License (teks lisensi di `assets/fonts`). qrcode-generator oleh Kazuhiko Arase: MIT.

## Menerbitkan perubahan

1. Push ke repo `cv`.
2. Di repo `yukmain`, tab Actions, jalankan **Terbitkan Yuk Main** (atau tunggu pukul 03.00 WIB).

Peramban menyimpan salinan berkas sampai 10 menit. Setiap mengubah CSS, JS, HTML, atau isi `data/`:

1. Ganti semua `?v=10` di `index.html`, `halaman/*/index.html`, dan `@import` pada `assets/css` menjadi angka berikutnya.
2. Tulis angka yang sama di `versi.txt`.

CV yang sudah terbuka di perangkat memeriksa `versi.txt` setiap kali dibuka. Bila angkanya lebih baru, CV memuat ulang dirinya sekali, jadi perubahan langsung tampil.

## Hak cipta

© 2026 Jamaluddin (Tretan Jamal). Semua hak dilindungi. Isi, desain, foto, dan kode CV ini tidak boleh disalin, diubah, atau dipakai ulang tanpa izin tertulis. Huruf di `assets/fonts` dan pustaka di `assets/vendor` mengikuti lisensinya masing-masing.
