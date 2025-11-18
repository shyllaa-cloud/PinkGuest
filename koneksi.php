<?php
error_reporting(0);
ini_set('display_errors', 0);

$host = "localhost";
$user = "root";
$pass = "";
$db   = "buku_tamu_digital";

$koneksi = mysqli_connect($host, $user, $pass, $db);
if (!$koneksi) {
    die(json_encode(["status" => "error", "message" => "Koneksi gagal: " . mysqli_connect_error()]));
}

// Tambahkan ini untuk support data besar
mysqli_set_charset($koneksi, "utf8mb4");
?>