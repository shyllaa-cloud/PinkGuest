<?php
error_reporting(0);
ini_set('display_errors', 0);

include 'koneksi.php';
header('Content-Type: application/json');

// Ambil data dari JSON
$data = json_decode(file_get_contents("php://input"), true);

$judul = $data['judul'] ?? '';
$tanggal = $data['tanggal'] ?? '';
$tempat = $data['tempat'] ?? '';
$deskripsi = $data['deskripsi'] ?? '';

if (!$judul || !$tanggal || !$tempat) {
    echo json_encode(["status" => "error", "message" => "Data acara tidak lengkap"]);
    exit;
}

// Escape string untuk keamanan
$judul = mysqli_real_escape_string($koneksi, $judul);
$tanggal = mysqli_real_escape_string($koneksi, $tanggal);
$tempat = mysqli_real_escape_string($koneksi, $tempat);
$deskripsi = mysqli_real_escape_string($koneksi, $deskripsi);

$query = mysqli_query($koneksi, "UPDATE acara SET judul='$judul', tanggal='$tanggal', tempat='$tempat', deskripsi='$deskripsi' WHERE id=1");

if ($query) {
    echo json_encode(["status" => "success", "message" => "Acara diperbarui"]);
} else {
    echo json_encode(["status" => "error", "message" => mysqli_error($koneksi)]);
}
?>