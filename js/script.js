document.addEventListener("DOMContentLoaded", function() {

  // ===============================
  // VARIABEL DASAR
  // ===============================
  const loginForm = document.getElementById("loginForm");
  const btnLupa = document.getElementById("btnLupa");
  const btnDaftar = document.getElementById("btnDaftar");
  const modals = document.querySelectorAll(".modal");
  const closes = document.querySelectorAll(".close");

  // ===============================
  // LOGIN FUNCTION
  // ===============================
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      // Gabungkan pengguna bawaan + pengguna baru dari localStorage
      const penggunaBaru = JSON.parse(localStorage.getItem("penggunaBaru") || "[]");
      const semuaPengguna = dataPengguna.concat(penggunaBaru);

      const user = semuaPengguna.find(u => u.email === email && u.password === password);

      if (user) {
        alert(`Selamat datang, ${user.nama}!`);
        sessionStorage.setItem("userLogin", JSON.stringify(user));
        window.location.href = "dashboard.html";
      } else {
        alert("Email atau password yang anda masukkan salah!");
      }
    });
  }

  // ===============================
  // MODAL HANDLER
  // ===============================
  if (btnLupa) btnLupa.onclick = () => document.getElementById("modalLupa").style.display = "block";

  if (btnDaftar) {
    btnDaftar.onclick = () => {
      const modal = document.getElementById("modalDaftar");
      modal.style.display = "block";
      pasangEventFormDaftar(); // panggil fungsi untuk aktifkan form
    };
  }

  closes.forEach(c => c.onclick = () => modals.forEach(m => m.style.display = "none"));
  window.onclick = (e) => {
    if (e.target.classList.contains("modal")) {
      modals.forEach(m => m.style.display = "none");
    }
  };

  // ===============================
  // FORM PENDAFTARAN
  // ===============================
  function pasangEventFormDaftar() {
    const formDaftar = document.getElementById("formDaftar");
    if (!formDaftar) return;

    // Hapus listener lama dulu agar tidak dobel
    formDaftar.onsubmit = null;

    formDaftar.onsubmit = function(e) {
      e.preventDefault();

      const nama = document.getElementById("namaDaftar").value.trim();
      const email = document.getElementById("emailDaftar").value.trim();
      const password = document.getElementById("passwordDaftar").value.trim();

      if (!nama || !email || !password) {
        alert("Semua kolom wajib diisi!");
        return;
      }

      const penggunaBaru = JSON.parse(localStorage.getItem("penggunaBaru") || "[]");
      const semuaPengguna = dataPengguna.concat(penggunaBaru);

      const userExist = semuaPengguna.find(u => u.email === email);
      if (userExist) {
        alert("Email sudah terdaftar. Silakan gunakan email lain.");
        return;
      }

      const newUser = {
        id: Date.now(),
        nama,
        email,
        password,
        role: "UPBJJ-UT",
        lokasi: "UPBJJ Daerah"
      };

      penggunaBaru.push(newUser);
      localStorage.setItem("penggunaBaru", JSON.stringify(penggunaBaru));

      alert("Pendaftaran berhasil! Silakan login dengan akun baru Anda.");
      document.getElementById("modalDaftar").style.display = "none";
      formDaftar.reset();
    };
  }

  // ===============================
  // GREETING DASHBOARD
  // ===============================
  const greeting = document.getElementById("greeting");
  if (greeting) {
    const jam = new Date().getHours();
    let ucapan = "";
    if (jam >= 5 && jam < 12) ucapan = "Selamat pagi";
    else if (jam >= 12 && jam < 17) ucapan = "Selamat siang";
    else if (jam >= 17 && jam < 20) ucapan = "Selamat sore";
    else ucapan = "Selamat malam";
    greeting.textContent = `${ucapan}, Selamat Datang di Dashboard SITTA UT`;
  }

  // ===============================
  // USER INFO DI DASHBOARD
  // ===============================
  const userInfo = document.getElementById("userInfo");
  if (userInfo) {
    const userData = JSON.parse(sessionStorage.getItem("userLogin"));
    if (userData) {
      userInfo.textContent = `Login sebagai: ${userData.nama} (${userData.role}) - ${userData.lokasi}`;
    } else {
      userInfo.textContent = "Anda belum login.";
    }
  }

  // ===============================
  // TRACKING
  // ===============================
  const btnCariDO = document.getElementById("btnCariDO");
  if (btnCariDO) {
    btnCariDO.addEventListener("click", function() {
      const nomor = document.getElementById("inputDO").value.trim();
      const hasilDiv = document.getElementById("hasilTracking");
      hasilDiv.innerHTML = "";
      const data = dataTracking[nomor];
      if (!data) {
        hasilDiv.innerHTML = "<p>Nomor DO tidak ditemukan.</p>";
        return;
      }
      let html = `
        <h3>Nama: ${data.nama}</h3>
        <p>Status: <b>${data.status}</b></p>
        <p>Ekspedisi: ${data.ekspedisi}</p>
        <p>Tanggal Kirim: ${data.tanggalKirim}</p>
        <p>Total Pembayaran: ${data.total}</p>
        <h4>Riwayat Perjalanan:</h4>
        <ul>${data.perjalanan.map(p => `<li>${p.waktu} - ${p.keterangan}</li>`).join('')}</ul>
      `;
      hasilDiv.innerHTML = html;
    });
  }

  // ===============================
