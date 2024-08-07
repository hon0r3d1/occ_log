<?php
// Database connection settings
$servername = "your_server_name"; // e.g., localhost
$username = "your_username"; // e.g., root
$password = "your_password"; // your MySQL password
$dbname = "your_database_name"; // your database name

// Create a connection
$conn = new mysqli("localhost", "hon0r3d1!", "239!=Kachi", "Oppenheimer");

// Check connection
if ($conn->connect_error) {
    die(json_encode(['error' => 'Connection failed: ' . $conn->connect_error]));
}

// Get the log_num from the query string
$log_num = isset($_GET['log']) ? $_GET['log'] : '';

// Prepare and execute the query
$sql = "SELECT CLOSED, log_num, N1, PROBLEM_STATEMENT, ACTIONS, COMMENTS, 
leader, assigned_to, locked_cells FROM rev1 WHERE log_num = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $log_num);
$stmt->execute();
$result = $stmt->get_result();

// Fetch the data
if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    // Return the result as JSON
    echo json_encode($row);
} else {
    // No results found
    echo json_encode(['message' => 'No log found for the specified log number.']);
}

// Close the connection
$stmt->close();
$conn->close();
?>
