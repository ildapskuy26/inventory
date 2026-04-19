// =======================
// Ambil elemen dari HTML
// =======================

// Form utama untuk tambah / edit barang
const inventoryForm = document.getElementById('inventoryForm');

// Bagian tbody tabel (tempat data ditampilkan)
const inventoryTableBody = document.getElementById('inventoryTableBody');

// Input untuk mencari barang
const searchInput = document.getElementById('searchInput');

// Dropdown untuk filter kategori
const filterKategori = document.getElementById('filterKategori');


// =======================
// Data utama
// =======================

// Array untuk menyimpan semua data barang
let inventoryData = [];

// ID otomatis biar tiap data unik
let currentId = 1;

// Penanda apakah sedang edit data
let editMode = false;

// Menyimpan ID yang sedang diedit
let editId = null;


// =======================
// Load data dari localStorage
// =======================
function loadData() {
    try {
        // Ambil data dari localStorage (berbentuk string)
        const data = localStorage.getItem('dataBarang');

        // Ubah ke array, kalau tidak ada pakai array kosong
        inventoryData = data ? JSON.parse(data) : [];

        // Supaya ID tidak kembali ke 1 setelah refresh
        if (inventoryData.length > 0) {
            // Ambil ID terbesar lalu tambah 1
            currentId = Math.max(...inventoryData.map(item => item.id)) + 1;
        }

    } catch (error) {
        // Kalau terjadi error (misalnya data rusak)
        console.error("Error load data:", error);

        // Reset ke kosong biar tidak crash
        inventoryData = [];
    }
}


// =======================
// Simpan ke localStorage
// =======================
function saveData() {
    // Simpan array ke localStorage dalam bentuk string
    localStorage.setItem('dataBarang', JSON.stringify(inventoryData));
}


// =======================
// Tambah / Update data
// =======================
inventoryForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah reload halaman

    // Ambil nilai dari input form
    const namaBarang = document.getElementById('namaBarang').value.trim();
    const jumlah = document.getElementById('jumlah').value.trim();
    const kategori = document.getElementById('kategori').value;

    // Validasi: tidak boleh kosong
    if (!namaBarang || !jumlah || !kategori) {
        alert('Isi semua dulu ya');
        return;
    }

    // Validasi jumlah minimal 1
    if (parseInt(jumlah) <= 0) {
        alert('Jumlah harus lebih dari 0');
        return;
    }

    // ===================
    // Mode EDIT
    // ===================
    if (editMode) {

        // Loop data lalu update yang sesuai ID
        inventoryData = inventoryData.map(item => {
            if (item.id === editId) {
                return {
                    ...item, // ambil data lama
                    nama: namaBarang, // update nama
                    jumlah: jumlah,   // update jumlah
                    kategori: kategori // update kategori
                };
            }
            return item;
        });

        // Reset mode edit
        editMode = false;
        editId = null;

    } else {
        // ===================
        // Mode TAMBAH
        // ===================

        const newBarang = {
            id: currentId,      // ID unik
            nama: namaBarang,   // nama barang
            jumlah: jumlah,     // jumlah barang
            kategori: kategori  // kategori barang
        };

        // Masukkan ke array
        inventoryData.push(newBarang);

        // Tambah ID untuk data berikutnya
        currentId++;
    }

    // Simpan perubahan ke localStorage
    saveData();

    // Kosongkan form
    inventoryForm.reset();

    // Tampilkan ulang tabel
    renderTable();

    // Kembalikan teks tombol ke default
    inventoryForm.querySelector('button[type="submit"]').textContent = 'Tambah Barang';
});


// =======================
// Tampilkan data ke tabel
// =======================
function renderTable() {

    // Ambil teks dari input pencarian
    const searchText = searchInput.value.toLowerCase();

    // Ambil kategori yang dipilih
    const selectedKategori = filterKategori.value;

    // Kosongkan tabel sebelum diisi ulang
    inventoryTableBody.innerHTML = '';

    // Filter data berdasarkan nama & kategori
    const filteredData = inventoryData.filter(item => {
        const cocokNama = item.nama.toLowerCase().includes(searchText); // cek nama
        const cocokKategori = selectedKategori === "" || item.kategori === selectedKategori; // cek kategori
        return cocokNama && cocokKategori;
    });

    // Loop data dan tampilkan ke tabel
    filteredData.forEach(item => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${item.id}</td> <!-- ID -->
            <td>${item.nama}</td> <!-- Nama -->
            <td>${item.jumlah}</td> <!-- Jumlah -->
            <td>${item.kategori}</td> <!-- Kategori -->
            <td>
                <!-- Tombol edit -->
                <button class="btn btn-sm btn-warning me-1" onclick="editBarang(${item.id})">
                    Edit
                </button>

                <!-- Tombol hapus -->
                <button class="btn btn-sm btn-danger" onclick="hapusBarang(${item.id})">
                    Hapus
                </button>
            </td>
        `;

        // Masukkan baris ke tabel
        inventoryTableBody.appendChild(row);
    });
}


// =======================
// Hapus data
// =======================
function hapusBarang(id) {

    // Konfirmasi sebelum hapus
    if (confirm('Yakin mau hapus?')) {

        // Hapus data berdasarkan ID
        inventoryData = inventoryData.filter(item => item.id !== id);

        // Simpan perubahan
        saveData();

        // Render ulang tabel
        renderTable();
    }
}


// =======================
// Edit data
// =======================
function editBarang(id) {

    // Cari data yang dipilih berdasarkan ID
    const barang = inventoryData.find(item => item.id === id);

    // Masukkan data ke form
    document.getElementById('namaBarang').value = barang.nama;
    document.getElementById('jumlah').value = barang.jumlah;
    document.getElementById('kategori').value = barang.kategori;

    // Aktifkan mode edit
    editMode = true;
    editId = id;

    // Ubah teks tombol jadi update
    inventoryForm.querySelector('button[type="submit"]').textContent = 'Update Barang';
}


// =======================
// Event search & filter
// =======================

// Saat user mengetik → langsung filter
searchInput.addEventListener('input', renderTable);

// Saat kategori berubah → filter ulang
filterKategori.addEventListener('change', renderTable);


// =======================
// Saat halaman pertama dibuka
// =======================

// Load data dari localStorage
loadData();

// Tampilkan data ke tabel
renderTable();