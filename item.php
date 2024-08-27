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

// Prepare and execute the query, add or decrease columns in the future based off of this
$sql = "SELECT 
            LOG_NUM, 
            REQUESTOR, 
            WORK_GROUP, 
            EXT_PHONE, 
            DATE_TIME, 
            EOM, 
            ECC_LEAD, 
            N1, 
            PROCEDURE_, 
            STEP, 
            FLOC_SYSTEM, 
            STOPPAGE_OF_WORK, 
            CRITICAL_PATH, 
            DISCOVERY, 
            FIELD_SUPPORT, 
            TAGS_REQUIRED, 
            TAG_AGENT, 
            NOTIF_GENERATED, 
            NOTIF_NUM, 
            PICTURES_TAKEN, 
            EXT, 
            APPLICABLE_BOARDS, 
            REQUESTED_DELIVERABLE, 
            NEED_BY, 
            assigned_to, 
            COMMENTS, 
            CLOSED, 
            log_num, 
            ACTIONS, 
            locked_cells 
        FROM 
            rev1 
        WHERE 
            log_num = ?";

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
