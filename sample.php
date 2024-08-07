<?php
$servername = "159.65.246.34";
$username = "hon0r3d1!";
$password = "Kachi!=239";
$dbname = "Oppenheimer";


$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
} else {
    echo "Connection successful!";
}

$conn->close();
?>
