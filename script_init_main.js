var boldRenderer = function (instance, td, row, col, prop, value, cellProperties) {
    Handsontable.renderers.TextRenderer.apply(this, arguments);
    td.style.fontWeight = 'bold';
};
var columnMap = {
    'CLOSED': 1,
    'LOG #': 2,
    'N1': 3,
    'PROBLEM_STATEMENT': 4,
    'ACTION': 5
};
const columnIndexArray = [
    null, // placeholder for index 0
    'CLOSED',
    'log_num',
    'N1',
    'PROBLEM_STATEMENT',
    'ACTION'
];
var debug = 0; //change to 1 for debug console logs
function debugPrint(message) {
    if (debug) {
        console.log(message);
    }
}

function prettyPrintJSON(jsonData) {
    const jsonString = JSON.stringify(jsonData, null, 2);
    debugPrint(jsonString);
}

var activeData;
var jsonData;
var user_data = [];
var current_cell;
document.addEventListener("DOMContentLoaded", function () {
    var isLoggedIn = false;
    var lockButton = document.getElementById('lockbtn');
    var unlockButton = document.getElementById('unlockbtn');
    var hot; // Declare hot as a global variable
    lockButton.addEventListener('click', cell_lock);
    unlockButton.addEventListener('click', cell_unlock);

    // Handle the form submission
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();

        var formData = new FormData(loginForm);

        fetch('login.php', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())  // Parse the response as JSON
            .then(data => {
                if (data.status === true) {
                    alert('Login successful!');
                    user_data = [data.username,
                    data.type]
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

    // Sends request to lock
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
            xhr.open("POST", "lock_main.php", true);
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.onreadystatechange = function () {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    var response = JSON.parse(xhr.responseText);
                    displayStatusMessage(response.status, response.message);
                }
            };
            xhr.send(JSON.stringify(target));
            debugPrint("Sent request");

        }
        else {
            debugPrint("WARNING: Invalid Credentials\n");
        }
        debugPrint("TEST--EOF");
    }
    // Sends request to lock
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
            xhr.open("POST", "lock_main.php", true);
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.onreadystatechange = function () {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    var response = JSON.parse(xhr.responseText);
                    displayStatusMessage(response.status, response.message);
                }
            };
            xhr.send(JSON.stringify(target));
            debugPrint("Sent request");

        }
        else {
            debugPrint("WARNING: Invalid Credentials\n");
        }
        debugPrint("TEST--EOF");
    }
    // Send message to user based on success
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
        setTimeout(function () {
            statusMessage.remove();
        }, 7000);
    }

    // Sends request to change cell text
    function updateDatabase() {

        var xhr = new XMLHttpRequest();
        xhr.open("POST", "update_mysql_main.php", true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                console.log(xhr.responseText);
            }
        };
        debugPrint("hellsdf");
        xhr.send(JSON.stringify([jsonData, user_data[0]]));
        debugPrint("Username before sending request " + user_data[0]);
        debugPrint("Sent request");
    }
    // Function to initialize or update the Handsontable
    function initializeTable(data) {
        fetch('mysql_JSON_main.php?p=' + Math.random())
            .then(response => response.json())
            .then(data => {
                jsonData = data;

                jsonData.forEach(row => {
                    if (row.COMMENTS) {
                        row.__children = [{
                            CLOSED: "<b>       Comments: </b>",
                            //N1: row.COMMENTS,
                            isChild: true

                        }];
                        row.state = 0; // Initialize state as contracted
                    }
                });

                activeData = JSON.parse(JSON.stringify(jsonData));

                // Contract nested rows initially
                activeData.forEach(row => {
                    if (row.__children && row.state === 0) {
                        row.__children = [];
                    }
                });

                var container = document.getElementById('hot');
                hot = new Handsontable(container, {
                    licenseKey: 'non-commercial-and-evaluation',
                    data: activeData,
                    rowHeaders: false,
                    colHeaders: [null, 'CLOSED?', 'LOG #', 'N1', 'PROBLEM STATEMENT', 'ACTIONS', 'app_ID (Read Only)', 'locked_cells (Read Only'],
                    columns: [
                        { data: null, renderer: buttonRenderer, readOnly: true },
                        {
                            data: 'CLOSED',
                            readOnly: !isLoggedIn,
                            type: 'dropdown',
                            source: ['YES', 'NO', 'TRACKING']
                        },
                        { data: 'log_num', renderer: 'html', readOnly: true },
                        { data: 'N1', readOnly: !isLoggedIn },
                        { data: 'PROBLEM_STATEMENT', readOnly: !isLoggedIn },
                        { data: 'ACTIONS', readOnly: !isLoggedIn },
                        { data: 'app_ID', readOnly: true }, //used for sorting
                        { data: 'locked_cells', readOnly: true }, //locked cells func
                    ],
                    colWidths: [50, 90, 50, 100, 300, 400, 200],
                    manualColumnMove: true,
                    autoWrapRow: true,
                    autoWrapCol: true,
                    nestedRows: true,
                    mergeCells: true,
                    bindRowsWithHeaders: true,
                    filters: true,
                    hiddenColumns: {
                        columns: [6, 7], // Hides last column
                        indicators: true // Show the indicators
                    },
                    comments: !isLoggedIn,
                    contextMenu: ['copy', 'commentsAddEdit', 'commentsRemove', 'commentsReadOnly'],
                    cells: function (row, col) {
                        var cellProperties = {};
                        var rowData = this.instance.getSourceDataAtRow(row);
                        if (rowData.isChild) {
                            cellProperties.readOnly = true; // Example: make child rows read-only
                            //debugPrint("rowData.isChild");
                            //debugPrint(rowData);
                            cellProperties.renderer = 'html'; // Apply custom renderer for child rows
                            if (col === 1) { // Disable dropdown for CLOSED column in child rows
                                cellProperties.type = 'text';
                            }
                            cellProperties.backgroundColor = '#d3d3d3'; // Change this color as needed
                        }
                        else { // re-enable parent row configs
                            if (col === 0) {
                                cellProperties.renderer = buttonRenderer;
                            }
                            if (col === 1) {
                                cellProperties.data = 'CLOSED';
                                cellProperties.type = 'dropdown';
                                cellProperties.source = ['YES', 'NO', 'TRACKING'];
                                cellProperties.readOnly = !isLoggedIn;
                                cellProperties.renderer = 'dropdown';
                            }
                        }


                        return cellProperties;
                    },

                    afterOnCellMouseDown: function (event, coords, TD) {
                        var cellMeta = hot.getCellMeta(coords.row, coords.col);
                        debugPrint("col[" + coords.col + "], row[" + coords.row + "] ");
                        debugPrint(jsonData[coords.row]['log_num']);
                        debugPrint(columnIndexArray[coords.col]);
                        current_cell = [jsonData[coords.row]['log_num'], columnIndexArray[coords.col]];
                        debugPrint(current_cell);
                        if (!(coords.col === 0 || coords.col === 2 || coords.col === 6)) {


                            //current_cell = [json]
                            if (event.detail === 2 && isLoggedIn && cellMeta.className !== 'locked-cell') {
                                hot.setCellMeta(coords.row, coords.col, 'readOnly', false);
                                hot.render();
                                hot.selectCell(coords.row, coords.col);
                                //hot.getActiveEditor().beginEditing();
                            }
                        }
                    },
                    afterChange: function (changes, source) {
                        if (source === 'edit' && changes) {
                            changes.forEach(([row, prop, oldValue, newValue]) => {
                                if (oldValue !== newValue) {
                                    if (prop === 'N1' && jsonData[row]['log_num'] === 'Comments') {
                                        jsonData[row]['COMMENTS'] = newValue;
                                    } else {
                                        jsonData[row][prop] = newValue;
                                    }
                                    debugPrint("Updating Dtabase");
                                    updateDatabase();
                                }
                            });
                        }
                    },
                });

                var mergeCellsPlugin = hot.getPlugin('mergeCells');
                function lockCellsBasedOnColumn(columnIndex) {
                    // Define a mapping of column names to their indices

                    debugPrint("in lockCells Function");
                    //debugPrint(data.length);
                    for (var rowIndex = 0; rowIndex < activeData.length; rowIndex++) {
                        var cellValue = jsonData[rowIndex]['locked_cells'];
                        debugPrint("bump 0." + rowIndex);
                        debugPrint(cellValue);

                        // Assuming inputString is '[true,"log_num","Problem Statement"]'
                        try {
                            // Use JSON.parse() to convert the string to an array
                            let parsedArray = JSON.parse(cellValue);
                            debugPrint(parsedArray);
                            // parsedArray will now be an actual JavaScript array
                            // You can now iterate through it or perform any operations needed
                            for (let i = 0; i < parsedArray.length; i++) {
                                console.log(parsedArray[i]);
                            }

                            // Return the parsed array if needed
                            cellValue = parsedArray;



                        } catch (error) {
                            // console.error('Error parsing array:', error);
                            // return []; // Return an empty array or handle the error as needed
                        }

                        if (cellValue) { debugPrint((cellValue[0])); }
                        if (Array.isArray(cellValue) /*&& cellValue[0] === true*/) {
                            debugPrint("bump 1." + rowIndex + ".b");
                            for (var i = 0; i < cellValue.length; i++) {
                                debugPrint("bump 1." + i);
                                var colNameToLock = cellValue[i];
                                var colIndexToLock = columnMap[colNameToLock];
                                debugPrint("Row[" + rowIndex + "] " + colNameToLock);
                                debugPrint(colIndexToLock);
                                if (colIndexToLock !== undefined) {
                                    debugPrint("locking cell " + columnMap[colNameToLock]);
                                    hot.setCellMeta(rowIndex, colIndexToLock, 'className', 'locked-cell');
                                    hot.render();
                                }
                            }
                        }
                    }
                    hot.render();
                }

                // Call the function on startup for a specific column index
                var columnToCheck = 7; // col 7 contains this info
                lockCellsBasedOnColumn(columnToCheck);



                function buttonRenderer(instance, td, row, col, prop, value, cellProperties) {
                    Handsontable.renderers.TextRenderer.apply(this, arguments);
                    if (instance.getSourceData()[row].__children) {
                        //debugPrint("Inside buttonRenderer");
                        td.innerHTML = '<button id="filter1" class="filter1-button"> + </button>';
                        td.querySelector('.filter1-button').addEventListener('click', function () {
                            var parent = instance.getSourceData()[row];
                            filterRows(parent, row);

                        });
                    }
                }

                function logRowsWithChildren(data) {
                    data.forEach((row, index) => {
                        if (row.__children && row.__children.length > 0) {
                            console.log(`Row ${index} has children:`, row);
                            row.__children.forEach((child, childIndex) => {
                                console.log(`  Child ${childIndex}:`, child);
                            });
                        }
                    });
                }

                function mergedRows(rev, state, length, mergedCells, nRows) {
                    //debugPrint("===mergedRows===");
                    if (state) { //contracting >
                        //debugPrint("state true");
                        for (var x = length - 1; x >= 0; x--) {
                            //debugPrint("x= " + x + ", rev= " + rev);
                            if (mergedCells[x]) {
                                var change = mergedCells[x].row;
                                //debugPrint("change = " + change);
                            }
                            if (change >= rev) {

                                if (change < nRows) {
                                    //debugPrint("nRows = "+nRows);
                                    //debugPrint("unmerging row[" + change + "]");
                                    mergeCellsPlugin.unmerge(change, 1, change, 2);
                                    mergeCellsPlugin.unmerge(change, 3, change, 5);
                                }
                                //debugPrint("merging row[" + (change - 1) + "]");
                                mergeCellsPlugin.merge(change - 1, 1, change - 1, 2);
                                mergeCellsPlugin.merge(change - 1, 3, change - 1, 5);
                            }

                        }
                    }
                    else { //expanding <
                        var last = 0;
                        var next = 0;
                        var start = 0;
                        for (var x = 0; x < length; x++) {
                            if (mergedCells[x]) {
                                var change = mergedCells[start].row;
                                if (change > rev && last != change) {

                                    next = change + 1;

                                    mergeCellsPlugin.unmerge(change, 1, change, 2);
                                    mergeCellsPlugin.unmerge(change, 3, change, 5);

                                    if (next < nRows) {

                                        mergeCellsPlugin.merge(next, 1, next, 2);
                                        mergeCellsPlugin.merge(next, 3, next, 5);
                                    }
                                    debugPrint(mergedCells);
                                    //}
                                    last = next;

                                    change = 0;
                                }
                                else {
                                    start++;
                                }

                            }

                        }
                    }

                }
                function filterRows(parent, row) {
                    var mergedCells = mergeCellsPlugin.mergedCellsCollection.mergedCells;
                    var num = parent.app_ID - 1;
                    var rev = row + 1;
                    var nRows = 0;
                    // debugPrint("1");
                    //debugPrint(mergedCells);
                    var state = parent.state;
                    //debugPrint("=============START=============");
                    if (state) { // if expanded, contract
                        debugPrint("Collapsing Row[" + rev + "]");

                        mergeCellsPlugin.unmerge(rev, 3, rev, 5);
                        //debugPrint("2");
                        //debugPrint(mergedCells);
                        mergeCellsPlugin.unmerge(rev, 1, rev, 2);
                        //debugPrint("unmerge row[" + rev + "]")
                        //debugPrint("3");
                        //debugPrint(mergedCells);
                        var flattenedData = jsonData[num].__children;

                        activeData[num].__children = flattenedData.filter(row => parseInt(row.N1) <= 0);

                        hot.updateSettings({ data: activeData });
                        activeData[num].state = 0;
                        nRows = hot.countRows();
                        //debugPrint("nRows = "+nRows);
                        mergedRows(rev, state, mergedCells.length, mergedCells, nRows);
                        hot.render();
                    } else { // if contracted, expand
                        debugPrint("Expending Row[" + rev + "]");

                        var expandedData = jsonData[num].__children;

                        activeData[num].__children = expandedData;

                        debugPrint("Parent row = "+num);


                        //debugPrint("2");
                        //debugPrint(mergedCells);

                        //debugPrint("3");
                        //debugPrint(mergedCells);
                        hot.updateSettings({ data: activeData });
                        debugPrint("merge row[" + rev + "]")
                        mergeCellsPlugin.merge(rev, 3, rev, 5);
                        mergeCellsPlugin.merge(rev, 1, rev, 2);
                        debugPrint(mergedCells);
                        nRows = hot.countRows();
                        debugPrint("nRows = " + nRows);
                        mergedRows(rev, state, mergedCells.length, mergedCells, nRows);
                        hot.render();
                        activeData[num].state = 1;
                    }
                    //debugPrint("Parent Row = " + row);

                    //debugPrint("4");


                    //logRowsWithChildren(activeData);
                }




            })
            .catch(error => console.error('Error fetching JSON:', error));
    }

    // Initial table setup

    function refreshTable() {
        const d = new Date();
        debugPrint("refreshing table at" + d.getSeconds());
        loadData();
    }

    function updateTable(data) {
        hot.loadData(data);
        hot.
            hot.render();
    }


    function loadData() {
        fetch('mysql_JSON_main.php?p=' + Math.random())
            .then(response => response.json())
            .then(data => {
                if (hot) {
                    updateTable(data);
                } else {
                    initializeTable(data);
                }
            })
            .catch(error => console.error('Error fetching data:', error));
    }


    // Load data initially
    loadData();
    // Refresh the table every 5 seconds
    debugPrint("before refreshTable()");
    //setInterval(refreshTable, 10000);
    //end of load
    // Load data initially

});