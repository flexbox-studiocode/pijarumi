# Deployment VPS dengan Coolify

1. Di environment Pijarumi, buat resource Application dari repo utama `flexbox-studiocode/pijarumi`, branch `main`. Gunakan integrasi GitHub yang sudah terhubung untuk repo privat.
2. Pilih build pack **Dockerfile**, build context `/`, Dockerfile `/Dockerfile`.
3. Atur **Ports Exposes: 8080**. Tidak perlu database baru atau variabel rahasia: browser terhubung ke Supabase yang sudah dikonfigurasi. Jangan masukkan service-role key.
4. Pasang domain Pijarumi yang DNS-nya mengarah ke VPS ini. Gunakan HTTPS dan sertifikat otomatis Coolify. Hindari mengubah domain aplikasi lain.
5. Deploy, lalu periksa status healthy dan halaman login dari domain publik.
6. Di Supabase project Saku_Pintar, Authentication > URL Configuration, tambahkan `https://DOMAIN-PIJARUMI/**` pada Redirect URLs. Pertahankan URL aplikasi lain karena backend digunakan bersama.
7. Periksa login, email verifikasi/pemulihan dengan akun pemilik, dan tombol Pasang aplikasi di HP. HTTPS diperlukan agar service worker dan instalasi PWA tersedia.

Image hanya memuat hasil build `dist/`; kode database, tes, dependensi Node, dan kredensial Git tidak disalin ke image runtime. Health check memeriksa halaman utama pada port 8080. Update selanjutnya dapat memakai redeploy dari commit main yang telah diperiksa.

Domain dan URL akhir dicatat setelah deployment benar-benar berhasil; panduan ini bukan bukti bahwa aplikasi sudah online.
