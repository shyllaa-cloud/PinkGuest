console.log("Script.js loaded - Version 3.0 with Image Compression");

// ========== Fungsi Navigasi Halaman ==========
function tampilkanHalaman(id) {
    document.querySelectorAll(".halaman").forEach(h => h.classList.add("tersembunyi"));
    document.getElementById(id).classList.remove("tersembunyi");
}

let rolePengguna = null;

function masukSebagai(role) {
    rolePengguna = role;
    if (role === "tamu") {
        tampilkanHalaman("tamu-form");
    } else {
        tampilkanHalaman("login-khusus");
    }
}

// ========== Fungsi Format Tanggal Indonesia ==========
function formatTanggalIndonesia(dateString) {
    const date = new Date(dateString);
    const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const namaHari = hari[date.getDay()];
    const tanggal = date.getDate();
    const namaBulan = bulan[date.getMonth()];
    const tahun = date.getFullYear();
    const jam = String(date.getHours()).padStart(2, '0');
    const menit = String(date.getMinutes()).padStart(2, '0');
    const detik = String(date.getSeconds()).padStart(2, '0');
    
    return `${namaHari}, ${tanggal} ${namaBulan} ${tahun} - ${jam}:${menit}:${detik} WIB`;
}

// ========== FUNGSI KOMPRESI FOTO ==========
function compressImage(file, maxWidth = 800, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = new Image();
            
            img.onload = function() {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                // Resize jika lebih besar dari maxWidth
                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // Convert ke base64 dengan kompresi
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                
                console.log("Ukuran asli (karakter):", e.target.result.length);
                console.log("Ukuran terkompresi (karakter):", compressedBase64.length);
                console.log("Pengurangan:", ((1 - compressedBase64.length / e.target.result.length) * 100).toFixed(2) + "%");
                
                resolve(compressedBase64);
            };
            
            img.onerror = function() {
                reject(new Error("Gagal memuat gambar"));
            };
            
            img.src = e.target.result;
        };
        
        reader.onerror = function() {
            reject(new Error("Gagal membaca file"));
        };
        
        reader.readAsDataURL(file);
    });
}

// ========== Login Admin & Pemilik ==========
document.getElementById("form-login-khusus").addEventListener("submit", async function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        document.getElementById("pesan-error").innerText = "Username dan password wajib diisi.";
        return;
    }

    try {
        const response = await fetch('login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });

        const result = await response.json();
        console.log("Response dari login.php:", result);

        if (result.status === 'success') {
            rolePengguna = result.role;
            console.log("Role pengguna:", rolePengguna);
            
            if (rolePengguna === "admin") {
                console.log("Masuk ke admin dashboard");
                tampilkanHalaman("admin-dashboard");
                muatTamuAdmin();
                muatAcaraAdmin();
            } else if (rolePengguna === "pemilik") {
                console.log("Masuk ke pemilik dashboard");
                tampilkanHalaman("pemilik-dashboard");
                muatTamuPemilik();
            }
            document.getElementById("pesan-error").innerText = "";
            document.getElementById("form-login-khusus").reset();
        } else {
            document.getElementById("pesan-error").innerText = result.message;
        }
    } catch (error) {
        console.error("Error saat login:", error);
        document.getElementById("pesan-error").innerText = "Terjadi kesalahan koneksi: " + error.message;
    }
});

// ========== Form Tamu dengan Kompresi Foto ==========
document.getElementById("form-ucapan").addEventListener("submit", async function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submit-btn");
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

    const nama = document.getElementById("nama").value;
    const telp = document.getElementById("telp").value;
    const asal = document.getElementById("asal").value;
    const ucapan = document.getElementById("ucapan").value;
    const fotoFile = document.getElementById("foto").files[0];

    if (!nama || !telp || !asal || !ucapan) {
        alert("Semua field wajib diisi!");
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim';
        return;
    }

    const nomor_souvenir = 'SV' + String(Date.now()).slice(-4);
    
    try {
        let fotoBase64 = null;
        
        if (fotoFile) {
            console.log("Memproses foto...");
            // Kompresi foto sebelum dikirim
            fotoBase64 = await compressImage(fotoFile, 800, 0.7);
        }
        
        await simpanTamu(nama, telp, asal, ucapan, fotoBase64, nomor_souvenir, submitBtn);
    } catch (error) {
        console.error("Error saat memproses foto:", error);
        alert("Gagal memproses foto: " + error.message);
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim';
    }
});

