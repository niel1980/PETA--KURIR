
const DB_NAME = "PetaKurirDB";
const DB_VERSION = 1;

let db;

function bukaDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      if (!database.objectStoreNames.contains("alamat")) {
        database.createObjectStore("alamat", {
          keyPath: "id",
          autoIncrement: true
        });
      }

      if (!database.objectStoreNames.contains("wilayah")) {
        database.createObjectStore("wilayah", {
          keyPath: "id",
          autoIncrement: true
        });
      }

      if (!database.objectStoreNames.contains("riwayat")) {
        database.createObjectStore("riwayat", {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onerror = () => reject(request.error);
  });
}

function hitungData() {
  if (!db) return;

  const transaksi = db.transaction(
    ["alamat", "wilayah"],
    "readonly"
  );

  const alamatStore = transaksi.objectStore("alamat");
  const wilayahStore = transaksi.objectStore("wilayah");

  const totalAlamat = alamatStore.count();
  const totalWilayah = wilayahStore.count();

  totalAlamat.onsuccess = () => {
    document.getElementById("totalAlamat").textContent =
      totalAlamat.result;
  };

  totalWilayah.onsuccess = () => {
    document.getElementById("totalWilayah").textContent =
      totalWilayah.result;
  };
}

function bukaHalaman(halaman) {
  const pesan = {
    alamat: "Modul Data Alamat sedang disiapkan.",
    wilayah: "Modul Data Wilayah sedang disiapkan.",
    peta: "Modul Peta Interaktif sedang disiapkan.",
    riwayat: "Modul Riwayat Pengiriman sedang disiapkan."
  };

  alert(pesan[halaman] || "Halaman tidak ditemukan.");
}

async function mulaiAplikasi() {
  try {
    await bukaDatabase();
    hitungData();
    console.log("PETA KURIR berhasil dijalankan.");
  } catch (error) {
    console.error("Database gagal dibuka:", error);
    alert("Database gagal dibuka. Silakan periksa browser.");
  }
}

mulaiAplikasi();