// STOK BAHAN AJAR
// ===============================
const tabelStok = document.querySelector("#tabelStok tbody");
if (tabelStok) {
  // Tampilkan data awal dari data.js
  dataBahanAjar.forEach(item => {
    const row = tabelStok.insertRow();
    row.innerHTML = `
      <td>${item.kodeBarang}</td>
      <td>${item.namaBarang}</td>
      <td>${item.jenisBarang}</td>
      <td>${item.edisi}</td>
      <td>${item.stok}</td>
      <td>${item.kodeLokasi}</td>
    `;

    // Tambahkan event klik untuk menampilkan detail
    row.addEventListener("click", function() {
      document.getElementById("detailBuku").style.display = "block";
      document.getElementById("coverBuku").src = item.cover;
      document.getElementById("namaBarang").textContent = item.namaBarang;
      document.getElementById("jenisBuku").textContent = item.jenisBarang;
    });
  });

  // Form tambah data baru
  document.getElementById("formTambah").addEventListener("submit", function(e) {
    e.preventDefault();

    const kode = document.getElementById("kodeBarang").value.trim();
    const nama = document.getElementById("namaBarang").value.trim();
    const jenis = document.getElementById("jenisBarang").value.trim();
    const edisi = document.getElementById("edisi").value.trim();
    const stok = document.getElementById("stok").value.trim();
    const lokasi = document.getElementById("lokasi").value.trim();

    if (!kode || !nama || !jenis || !edisi || !stok || !lokasi) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    const row = tabelStok.insertRow();
    row.innerHTML = `
      <td>${kode}</td>
      <td>${nama}</td>
      <td>${jenis}</td>
      <td>${edisi}</td>
      <td>${stok}</td>
      <td>${lokasi}</td>
    `;


    // Tambahkan event klik juga untuk data baru
    row.addEventListener("click", function() {
      document.getElementById("detailBuku").style.display = "block";
      document.getElementById("coverBuku").src = "img/default_book.png";
      document.getElementById("namaBarang").textContent = nama;
      document.getElementById("jenisBuku").textContent = jenis;
    });

    alert("Data stok baru berhasil ditambahkan!");
    this.reset();
  });
}

// ===============================
// LOGOUT FUNCTION
// ===============================
const btnLogout = document.getElementById("btnLogout");
if (btnLogout) {
  btnLogout.addEventListener("click", function() {
    if (confirm("Apakah Anda yakin ingin logout?")) {
      sessionStorage.removeItem("userLogin");
      alert("Anda telah logout dari SITTA UT.");
      window.location.href = "index.html"; // kembali ke halaman login
    }
  });
}

});
