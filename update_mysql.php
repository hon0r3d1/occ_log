
<?php
// echo "Start";
// echo "\n";
// Check if the request method is set and is POST
if (isset($_SERVER["REQUEST_METHOD"]) && $_SERVER["REQUEST_METHOD"] == "POST") {
    // Get the raw JSON data from the request body
    $data = file_get_contents("php://input");
    $data_array = json_decode($data, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        die('Error parsing JSON: ' . json_last_error_msg());
    }

    // Extract the jsonData and user_data elements from the array
    $jsonData = $data_array[0];

    $user_data = $data_array[1];
    if(1){ // 1 = print, 0 = don't print
        // echo "data = " . $data_array . "\n";
        // echo "user_data = " . $user_data . "\n";
        // echo '<pre>'; // Optional: to format the output in a more readable way
        // Re-encode the PHP array to a pretty-printed JSON string
        $prettyJson = json_encode($data_array, JSON_PRETTY_PRINT);
    
        // Output the pretty-printed JSON
        // echo $prettyJson;
        // echo '<pre>';  // Optional: to format the output in a more readable way

    }
    
    // Your MySQL database connection details
    $servername = "localhost";
    $username = "your_username";
    $password = "your_password";
    $dbname = "your_database";

    // Create a connection to the MySQL database
    $conn = new mysqli("localhost", "hon0r3d1!", "239!=Kachi", "Oppenheimer");
    // Check connection
    if (!$conn) {
        die("Connection failed: " . mysqli_connect_error());
    }
    // echo "connection created\n";
    // Update the database based on the JSON data
    $x_row = 0;

    // Add the row array to the main result array
    // Columns array
    $columns = ["CLOSED", "N1", "PROBLEM_STATEMENT", "ACTIONS", "COMMENTS", "app_ID"];

    // Variables for dynamic selection
    // Index of the column you want to select, e.g., 0 for "CLOSED"
    $y = 1; // log_num value you want to match

    foreach ($jsonData as $row) {
        //print_r($data);
        $c = 0;
        // Initialize variables
        $x_row++;

        $log = $row["log_num"]; //ensures no changes
        // echo "\n\n\n<<=========Row[" . $x_row . "] assigned=========>>\n";
        // // echo "============================\n";

        //// echo "CLOSED? value: " . $row["CLOSED"] . "\n";
        // echo "N1 value: " . $row["N1"] . "\n";
        // echo "Prob value: " . $row["PROBLEM_STATEMENT"] . "\n";

        // echo "======Before Assignment=====\n";
        // echo "bump 1 \n";
        // Check and assign values from $row array
        if ($row["CLOSED"]) {
            // echo "bump 2 \n";
            $closed = $row["CLOSED"];
        }


        if ($row["N1"]) {
            // echo "bump 3 \n";
            $n1 = $row["N1"];
        }

        if ($row["PROBLEM_STATEMENT"]) {

            $prob_stat = $row["PROBLEM_STATEMENT"];
        }
        // echo "bump 4 \n";

        if ($row["ACTIONS"]) {
            $actions = $row["ACTIONS"];
        }

        if ($row["COMMENTS"]) {
            $comment = $row["COMMENTS"];
        }

        if ($row["app_ID"]) {
            $app_id = $row["app_ID"];
        }

        // echo "\n======After  Assignment=====\n";

        // echo "N1 value: " . $n1 . "\n";
        // echo "Prob value: " . $prob_stat . "\n";
        // echo "============================\n";
        // Get the column name from the array

        /*-------------------------------FIRST SQL STATEMENT-------------------------------*/
        // Prepare the SQL statement
        for ($x = 0; $x < 5; $x++) {
            $column_name = $columns[$x];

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

                $change_text = $row[$column_name];
                // echo "Column name = " . $column_name . "\n";
                // echo "\nchange text = " . $change_text . ",\nold text = " . $old_text . "\n";
                if ($change_text != $old_text && $change_text != "") {

                    $change_column = $column_name;
                    $field_id = $x;
                    // echo "Column name = " . $column_name . "\n";
                    // echo "\nchange text = " . $change_text . ",\nold text = " . $old_text . "\n";
                    // echo "*******Change Column = " . $change_column . "******\n";
                } else {
                    $change_column = "";
                }
            } else {
                // echo "No matching record found.";
            }
            $stmt->close();
            if ($change_column != "") {
                /*-------------------------------1.1 SQL STATEMENT-------------------------------*/
                $sql = "SELECT edit_ID FROM changes_log ORDER BY edit_ID DESC LIMIT 1";
                //// echo "- SQL Statement:\n    " . $sql . "\n";

                // Prepare the SQL statement
                $stmt = $conn->prepare($sql);
                if ($stmt === false) {
                    die("Error preparing statement: " . htmlspecialchars($conn->error));
                }

                // echo "test0\n";

                // Execute the statement
                $stmt->execute();
                if ($stmt->error) {
                    die("Error executing query: " . htmlspecialchars($stmt->error));
                }

                // Bind the result
                $stmt->bind_result($last_edit_ID);

                // Fetch the result
                $stmt->fetch();

                // echo "      o Query Result #1 Edit ID = " . $last_edit_ID . "\n";

                $stmt->close();


                /*-------------------------------SECOND SQL STATEMENT-------------------------------*/

                date_default_timezone_set('America/New_York');



                $currentDateTime = new DateTime();
                $currentDateTime->setTimezone(new DateTimeZone('America/New_York'));
                $date = new DateTime();
                $date->setTimezone(new DateTimeZone('America/New_York'));


                $user = $user_data;
                $edit_ID = $last_edit_ID + 1;
                $new_timestamp = $currentDateTime->format('Y-m-d H:i:s');
                $new_date = $date->format('Y-m-d');
                $change_text = $row[$column_name];
                // echo "o User = " . $user . "\n";

                // Prepare the SQL statement with placeholders
                // FIXME: add edit_ID, initials, user
                $sql = "INSERT INTO changes_log (user, edit_ID, new_timestamp, new_date, log_NUM, field_ID, change_text, old_text) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
                // // echo "- SQL Statement:\n    " . $sql . "\n";
                // Prepare the SQL statement
                $stmt = $conn->prepare($sql);
                if ($stmt === false) {
                    die("Error preparing statement: " . htmlspecialchars($conn->error));
                }
                // Bind parameters
                $stmt->bind_param("sissiiss", $user, $edit_ID, $new_timestamp, $new_date, $log, $field_id, $change_text, $old_text);
                if ($bind === false) {
                    die("Error binding parameters: " . htmlspecialchars($stmt->error));
                }
                // echo "Binded Successfully\n";
                if ($stmt->execute()) {
                    // Check if any rows were affected
                    if ($stmt->affected_rows === 0) {
                        // echo "No rows were updated. Please check your WHERE clause and the values of the parameters.";
                    } else {
                        // echo "      o Query Result #2 Log Change Statement executed successfully! " . $stmt->affected_rows . " row(s) updated.\n";
                    }
                }
                $stmt->close();

                /*-------------------------------THIRD SQL STATEMENT-------------------------------*/

                // Prepare SQL statement to update the database
                // Prepare SQL statement with placeholders, use ? to prevent injection attacks
                // echo "test -1\n";
                $sql = "UPDATE rev1 SET `$column_name` = ? WHERE `log_num` = ?";
                //// echo "test 0\n";
                // echo "sql = " . $sql . "\n";
                // Prepare the SQL statement
                $stmt = $conn->prepare($sql);



                // echo "- Conn Prepared\n";

                //if ($stmt1 === false) {
                //    die("Error preparing statement: " . htmlspecialchars($conn->error));
                //}

                // Bind parameters to statement
                $bind = $stmt->bind_param("si", $change_text, $log);
                // echo "test 1\n";
                if ($bind === false) {
                    die("Error binding parameters: " . htmlspecialchars($stmt->error));
                }
                // echo "Binded Successfully\n";
                // Log the exact SQL statement with bound parameters

                if ($stmt->execute()) {

                    // Check if any rows were affected
                    if ($stmt->affected_rows === 0) {
                        // echo "No rows were updated. Please check your WHERE clause and the values of the parameters.";
                    } else {
                        // echo "      o Query Result #3 Rev1 Statement executed successfully! " . $stmt->affected_rows . " row(s) updated.";
                    }
                } else {

                    // echo "Error updating record: " . $conn->error;
                }
                // echo "\n" . "--end of cycle--" . "\n";
                $stmt->close();
                // Close the database connection
                // echo "\n";
                // echo "closing connection";
            }
        }
    }


    $conn->close();
} else {
    // If the request method is not POST, return an error message
    // echo "Error: Only POST requests are allowed";
}
