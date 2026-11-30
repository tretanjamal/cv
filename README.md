# CV interaktif Tretan Jamal

Perkenalan narasumber berukuran 16:9 untuk layar, proyektor, dan papan interaktif. Tanpa build dan tanpa internet, kecuali demo langsung yukmain.id.

## Cara memakai

1. Buka `index.html` di Chrome atau Edge.
2. Tekan `A` untuk mengisi nama acara, tempat, dan tanggal, lalu memilih halaman yang tampil.
3. Tekan `F` untuk layar penuh.

| Tombol | Fungsi |
| --- | --- |
| `→` `Spasi` `PageDown` | Maju (juga tombol maju pada clicker) |
| `←` `PageUp` | Mundur |
| `1` sampai `9` | Langsung ke halaman tertentu |
| `Home` `End` | Halaman pertama, halaman terakhir |
| `M` | Daftar halaman |
| `A` | Atur acara |
| `B` atau `.` | Layar jeda |
| `F` | Layar penuh |
| `Esc` | Tutup demo, QR, atau daftar |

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
