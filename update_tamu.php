<?php
include 'koneksi.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

$id     = $data["id"];
$nama   = $data["nama"];
$telp   = $data["telp"];
$asal   = $data["asal"];
$ucapan = $data["ucapan"];

$query = mysqli_query($koneksi,
    "UPDATE tamu SET 
        nama='$nama', 
        telp='$telp', 
        asal='$asal', 
        ucapan='$ucapan'
    WHERE id='$id'"
);

if ($query) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => mysqli_error($koneksi)]);
}
?>
