export const stats = [
  {
    id: 'posko',
    label: 'Total Posko Aktif',
    value: '4 Posko',
    note: 'Sektor A, B, C, D',
    noteTone: 'muted',
    icon: 'warehouse',
    tone: 'blue',
  },
  {
    id: 'komoditas',
    label: 'Komoditas Stok',
    value: '12 Jenis Barang',
    note: '2 di bawah ambang minimum',
    noteTone: 'danger',
    icon: 'inventory_2',
    tone: 'amber',
  },
  {
    id: 'relawan',
    label: 'Relawan Terdaftar',
    value: '12 Relawan',
    note: '4 bertugas, 8 tersedia',
    noteTone: 'muted',
    icon: 'groups',
    tone: 'indigo',
  },
  {
    id: 'pemasok',
    label: 'Pemasok UMKM Aktif',
    value: '6 Mitra UMKM Lokal',
    note: 'Terverifikasi siap suplai',
    noteTone: 'success',
    icon: 'storefront',
    tone: 'green',
  },
]

export const poskoRows = [
  {
    id: 'POS-01',
    nama: 'Posko Utama Sektor A',
    koordinat: '-6.5950, 106.7980 (Kec. Fiktif)',
    kapasitas: '500 Orang',
    penanggungJawab: 'Bu Ratna',
    dana: 'Rp 50.000.000',
    status: 'Aktif',
  },
  {
    id: 'POS-02',
    nama: 'Posko B (Dusun Timur)',
    koordinat: '-6.6021, 106.8115',
    kapasitas: '250 Orang',
    penanggungJawab: 'Pak Hendra',
    dana: 'Rp 20.000.000',
    status: 'Aktif',
  },
  {
    id: 'POS-03',
    nama: 'Posko C (Balai Warga RW 04)',
    koordinat: '-6.5880, 106.7910',
    kapasitas: '200 Orang',
    penanggungJawab: 'Ibu Sari',
    dana: 'Rp 15.000.000',
    status: 'Aktif',
  },
  {
    id: 'POS-04',
    nama: 'Posko D (Gudang Selatan)',
    koordinat: '-6.6105, 106.8040',
    kapasitas: '400 Orang',
    penanggungJawab: 'Pak Budi',
    dana: 'Rp 25.000.000',
    status: 'Siaga',
  },
]

export const stokRows = [
  { id: 'STK-01', nama: 'Beras Premium', kategori: 'Makanan Pokok', jumlah: '850 kg', posko: 'Posko Utama Sektor A', status: 'Aman' },
  { id: 'STK-02', nama: 'Air Minum Kemasan', kategori: 'Minuman', jumlah: '120 dus', posko: 'Posko B (Dusun Timur)', status: 'Kritis' },
  { id: 'STK-03', nama: 'Selimut', kategori: 'Sandang', jumlah: '60 unit', posko: 'Posko C (Balai Warga RW 04)', status: 'Penting' },
  { id: 'STK-04', nama: 'Mie Instan', kategori: 'Makanan Pokok', jumlah: '1.200 bungkus', posko: 'Posko Utama Sektor A', status: 'Aman' },
  { id: 'STK-05', nama: 'Obat P3K', kategori: 'Kesehatan', jumlah: '24 kotak', posko: 'Posko D (Gudang Selatan)', status: 'Aman' },
  { id: 'STK-06', nama: 'Tenda Pengungsian', kategori: 'Perlengkapan', jumlah: '18 unit', posko: 'Posko D (Gudang Selatan)', status: 'Aman' },
]

export const relawanRows = [
  { id: 'RLW-01', nama: 'Ahmad Fauzi', peran: 'Koordinator Lapangan', posko: 'Posko Utama Sektor A', kontak: '0812-3456-7890', status: 'Bertugas' },
  { id: 'RLW-02', nama: 'Siti Aminah', peran: 'Tenaga Medis', posko: 'Posko B (Dusun Timur)', kontak: '0813-4567-8901', status: 'Bertugas' },
  { id: 'RLW-03', nama: 'Rizky Pratama', peran: 'Logistik', posko: 'Posko C (Balai Warga RW 04)', kontak: '0814-5678-9012', status: 'Tersedia' },
  { id: 'RLW-04', nama: 'Dewi Lestari', peran: 'Dapur Umum', posko: 'Posko Utama Sektor A', kontak: '0815-6789-0123', status: 'Tersedia' },
  { id: 'RLW-05', nama: 'Bayu Nugroho', peran: 'Evakuasi', posko: 'Posko D (Gudang Selatan)', kontak: '0816-7890-1234', status: 'Bertugas' },
]

