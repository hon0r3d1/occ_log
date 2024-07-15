<?php
header("Content-Type: application/json");
$servername = "localhost";
$username = "your_username";
$password = "your_password";
$dbname = "your_database";

// Create a connection to the MySQL database
$conn = new mysqli($servername, $username, $password, $dbname);
// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

// Output message

//////////////////////////// 1. Add the cell as locked to MySQL ////////////////////////////
$sql = "Select * FROM rev1";
$result = $conn->query($sql);
// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the raw POST data
    $rawData = file_get_contents("php://input");

    // Decode the JSON data
    $data = json_decode($rawData, true);

    // Check if JSON decoding was successful
    if (json_last_error() === JSON_ERROR_NONE) {
        // Access the values from the decoded data
        $cell = $data['cell'] ?? null;
        $user = $data['user'] ?? null;
        $type = $data['type'] ?? null;

        // Process the data (for example, you can save it to the database)
        // For demonstration, we'll just create a response array
        $response = [
            'status' => 'success',
            'message' => 'Data received successfully',
            'receivedData' => [
                'cell' => $cell,
                'user' => $user,
                'type' => $type
            ]
        ];
        $log = $response['receivedData']['cell'][0];
        $user = $response['receivedData']['user'];
        //echo " response = " . $response['receivedData'] . "\n";
        //echo " log = " . $log . "\n";
        //echo " user = " . $user . "\n";
        $sql = "SELECT locked_cells from rev1 WHERE `log_num` = ?";
        //echo " sql = " . $sql . "\n";
        $stmt = $conn->prepare($sql);
        $bind = $stmt->bind_param("s", $log);
        if ($bind === false) {
            die("Error binding parameters: " . htmlspecialchars($stmt->error));
        }
        // Execute the query
        if (!$stmt->execute()) {
            die("Error executing statement: " . htmlspecialchars($stmt->error));
        }
        ////echo "Test 1 \n";

        // Bind the result variable
        $stmt->bind_result($locked_cells_json);
        ////echo "Test 2 \n";

        // Fetch the result
        if ($stmt->fetch()) {
            //echo "\nlocked cells = " . $locked_cells_json . "\n";
            // Decode the JSON result to an array if necessary
            $locked_cells = json_decode($locked_cells_json, true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                
                $locked_cells = [true];
            }

            // Ensure $locked_cells is an array
            if (!is_array($locked_cells)) {
                $locked_cells = [];
            }
        } else {
            //echo "\nNo results found\n";
        }

        $stmt->close();





        $sql = "UPDATE rev1 SET `locked_cells` = ? WHERE `log_num` = ?";
        //$sql1 = "UPDATE changes_log SET `timestamp` =?, `date` = ?, `log_NUM` = ?, `field_ID` = ?, `user` = ?, `initial` = ?,
        //         `change_text` = ? , `old_text` = ?";

        ////echo "- SQL Statement:\n    " . $sql . "\n";
        // Prepare the SQL statement
        $stmt = $conn->prepare($sql);
        //echo "test\n";
        //if ($stmt1 === false) {
        //    die("Error preparing statement: " . htmlspecialchars($conn->error));
        //}

        if (!empty($locked_cells)) {
            // Check if the entry is already part of the array
            if (!in_array($response['receivedData']['cell'][1], $locked_cells)) {
                // Append an entry to the array
                $old_text = json_encode($locked_cells);
                array_push($locked_cells, $response['receivedData']['cell'][1]);
                $new_locked_cells_json = json_encode($locked_cells);
                // Optional: echo for debugging
                echo "Updated locked cells: " . json_encode($locked_cells) . "\n";
                echo "New locked cells JSON: " . $new_locked_cells_json . "\n";
            } else {
                // Optional: echo for debugging
                 echo "Entry already exists in locked cells array\n";
            }
        }
        
         else {
            ////echo "no other locked cells found \n";
            $old_text = "";
            $locked_cells = $response['receivedData']['cell'][1];
            //echo "New locked cells JSON: " . $locked_cells . "\n";
        }

        
        $change_text = json_encode($locked_cells);
        ////echo "old text = " . $old_text . " , change_text = " . $change_text . "\n";
        //echo "- Conn Prepared\n";
        // Bind parameters to statement
        $bind = $stmt->bind_param("ss", $new_locked_cells_json, $log);

        if ($bind === false) {
            die("Error binding parameters: " . htmlspecialchars($stmt->error) . "\n");
        }
        //echo "Binded Successfully\n";
        if ($stmt->execute()) {

            // Check if any rows were affected
            if ($stmt->affected_rows === 0) {
                //echo "No rows were updated. Please check your WHERE clause and the values of the parameters.\n";
            } else {
                //echo "Statement executed successfully! " . $stmt->affected_rows . " row(s) updated.\n";
            }
        } else {

            //echo "Error updating record: " . $conn->error . "\n";
        }
    }

    $stmt->close();











    //////////////////////////// 2. Add the action to the change log ////////////////////////////
    /*-------------------------------FIRST SQL STATEMENT-------------------------------*/
    $sql = "SELECT edit_ID FROM changes_log ORDER BY edit_ID DESC LIMIT 1";
    ////echo "- SQL Statement:\n    " . $sql . "\n";

    // Prepare the SQL statement
    $stmt = $conn->prepare($sql);
    if ($stmt === false) {
        die("Error preparing statement: " . htmlspecialchars($conn->error));
    }

    //echo "test0\n";

    // Execute the statement
    $stmt->execute();
    if ($stmt->error) {
        die("Error executing query: " . htmlspecialchars($stmt->error));
    }

    // Bind the result
    $stmt->bind_result($last_edit_ID);

    // Fetch the result
    $stmt->fetch();

    ////echo "\nedit ID = " . $last_edit_ID . "\n";

    $stmt->close();


    /*-------------------------------SECOND SQL STATEMENT-------------------------------*/

    date_default_timezone_set('America/New_York');


    $currentDateTime = new DateTime();
    $currentDateTime->setTimezone(new DateTimeZone('America/New_York'));
    $new_timestamp = $currentDateTime->format('Y-m-d H:i:s');
    $edit_ID = $last_edit_ID + 1;

    $date = new DateTime();
    $date->setTimezone(new DateTimeZone('America/New_York'));
    $new_date = $date->format('Y-m-d');

    $field_id = -1;
    // Prepare the SQL statement with placeholders
    // FIXME: add edit_ID, initials, user
    $sql = "INSERT INTO changes_log (edit_ID, new_timestamp, new_date, log_NUM, field_ID, user, change_text, old_text) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    // //echo "- SQL Statement:\n    " . $sql . "\n";
    // Prepare the SQL statement
    $stmt = $conn->prepare($sql);
    ////echo "test0\n";
    // Bind parameters
    $stmt->bind_param("issiisss", $edit_ID, $new_timestamp, $new_date, $log, $field_id, $user, $change_text, $old_text);
    if ($bind === false) {
        die("Error binding parameters: " . htmlspecialchars($stmt->error));
    }
    //echo "Binded Successfully\n";
    if ($stmt->execute()) {
        // Check if any rows were affected
        if ($stmt->affected_rows === 0) {
            //echo "No rows were updated. Please check your WHERE clause and the values of the parameters.";
        } else {
            //echo "Log Change Statement executed successfully! " . $stmt->affected_rows . " row(s) updated.";
        }
    }
    $stmt->close();
} else {
    // Handle JSON decode error
    $response = [
        'status' => 'error',
        'message' => 'Invalid JSON received'
    ];
}

// Send the response as JSON
//echo "lock.php done\n";
