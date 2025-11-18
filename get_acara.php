<?php
include 'koneksi.php';
header('Content-Type: application/json');

$query = mysqli_query($koneksi, "SELECT * FROM acara ORDER BY id DESC LIMIT 1");

if (mysqli_num_rows($query) > 0) {
    $acara = mysqli_fetch_assoc($query);
    echo json_encode(["status" => "success", "acara" => $acara]);
} else {
    echo json_encode(["status" => "error", "message" => "Data acara tidak ditemukan"]);
}
?>