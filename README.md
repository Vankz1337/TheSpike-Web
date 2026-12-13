# Spike — Voli 2D 3v3

Mainkan **Vankz** sebagai *wing spiker* di sisi kiri lapangan. Dua rekan AI membantumu membangun serangan. Baca arah bola, ambil posisi, lalu tentukan kapan harus melompat dan memukul. Tim pertama yang mencapai **10 poin** menang dan pemenang setiap reli mendapat giliran servis.

![Pertandingan Spike 3v3 dengan Vankz di sisi kiri, penanda jatuhnya bola, joystick, dan tombol aksi](Spike.png)

## Mulai bermain

1. Unduh repositori lewat **Code → Download ZIP** di GitHub, lalu ekstrak seluruh isinya.
2. Buka `index.html` di browser. Biarkan folder `assets/` dan berkas JavaScript di lokasi aslinya.
3. Pilih servis dengan tombol **1**, **2**, atau **3**. Setelah bola menyeberang, gerakkan Vankz masuk ke lapangan.

Game berjalan secara lokal tanpa instalasi paket atau server. Di ponsel, gunakan orientasi lanskap agar seluruh lapangan dan tombol terlihat.

## Kontrol

| Aksi | Keyboard | Layar sentuh |
| --- | --- | --- |
| Servis dasar / spike / floater | `1` / `2` / `3` | Pilih salah satu dari tiga ikon servis |
| Gerak kiri / kanan | `A` / `D` atau `←` / `→` | Geser joystick |
| Receive | `K` | Ketuk **Receive** |
| Slide | `L` | Ketuk **Slide** |
| Block di dekat net | Tahan lalu lepas `K` | Tahan lalu lepas **Block** |
| Lompat dan spike | Tekan `J` atau `Spasi` dua kali sesuai timing | Ketuk **Jump**, lalu **Spike** |
| Jeda | `P` atau `Esc` | Ketuk **Ⅱ** |
| Main lagi setelah pertandingan | `Enter` | Ketuk lapangan |

## Cara memenangkan reli

- **Bertahan.** Lingkaran putih menunjukkan perkiraan titik jatuh bola. Dekati lingkaran dan lakukan *receive* saat bola turun. Gunakan *slide* jika bola sudah rendah dan sulit dijangkau.
- **Menyerang.** Saat rekan menyiapkan umpan, tekan tombol lompat sekali agar Vankz mengejar umpan dan melompat. Tunggu petunjuk **SPIKE**, lalu tekan tombol yang sama lagi. Gunakan tombol arah atau joystick untuk mengarahkan pukulan.
- **Membendung.** Saat Vankz mendekati net, **Receive** berubah menjadi **Block**. Vankz melompat saat tombol **dilepas**. Ketukan singkat menghasilkan lompatan rendah. Tahan selama **0,75 detik** untuk mencapai tinggi maksimal.

## Pratinjau animasi

Buka `preview.html` atau pilih **Pratinjau karakter dan animasi** dari menu jeda. Aktifkan **Detail karakter**, pilih pemain dan gerakan, lalu gunakan `←` dan `→` untuk memeriksa satu frame per langkah pada 30 fps. Pilih **Dekat** untuk mengikuti pemain saat melompat atau **Penuh** untuk melihat lintasan lompatan.

## Struktur proyek

Game menggunakan HTML, CSS, JavaScript, dan Canvas 2D. Keenam pemain memakai satu kerangka animasi dengan tampilan yang bisa diatur secara terpisah.

| Berkas | Fungsi |
| --- | --- |
| [index.html](index.html) dan [match.js](match.js) | Pertandingan, kontrol, fisika bola, AI, stamina, dan skor |
| [arena.js](arena.js) dan [assets/](assets/) | Lapangan, latar, net, dan antarmuka |
| [rig.js](rig.js) dan [players.js](players.js) | Bentuk vektor, pose, animasi, dan daftar pemain |
| [preview.html](preview.html) dan [start.js](start.js) | Pratinjau karakter dan kontrol waktu animasi |

## Status proyek

Versi ini mendukung satu pemain melawan AI secara lokal. Fisika bola, timing kontak, stamina, dan perilaku AI masih dalam tahap penyesuaian. Mode multipemain daring, kemampuan khusus, dan menu kustomisasi kostum belum tersedia.

Proyek ini merupakan adaptasi penggemar berdasarkan rekaman dan gambar referensi *The Spike*. Sebagian visual arena dan antarmuka berasal dari cuplikan tersebut.
