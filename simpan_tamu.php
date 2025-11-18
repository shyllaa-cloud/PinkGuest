<?php
// Matikan semua output error agar tidak mengganggu JSON
error_reporting(0);
ini_set('display_errors', 0);

// Bersihkan output buffer
if (ob_get_level()) {
    ob_end_clean();
}

include 'koneksi.php';
header('Content-Type: application/json');

// Set limit lebih besar untuk foto
ini_set('memory_limit', '512M');
ini_set('post_max_size', '100M');
ini_set('upload_max_filesize', '100M');
ini_set('max_execution_time', '300');

try {
    // Ambil raw input
    $rawInput = file_get_contents("php://input");
    
    // Cek apakah ada input
    if (empty($rawInput)) {
        throw new Exception("Tidak ada data yang diterima");
    }
    
    // Decode JSON
    $data = json_decode($rawInput, true);
    
    // Cek apakah decode berhasil
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception("JSON tidak valid: " . json_last_error_msg());
    }
    
    $nama = $data['nama'] ?? '';
    $telp = $data['telp'] ?? '';
    $asal = $data['asal'] ?? '';
    $ucapan = $data['ucapan'] ?? '';
    $foto = $data['foto'] ?? null;
    $nomor_souvenir = $data['nomor_souvenir'] ?? '';
    
    // Validasi field wajib
    if (!$nama || !$telp || !$asal || !$ucapan) {
        throw new Exception("Semua field wajib diisi");
    }
    
    // Escape string untuk keamanan
    $nama = mysqli_real_escape_string($koneksi, $nama);
    $telp = mysqli_real_escape_string($koneksi, $telp);
    $asal = mysqli_real_escape_string($koneksi, $asal);
    $ucapan = mysqli_real_escape_string($koneksi, $ucapan);
    $nomor_souvenir = mysqli_real_escape_string($koneksi, $nomor_souvenir);
    
    // Cek apakah ada foto
    if ($foto && strlen($foto) > 100) {
        // Validasi bahwa ini adalah base64 image yang valid
        if (!preg_match('/^data:image\/(jpeg|jpg|png|gif);base64,/', $foto)) {
            throw new Exception("Format foto tidak valid");
        }
        
        $foto = mysqli_real_escape_string($koneksi, $foto);
        $query = "INSERT INTO tamu (nama, telp, asal, ucapan, foto, nomor_souvenir) 
                  VALUES ('$nama', '$telp', '$asal', '$ucapan', '$foto', '$nomor_souvenir')";
    } else {
        $query = "INSERT INTO tamu (nama, telp, asal, ucapan, nomor_souvenir) 
                  VALUES ('$nama', '$telp', '$asal', '$ucapan', '$nomor_souvenir')";
    }
    
    // Eksekusi query
    $result = mysqli_query($koneksi, $query);
    
    if (!$result) {
        throw new Exception("Gagal menyimpan data: " . mysqli_error($koneksi));
    }
    
    // Kirim response sukses
    echo json_encode([
        "status" => "success", 
        "message" => "Data berhasil disimpan",
        "id" => mysqli_insert_id($koneksi)
    ]);
    
} catch (Exception $e) {
    // Kirim response error
    echo json_encode([
        "status" => "error", 
        "message" => $e->getMessage()
    ]);
}
?>