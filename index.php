<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buku Tamu Digital - Pink</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div id="cover" class="halaman">
        <div class="welcome-container">
            <div class="icon-container">
                <i class="fas fa-book-open"></i>
            </div>
            <h1>Selamat Datang di PinkGuest!</h1>
            <p class="welcome-subtitle">Tinggalkan jejak dan kenangan indah bersama kami</p>
            <button onclick="tampilkanHalaman('login-utama')">
                <i class="fas fa-arrow-right"></i> Mulai
            </button>
        </div>
    </div>

    <div id="login-utama" class="halaman tersembunyi">
        <h2><i class="fas fa-users"></i> Pilih Peran Anda</h2>
        <div class="role-buttons">
            <button onclick="tampilkanHalaman('login-khusus')" class="role-btn">
                <i class="fas fa-user-shield"></i>
                <span>Admin & Pemilik Acara</span>
            </button>
            <button onclick="masukSebagai('tamu')" class="role-btn">
                <i class="fas fa-user"></i>
                <span>Tamu</span>
            </button>
        </div>
    </div>

    <div id="login-khusus" class="halaman tersembunyi">
        <h2><i class="fas fa-sign-in-alt"></i> Masuk sebagai Admin atau Pemilik Acara</h2>
        <form id="form-login-khusus">
            <div class="input-group">
                <label for="username"><i class="fas fa-user"></i> Username:</label>
                <input type="text" id="username" placeholder="Masukkan username Anda" required>
            </div>
            <div class="input-group">
                <label for="password"><i class="fas fa-lock"></i> Password:</label>
                <input type="password" id="password" placeholder="Masukkan password Anda" required>
            </div>
            <button type="submit">
                <i class="fas fa-sign-in-alt"></i> Login
            </button>
        </form>
        <p id="pesan-error" class="error-message"></p>
        <button onclick="tampilkanHalaman('login-utama')" class="back-btn">
            <i class="fas fa-arrow-left"></i> Kembali
        </button>
    </div>

    <div id="admin-dashboard" class="halaman tersembunyi">
        <h2><i class="fas fa-user-cog"></i> Dashboard Admin</h2>
        
        <div class="admin-section">
            <h3><i class="fas fa-calendar-alt"></i> Kelola Informasi Acara</h3>
            <form id="form-edit-acara">
                <div class="input-group">
                    <label for="edit-judul"><i class="fas fa-heading"></i> Judul Acara:</label>
                    <input type="text" id="edit-judul" placeholder="Masukkan judul acara">
                </div>
                
                <div class="input-group">
                    <label for="edit-tanggal"><i class="fas fa-calendar"></i> Tanggal:</label>
                    <input type="date" id="edit-tanggal">
                </div>
                
                <div class="input-group">
                    <label for="edit-tempat"><i class="fas fa-map-marker-alt"></i> Tempat:</label>
                    <input type="text" id="edit-tempat" placeholder="Masukkan lokasi acara">
                </div>
                
                <div class="input-group">
                    <label for="edit-deskripsi"><i class="fas fa-align-left"></i> Deskripsi:</label>
                    <textarea id="edit-deskripsi" placeholder="Masukkan deskripsi acara"></textarea>
                </div>
                
                <button type="button" onclick="simpanPerubahanAcara()">
                    <i class="fas fa-save"></i> Simpan Perubahan
                </button>
            </form>
        </div>

        <div class="admin-section">
            <h3><i class="fas fa-users"></i> Daftar Tamu</h3>
            <p style="color: #718096; margin-bottom: 15px;">
                <i class="fas fa-info-circle"></i> Klik tombol <strong>Edit</strong> atau <strong>Hapus</strong> pada setiap data tamu untuk mengelola data
            </p>
            <ul id="daftar-tamu-admin">
                <li style='text-align: center; color: rgba(45,55,72,0.7);'>Memuat data...</li>
            </ul>
        </div>
        
        <button onclick="tampilkanHalaman('login-khusus')" class="back-btn">
            <i class="fas fa-sign-out-alt"></i> Keluar
        </button>
    </div>

    <div id="pemilik-dashboard" class="halaman tersembunyi">
        <h2><i class="fas fa-eye"></i> Dashboard Pemilik Acara</h2>
        <p class="dashboard-subtitle">Lihat siapa saja yang datang dan baca ucapan dari tamu</p>
        <ul id="daftar-tamu">
            <li style='text-align: center; color: rgba(45,55,72,0.7);'>Memuat data...</li>
        </ul>
        <button onclick="tampilkanHalaman('login-khusus')" class="back-btn">
            <i class="fas fa-sign-out-alt"></i> Keluar
        </button>
    </div>

    <div id="tamu-form" class="halaman tersembunyi">
        <h2><i class="fas fa-user-edit"></i> Formulir Tamu</h2>
        <form id="form-ucapan">
            <div class="input-group">
                <label for="nama"><i class="fas fa-user"></i> Nama:</label>
                <input type="text" id="nama" placeholder="Masukkan nama lengkap Anda" required>
            </div>
            
            <div class="input-group">
                <label for="telp"><i class="fas fa-phone"></i> No. Telp:</label>
                <input type="text" id="telp" placeholder="Masukkan nomor telepon Anda" required>
            </div>
            
            <div class="input-group">
                <label for="asal"><i class="fas fa-map-marker-alt"></i> Asal Daerah:</label>
                <input type="text" id="asal" placeholder="Masukkan asal daerah Anda" required>
            </div>
            
            <div class="input-group">
                <label for="ucapan"><i class="fas fa-comment"></i> Ucapan:</label>
                <textarea id="ucapan" placeholder="Tuliskan ucapan atau kesan Anda..." required></textarea>
            </div>
            
            <div class="input-group">
                <label for="foto"><i class="fas fa-camera"></i> Foto (Opsional):</label>
                <input type="file" id="foto" accept="image/*" capture="environment">
                <div class="photo-preview" id="photo-preview" style="display: none;">
                    <img id="preview-img" src="" alt="Preview">
                    <button type="button" onclick="removePhoto()" class="remove-photo-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            
            <button type="submit" id="submit-btn">
                <i class="fas fa-paper-plane"></i> Kirim
            </button>
        </form>
        <div id="souvenir-info" class="tersembunyi">
            <h3><i class="fas fa-gift"></i> Terima Kasih!</h3>
            <p>Nomor Souvenir Anda: <span id="nomor-souvenir"></span></p>
        </div>
    </div>
    
    <div id="penutup" class="halaman tersembunyi">
        <div class="thank-you-container">
            <div class="icon-container">
                <i class="fas fa-heart"></i>
            </div>
            <h2>Terima Kasih Atas Kehadiran Anda!</h2>
            <p class="thank-you-message">Sampai jumpa di lain kesempatan. Semoga hari Anda menyenangkan!</p>
            <div class="floating-hearts">
                <i class="fas fa-heart"></i>
                <i class="fas fa-heart"></i>
                <i class="fas fa-heart"></i>
            </div>
        </div>
    </div>

    <style>
        /* Modal Foto */
        .foto-modal {
            position: fixed;
            z-index: 9999;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            animation: fadeIn 0.3s ease;
        }

        .foto-modal-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            animation: zoomIn 0.3s ease;
        }

        .foto-modal-content img {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 10px;
            box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
        }

        .foto-modal-close {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .foto-modal-close:hover {
            color: #e91e63;
            transform: rotate(90deg);
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes zoomIn {
            from { transform: scale(0.5); }
            to { transform: scale(1); }
        }

        .admin-section {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.5);
            padding: 30px;
            border-radius: 20px;
            margin: 20px auto;
            max-width: 800px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }

        .dashboard-subtitle {
            color: #718096;
            font-size: 1.1rem;
            margin-bottom: 20px;
        }
    </style>

    <script src="script.js?v=2.0"></script>
</body>
</html> 