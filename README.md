# Raka Dian Kurniawan — Engineering Portfolio

Website static HTML/CSS/JavaScript, arsitektur Hybrid. Desain Concept B / High-Fidelity mockup #2, Industrial Teal #115E67, heading Manrope + body Inter. Tidak perlu npm, Python atau Streamlit untuk menjalankan portfolio ini.

## Cara membuka
1. Ekstrak ZIP. Buka folder `raka-engineering-portfolio` di VS Code melalui File > Open Folder.
2. Buka `index.html` dengan Live Server. Alternatif: klik dua kali `index.html` di File Explorer.
3. Halaman detail sudah terhubung. Semua path lokal relatif sehingga kompatibel dengan GitHub Pages.

## Cara mengganti foto, CV, logo, dan kontak
Buka `assets/js/config.js`. Masukkan file asli ke folder sesuai tabel berikut dan isi nilai konfigurasinya. Jangan menghapus tanda kutip atau koma.

| Aset | Path contoh | Key config |
| --- | --- | --- |
| Foto diri | assets/images/profile/raka-profile.png | profilePhoto |
| CV | assets/documents/CV-Raka.pdf | cv |
| Logo UNESA | assets/images/logos/unesa.png | logos.unesa |
| Logo PLN | assets/images/logos/pln.png | logos.pln |
| Logo IEEE | assets/images/logos/ieee.png | logos.ieee |
| Email | alamat email asli | email |
| LinkedIn | URL profil lengkap | linkedin |

Contoh `profilePhoto: "assets/images/profile/raka-profile.png",` setelah file ditambahkan. Jika ekstensi JPG, sesuaikan nama di config. Foto dan logo kosong menggunakan placeholder/ikon; CV dan kontak yang belum tersedia menampilkan notifikasi alih-alih membuka link rusak. Logo bukan tanda endorsement. Gunakan logo yang diizinkan dan dokumen yang layak dipublikasikan.

## Edit konten dan desain
- `index.html`: seluruh homepage, termasuk dua proyek yang disetujui.
- `assets/css/style.css`: palet, tipografi, grid, responsivitas.
- `assets/js/config.js`: aset dan tautan pribadi.
- `assets/js/script.js`: menu mobile, navigasi aktif, tahun footer, notifikasi.
- `pages/internship.html`, `pages/organization.html`: isi pengalaman; tambah detail jabatan/periode IEEE yang sebenarnya.
- `pages/projects/saidi-saifi.html`, `pages/projects/fft-analysis.html`: studi kasus proyek.
- `pages/articles/digital-security.html`: artikel akademik; tambahkan abstrak dan PDF setelah tersedia dan diizinkan.

## Catatan data dan aset
Dashboard SAIDI & SAIFI berasal dari gambar lampiran surat implementasi magang PLN halaman 3–4, dipotong untuk mengurangi area browser. Pastikan gambar dan informasi simulasi diizinkan untuk dipublikasikan. Surat asli tidak disertakan. Hasil simulasi bukan kinerja operasional PLN. URL demo, GitHub, dan Kompasiana sesuai surat yang diberikan; ketersediaan eksternal tidak dijamin.
Grafik FFT adalah rekonstruksi menggunakan parameter sebelumnya (50 Hz, 150 Hz, Fs 1000 Hz, noise 0.2); bukan grafik asli MATLAB. `assets/documents/fft-example.m` merupakan contoh rekonstruksi, bukan source code tugas asli. Random generator MATLAB dan Python dapat menghasilkan noise yang berbeda. Ganti dengan dokumentasi asli saat tersedia. Skill perlu dicocokkan lagi dengan CV ATS. Turnitin 9% merupakan skor yang dilaporkan pengguna, bukan sertifikasi artikel terbit. Font Manrope/Inter dimuat melalui Google Fonts; jika offline, fallback sans-serif digunakan. Ikon SVG dan ilustrasi jaringan listrik tersedia lokal.

## Publikasi GitHub Pages
Buat repository milik Anda, unggah isi folder (pastikan `index.html` berada di root), lalu buka Settings > Pages > Build and deployment, pilih Deploy from a branch, main, /(root), Save. Buka URL yang diberikan GitHub setelah deployment. Jangan unggah data pribadi, dokumen internal, atau aset tanpa izin.
