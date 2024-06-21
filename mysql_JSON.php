 <?php
 header('Content-Type: application/json');
$servername = "159.65.246.43";
$username = "hon0r3d1!";
$password = "Kachi!=239";
$dbname = "Oppenheimer"; // Add your database name here
// Create connection
$conn = new mysqli("localhost", "hon0r3d1!", "239!=Kachi", "Oppenheimer");
// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
  }

// Output message


$sql = "Select * FROM rev1";
$result = $conn->query($sql);
$mysql_result = [];
if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
           // Create an associative array for each row
    $row_array = [
        "CLOSED" => $row["CLOSED"],
        "log_num" => $row["log_num"],
        "N1" => $row["N1"],
        "PROBLEM STATEMENT" => $row["PROBLEM_STATEMENT"],
        "ACTIONS" => $row["ACTIONS"],
        "COMMENTS" => $row["COMMENTS"],
        "app_ID" => $row["app_ID"],

        
        
    ];

    // Add the row array to the main result array
    $mysql_result[] = $row_array;
}
// Convert MySQL query result to JSON
$formatted_json = json_encode($mysql_result, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

// Save JSON data to a file
file_put_contents('output.json', $formatted_json);

// Convert special characters to HTML entities and handle new lines

echo $formatted_json;
}
else {echo "0 results";}
mysqli_close($conn); 
?>
