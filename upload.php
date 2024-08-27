<?php
// Include the Composer autoload file
require 'vendor/autoload.php';
require 'minio-config.php'; // Include MinIO configuration
include 'config.php';  // Your existing database configuration

use Aws\S3\S3Client;
use Aws\Exception\AwsException;
// Check if the required form fields and file are set
if (isset($_FILES['image']) && isset($_POST['log_num']) && isset($_POST['user_num'])) {
    // Debug: Print file and form data
    echo "<pre>";
    echo "Form Data:<br>";
    print_r($_POST);
    echo "File Data:<br>";
    print_r($_FILES);
    echo "</pre>";

    $logNum = $_POST['log_num'];
    $userNum = $_POST['user_num'];
    $imageName = $_FILES['image']['name'];
    $fileContent = file_get_contents($_FILES['image']['tmp_name']);

    try {
        // Create Blob client (replace with actual MinIO configuration)
        $blobClient = new \Aws\S3\S3Client([
            'version' => 'latest',
            'region'  => 'us-east-1',
            'endpoint' => MINIO_ENDPOINT, // Replace with MinIO endpoint
            'credentials' => [
                'key'    => MINIO_ACCESS_KEY,
                'secret' => MINIO_SECRET_KEY,
            ],
        ]);

        // Upload the file to MinIO
        $result = $blobClient->putObject([
            'Bucket' => MINIO_BUCKET_NAME,
            'Key'    => $imageName,
            'Body'   => $fileContent,
            'ACL'    => 'public-read', // Optional: set ACL for public access
        ]);

        // Get the URL of the uploaded image
        $imageUrl = $result['ObjectURL'];

        // Create a database connection
        $conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_DATABASE);

        // Check connection
        if ($conn->connect_error) {
            die("Connection failed: " . $conn->connect_error);
        }


        $query = "SELECT image_name FROM images WHERE log_num = ?";
        $stmt = $conn->prepare($query);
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

        // Prepare and execute the upload image query 
        $query = "INSERT INTO images (log_num, username, image_name, image_url) VALUES (?, ?, ?, ?)";
        $stmt = $conn->prepare($query);
        $stmt->bind_param("ssss", $logNum, $userNum, $imageName, $imageUrl);

        if ($stmt->execute()) {
            echo "Image uploaded to MinIO and data stored successfully";
        } else {
            echo "Error: " . $stmt->error;
        }

        // Close the connection
        $stmt->close();
        $conn->close();
    } catch (Exception $e) {
        // Handle errors related to MinIO
        echo "Error: " . $e->getMessage();
    }
} else {
    // Debug output to check which fields are missing
    echo "Required fields are missing. <br>";
    echo "log_num: " . (isset($_POST['log_num']) ? $_POST['log_num'] : 'Not set') . "<br>";
    echo "user_num: " . (isset($_POST['user_num']) ? $_POST['user_num'] : 'Not set') . "<br>";
    echo "File details: " . print_r($_FILES, true) . "<br>";
}
