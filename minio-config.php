<?php
// MinIO Configuration File
require 'vendor/autoload.php'; // Include the AWS SDK for PHP
// MinIO Server details
define('MINIO_ENDPOINT', 'http://159.65.246.34:9000'); 
define('MINIO_ACCESS_KEY', 'xyla'); // Replace with yours
define('MINIO_SECRET_KEY', 'tt&c5&IZ@JZAj$L6'); // Replace with yours

// MinIO bucket name (optional, specify if you want a default bucket)
define('MINIO_BUCKET_NAME', 'mybucket'); // Replace with your bucket name

// MinIO client configuration
$minioClient = new \Aws\S3\S3Client([
    'version' => 'latest',
    'region'  => 'us-east-1', // MinIO does not require a specific region, but AWS SDK needs it
    'endpoint' => MINIO_ENDPOINT,
    'credentials' => [
        'key'    => MINIO_ACCESS_KEY,
        'secret' => MINIO_SECRET_KEY,
    ],
    'use_path_style_endpoint' => true, // Required for MinIO
]);

// Example function to get bucket list
function listBuckets($client) {
    try {
        $result = $client->listBuckets();
        return $result->get('Buckets');
    } catch (Aws\Exception\AwsException $e) {
        echo "Error: " . $e->getMessage();
        return null;
    }
}

// Example function to upload a file
function uploadFile($client, $source) {
    try {
        $result = $client->putObject([
            'Bucket' => MINIO_BUCKET_NAME,
            'Key'    => MINIO_ACCESS_KEY,
            'SourceFile' => $source,
        ]);
        return $result->get('ObjectURL');
    } catch (Aws\Exception\AwsException $e) {
        echo "Error: " . $e->getMessage();
        return null;
    }
}

// Function to download a file from MinIO
function downloadFile($client, $saveAs) {
    try {
        // Get the object from MinIO
        $result = $client->getObject([
            'Bucket' => MINIO_BUCKET_NAME,
            'Key'    => MINIO_ACCESS_KEY,
            'SaveAs' => $saveAs, // Local file path where the image will be saved
        ]);
        
        echo "File downloaded successfully to " . $saveAs;
    } catch (Aws\Exception\AwsException $e) {
        echo "Error: " . $e->getMessage();
    }
}

// Function to stream an image from MinIO
function streamImage($client, $objectKey) {
    try {
        // Get the object from MinIO
        $result = $client->getObject([
            'Bucket' => MINIO_BUCKET_NAME,
            'Key'    => $objectKey,
        ]);

        // Set headers for image output
        header('Content-Type: ' . $result['ContentType']);
        header('Content-Length: ' . $result['ContentLength']);
        header('Content-Disposition: inline; filename="' . basename(MINIO_ACCESS_KEY) . '"');

        // Output the image
        echo $result['Body'];
    } catch (Aws\Exception\AwsException $e) {
        echo "Error: " . $e->getMessage();
    }
}
?>
