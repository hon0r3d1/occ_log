<?php
echo "<h2>SQL Statement Request = Select * FROM rev1:</h2>";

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
echo "Connected successfully <br>";

echo "<h3>SQL Statement Response: </h3>";
$sql = "Select * FROM rev1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // output data of each row
    while($row = $result->fetch_assoc()) {
      echo "CLOSED " . $row["CLOSED"]. "<br> LOG# " . $row["log_num"]. "<br> N1 " . $row["N1"]. "<br> PROBLEM_STATEMENT " . $row["PROBLEM_STATEMENT"]. "<br> ACTIONS " . $row["ACTIONS"]. "<br> COMMENTS " . $row["COMMENTS"]."<br>";
      echo "<br>";
}
} else {
  echo "0 results";
}
mysqli_close($conn); 
?>
