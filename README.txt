SISTEM INVENTARIS BARANG KANTOR

Deskripsi:
Aplikasi ini adalah web sederhana untuk mengelola data inventaris barang kantor.
User bisa menambahkan, mengedit, menghapus, mencari, dan memfilter data barang.

Fitur Utama:
1. Tambah data barang
2. Edit data barang
3. Hapus data barang
4. Pencarian berdasarkan nama barang
5. Filter berdasarkan kategori
6. Penyimpanan data menggunakan LocalStorage (data tidak hilang saat refresh)

Teknologi yang Digunakan:
- HTML (struktur halaman)
- CSS + Bootstrap (tampilan)
- JavaScript (logika program)
- LocalStorage (penyimpanan data di browser)

Cara Menjalankan:
1. Pastikan XAMPP sudah aktif (Apache ON)
2. Simpan project di folder:
   C:\xampp\htdocs\nama-folder
3. Buka browser dan akses:
   http://localhost/nama-folder

Atau bisa juga menggunakan Live Server di VS Code.

Struktur Data:
Data disimpan dalam bentuk array of object, contoh:

[
  {
    id: 1,
    nama: "Laptop",
    jumlah: 5,
    kategori: "Elektronik"
  }
]

Penjelasan Singkat Program:
- Data disimpan di variabel inventoryData (array)
- Setiap perubahan data akan disimpan ke localStorage
- Fungsi loadData() digunakan untuk mengambil data saat halaman dibuka
- Fungsi saveData() digunakan untuk menyimpan data
- Fungsi renderTable() untuk menampilkan data ke tabel
- editMode digunakan untuk membedakan antara tambah dan edit data

Catatan:
Data hanya tersimpan di browser (localStorage), sehingga:
- Tidak bisa diakses oleh user lain
- Tidak tersimpan di server/database

Pengembangan Selanjutnya:
- Menggunakan database (MySQL)
- Menambahkan login user
- Menggunakan backend (PHP / Node.js)
- Menambahkan fitur export data

Nama: (Isi Nama Kamu)
Skema: Junior Web Programmer