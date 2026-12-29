# Login Siswa, Guru, dan Google

## Peran guru

Pilihan Siswa/Guru disimpan di sessionStorage sebagai preferensi tampilan, bukan izin. Login email dan Google memakai sesi Supabase yang sama. Guru diarahkan ke Ruang Guru; server tetap memeriksa public.pijarumi_admins dan RLS pada setiap operasi kelas, laporan, dan penerbitan. Pilihan saat daftar tidak menambah baris admin atau mengubah user/app metadata. Jangan memberi peran berdasarkan metadata yang dapat diubah pengguna.

Akun yang sudah disetujui sebagai guru dapat mengganti mode dari panel akun. Mode Siswa menyembunyikan alat guru, termasuk ketika pemilik akun memiliki peran guru. Akun tanpa peran yang memilih Guru melihat penjelasan akses, bukan daftar murid. Penetapan guru baru memerlukan identitas akun yang benar dan persetujuan pemilik; tidak ada admin/password bawaan baru pada rilis ini.

## Aktivasi Google oleh pemilik

Google masih nonaktif pada backend saat implementasi. Client IDs dan Client Secret kosong di halaman provider. Frontend sudah menggunakan signInWithOAuth dan memeriksa provider sebelum mengalihkan pengguna. Jika belum aktif, pengguna mendapat penjelasan dan dapat tetap memakai email/password.

1. Di Google Cloud / Google Auth Platform, siapkan OAuth consent screen dan OAuth client bertipe Web application untuk aplikasi milikmu. Nama produk Pijarumi, domain produksi pijarumi.flexbox.web.id. Gunakan hanya openid, email, profile. Jika aplikasi masih Testing, tambahkan akun penguji; untuk pengguna umum ikuti persyaratan publikasi Google.
2. Authorized JavaScript origin: https://pijarumi.flexbox.web.id
3. Authorized redirect URI: https://muclpkrlxcvfypibjjgz.supabase.co/auth/v1/callback
4. Buka Supabase project Saku_Pintar > Authentication > Sign In / Providers > Google. Pemilik memasukkan Client IDs dan Client Secret langsung di dashboard, mengaktifkan Enable Sign in with Google, lalu Save. Tetap biarkan Skip nonce checks dan Allow users without an email nonaktif. Jangan kirim secret di chat atau menaruhnya dalam config.js, repositori, build args, atau browser aplikasi Pijarumi.
5. Redirect aplikasi tetap https://pijarumi.flexbox.web.id/ yang sebelumnya sudah diizinkan. Site URL dan alamat SakuPintar tidak diubah. Provider Google berlaku untuk project bersama, sehingga pengaturan juga tersedia pada backend SakuPintar; jangan mengganti kredensial integrasi lain.
6. Uji Google dengan akun siswa serta guru yang telah disetujui: kembali ke aplikasi, profil/progres sesuai akun, pembatalan tidak membuat sesi, guru tanpa izin tidak melihat admin. Pilihan membawa progres tamu hanya berlaku sekali setelah callback Google valid; kedaluwarsa setelah 10 menit.

Kredensial dan aktivasi provider memerlukan langkah langsung pemilik sesuai aturan kontrol browser untuk kredensial/autentikasi. Fitur ini belum dinyatakan berhasil login Google end-to-end sebelum langkah tersebut dan uji akun nyata selesai. Tidak ada email uji tambahan dikirim oleh perubahan ini.

Rujukan: [Supabase Google OAuth](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [signInWithOAuth](https://supabase.com/docs/reference/javascript/auth-signinwithoauth).
