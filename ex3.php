<?php
$log_num = 7;
$user = 'user3';
$cell = 'ACTION';

// Example locked_cells array fetched from the database
$locked_cells = [true, "LOG #", "PROBLEM_STATEMENT"];

// Function to check if a cell already exists in the locked_cells array
function cellExists($cell, $locked_cells) {
    foreach ($locked_cells as $lockedCell) {
        if ($lockedCell === $cell) {
            return true;
        }
    }
    return false;
}

if (!cellExists($cell, $locked_cells)) {
    // Append the entry to the array since it is not already present
    array_push($locked_cells, $cell);
    echo "Cell added.\n";
} else {
    echo "Cell already exists.\n";
}

// Convert the updated locked_cells array back to a JSON string
$new_locked_cells_json = json_encode($locked_cells);
echo "New locked cells JSON: " . $new_locked_cells_json . "\n";

// Output for debugging
print_r($locked_cells);
?>
