<?php
header('Content-Type: application/json');

// Database connection parameters
$servername = "localhost";
$username = "hon0r3d1!";
$password = "Kachi!=239";
$dbname = "Oppenheimer";

// Create connection
$conn = new mysqli("localhost", "hon0r3d1!", "239!=Kachi", "Oppenheimer");

// Check connection
if (!$conn) {
    die("Connection failed: " . $conn->connect_error);
}

// SQL query to select all rows from the changes_log table
$sql = "SELECT * FROM changes_log";

$result = $conn->query($sql);

if ($result === false) {
    die("Error executing query: " . $conn->error);
}

// Initialize an empty array to store results
$mysql_result = [];
if ($result->num_rows > 0) {
    // Fetch rows and push them into the $mysql_result array
    while ($row = $result->fetch_assoc()) {
        $row_array = [
            "edit_ID" => $row["edit_ID"],
            "new_timestamp" => $row["new_timestamp"],
            "new_date" => $row["new_date"],
            "log_NUM" => $row["log_NUM"],
            "field_ID" => $row["field_ID"],
            "user" => $row["user"],
            "initial" => $row["initial"],
            "change_text" => $row["change_text"],
            "old_text" => $row["old_text"],
        ];
        $mysql_result[] = $row_array;
    }
    
    // Convert MySQL query result to JSON
    $formatted_json = json_encode($mysql_result, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

    // Save JSON data to a file
    file_put_contents('changes_log.json', $formatted_json);

    // Output JSON
    echo $formatted_json;
} else {
    echo json_encode(["message" => "0 results"]);
}

// Free result set
$result->free();

// Close connection
$conn->close();
?>
