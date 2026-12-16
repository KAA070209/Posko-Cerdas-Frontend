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

export const pemasokKatalogRows = [
  {
    id: 'UMK-01',
    nama: 'Depot Air Sumber Jaya',
    alamat: 'Jl. Melati No. 12',
    jarak: '3,0 km',
    kategori: 'Minuman',
    jenis: 'Air Minum',
    stok: '1.200 Liter',
    harga: 'Rp 500 / liter',
    kapasitas: '1.000 L/hari',
    jam: '06.00 - 22.00',
    status: 'Aktif',
  },
  {
    id: 'UMK-02',
    nama: 'Katering Ibu Sari',
    alamat: 'Dusun Timur',
    jarak: '2,4 km',
    kategori: 'Makanan',
    jenis: 'Nasi Kotak',
    stok: '180 Porsi',
    harga: 'Rp 20.000 / porsi',
    kapasitas: '300 porsi/hari',
    jam: '05.00 - 20.00',
    status: 'Aktif',
  },
  {
    id: 'UMK-03',
    nama: 'Penjahit Berkah Mandiri',
    alamat: 'Pasar Kecamatan',
    jarak: '4,1 km',
    kategori: 'Sandang',
    jenis: 'Selimut Tebal',
    stok: '95 Unit',
    harga: 'Rp 45.000 / unit',
    kapasitas: '120 unit/hari',
    jam: '08.00 - 17.00',
    status: 'Aktif',
  },
  {
    id: 'UMK-04',
    nama: 'Toko Sembako Makmur',
    alamat: 'Jl. Raya Sektor A',
    jarak: '1,8 km',
    kategori: 'Sembako',
    jenis: 'Beras & Mie Instan',
    stok: '450 Kg / 40 Dus',
    harga: 'Rp 13.500 / kg',
    kapasitas: '500 kg/hari',
    jam: '07.00 - 21.00',
    status: 'Aktif',
  },
  {
    id: 'UMK-05',
    nama: 'Apotek Sehat Sentosa',
    alamat: 'Jl. Pemuda',
    jarak: '3,5 km',
    kategori: 'Kesehatan',
    jenis: 'Paket Obat Umum',
    stok: '75 Paket',
    harga: 'Rp 35.000 / paket',
    kapasitas: '100 paket/hari',
    jam: '24 Jam',
    status: 'Aktif',
  },
  {
    id: 'UMK-06',
    nama: 'Depot Air Tirta Murni',
    alamat: 'Sektor D',
    jarak: '6,2 km',
    kategori: 'Minuman',
    jenis: 'Air Minum',
    stok: '0 Liter',
    stokKritis: true,
    harga: 'Rp 550 / liter',
    kapasitas: '800 L/hari',
    jam: '07.00 - 19.00',
    status: 'Nonaktif',
  },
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

export const penggunaPeranRows = [
  {
    id: 'USR-01',
    nama: 'Admin Sistem',
    email: 'admin@poskocerdas.id',
    peran: 'Admin',
    posko: 'Pusat Kendali',
    status: 'Aktif',
    loginTerakhir: 'Hari ini, 14:30 WIB',
  },
  {
    id: 'USR-02',
    nama: 'Bu Ratna',
    email: 'ratna@poskocerdas.id',
    peran: 'Koordinator Posko',
    posko: 'Posko Utama Sektor A',
    status: 'Aktif',
    loginTerakhir: 'Hari ini, 14:15 WIB',
  },
  {
    id: 'USR-03',
    nama: 'Pak Hendra',
    email: 'hendra@poskocerdas.id',
    peran: 'Koordinator Posko',
    posko: 'Posko B - Balai Warga',
    status: 'Aktif',
    loginTerakhir: 'Hari ini, 13:50 WIB',
  },
  {
    id: 'USR-04',
    nama: 'Budi Santoso',
    email: 'budi.relawan@poskocerdas.id',
    peran: 'Relawan',
    posko: 'Sektor A - Dusun Melati',
    status: 'Aktif',
    loginTerakhir: 'Hari ini, 14:20 WIB',
  },
  {
    id: 'USR-05',
    nama: 'Depot Air Sumber Jaya',
    email: 'sumberjaya@umkm.id',
    peran: 'Pemasok UMKM',
    posko: 'Sektor A (3 km)',
    status: 'Aktif',
    loginTerakhir: 'Kemarin, 18:05 WIB',
  },
]

export const penggunaPeranTotal = 24

export const stokLogistikRows = [
  {
    id: 'STK-01',
    nama: 'Air Minum Kemasan',
    kategori: 'Pangan & Air',
    posko: 'Posko B - Balai Warga',
    jumlah: '180 Liter',
    level: 60,
    ambang: '300 L',
    kedaluwarsa: '-',
    status: 'Kritis',
  },
  {
    id: 'STK-02',
    nama: 'Air Minum Kemasan',
    kategori: 'Pangan & Air',
    posko: 'Posko Utama Sektor A',
    jumlah: '1.200 L',
    level: 100,
    ambang: '300 L',
    kedaluwarsa: '-',
    status: 'Aman',
  },
  {
    id: 'STK-03',
    nama: 'Makanan Siap Saji',
    kategori: 'Pangan & Air',
    posko: 'Posko RW 04',
    jumlah: '135 porsi',
    level: 45,
    ambang: '200 porsi',
    kedaluwarsa: '2 hari',
    status: 'Perlu Perhatian',
  },
  {
    id: 'STK-04',
    nama: 'Selimut Tebal',
    kategori: 'Sandang & Tidur',
    posko: 'Posko C - Gudang Serbaguna',
    jumlah: '95 Unit',
    level: 100,
    ambang: '50 Unit',
    kedaluwarsa: '-',
    status: 'Aman',
  },
  {
    id: 'STK-05',
    nama: 'Paket Obat Umum & P3K',
    kategori: 'Kesehatan',
    posko: 'Posko Utama Sektor A',
    jumlah: '54 Paket',
    level: 72,
    ambang: '75 Paket',
    kedaluwarsa: '28 hari',
    status: 'Perlu Perhatian',
  },
]

export const stokLogistikTotal = 14

export const stokMutasiRows = [
  {
    id: 'MUT-01',
    waktu: '15 Mei 2025, 09:12',
    barang: 'Air Minum Kemasan',
    posko: 'Posko B - Balai Warga',
    tipe: 'Keluar - Distribusi',
    jumlah: '-150 L',
    keterangan: 'Distribusi ke Dusun Melati atas persetujuan koordinator',
  },
  {
    id: 'MUT-02',
    waktu: '15 Mei 2025, 07:30',
    barang: 'Selimut Tebal',
    posko: 'Posko C - Gudang Serbaguna',
    tipe: 'Masuk',
    jumlah: '+40 Unit',
    keterangan: 'Penerimaan donasi dari Toko Berkah',
  },
  {
    id: 'MUT-03',
    waktu: '14 Mei 2025, 16:45',
    barang: 'Paket Obat Umum & P3K',
    posko: 'Posko Utama Sektor A',
    tipe: 'Penyesuaian',
    jumlah: '-3 Paket',
    keterangan: 'Koreksi hasil stok opname',
  },
]
