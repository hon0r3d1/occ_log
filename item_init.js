// Formatting and Debug Functions START

var debug = 0; //change to 1 for debug console logs
// Ex: debugPrint("Helloworld"); ==> console: Helloworld
// \n character is included
function debugPrint(message) {
    if (debug) {
        console.log(message);
    }
}

function printLetterDifferences(str1, str2) {
    // Trim leading spaces
    const trimmedStr1 = str1.trimStart();
    const trimmedStr2 = str2.trimStart();

    const minLength = Math.min(trimmedStr1.length, trimmedStr2.length);
    const maxLength = Math.max(trimmedStr1.length, trimmedStr2.length);

    const differences = [];
    for (let i = 0; i < minLength; i++) {
        if (trimmedStr1[i] !== trimmedStr2[i]) {
            differences.push({
                index: i,
                char1: trimmedStr1[i],
                char2: trimmedStr2[i]
            });
        }
    }

    // Check for extra characters in the longer string
    if (trimmedStr1.length !== trimmedStr2.length) {
        const longerStr = trimmedStr1.length > trimmedStr2.length ? trimmedStr1 : trimmedStr2;
        for (let i = minLength; i < maxLength; i++) {
            differences.push({
                index: i,
                char1: trimmedStr1[i] || '',
                char2: trimmedStr2[i] || ''
            });
        }
    }

    if (differences.length > 0) {
        console.log("Differences found at the following positions:");
        differences.forEach(({
            index,
            char1,
            char2
        }) => {
            console.log(`Position ${index}: '${char1}' vs '${char2}'`);
        });
    } else {
        console.log("The strings are identical.");
    }
}

function prettyPrintJSON(jsonData) {
    const jsonString = JSON.stringify(jsonData, null, 2);
    debugPrint(jsonString);
}

function prettyPrintARRAY(arrayData) {

}
// Formatting and Debug Functions END       


// Variables