async function simpanTamu(nama, telp, asal, ucapan, foto, nomor_souvenir, submitBtn) {
    try {
        console.log("Mengirim data ke server...");
        console.log("Ukuran data foto:", foto ? foto.length : 0, "karakter");
        
        const dataToSend = {
            nama,
            telp,
            asal,
            ucapan,
            foto,
            nomor_souvenir
        };
        
        const response = await fetch('simpan_tamu.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend)
        });

        console.log("Response status:", response.status);
        console.log("Response headers:", response.headers.get("content-type"));

        // Cek apakah response OK
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Cek content-type
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            const text = await response.text();
            console.error("Response bukan JSON:", text);
            throw new Error("Server tidak mengirim JSON yang valid. Cek konsol untuk detail.");
        }

        const result = await response.json();
        console.log("Response dari server:", result);

        if (result.status === 'success') {
            document.getElementById("souvenir-info").classList.remove("tersembunyi");
            document.getElementById("nomor-souvenir").innerText = nomor_souvenir;
            
            document.getElementById("form-ucapan").reset();
            hidePhotoPreview();
            
            submitBtn.classList.remove("loading");
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Berhasil!';
            
            setTimeout(() => {
                tampilkanHalaman("penutup");
            }, 3000);
        } else {
            throw new Error(result.message || "Gagal menyimpan data");
        }
    } catch (error) {
        console.error("Error lengkap:", error);
        alert("Terjadi kesalahan: " + error.message);
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim';
    }
}

// ========== Photo Preview Functions ==========
document.getElementById("foto").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
        // Validasi ukuran file (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert("Ukuran foto terlalu besar! Maksimal 5MB");
            this.value = "";
            return;
        }
        
        // Validasi tipe file
        if (!file.type.match('image.*')) {
            alert("File harus berupa gambar!");
            this.value = "";
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("preview-img").src = e.target.result;
            document.getElementById("photo-preview").style.display = "block";
        };
        reader.readAsDataURL(file);
    }
});

function removePhoto() {
    document.getElementById("foto").value = "";
    hidePhotoPreview();
}

function hidePhotoPreview() {
    document.getElementById("photo-preview").style.display = "none";
    document.getElementById("preview-img").src = "";
}

