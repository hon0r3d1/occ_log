<?php
header('Content-Type: application/json');

// Simulated dynamic data
$data = [
    [
        "ID" => '1',
        "first_name" => null,
        "last_name" => null,
        "age" => null,
        "__children" => [
            ["first_name" => 'John', "last_name" => 'Doe', "age" => '27'],
            ["first_name" => 'Jae', "last_name" => 'Smith', "age" => '32'],
            ["first_name" => 'James', "last_name" => 'Johnson', "age" => '47'],
        ],
        "state" => 0,
    ],
    [
        "ID" => '2',
        "first_name" => null,
        "last_name" => null,
        "age" => null,
        "__children" => [
            ["first_name" => 'John', "last_name" => 'Doe', "age" => '12'],
            ["first_name" => 'Jane', "last_name" => 'Smith', "age" => '21'],
            ["first_name" => 'James', "last_name" => 'Johnson', "age" => '55'],
        ],
        "state" => 0,
    ],
    [
        "ID" => '3',
        "first_name" => null,
        "last_name" => null,
        "age" => null,
        "__children" => [
            ["first_name" => 'John', "last_name" => 'Doe', "age" => '12'],
            ["first_name" => 'Jane', "last_name" => 'Smith', "age" => '21'],
            ["first_name" => 'James', "last_name" => 'Johnson', "age" => '55'],
        ],
        "state" => 0,
    ],
];

echo json_encode($data);
?>
