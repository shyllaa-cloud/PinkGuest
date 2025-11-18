<?php
include 'koneksi.php';
header('Content-Type: application/json');

$query = mysqli_query($koneksi, "SELECT * FROM tamu ORDER BY id DESC");
$data = [];

while ($row = mysqli_fetch_assoc($query)) {

    // kirim data dengan nama yang sesuai dengan script.js
    $data[] = [
        "id" => $row["id"],
        "nama" => $row["nama"],
        "telp" => $row["telp"],
        "asal" => $row["asal"],
        "ucapan" => $row["ucapan"],
        "foto" => $row["foto"],
        "nomor_souvenir" => $row["nomor_souvenir"],

        // penting: samakan dengan script.js → t.created_at
        "created_at" => $row["tanggal"]
    ];
}

echo json_encode(["status" => "success", "tamu" => $data]);
?>
