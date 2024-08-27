<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Your existing code below...
require 'minio-config.php';
include 'config.php';

// Create a database connection
$conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_DATABASE);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Retrieve log_num from query parameter
$logNum = isset($_GET['log_num']) ? $_GET['log_num'] : '';

if ($logNum) {
    // Prepare and execute the query
    $query = "SELECT image_name 
    FROM images 
    WHERE log_num = ? 
    ORDER BY upload_date DESC 
    LIMIT 1";    $stmt = $conn->prepare($query);
    if ($stmt === false) {
        die('Prepare failed: ' . $conn->error);
    }
    $stmt->bind_param("s", $logNum);

    if ($stmt->execute()) {
        $stmt->bind_result($objectKey);
        if ($stmt->fetch()) {
            // Stream the image from MinIO
            streamImage($minioClient, $objectKey);
        } else {
            echo "No image found for the provided log number.";
        }
    } else {
        echo "Error: " . $stmt->error;
    }

    // Close the connection
    $stmt->close();
    $conn->close();
} else {
    echo "Error: Missing log number.";
}

?>