var ECC_TABLE = [];
var activeData;
var jsonData;
var user_data = [];
var current_cell;
var current_cell_pos;
document.addEventListener("DOMContentLoaded", function() { //Action on Page Load
    // Get log_num from the query string
    const urlParams = new URLSearchParams(window.location.search);
    const logNum = urlParams.get('log');

    var hot; // Declare hot as a global variable
    /*var isLoggedIn = false; //default setting
     */
    var lockButton = document.getElementById('lockbtn');
    var unlockButton = document.getElementById('unlockbtn');
    lockButton.addEventListener('click', cell_lock());
    unlockButton.addEventListener('click', cell_unlock());

    var mergeCellsPlugin;

    ////////////////////////////// These functions support the variable ECC_LOG[]//////////////////////////////
    // Array to Keep Track of Table's Config



    // Function to create the initial ECC_TABLE

    function table_init(data_array) {
        ECC_TABLE = [
            [
                { width: 150, borders: 'solid', readOnly: true }, // "REQUESTOR"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["REQUESTOR"]
                { width: 150, borders: 'solid', readOnly: true }, // "WORK_GROUP"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["WORK_GROUP"]
                { width: 150, borders: 'solid', readOnly: true }, // "CONTACT"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["CONTACT"]
            ],
            [
                { width: 200, borders: 'solid', readOnly: true }, // "DATE_TIME"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["DATE_TIME"]
                { width: 150, borders: 'solid', readOnly: true }, // "EOM"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["EOM"]
                { width: 150, borders: 'solid', readOnly: true }, // "ECC_LEAD"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["ECC_LEAD"]
            ],
            [
                { width: 300, borders: 'solid', readOnly: true }, // "PROBLEM_STATEMENT"
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
            ],
            [
                { width: 150, borders: 'solid', readOnly: true }, // "N1"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["N1"]
                { width: 150, borders: 'solid', readOnly: true }, // "PROCEDURE_"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["PROCEDURE_"]
                { width: 150, borders: 'solid', readOnly: true }, // "STEP"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["STEP"]
            ],
            [
                { width: 300, borders: 'solid', readOnly: true }, // "FLOC_SYSTEM"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["FLOC_SYSTEM"]
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
            ],
            [
                { width: 200, borders: 'solid', readOnly: true }, // "STOPPAGE_OF_WORK"
                { width: 250, borders: 'solid', readOnly: false }, // activeData["STOPPAGE_OF_WORK"]
                { width: 150, borders: 'solid', readOnly: true }, // "CRITICAL_PATH"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["CRITICAL_PATH"]
            ],
            [
                { width: 150, borders: 'solid', readOnly: true }, // "DISCOVERY"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["DISCOVERY"]
                { width: 150, borders: 'solid', readOnly: true }, // "FIELD_SUPPORT"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["FIELD_SUPPORT"]
            ],
            [
                { width: 150, borders: 'solid', readOnly: true }, // "TAGS_REQUIRED"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["TAGS_REQUIRED"]
                { width: 150, borders: 'solid', readOnly: true }, // "TAG_AGENT"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["TAG_AGENT"]
                { width: 150, borders: 'solid', readOnly: true }, // "NOTIF_GENERATED"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["NOTIF_GENERATED"]
            ],
            [
                { width: 150, borders: 'solid', readOnly: true }, // "NOTIF_NUM"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["NOTIF_NUM"]
                { width: 150, borders: 'solid', readOnly: true }, // "PICTURES_TAKEN"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["PICTURES_TAKEN"]
                { width: 150, borders: 'solid', readOnly: true }, // "EXT"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["EXT"]
            ],
            [
                { width: 300, borders: 'solid', readOnly: true }, // "APPLICABLE_BOARDS"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["APPLICABLE_BOARDS"]
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
            ],
            [
                { width: 300, borders: 'solid', readOnly: true }, // "REQUESTED_DELIVERABLE"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["REQUESTED_DELIVERABLE"]
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
            ],
            [
                { width: 150, borders: 'solid', readOnly: true }, // "NEED_BY"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["NEED_BY"]
                { width: 150, borders: 'solid', readOnly: true }, // "assigned_to"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["assigned_to"]
            ],
            [
                { width: 300, borders: 'solid', readOnly: true }, // "COMMENTS"
                { width: 200, borders: 'solid', readOnly: false }, // activeData["COMMENTS"]
                { width: 0, borders: 'none', readOnly: true }, // Empty cell
            ]
        ];

        console.log(ECC_TABLE);

    }

    // Function to move a cell in the table

    function rowby_pos(pos) {

        var x = pos[0];

        var y = pos[1];
        //console.log("x = " + x + " | y = " + y);

        if (y) {

            var cell_name = ECC_TABLE[x][2].name.slice(3, );
            //console.log(cell_name);
            // Sends different statement if row is a child,

            if (cell_name === 'COMMENTS' && y === 3) {
                //console.log([ECC_TABLE[x][2].name.slice(0, 3), cell_name]);

                return [ECC_TABLE[x][2].name.slice(0, 3), cell_name];

            }

        }

        return [ECC_TABLE[x][2].name.slice(0, 3), null];

    }

    // Update the attribute of a cell; merged, locked, etc
    function cell_attribute(row, col, attribute, value) {
        //debugPrint("Attribute is " + attribute);
        ECC_TABLE[row][col - 1][attribute] = value;
    }
    // Add event listener for inserting rows/deleting rows ** REQUIRE ADMIN?, rows are added at the end

    //////////////////////////////////         END        //////////////////////////////////



    // Handle the log-inform submission
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var formData = new FormData(loginForm);

        fetch('login.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json()) // Parse the response as JSON
            .then(data => {
                if (data.status === true) {
                    alert('Login successful!');
                    user_data = [data.username,
                        data.type
                    ]
                    debugPrint(user_data);
                    debugPrint("Username = " + user_data[0] + " , Type= " + user_data[1]);
                    modal.style.display = 'none';
                    isLoggedIn = true;
                    debugPrint("TEST--");
                    //updateTable(); // Update the table to make it editable
                } else {
                    alert('Login failed! Please check your username and password.');
                    isLoggedIn = false;
                }
            })
            .catch(error => console.error('Error:', error));
    });

    // Sends lock request to lock.php
    function cell_lock() {
        debugPrint("in cell_lock function-test");
        debugPrint("Username = " + user_data[0] + " , Type= " + user_data[1] + " , Cell = " + current_cell);
        if (user_data[1] == "admin") {
            debugPrint("Account Approved");
            var target = {
                "cell": current_cell,
                "user": user_data[0],
                "type": user_data[1],
                "action": "lock",


            }

            var xhr = new XMLHttpRequest();
            xhr.open("POST", "lock.php", true);
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.onreadystatechange = function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    var response = JSON.parse(xhr.responseText);
                    displayStatusMessage(response.status, response.message);
                }
            };
            xhr.send(JSON.stringify(target));
            debugPrint("Sent request");

        } else {
            debugPrint("WARNING: Invalid Credentials\n");
        }
        debugPrint("TEST--EOF");
    }
    // Sends unlock request to lock.php
    function cell_unlock() {
        debugPrint("in cell_unlock function-test");
        debugPrint("Username = " + user_data[0] + " , Type= " + user_data[1] + " , Cell = " + current_cell);
        if (user_data[1] == "admin") {
            debugPrint("Account Approved");
            var target = {
                "cell": current_cell,
                "user": user_data[0],
                "type": user_data[1],
                "action": "unlock",


            }

            var xhr = new XMLHttpRequest();
            xhr.open("POST", "lock.php", true);
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.onreadystatechange = function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    var response = JSON.parse(xhr.responseText);
                    displayStatusMessage(response.status, response.message);
                }
            };
            xhr.send(JSON.stringify(target));
            debugPrint("Sent request");

        } else {
            debugPrint("WARNING: Invalid Credentials\n");
        }
        debugPrint("TEST--EOF");
    }
    // Send message to user based on success on lock.php
    function displayStatusMessage(status, message) {
        // Create a new div element
        var statusMessage = document.createElement("div");

        // Set the text and style based on the status
        statusMessage.textContent = (status === 'success' ? 'Success: ' : 'Error: ') + message;
        statusMessage.style.color = (status === 'success' ? 'green' : 'red');
        statusMessage.style.fontWeight = 'bold';
        statusMessage.style.marginTop = '10px';

        // Find the lock button container and append the message
        var buttonContainer = document.getElementById('lockButtonContainer'); // Adjust this selector based on your HTML structure
        buttonContainer.appendChild(statusMessage);

        // Remove the message after 7 seconds
        setTimeout(function() {
            statusMessage.remove();
        }, 7000);
    }

    // Sends request to change cell text
    function updateDatabase() {

        var xhr = new XMLHttpRequest();
        xhr.open("POST", "update_mysql.php", true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function() {
            if (xhr.readyState == 4 && xhr.status == 200) {
                console.log(xhr.responseText);
            }
        };

        xhr.send(JSON.stringify([jsonData, user_data[0]]));
        debugPrint("Username before sending request " + user_data[0]);
        debugPrint("Sent request");
    }
    // Function to initialize or update the Handsontable
    function initializeTable(data) {
        fetch(`item.php?log=${logNum}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                jsonData = data;

                // Assuming jsonData is your original data
                let activeData = JSON.parse(JSON.stringify(jsonData));

                let dataFormatted = [
                    ["REQUESTOR", activeData["REQUESTOR"], "WORK_GROUP", activeData["WORK_GROUP"], "CONTACT", activeData["CONTACT"]],
                    ["DATE_TIME", activeData["DATE_TIME"], "EOM", activeData["EOM"], "ECC_LEAD", activeData["ECC_LEAD"]],
                    ["PROBLEM_STATEMENT", activeData["PROBLEM_STATEMENT"]],
                    ["N1", activeData["N1"], "PROCEDURE_", activeData["PROCEDURE_"], "STEP", activeData["STEP"]],
                    ["FLOC_SYSTEM", activeData["FLOC_SYSTEM"]],
                    ["STOPPAGE_OF_WORK", activeData["STOPPAGE_OF_WORK"], "CRITICAL_PATH", activeData["CRITICAL_PATH"]],
                    ["DISCOVERY", activeData["DISCOVERY"], "FIELD_SUPPORT", activeData["FIELD_SUPPORT"]],
                    ["TAGS_REQUIRED", activeData["TAGS_REQUIRED"], "TAG_AGENT", activeData["TAG_AGENT"], "NOTIF_GENERATED", activeData["NOTIF_GENERATED"]],
                    ["NOTIF_NUM", activeData["NOTIF_NUM"], "PICTURES_TAKEN", activeData["PICTURES_TAKEN"], "EXT", activeData["EXT"]],
                    ["APPLICABLE_BOARDS", activeData["APPLICABLE_BOARDS"]],
                    ["REQUESTED_DELIVERABLE", activeData["REQUESTED_DELIVERABLE"]],
                    ["NEED_BY", activeData["NEED_BY"], "assigned_to", activeData["assigned_to"]],
                    ["COMMENTS", activeData["COMMENTS"]]
                ];

                debugPrint("Active Data");
                //debugPrint(activeData);
                table_init(activeData);

                var container = document.getElementById('hot');
                const hot = new Handsontable(container, {
                    licenseKey: 'non-commercial-and-evaluation',
                    data: dataFormatted,
                    colHeaders: false, // Customize as needed
                    rowHeaders: false, // Automatically labels rows 1, 2, 3, ...
                    width: '100%',
                    height: 'auto',
                    stretchH: 'all',
                    mergeCells: true, // Optional: Merge cells if needed
                    autoWrapRow: true,
                    autoWrapCol: true,
                    contextMenu: ['copy', 'commentsAddEdit', 'commentsRemove', 'commentsReadOnly'],
                    cells: function(row, col, prop) {
                        let cellProperties = {};

                        // Apply properties based on ECC_TABLE
                        if (ECC_TABLE[row] && ECC_TABLE[row][col]) {
                            let cellConfig = ECC_TABLE[row][col];

                            // cellProperties.width = cellConfig.width;
                            // cellProperties.readOnly = cellConfig.readOnly;

                            // Apply custom class for borders
                            if (cellConfig.borders === 'none') {
                                cellProperties.className = 'no-border';
                            } else if (cellConfig.borders === 'dashed') {
                                cellProperties.className = 'dashed-border';
                            } else if (cellConfig.borders === 'solid') {
                                cellProperties.className = 'solid-border';
                            }
                        }

                        return cellProperties;
                    },

                    afterOnCellMouseDown: function(event, coords, TD) {
                        var cellMeta = hot.getCellMeta(coords.row, coords.col);


                        current_cell_pos = [coords.row, coords.col];
                        //console.log("Current Cell Position:" + current_cell_pos);
                        var row_new = parseInt(rowby_pos(current_cell_pos)[0].slice(1, 2));
                        var col_name = rowby_pos(current_cell_pos)[1];
                        //console.log(ECC_TABLE[row_new]);


                        //console.log(coords.col);
                        if (row_new) { // FIXME - Check for children rows properly
                            current_cell = [jsonData[row_new]['log_num'], columnIndexArray[coords.col]];
                        }

                        if (!(coords.col === 0 || coords.col === 2 || coords.col === 6)) {

                            //if((coords.col !==3 && col_name ==='COMMENTS' ))
                            if (event.detail === 2 && isLoggedIn && (cellMeta.className !== 'locked-cell')) {
                                console.log(col_name);
                                //console.log(cellMeta.className);
                                hot.setCellMeta(coords.row, coords.col, 'readOnly', false);
                                hot.render();
                                hot.selectCell(coords.row, coords.col);
                                //hot.getActiveEditor().beginEditing();
                            }
                        }
                    },
                    afterChange: function(changes, source) {
                        if (source === 'edit' && changes) {
                            changes.forEach(([row, prop, oldValue, newValue]) => {
                                if (oldValue.trimStart() !== newValue.trimStart()) {

                                    var row_new = parseInt(rowby_pos(current_cell_pos)[0].slice(1, 2));
                                    var col_name = rowby_pos(current_cell_pos)[1];
                                    //console.log("Row = "+row_new+", Col ="+col_name);
                                    //console.log("New Value = "+newValue);
                                    //console.log("Old Value = "+oldValue);
                                    //printLetterDifferences(oldValue, newValue);
                                    if (col_name === 'COMMENTS') {
                                        jsonData[row_new]['COMMENTS'] = newValue;


                                    } else {
                                        jsonData[row_new][prop] = newValue;


                                    }
                                    debugPrint("Updating Dtabase");
                                    updateDatabase();
                                }
                            });
                        }
                    },

                });

                function customRenderer(instance, td, row, col, prop, value, cellProperties) {
                    Handsontable.renderers.TextRenderer.apply(this, arguments);

                    // Example: Different widths for cells in the first column
                    if (col === 0) {
                        if (row === 0) {
                            td.style.width = '10px'; // Width for cell A1
                        } else if (row === 1) {
                            td.style.width = '10px'; // Width for cell B1
                        } else if (row === 2) {
                            td.style.width = '40px'; // Width for cell C1
                        }
                    }

                    // Example: Different widths for cells in the second column
                    if (col === 1) {
                        if (row === 0) {
                            td.style.width = '12px'; // Width for cell A2
                        } else if (row === 1) {
                            td.style.width = '10px'; // Width for cell B2
                        }
                    }

                    // Continue for other cells as needed
                }
                // Add CSS for borderless cell
                const style = document.createElement('style');
                style.innerHTML = `
                    .no-border {
                        border-top: none !important;
                        border-left: none !important;
                        border-right: 1px solid #ccc !important; /* Right border for adjacent cell */
                        border-bottom: 1px solid #ccc !important; /* Bottom border for adjacent cell */
                    }
                `;
                document.head.appendChild(style);

                function lockCellsBasedOnColumn(columnIndex) {
                    // Define a mapping of column names to their indices

                    debugPrint("in lockCells Function");
                    //debugPrint(data.length);
                    for (var rowIndex = 0; rowIndex < activeData.length; rowIndex++) {
                        var cellValue = jsonData[rowIndex]['locked_cells'];
                        //debugPrint("bump 0." + rowIndex);
                        //debugPrint(cellValue);

                        // Assuming inputString is '[true,"log_num","Problem Statement"]'
                        try {
                            // Use JSON.parse() to convert the string to an array
                            let parsedArray = JSON.parse(cellValue);
                            //debugPrint(parsedArray);
                            // parsedArray will now be an actual JavaScript array
                            // You can now iterate through it or perform any operations needed
                            for (let i = 0; i < parsedArray.length; i++) {
                                //// console.log(parsedArray[i]);
                            }

                            // Return the parsed array if needed
                            cellValue = parsedArray;



                        } catch (error) {
                            // console.error('Error parsing array:', error);
                            // return []; // Return an empty array or handle the error as needed
                        }

                        if (cellValue) {
                            //debugPrint((cellValue[0])); 
                        }
                        if (Array.isArray(cellValue) /*&& cellValue[0] === true*/ ) {
                            //debugPrint("bump 1." + rowIndex + ".b");
                            for (var i = 0; i < cellValue.length; i++) {
                                //debugPrint("bump 1." + i);
                                var colNameToLock = cellValue[i];
                                var colIndexToLock = columnMap[colNameToLock];
                                //debugPrint("Row[" + rowIndex + "] " + colNameToLock);
                                //debugPrint(colIndexToLock);
                                if (colIndexToLock !== undefined) {
                                    //debugPrint("locking cell " + columnMap[colNameToLock]);
                                    cell_attribute(rowIndex, colIndexToLock, "locked", true);
                                    hot.setCellMeta(rowIndex, colIndexToLock, 'className', 'locked-cell');
                                    hot.render();
                                }
                            }
                        }
                    }
                    debugPrint(ECC_TABLE);
                    hot.render();
                }

                // Call the function on startup for a specific column index 
                var columnToCheck = 7; // col 7 contains this info 
                lockCellsBasedOnColumn(columnToCheck);









            })
            .catch(error => console.error('Error fetching JSON:', error));
    }

    function updateTable(data) {
        hot.loadData(data);
        hot.
        hot.render();
    }

    function loadData() {

        initializeTable();


    }


    // Load data initially
    loadData();
});
