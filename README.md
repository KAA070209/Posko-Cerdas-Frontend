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

- Sidebar navigasi dengan profil admin dan menu master data.
- Topbar dengan pencarian global (memfilter tabel aktif), notifikasi, dan avatar.
- 4 kartu ringkasan statistik.
- Tabel data master dengan 5 tab: Posko, Stok Logistik, Relawan, Pemasok UMKM, Pengguna & Peran.
- Aksi Edit/Hapus per baris dengan notifikasi toast.
- Panel Pemasok UMKM Terbaru dan Peringatan Ambang Stok Minimum.
- Layout responsif (sidebar off-canvas di layar kecil, tabel dapat digeser horizontal).

## Struktur

```
src/
  App.jsx                 # komposisi halaman & state global
  data.js                 # data dummy + konfigurasi kolom tabel
  styles.css              # seluruh styling
  components/
    Topbar.jsx
    Sidebar.jsx
    StatCard.jsx
    MasterTable.jsx
    BottomPanels.jsx
    StatusPill.jsx
    Avatar.jsx
```

## Catatan

- Ikon memakai **Material Symbols Rounded** (Google Fonts) agar gaya ikon navbar, sidebar, dan tombol seragam dengan desain referensi.
- Data pada `src/data.js` masih dummy. Ganti sumber data dengan API backend saat integrasi.
