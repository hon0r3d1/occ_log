<?php
echo "Start";
echo "\n";
// Check if the request method is set and is POST
if (isset($_SERVER["REQUEST_METHOD"]) && $_SERVER["REQUEST_METHOD"] == "POST") {
    // Get the raw JSON data from the request body
    $json_data = file_get_contents("php://input");

    // Decode the JSON data into a PHP associative array
    $data = json_decode($json_data, true);
    //echo '<pre>'; // Optional: to format the output in a more readable way
    //print_r($data);
    //echo '<pre>';  // Optional: to format the output in a more readable way
    // Your MySQL database connection details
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
    echo "connection created\n";
    // Update the database based on the JSON data
    $x_row = 0;

    // Add the row array to the main result array
    // Columns array
    $columns = ["CLOSED", "N1", "PROBLEM_STATEMENT", "ACTIONS", "COMMENTS", "app_ID"];

    // Variables for dynamic selection
    $x = 0; // Index of the column you want to select, e.g., 0 for "CLOSED"
    $y = 1; // log_num value you want to match

    foreach ($data as $row) {
        //print_r($data);
        $c = 0;
        // Initialize variables
        $x_row++;

        $log = $row["log_num"]; //ensures no changes
        echo "\n\n\n<<=========Row[" . $x_row . "] assigned=========>>\n";
        echo "============================\n";

        echo "CLOSED? value: " . $row["CLOSED"] . "\n";

        echo "======Before Assignment=====\n";

        // Check and assign values from $row array
        if ($row["CLOSED"]) {

            $closed = $row["CLOSED"];
        } else {
            $x = 0;
        }

        if ($row["N1"]) {

            $n1 = $row["N1"];
        } else {
            $x = 1;
        }

        if ($row["PROBLEM STATEMENT"]) {
            $prob_stat = $row["PROBLEM STATEMENT"];
        } else {
            $x = 2;
        }
        if ($row["ACTIONS"]) {
            $actions = $row["ACTIONS"];
        } else {
            $x = 3;
        }

        if ($row["COMMENTS"]) {
            $comment = $row["COMMENTS"];
        } else {
            $x = 4;
        }

        if ($row["app_ID"]) {
            $app_id = $row["app_ID"];
        } else {
            $x = 5;
        }
        echo "\n======After  Assignment=====\n";

        echo "CLOSED? value: " . $row["CLOSED"] . "\n";

        echo "============================\n";
        // Get the column name from the array
        $column_name = $columns[$x];
        echo "column name = " . $column_name . "\n";
        /*-------------------------------FIRST SQL STATEMENT-------------------------------*/
        // Prepare the SQL statement
        $sql = "SELECT `$column_name` FROM `rev1` WHERE `log_num` = ?";
        $stmt = $conn->prepare($sql);

        // Bind the parameter
        $stmt->bind_param("i", $log); // Assuming log_num is an integer, use "i" for integer



        // Execute the statement
        $stmt->execute();

        // Bind the result
        $stmt->bind_result($old_text);

        // Fetch the result
        if ($stmt->fetch()) {
            echo "The value of the column is: " . $old_text;
        } else {
            echo "No matching record found.";
        }
        $stmt->close();
        /*-------------------------------SECOND SQL STATEMENT-------------------------------*/
        date_default_timezone_set('America/New_York');
        $change_text = $row[$column_name];
        if ($change_text != $old_text){
            $currentDateTime = new DateTime();
            $currentDateTime->setTimezone(new DateTimeZone('America/New_York'));
            $new_timestamp = $currentDateTime->format('Y-m-d H:i:s');
    
            $date = new DateTime();
            $date->setTimezone(new DateTimeZone('America/New_York'));
            $new_date = $date->format('Y-m-d');
    
            $field_id = $x;
            // Prepare the SQL statement with placeholders
            $sql = "INSERT INTO changes_log (new_timestamp, new_date, log_NUM, field_ID, change_text, old_text) 
            VALUES (?, ?, ?, ?, ?, ?)";
            echo "- SQL Statement:\n    " . $sql . "\n";
            // Prepare the SQL statement
            $stmt = $conn->prepare($sql);
            echo "test0\n";
            // Bind parameters
            $stmt->bind_param("ssiiss", $new_timestamp, $new_date, $log, $field_id, $change_text, $old_text);
            if ($bind === false) {
                die("Error binding parameters: " . htmlspecialchars($stmt->error));
            }
            echo "Binded Successfully\n";
            $stmt->execute();
            $stmt->close();




        }
        
        /*-------------------------------THIRD SQL STATEMENT-------------------------------*/
        // Prepare SQL statement to update the database
        // Prepare SQL statement with placeholders, use ? to prevent injection attacks
        $sql = "UPDATE rev1 SET `CLOSED` = ?, `N1` = ?, `PROBLEM_STATEMENT` = ?, `ACTIONS` = ?, `COMMENTS` = ?, `app_ID` = ? WHERE `log_num` = ?";
        //$sql1 = "UPDATE changes_log SET `timestamp` =?, `date` = ?, `log_NUM` = ?, `field_ID` = ?, `user` = ?, `initial` = ?,
        //         `change_text` = ? , `old_text` = ?";

        echo "- SQL Statement:\n    " . $sql . "\n";
        // Prepare the SQL statement
        $stmt = $conn->prepare($sql);
        echo "test\n";
        //if ($stmt1 === false) {
        //    die("Error preparing statement: " . htmlspecialchars($conn->error));
        //}


        echo "- Conn Prepared\n";
        // Bind parameters to statement
        $bind = $stmt->bind_param("sssssss", $closed,  $n1, $prob_stat, $actions, $comment,  $app_id, $log);

        if ($bind === false) {
            die("Error binding parameters: " . htmlspecialchars($stmt->error));
        }
        echo "Binded Successfully\n";
        // Log the exact SQL statement with bound parameters
        // Log the exact SQL statement with bound parameters

        // Echo out the values of variables
        echo "Value of \$closed: " . $closed . "\n";
        echo "Value of \$n1: " . $n1 . "\n";
        echo "Value of \$prob_stat: " . $prob_stat . "\n";
        echo "Value of \$actions: " . $actions . "\n";
        echo "Value of \$comment: " . $comment . "\n";
        echo "Value of \$app_id: " . $app_id . "\n";
        echo "Value of \$log: " . $log . "\n";

        // Replace placeholders only within the values part of the SQL query
        $bound_sql = preg_replace('/\?/', "'%s'", $sql, 1);

        // Use sprintf() to fill in the placeholders with actual values
        $bound_sql = sprintf($bound_sql, $closed, $n1, $prob_stat, $actions, $comment, $app_id, $log);

        // Echo out the SQL statement with bound parameters
        echo "Executing SQL: " . $bound_sql . "\n";;



        if ($stmt->execute()) {

            // Check if any rows were affected
            if ($stmt->affected_rows === 0) {
                echo "No rows were updated. Please check your WHERE clause and the values of the parameters.";
            } else {
                echo "Statement executed successfully! " . $stmt->affected_rows . " row(s) updated.";
            }
        } else {

            echo "Error updating record: " . $conn->error;
        }
        echo "\n" . "--end of cycle--" . "\n";
        $stmt->close();
    }
    // Close the database connection
    echo "\n";
    echo "closing connection";

    $conn->close();
} else {
    // If the request method is not POST, return an error message
    echo "Error: Only POST requests are allowed";
}
