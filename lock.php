<?php
header("Content-Type: application/json");

$servername = "localhost";
$username = "your_username";
$password = "your_password";
$dbname = "your_database";

// Create a connection to the MySQL database
$conn = new mysqli("localhost", "hon0r3d1!", "239!=Kachi", "Oppenheimer");

// Check connection
if ($conn->connect_error) {
    die(json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $conn->connect_error
    ]));
}

// Function to check if a cell exists in the array, ignoring the first item
function cellExists($cell, $array) {
    for ($i = 1; $i < count($array); $i++) {
        if ($array[$i] === $cell) {
            return true;
        }
    }
    return false;
}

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
        $action = $data['action'] ?? null;

        // Process the data
        $response = [
            'status' => 'success',
            'message' => 'Data received successfully',
            'receivedData' => [
                'cell' => $cell,
                'user' => $user,
                'type' => $type,
                'action' => $action,
            ]
        ];
        $log = $response['receivedData']['cell'][0];
        $user = $response['receivedData']['user'];
        $cell = $response['receivedData']['cell'][1];
        $action = $response['receivedData']['action'];

        $sql = "SELECT locked_cells from rev1 WHERE `log_num` = ?";
        $stmt = $conn->prepare($sql);
        $bind = $stmt->bind_param("s", $log);

        if ($bind === false) {
            die(json_encode([
                'status' => 'error',
                'message' => 'Error binding parameters: ' . htmlspecialchars($stmt->error)
            ]));
        }

        if (!$stmt->execute()) {
            die(json_encode([
                'status' => 'error',
                'message' => 'Error executing statement: ' . htmlspecialchars($stmt->error)
            ]));
        }

        $stmt->bind_result($locked_cells_json);

        if ($stmt->fetch()) {
            $locked_cells = json_decode($locked_cells_json, true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                $locked_cells = [true];
            }

            if (!is_array($locked_cells)) {
                $locked_cells = [];
            }
        } else {
            $locked_cells = [true];
        }

        $stmt->close();

        $sql = "UPDATE rev1 SET `locked_cells` = ? WHERE `log_num` = ?";
        $stmt = $conn->prepare($sql);

        if (!empty($locked_cells)) {
            if (strcmp('lock', $action) === 0) {
                if (!cellExists($cell, $locked_cells)) {
                    array_push($locked_cells, $cell);
                    $new_locked_cells_json = json_encode($locked_cells);
                    $send = true;
                } else {
                    $new_locked_cells_json = $locked_cells_json;
                    $send = false;
                }
            } else if (strcmp('unlock', $action) === 0) {
                if (cellExists($cell, $locked_cells)) {
                    for ($i = 1; $i < count($locked_cells); $i++) {
                        if ($locked_cells[$i] === $cell) {
                            unset($locked_cells[$i]);
                            break;
                        }
                    }
                    $locked_cells = array_values($locked_cells);
                    $new_locked_cells_json = json_encode($locked_cells);
                    $send = true;
                } else {
                    $new_locked_cells_json = $locked_cells_json;
                    $send = false;
                }
            } else {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Unknown Action'
                ]));
            }
        } else {
            $send = true;
            $old_text = "";
            $locked_cells = [$cell];
            $new_locked_cells_json = json_encode($locked_cells);
        }

        if ($send) {
            $change_text = $new_locked_cells_json;
            $bind = $stmt->bind_param("ss", $new_locked_cells_json, $log);

            if ($bind === false) {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Error binding parameters: ' . htmlspecialchars($stmt->error)
                ]));
            }

            if ($stmt->execute()) {
                if ($stmt->affected_rows === 0) {
                    $response = [
                        'status' => 'error',
                        'message' => 'No rows were updated. Please check your WHERE clause and the values of the parameters.'
                    ];
                } else {
                    $response = [
                        'status' => 'success',
                        'message' => 'Statement executed successfully! ' . $stmt->affected_rows . ' row(s) updated.'
                    ];
                }
            } else {
                $response = [
                    'status' => 'error',
                    'message' => 'Error updating record: ' . $conn->error
                ];
            }
        } else {
            $response = [
                'status' => 'error',
                'message' => 'Action could not be completed as cell already exists or does not exist in the array.'
            ];
        }

        $stmt->close();

        if ($send) {
            $sql = "SELECT edit_ID FROM changes_log ORDER BY edit_ID DESC LIMIT 1";
            $stmt = $conn->prepare($sql);

            if ($stmt === false) {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Error preparing statement: ' . htmlspecialchars($conn->error)
                ]));
            }

            $stmt->execute();

            if ($stmt->error) {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Error executing query: ' . htmlspecialchars($stmt->error)
                ]));
            }

            $stmt->bind_result($last_edit_ID);
            $stmt->fetch();
            $stmt->close();

            date_default_timezone_set('America/New_York');
            $currentDateTime = new DateTime();
            $currentDateTime->setTimezone(new DateTimeZone('America/New_York'));
            $new_timestamp = $currentDateTime->format('Y-m-d H:i:s');
            $edit_ID = $last_edit_ID + 1;
            $new_date = $currentDateTime->format('Y-m-d');
            $field_id = -1;

            $sql = "INSERT INTO changes_log (edit_ID, new_timestamp, new_date, log_NUM, field_ID, user, change_text, old_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("issiisss", $edit_ID, $new_timestamp, $new_date, $log, $field_id, $user, $change_text, $old_text);

            if ($bind === false) {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Error binding parameters: ' . htmlspecialchars($stmt->error)
                ]));
            }

            if ($stmt->execute()) {
                if ($stmt->affected_rows === 0) {
                    $response = [
                        'status' => 'error',
                        'message' => 'No rows were updated in changes_log. Please check your WHERE clause and the values of the parameters.'
                    ];
                } else {
                    $response = [
                        'status' => 'success',
                        'message' => 'Log Change Statement executed successfully! ' . $stmt->affected_rows . ' row(s) updated.'
                    ];
                }
            } else {
                $response = [
                    'status' => 'error',
                    'message' => 'Error updating record in changes_log: ' . $conn->error
                ];
            }

            $stmt->close();
        }
    } else {
        // Handle JSON decode error
        $response = [
            'status' => 'error',
            'message' => 'Invalid JSON received'
        ];
    }

    // Send the response as JSON
    echo json_encode($response);
}

$conn->close();
?>