export const pemasokRows = [
  { id: 'UMK-01', nama: 'Depot Air Sumber Jaya', produk: 'Air Minum Rp 500/L', kontak: 'Bu Yanti', kategori: 'Minuman', status: 'Aktif' },
  { id: 'UMK-02', nama: 'Katering Ibu Sari', produk: 'Nasi Kotak Rp 20.000/porsi', kontak: 'Ibu Sari', kategori: 'Makanan', status: 'Aktif' },
  { id: 'UMK-03', nama: 'Toko Sembako Berkah', produk: 'Beras Rp 12.500/kg', kontak: 'Pak Asep', kategori: 'Sembako', status: 'Aktif' },
  { id: 'UMK-04', nama: 'Konveksi Mitra Sandang', produk: 'Selimut Rp 85.000/unit', kontak: 'Bu Ningsih', kategori: 'Sandang', status: 'Aktif' },
  { id: 'UMK-05', nama: 'Apotek Sehat Bersama', produk: 'Paket P3K Rp 150.000', kontak: 'Pak Dedi', kategori: 'Kesehatan', status: 'Aktif' },
]

export const penggunaRows = [
  { id: 'USR-01', nama: 'Admin System', email: 'admin@poskocerdas.id', peran: 'Super Admin', posko: 'Semua Posko', status: 'Aktif' },
  { id: 'USR-02', nama: 'Bu Ratna', email: 'ratna@poskocerdas.id', peran: 'Koordinator Posko', posko: 'Posko Utama Sektor A', status: 'Aktif' },
  { id: 'USR-03', nama: 'Pak Hendra', email: 'hendra@poskocerdas.id', peran: 'Koordinator Posko', posko: 'Posko B (Dusun Timur)', status: 'Aktif' },
  { id: 'USR-04', nama: 'Tim Auditor', email: 'audit@poskocerdas.id', peran: 'Auditor', posko: 'Semua Posko', status: 'Siaga' },
]

export const tabs = [
  { id: 'posko', label: 'Posko', count: 4 },
  { id: 'stok', label: 'Stok Logistik', count: 12 },
  { id: 'relawan', label: 'Relawan', count: 12 },
  { id: 'pemasok', label: 'Pemasok UMKM', count: 6 },
  { id: 'pengguna', label: 'Pengguna & Peran', count: 8 },
]

export const tableConfig = {
  posko: {
    note: 'Posko dengan tugas distribusi aktif tidak dapat dihapus demi integritas data operasional.',
    columns: [
      { key: 'id', label: 'ID Posko', className: 'col-id' },
      { key: 'nama', label: 'Nama Posko', className: 'col-name' },
      { key: 'koordinat', label: 'Koordinat / Lokasi' },
      { key: 'kapasitas', label: 'Kapasitas', className: 'col-nowrap' },
      { key: 'penanggungJawab', label: 'Penanggung Jawab' },
      { key: 'dana', label: 'Dana Awal', className: 'col-nowrap' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: poskoRows,
  },
  stok: {
    note: 'Stok di bawah ambang minimum ditandai Kritis atau Penting secara otomatis oleh sistem.',
    columns: [
      { key: 'id', label: 'ID Barang', className: 'col-id' },
      { key: 'nama', label: 'Nama Barang', className: 'col-name' },
      { key: 'kategori', label: 'Kategori' },
      { key: 'jumlah', label: 'Jumlah Stok' },
      { key: 'posko', label: 'Lokasi Posko' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: stokRows,
  },
  relawan: {
    note: 'Relawan yang sedang bertugas tidak dapat dihapus sebelum tugas distribusi selesai.',
    columns: [
      { key: 'id', label: 'ID Relawan', className: 'col-id' },
      { key: 'nama', label: 'Nama Relawan', className: 'col-name' },
      { key: 'peran', label: 'Peran' },
      { key: 'posko', label: 'Posko Tugas' },
      { key: 'kontak', label: 'Kontak' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: relawanRows,
  },
  pemasok: {
    note: 'Mitra UMKM harus terverifikasi sebelum dapat menerima permintaan suplai dari posko.',
    columns: [
      { key: 'id', label: 'ID Mitra', className: 'col-id' },
      { key: 'nama', label: 'Nama UMKM', className: 'col-name' },
      { key: 'produk', label: 'Produk Unggulan' },
      { key: 'kontak', label: 'PIC' },
      { key: 'kategori', label: 'Kategori' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: pemasokRows,
  },
  pengguna: {
    note: 'Setiap perubahan peran pengguna akan tercatat otomatis di Audit Log Sistem.',
    columns: [
      { key: 'id', label: 'ID Pengguna', className: 'col-id' },
      { key: 'nama', label: 'Nama Pengguna', className: 'col-name' },
      { key: 'email', label: 'Email' },
      { key: 'peran', label: 'Peran' },
      { key: 'posko', label: 'Akses Posko' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: penggunaRows,
  },
}

export const pemasokTerbaru = [
  {
    nama: 'Depot Air Sumber Jaya',
    detail: 'Air Minum Rp 500/L',
    status: 'Aktif',
  },
  {
    nama: 'Katering Ibu Sari',
    detail: 'Nasi Kotak Rp 20.000/porsi',
    status: 'Aktif',
  },
]

export const peringatanStok = [
  {
    nama: 'Air Minum di Posko B',
    detail: '300L tersisa',
    level: 'Kritis',
    tone: 'danger',
  },
  {
    nama: 'Selimut di Posko RW 04',
    detail: '60 unit tersisa',
    level: 'Penting',
    tone: 'warning',
  },
]