// ========== Muat Daftar Tamu untuk Pemilik ==========
async function muatTamuPemilik() {
    try {
        const response = await fetch('get_tamu.php');
        const result = await response.json();

        const ul = document.getElementById("daftar-tamu");
        ul.innerHTML = "";
        
        if (result.status !== 'success' || result.tamu.length === 0) {
            ul.innerHTML = "<li style='text-align: center; color: rgba(45,55,72,0.7);'>Belum ada tamu yang mendaftar</li>";
            return;
        }

        result.tamu.forEach(t => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="tamu-item">
                    <div class="tamu-info">
                        <strong>${t.nama}</strong> (${t.asal})
                        <br><em>${t.ucapan}</em>
                        ${t.nomor_souvenir ? `<br><small style="color: #e91e63;">🎁 Souvenir: ${t.nomor_souvenir}</small>` : ''}
                        <br><small style="color: #718096;">🕐 ${formatTanggalIndonesia(t.created_at)}</small>
                    </div>
                    ${t.foto ? `<div class="tamu-foto"><img src="${t.foto}" alt="Foto ${t.nama}" style="max-width: 60px; max-height: 60px; border-radius: 8px; cursor: pointer;" onclick="tampilkanFotoBesar('${t.foto}', '${escapeHtml(t.nama)}')"></div>` : ''}
                </div>
            `;
            ul.appendChild(li);
        });
    } catch (error) {
        alert("Gagal memuat data tamu: " + error.message);
    }
}

// ========== Muat Daftar Tamu untuk Admin ==========
async function muatTamuAdmin() {
    console.log("Memuat daftar tamu untuk admin...");
    try {
        const response = await fetch('get_tamu.php');
        const result = await response.json();

        const ul = document.getElementById("daftar-tamu-admin");
        ul.innerHTML = "";
        
        if (result.status !== 'success' || result.tamu.length === 0) {
            ul.innerHTML = "<li style='text-align: center; color: rgba(45,55,72,0.7);'>Belum ada tamu yang mendaftar</li>";
            return;
        }

        result.tamu.forEach(t => {
            const li = document.createElement("li");
            li.innerHTML = `
                <div class="tamu-item">
                    <div class="tamu-info">
                        <strong>${t.nama}</strong> 
                        <br>📞 ${t.telp} | 📍 ${t.asal}
                        <br><em>${t.ucapan}</em>
                        ${t.nomor_souvenir ? `<br><small style="color:#e91e63;">🎁 Souvenir: ${t.nomor_souvenir}</small>` : ''}
                        <br><small style="color: #718096;">🕐 ${formatTanggalIndonesia(t.created_at)}</small>

                        <div class="tamu-aksi">
                            <button onclick="editTamu(${t.id}, '${escapeHtml(t.nama)}', '${escapeHtml(t.telp)}', '${escapeHtml(t.asal)}', '${escapeHtml(t.ucapan)}')" class="admin-btn">✏ Edit</button>
                            <button onclick="hapusTamu(${t.id})" class="admin-btn danger">🗑 Hapus</button>
                        </div>
                    </div>

                    ${t.foto ? `<div class="tamu-foto"><img src="${t.foto}" style="max-width:60px; max-height:60px; border-radius:8px; cursor: pointer;" onclick="tampilkanFotoBesar('${t.foto}', '${escapeHtml(t.nama)}')"></div>` : ''}
                </div>
            `;

            ul.appendChild(li);
        });
        console.log("Daftar tamu admin berhasil dimuat");
    } catch (error) {
        console.error("Error memuat tamu admin:", error);
        alert("Gagal memuat data tamu: " + error.message);
    }
}

// ========== Fungsi Helper untuk Escape HTML ==========
function escapeHtml(text) {
    if (!text) return '';
    return text.replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ========== Fungsi Helper untuk Decode HTML ==========
function decodeHtml(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

// ========== Fungsi Tampilkan Foto Besar ==========
function tampilkanFotoBesar(fotoUrl, nama) {
    const modal = document.createElement('div');
    modal.className = 'foto-modal';
    modal.innerHTML = `
        <div class="foto-modal-content">
            <span class="foto-modal-close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <img src="${fotoUrl}" alt="Foto ${nama}">
            <p style="margin-top: 15px; color: white; font-weight: 600; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">${nama}</p>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ========== Ambil Data Acara untuk Admin ==========
async function muatAcaraAdmin() {
    try {
        const response = await fetch('get_acara.php');
        const result = await response.json();

        if (result.status === 'success') {
            document.getElementById("edit-judul").value = result.acara.judul || '';
            document.getElementById("edit-tanggal").value = result.acara.tanggal || '';
            document.getElementById("edit-tempat").value = result.acara.tempat || '';
            document.getElementById("edit-deskripsi").value = result.acara.deskripsi || '';
        }
    } catch (error) {
        console.error("Gagal memuat data acara:", error);
    }
}

// ========== Simpan Perubahan Acara ==========
async function simpanPerubahanAcara() {
    const judul = document.getElementById("edit-judul").value;
    const tanggal = document.getElementById("edit-tanggal").value;
    const tempat = document.getElementById("edit-tempat").value;
    const deskripsi = document.getElementById("edit-deskripsi").value;

    if (!judul || !tanggal || !tempat) {
        alert("Judul, tanggal, dan tempat wajib diisi!");
        return;
    }

    try {
        const response = await fetch('simpan_acara.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ judul, tanggal, tempat, deskripsi })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (result.status === 'success') {
            alert("Data acara berhasil diperbarui!");
            if (rolePengguna === 'admin') {
                await muatAcaraAdmin();
            } else if (rolePengguna === 'pemilik') {
                await muatTamuPemilik();
            }
        } else {
            throw new Error(result.message || 'Gagal memperbarui data');
        }
    } catch (error) {
        console.error('Error:', error);
        alert("Terjadi kesalahan: " + error.message);
    }
}

// ========== FUNGSI EDIT TAMU ==========
async function editTamu(id, namaLama, telpLama, asalLama, ucapanLama) {
    console.log("Edit tamu dipanggil dengan ID:", id);
    
    namaLama = decodeHtml(namaLama);
    telpLama = decodeHtml(telpLama);
    asalLama = decodeHtml(asalLama);
    ucapanLama = decodeHtml(ucapanLama);

    const nama = prompt("Nama baru:", namaLama);
    if (nama === null) return;
    
    const telp = prompt("Nomor telepon baru:", telpLama);
    if (telp === null) return;
    
    const asal = prompt("Asal baru:", asalLama);
    if (asal === null) return;
    
    const ucapan = prompt("Ucapan baru:", ucapanLama);
    if (ucapan === null) return;

    if (!nama.trim() || !telp.trim() || !asal.trim() || !ucapan.trim()) {
        alert("Semua field wajib diisi!");
        return;
    }

    try {
        const response = await fetch("update_tamu.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                id, 
                nama: nama.trim(), 
                telp: telp.trim(), 
                asal: asal.trim(), 
                ucapan: ucapan.trim() 
            })
        });

        const result = await response.json();

        if (result.status === "success") {
            alert("✅ Data tamu berhasil diperbarui!");
            muatTamuAdmin();
        } else {
            alert("❌ Gagal mengupdate: " + result.message);
        }
    } catch (error) {
        alert("❌ Terjadi kesalahan: " + error.message);
    }
}

// ========== FUNGSI HAPUS TAMU ==========
async function hapusTamu(id) {
    console.log("Hapus tamu dipanggil dengan ID:", id);
    
    if (!confirm("⚠️ Yakin ingin menghapus data tamu ini?\nData yang dihapus tidak dapat dikembalikan!")) {
        return;
    }

    try {
        const response = await fetch('delete_tamu.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
        });

        const result = await response.json();

        if (result.status === "success") {
            alert("✅ Data tamu berhasil dihapus!");
            muatTamuAdmin();
        } else {
            alert("❌ Gagal menghapus: " + result.message);
        }
    } catch (error) {
        alert("❌ Terjadi kesalahan: " + error.message);
    }
}