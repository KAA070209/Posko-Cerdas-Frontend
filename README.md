# Posko Cerdas — Dashboard Admin & Data Master

Halaman dashboard admin untuk pengelolaan data posko, stok logistik, relawan, pemasok UMKM lokal, dan pengguna sistem. Dibuat dengan **React JS + Vite**.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

## Fitur

- Halaman login dua kolom sesuai desain referensi: panel brand, formulir email/username + kata sandi, tampilkan/sembunyikan sandi, "Ingat saya", tombol **Masuk dengan Google** (logo resmi, masih dummy), dan tombol lapor warga tanpa login. Panel kiri bersifat sticky sehingga tetap terlihat saat formulir kanan digulir (di layar lebar).
- Halaman registrasi dua kolom untuk web dengan panel brand yang sama seperti login: formulir data diri dengan validasi, pemilihan peran, tampilkan/sembunyikan sandi, persetujuan syarat & ketentuan, serta layar sukses. Ukuran kartu formulir mengikuti halaman login; di layar ≤1024px panel navy tampil di atas formulir dan disembunyikan pada layar ≤680px dengan header brand ringkas.
- Layout login mobile khusus (≤680px): logo & judul di tengah, kartu form ringkas, tanpa panel navy, dan tautan "Daftar" di bagian bawah — siap untuk tampilan PWA (safe-area & `100dvh`).
- Login dummy multi-peran (5 peran) dengan sesi tersimpan di `localStorage`/`sessionStorage` — belum memakai backend.
- Sidebar navigasi dengan profil pengguna aktif (nama, peran, cakupan posko) dan tombol **Keluar**.
- Topbar dengan pencarian global (memfilter tabel aktif), notifikasi, dan avatar. Khusus role Koordinator ditambahkan ringkasan **Sisa Dana** dan tombol **Kill Switch** (dengan konfirmasi); tampilan admin tetap seperti semula.
- Halaman **Beranda Koordinator** untuk role Koordinator Posko: kartu ringkasan laporan/kebutuhan/persetujuan/dana, status Agen AI, Papan Kebutuhan vs Pasokan, dan daftar Laporan Masuk Terbaru (dengan pencarian global).
- 4 kartu ringkasan statistik.
- Tabel data master dengan 5 tab: Posko, Stok Logistik, Relawan, Pemasok UMKM, Pengguna & Peran.
- Aksi Edit/Hapus per baris dengan notifikasi toast.
- Panel Pemasok UMKM Terbaru dan Peringatan Ambang Stok Minimum.
- Halaman Katalog Pemasok UMKM dengan filter kategori/status dan ekspor CSV.
- Halaman Pengaturan Sistem (identitas aplikasi, ikon, tema warna, parameter AI, integrasi).
- Halaman Panduan Admin: alur kerja singkat, panduan per modul yang dapat dicari/filter, peran & hak akses, FAQ, glosarium, serta unduhan panduan Markdown.
- Layout responsif (sidebar off-canvas di layar kecil, tabel dapat digeser horizontal).

## Akun demo (password dummy)

Semua akun fiktif dan hanya berlaku di sisi frontend. Login bisa memakai **username** atau **email**.
Daftar akun juga bisa dibuka langsung dari halaman login melalui panel "Akun demo & kata sandi".

| No. | Peran | Fungsi utama | Username | Email | Kata sandi |
| --- | --- | --- | --- | --- | --- |
| 1 | Admin | Mengelola pengguna, posko, katalog pemasok, dan data master. | `admin` | `admin@poskocerdas.id` | `admin123` |
| 2 | Koordinator Posko | Mengelola kebutuhan, memantau AI Agent, menyetujui distribusi dan pembelian. | `koordinator` | `ratna@poskocerdas.id` | `koordinator123` |
| 3 | Relawan | Menerima tugas, melihat informasi distribusi, dan memperbarui status tugas. | `relawan` | `ahmad@poskocerdas.id` | `relawan123` |
| 4 | Pemasok UMKM | Menerima pesanan, menyetujui, menolak, atau mengubah ketersediaan barang. | `umkm` | `yanti@poskocerdas.id` | `umkm123` |
| 5 | Pelapor (Warga) | Mengirim laporan kebutuhan bantuan melalui teks, suara, atau foto. | `warga` | `warga@poskocerdas.id` | `warga123` |

> Catatan: autentikasi masih dummy di `src/auth.js`. Saat backend siap, ganti fungsi `authenticate()` dengan pemanggilan API dan simpan token sesi yang sebenarnya.

## Struktur

```
src/
  App.jsx                 # gerbang login, komposisi halaman & state global
  auth.js                 # akun dummy + helper sesi (login, simpan, keluar)
  data.js                 # data dummy + konfigurasi kolom tabel
  settings.js             # default pengaturan sistem + penyimpanan lokal
  styles.css              # seluruh styling
  components/
    LoginPage.jsx
    RegisterPage.jsx
    AuthAside.jsx
    Topbar.jsx
    Sidebar.jsx
    StatCard.jsx
    MasterTable.jsx
    BottomPanels.jsx
    StatusPill.jsx
    Avatar.jsx
    KatalogPemasokPage.jsx
    SettingsPage.jsx
    PanduanAdminPage.jsx
    KoordinatorDashboard.jsx
```

## Catatan

- Ikon memakai **Material Symbols Rounded** (Google Fonts) agar gaya ikon navbar, sidebar, dan tombol seragam dengan desain referensi.
- Data pada `src/data.js` masih dummy. Ganti sumber data dengan API backend saat integrasi.
- Setelah login, role **Koordinator Posko** menampilkan Beranda Koordinator dengan sidebar khusus koordinator (Beranda Koordinator, Antrean Persetujuan, Peta Situasi, Pengadaan Lokal & Buku Dana, Jejak Agen & Anggaran Otonomi, Panduan Darurat, Pengaturan Posko) serta navbar admin ditambah Sisa Dana & Kill Switch; peran lain sementara masih memakai dashboard admin (prototipe). Pemisahan menu/dashboard per peran lainnya dapat ditambahkan berikutnya.
- Login mobile sudah memakai `100dvh`, `env(safe-area-inset-bottom)`, dan `<meta name="theme-color">` agar nyaman saat dibuka sebagai PWA. Manifest + service worker belum ditambahkan.
