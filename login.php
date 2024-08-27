<?php
// Include the configuration file
include 'config.php';
session_start();

$conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_DATABASE);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Output message
$sql = "SELECT * FROM accounts";
$result = $conn->query($sql);
$mysql_result = [];

if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
        // Create an associative array for each row
        $row_array = [
            "username" => $row["username"],
            "password" => $row["password"],
            "type" => $row["type"],
        ];
        
        // Add the row array to the main result array
        $mysql_result[] = $row_array;
    }
} else {
    echo "0 results";
}

$conn->close();

// Check login
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];
    
    // Loop through the array to check credentials
    $logged_in = false;
    foreach ($mysql_result as $user) {
        if ($user['username'] === $username && $user['password'] === $password) {
            $_SESSION['loggedin'] = true;
            $logged_in = true;
            $user_data = [
                "username" => $user['username'],
                "password" => $user['password'],
                "type" => $user['type'],
                "status" => true // Add the true variable
            ];
            $formatted_json = json_encode($user_data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

            break;
        }
    }
    
    if ($logged_in) {
        echo $formatted_json;
    } else {
        echo json_encode(["status" => false]);
    }
}
?>
