# Pijarumi

Aplikasi belajar bahasa Inggris ciptaan **Flexbox**, bersama Lumi si kunang-kunang.

[Buka aplikasi](https://adityanurarif9-ai.github.io/pijarumi/)

## Repositori dan kontribusi

- Repo utama: [flexbox-studiocode/pijarumi](https://github.com/flexbox-studiocode/pijarumi). Remote lokal: `origin`.
- Repo pribadi kedua: [adityanurarif9-ai/pijarumi](https://github.com/adityanurarif9-ai/pijarumi). Remote lokal: `personal`.
- Kedua repo memakai riwayat Git yang sama, termasuk commit awal Flexbox. Undangan kolaborator dikelola pemilik repo melalui GitHub.

Untuk checkout baru:

```sh
git clone https://github.com/flexbox-studiocode/pijarumi.git
cd pijarumi
git remote add personal https://github.com/adityanurarif9-ai/pijarumi.git
```

Kerjakan perubahan dari repo utama, jalankan pemeriksaan, lalu sinkronkan commit yang sama ke kedua repo:

```sh
git push origin main
git push personal main
```

`git push` biasa mengarah ke repo utama setelah branch melacak `origin/main`. Sinkronisasi repo pribadi dilakukan terpisah agar kegagalan salah satu remote terlihat jelas.

## Fitur

- Halaman login muncul pertama sebelum ruang belajar. Sesi aktif langsung membuka ruang belajar; keluar akun kembali ke login.
- Tampilan taman Lumi pada halaman sambutan, formulir yang lebih lega, kartu pelajaran yang bisa diketuk seluruhnya, bar progres unit, pelajaran berikutnya sesuai progres, dan navigasi sentuh untuk HP. Ilustrasi memakai SVG lokal agar tetap ringan dan tersedia offline.
- Identitas Pijarumi memakai simbol kunang-kunang sederhana pada logo dan ikon aplikasi. Halaman login HP diringkas: logo, tombol pasang, lalu formulir berbahasa Indonesia.
- 5 pelajaran / 25 soal: sapaan, perkenalan, warna, angka, makanan dan minuman.
- Minimal 3 jawaban benar membuka pelajaran berikutnya. XP, target 30 XP harian, streak, koleksi kata, dan lencana.
- Login, daftar, dan pemulihan kata sandi melalui Supabase Auth. Kata sandi dikirim langsung ke Supabase dan tidak disimpan oleh kode aplikasi.
- Pendaftaran selalu menampilkan langkah verifikasi email, bukan membuka halaman belajar. Akun yang belum memiliki `email_confirmed_at` tetap tertahan. Ada kirim ulang email verifikasi dan tombol lupa kata sandi di halaman login.
- Progres masing-masing akun dipisahkan. Progres tamu dari versi terdahulu tetap bisa dibawa ke akun lewat pilihan saat login.
- Hasil latihan offline disimpan sebagai event dengan UUID; sinkronisasi menggabungkan event tanpa menghitung ulang event yang sama.
- PWA dengan manifest, ikon, mode standalone, dan cache materi offline. Pengucapan mengikuti ketersediaan suara perangkat.
- Tombol Pasang aplikasi tersedia sejak halaman login. Android memakai prompt instal saat browser mendukungnya; iPhone dan browser lain mendapat petunjuk pemasangan. Setelah login terverifikasi, Lumi menyambut dengan animasi yang bisa dilewati dan menghormati reduced motion.

## Buku materi dan game

Menu **Buku** memuat 8 buku saku A1 / 24 halaman: sapaan, perkenalan, warna, angka, makanan, kata ganti, to be, serta a/an dan bentuk jamak. Materi ditulis untuk Pijarumi. Tiap buku memiliki contoh, terjemahan, tips, pencarian/kategori, tombol pengucapan, dan pilihan memperbesar teks. Buku dibaca di aplikasi, bukan berkas PDF.

Penanda halaman dan tanda selesai disimpan **per akun di perangkat ini**; belum disinkronkan lintas perangkat. Pengucapan bergantung pada suara Inggris yang tersedia di perangkat. Materi dan game masuk cache offline setelah pemuatan awal aplikasi berhasil.

Menu **Main** berisi dua game tanpa batas waktu, masing-masing dengan 5 topik:

- **Cocok Kata**: 4 pasangan Inggris–Indonesia; pilihan diacak, jawaban salah dapat dicoba lagi, hasil menampilkan jumlah percobaan.
- **Susun Kalimat**: 3 kalimat per ronde; ketuk potongan kata, hapus atau susun ulang, periksa jawaban, lalu lanjut. Ada tautan kembali ke materi topik yang dipilih.

Jumlah ronde selesai tersimpan per akun di perangkat. Game latihan bebas tidak menambah XP atau membuka urutan pelajaran; progres pelajaran dan sinkronisasi yang sudah ada tetap terpisah. Navigasi HP: Belajar, Buku, Main, Koleksi, Akun. Pencapaian tersedia lewat kartu target harian di beranda.

## Kelas dan ruang guru

- Murid membuka **Kelas saya** dari beranda, mengisi nama dan kode 12 karakter dari guru, lalu menyetujui berbagi riwayat progres pelajaran. Bergabung membuat guru pemilik kelas dapat melihat riwayat pelajaran Pijarumi yang sudah ada dan perubahan yang tersinkron berikutnya.
- **Keluar kelas** mencabut akses melalui keanggotaan itu. Jika murid masih mengikuti kelas lain milik guru yang sama, akses melalui kelas lain tetap berlaku.
- Guru membuka **Ruang guru**, membuat kelas, membagikan kode, mengganti nama kelas, menutup/membuka pendaftaran, memuat progres, dan mengunduh CSV. Nama murid dipilih sendiri saat bergabung; daftar ini bukan verifikasi identitas sekolah.
- Tab **Materi & soal** mengedit delapan buku dan lima paket soal yang sudah tersedia. Pratinjau lalu **Simpan & terbitkan** untuk memperbarui materi semua pengguna online. Revisi diperiksa server agar perubahan dari perangkat lain tidak tertimpa. Pembaruan soal menunggu kuis aktif ditutup.

Peran admin disimpan di `pijarumi_admins`, hanya ditetapkan melalui akses backend tepercaya. Mengubah tampilan, localStorage, atau metadata profil tidak memberikan izin admin. Admin pertama memakai akun yang sudah dimiliki pemilik proyek; tidak ada kata sandi admin yang ditanam di kode. Guru lain membutuhkan akun terverifikasi sendiri dan penetapan peran oleh pemilik backend.

Skema snapshot ada di [database/school.sql](database/school.sql), sudah diterapkan lewat migrasi Supabase. Jangan menjalankannya ulang di proyek yang sama. Skrip [database/test-school.sql](database/test-school.sql) memeriksa RLS, persetujuan kelas, batas antar guru, pencabutan akses, dan konflik revisi dalam transaksi yang seluruhnya di-rollback. Jangan mengubah rollback menjadi commit.

Progres guru berasal dari riwayat latihan yang dilaporkan aplikasi, bukan penilaian ujian terverifikasi. Bacaan dan game yang masih tersimpan lokal belum masuk laporan guru. Kelas, penerbitan materi, dan laporan guru memerlukan internet; materi terbitan yang tervalidasi disimpan untuk bacaan offline. Data roster kelas tidak disimpan dalam cache offline.

## Ikon aplikasi

Logo kunang-kunang dipakai konsisten pada situs, favicon, ikon Android maskable, dan Apple touch icon. Ikon berversi membantu browser memuat gambar baru tanpa mengubah identitas PWA. Perangkat dapat mempertahankan ikon lama sementara; buka aplikasi online terlebih dahulu, lalu pasang ulang jika ikon belum diperbarui. Identitas/scope aplikasi tetap sama.

## Menjalankan di komputer

Gunakan Node.js 24. Jalankan:

```sh
npm ci
npm run dev
```

Buka http://127.0.0.1:5187. Port alternatif di PowerShell: `$env:PORT='5190'; npm run dev`.

Gunakan server HTTP, bukan membuka file HTML langsung, untuk login, service worker, dan instalasi PWA. `cloud.bundle.js` disertakan agar pratinjau lokal juga bisa dimulai langsung dengan `node server.cjs`.

```sh
npm run build   # bundle SDK + ekspor static ke dist/
npm run check   # pemeriksaan sintaks
npm test        # tes progres, isolasi akun, dan PWA (jalankan build dahulu)
npm run icons   # buat ulang ikon dari SVG Lumi
```

## Pasang di HP

1. Buka alamat HTTPS aplikasi dari browser HP, lalu tunggu pemuatan pertama selesai.
2. Android / Chrome: ketuk **Pasang aplikasi**, atau menu ⋮ → **Instal aplikasi / Tambahkan ke layar utama**.
3. iPhone / Safari: **Bagikan → Tambah ke Layar Utama**, lalu aktifkan **Buka sebagai App Web** jika ditampilkan.

Setelah pertama kali terbuka online, materi bisa dibuka lagi saat offline. Login, verifikasi email, pemulihan kata sandi, dan sinkronisasi membutuhkan internet. Menghapus data situs juga menghapus progres tamu dan perubahan akun yang belum tersinkron.

## Backend Supabase

Sesuai pilihan pemilik, Pijarumi memakai Auth dari proyek **Saku_Pintar** (`muclpkrlxcvfypibjjgz`) dengan tabel tersendiri `public.pijarumi_events`. Layanan akun berbagi dengan Saku_Pintar; tabel aplikasi lain tidak diubah.

`config.js` hanya berisi URL dan **publishable key**, yang memang digunakan browser. Jangan pernah memasukkan secret/service-role key. Kebijakan SELECT dan INSERT membatasi baris ke `auth.uid() = user_id`; UPDATE/DELETE tidak diberikan. Event pembelajaran bersifat immutable. Ini aplikasi latihan pribadi, bukan penilaian resmi dengan verifikasi skor server.

Skema yang sudah diterapkan tersedia di [`database/schema.sql`](database/schema.sql). Jangan menerapkannya ulang ke proyek yang sama tanpa memeriksa nama kebijakan yang sudah ada.

### Pengaturan tautan email

Di [Supabase Auth → URL Configuration](https://supabase.com/dashboard/project/muclpkrlxcvfypibjjgz/auth/url-configuration), **tambahkan** URL berikut ke daftar Redirect URLs. Pertahankan Site URL dan redirect milik Saku_Pintar:

```text
https://adityanurarif9-ai.github.io/pijarumi/
http://127.0.0.1:5187/
```

Pengaturan ini diperlukan agar tautan verifikasi dan pemulihan kembali ke Pijarumi. Login dengan email/kata sandi akun yang sudah terverifikasi tidak memerlukan redirect. Untuk pengguna umum, atur SMTP sendiri; pengirim email bawaan Supabase punya batas pengiriman dan penerima.

## Deployment

GitHub Pages menggunakan workflow `.github/workflows/pages.yml`. Setiap push ke `main` menjalankan instalasi dependensi, pemeriksaan, tes, dan build di kedua repo. Hosting yang sudah aktif tetap diterbitkan dari repo pribadi. Pada repo utama, deployment Pages dapat diaktifkan pemilik dengan mengatur Pages ke GitHub Actions dan repository variable `DEPLOY_PAGES=true`. Pull request hanya menjalankan verifikasi. Seluruh URL aset, manifest, dan service worker bersifat relatif agar bekerja di subpath `/pijarumi/`.

Tidak ada token rahasia yang diperlukan di workflow ini. Perubahan kode Auth memerlukan `npm run build` agar `cloud.bundle.js` dan ekspor `dist/` diperbarui.

## Batas dan verifikasi

Tanggal harian mengikuti tanggal perangkat. Latihan ulang memberi XP lagi; latihan yang ditutup sebelum hasil akhir belum tersimpan. Font Google dimuat saat online dengan font sistem sebagai cadangan offline.

Lihat [`VERIFICATION.md`](VERIFICATION.md) untuk hasil pemeriksaan dan pengujian perangkat nyata yang masih perlu dilakukan pemilik akun.
