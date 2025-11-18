<?php
include 'koneksi.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);
$username = $data['username'] ?? '';
$password = $data['password'] ?? '';

if ($username == "" || $password == "") {
    echo json_encode(["status" => "error", "message" => "Harap isi username dan password"]);
    exit;
}

$query = mysqli_query($koneksi, "SELECT * FROM users WHERE username='$username' AND password='$password'");
$user = mysqli_fetch_assoc($query);

if ($user) {
    echo json_encode(["status" => "success", "role" => $user['role']]);
} else {
    echo json_encode(["status" => "error", "message" => "Username atau password salah"]);
}
?>
