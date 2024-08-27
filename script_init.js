var boldRenderer = function(instance, td, row, col, prop, value, cellProperties) {
    Handsontable.renderers.TextRenderer.apply(this, arguments);
    td.style.fontWeight = 'bold';
};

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
            differences.push({ index: i, char1: trimmedStr1[i], char2: trimmedStr2[i] });
        }
    }

    // Check for extra characters in the longer string
    if (trimmedStr1.length !== trimmedStr2.length) {
        const longerStr = trimmedStr1.length > trimmedStr2.length ? trimmedStr1 : trimmedStr2;
        for (let i = minLength; i < maxLength; i++) {
            differences.push({ index: i, char1: trimmedStr1[i] || '', char2: trimmedStr2[i] || '' });
        }
    }

    if (differences.length > 0) {
        console.log("Differences found at the following positions:");
        differences.forEach(({ index, char1, char2 }) => {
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
var activeData; //holds the data shown in the table to the user
var jsonData; //holds a copy of activeData
var user_data = []; //will hold username && account type
var current_cell;
var current_cell_pos;
document.addEventListener("DOMContentLoaded", function() {
    var isLoggedIn = false;
    var lockButton = document.getElementById('lockbtn');
    var unlockButton = document.getElementById('unlockbtn');
    var hot; // Declare hot as a global variable
    lockButton.addEventListener('click', cell_lock);
    unlockButton.addEventListener('click', cell_unlock);
    var mergeCellsPlugin;
    // These functions support the variable ECC_LOG[]
    // Array to Keep Track of Table's Config
    var ECC_TABLE = [];

    // Function to create the initial ECC_TABLE
    function table_init(data_array) {
        //debugPrint("In function table_init()");
        for (var x = 0; x < data_array.length; x++) {
            var row = [];

            for (var y = 0; y < +5; y++) {
                const cell = {};
                cell.name = "R" + x + "." + Object.keys(data_array[x])[y];
                cell.locked = false;
                // readOnly = true if log_num
                if (y == 1) { cell.readOnly = true; } else { cell.readOnly = false; }
                cell.mergedCells = false;
                cell.isMerged = false;
                row.push(cell);
            }
            ECC_TABLE.push(row);

        }
        //debugPrint(ECC_TABLE);
    }

    // Function to move a cell in the table, **need to know current pos of cells [row, col]
    function render_table(ECC_TABLE) {

        //debugPrint("In function render_table()\n");
        //const mergeCellsPlugin = hot.getPlugin('mergeCells');
        const mergedCells = mergeCellsPlugin.mergedCellsCollection.mergedCells;

        // Iterate through the merged cells and unmerge each one
        while (mergedCells.length > 0) {
            const mergedCell = mergedCells[0];
            debugPrint("Merged Cells Array of length: " + mergedCells.length);
            debugPrint(mergedCell.row);
            //debugPrint(mergedCell.col);

            mergeCellsPlugin.unmerge(mergedCell.row, 3, mergedCell.row, 5);
            mergeCellsPlugin.unmerge(mergedCell.row, 1, mergedCell.row, 2);
        }
        // iterate through each row
        for (var x = 0; x < ECC_TABLE.length; x++) {
            // iterate through each cell
            var z = 0; // counter for merge cell actions
            for (var y = 0; y < ECC_TABLE[x].length; y++) {


                //debugPrint("Current Cell : " + ECC_TABLE[x][y].name + " Pos: " + x + "," + y + "\n");
                // Condition 1: Locked Cell - Cells may be locked if designated by a previous user
                if (ECC_TABLE[x][y].locked) {
                    //debugPrint("Cell : " + ECC_TABLE[x][y].name + " is locked (" + x + "," + y + ")");
                    cell_attribute(x, (y + 1), "locked", true);
                    hot.setCellMeta(x, (y + 1), 'className', 'locked-cell');
                } else {
                    cell_attribute(x, (y + 1), "locked", false);
                    const currentClassName = hot.getCellMeta(x, (y + 1)).className;
                    if (currentClassName && currentClassName.includes('locked-cell')) {
                        const newClassName = currentClassName.replace('locked-cell', '').trim();
                        hot.setCellMeta(x, (y + 1), 'className', newClassName);
                        // Re-render the table to apply the changes
                    }
                }
                // Condition 2: Merged Cell - Cells will merge/ unmerge depending on if a row is contracted or not  
                if (ECC_TABLE[x][y].mergedCells) {

                    debugPrint("Cell : " + ECC_TABLE[x][y].name + " is merged(" + x + "," + y + ")");
                    //var rev = parseInt(ECC_TABLE[x - 1][0].name.slice(1, 2))+1;


                    //debugPrint(jsonData[3]);
                    if (z == 0) { // This creates the child row
                        //debugPrint("activeData[" + x + "]");
                        //debugPrint(activeData[x]);
                        //var num = ECC_TABLE[x - 1][y].parent;
                        //var rev = num + 1;
                        //debugPrint("Rev = " + rev + ", num = " + num);
                        mergeCellsPlugin.merge(x, 3, x, 5);
                        mergeCellsPlugin.merge(x, 1, x, 2);
                        ECC_TABLE[x][y].isMerged = true;

                        //activeData[x].state = 1;
                    }
                    z++;




                    //debugPrint("nRows = " + nRows);



                } else {

                }
                hot.render();
                // Condition 2: Merged Cell - Cells will merge/ unmerge depending on if a row is contracted or not

                // Condition 3: Read Only - Certain Cells are read only since they provide a different function

            }

        }



        // Render table when complete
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

    // TODO: Add event listener for inserting rows/deleting rows ** REQUIRE ADMIN?, rows are added at the end
    function insert_into(above, action, parent_row) {
        //debugPrint("function insert_into()");
        //debugPrint("Action is : "+action);
        if (action == 'expand') {
            var row = [];
            //debugPrint("Domain Expansion");
            for (var y = 0; y < 3; y++) {
                const cell = {};
                //debugPrint("Above = " + above + ", parent_row = " + parent_row);
                var prefix = rowby_pos([above - 1, 0])[0];
                if (y == 0) {

                    cell.name = prefix + ' ';
                    cell.locked = false;
                    cell.readOnly = true;
                    cell.isMerged = false;
                    //debugPrint("Creating Parent Row = " + parent_row);
                } else if (y == 1) {

                    cell.name = prefix + 'Comment_header';
                    cell.locked = false;
                    cell.mergedCells = [1, 2];
                    cell.readOnly = true;
                    cell.parent = parent_row;
                    cell.isMerged = false;
                } else {

                    cell.name = prefix + 'COMMENTS';
                    cell.locked = false;
                    cell.mergedCells = [3, 5];
                    cell.readOnly = false;
                    cell.isMerged = false;
                }
                row.push(cell);
            }
            // Compiles a new table similar to the old
            var newTable = [];
            for (var x = 0; x < ECC_TABLE.slice(0, above).length; x++) {
                newTable.push(ECC_TABLE.slice(0, above)[x]);
            }

            newTable.push(row);

            for (var x = 0; x < ECC_TABLE.slice(above).length; x++) {
                newTable.push(ECC_TABLE.slice(above)[x]);
            }

        } else if (action == 'contract') {
            //debugPrint("Contraction");
            var newTable = [];
            for (var x = 0; x < ECC_TABLE.slice(0, above).length; x++) {
                newTable.push(ECC_TABLE.slice(0, above)[x]);
            }
            for (var x = 0; x < ECC_TABLE.slice(above + 1).length; x++) {
                newTable.push(ECC_TABLE.slice(above + 1)[x]);
            }

        }
        ECC_TABLE = newTable;
        console.log(ECC_TABLE);
    }

    // Update the attribute of a cell; merged, locked, etc
    function cell_attribute(row, col, attribute, value) {
        //debugPrint("Attribute is " + attribute);
        ECC_TABLE[row][col - 1][attribute] = value;
    }
    // Add event listener for inserting rows/deleting rows ** REQUIRE ADMIN?, rows are added at the end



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
            var target = { //sends cell data + user_data[]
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
            console.log("WARNING: Invalid Credentials\n");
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
    function initializeTable() {
        fetch('mysql_JSON.php?p=' + Math.random())
            .then(response => response.json())
            .then(data => {
                jsonData = data;

                jsonData.forEach(row => {
                    if (row.COMMENTS) {
                        row.__children = [{
                            CLOSED: "<b>       Comments: </b>",
                            N1: row.COMMENTS,
                            readOnly: !isLoggedIn,
                            isChild: true


                        }];
                        row.state = 0; // Initialize state as contracted
                    }
                });

                activeData = JSON.parse(JSON.stringify(jsonData));
                debugPrint("Active Data");
                //debugPrint(activeData);
                table_init(activeData);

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
                        {
                            data: 'log_link',
                            readOnly: true
                        },

                        { data: 'N1', readOnly: !isLoggedIn },
                        { data: 'PROBLEM_STATEMENT', readOnly: !isLoggedIn },
                        { data: 'ACTIONS', readOnly: !isLoggedIn },
                        { data: 'app_ID', readOnly: true }, //used for sorting
                        { data: 'locked_cells', readOnly: true }, //locked cells func
                        { //data remains here primarily for function calls
                            data: 'log_num',
                            readOnly: true
                        },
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
                        columns: [6, 7, 8], // Hides last column
                        //indicators: true // Show the indicators
                    },
                    comments: !isLoggedIn,
                    contextMenu: ['copy', 'commentsAddEdit', 'commentsRemove', 'commentsReadOnly'],
                    cells: function(row, col) {
                        var cellProperties = {};
                        var rowData = this.instance.getSourceDataAtRow(row);
                        if (rowData.isChild) {
                            //var row_new = parseInt(rowby_pos(current_cell_pos[0] + 1,current_cell_pos[1]).slice(1, 2)[0]);

                            if (col === 3) {
                                cellProperties.readOnly = !isLoggedIn;

                            } else {

                                cellProperties.readOnly = true;
                            }
                            // Example: make child rows read-only
                            //debugPrint("rowData.isChild");
                            //debugPrint(rowData);
                            cellProperties.renderer = 'html'; // Apply custom renderer for child rows
                            if (col === 1) { // Disable dropdown for CLOSED column in child rows
                                cellProperties.type = 'text';
                            }

                        } else { // re-enable parent row configs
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
                            if (col === 2) {
                                cellProperties.renderer = 'html';
                            }
                        }


                        return cellProperties;
                    },

                    afterOnCellMouseDown: function(event, coords, TD) {
                        var cellMeta = hot.getCellMeta(coords.row, coords.col);


                        current_cell_pos = [coords.row, coords.col];
                        console.log("Current Cell Position:" + current_cell_pos);
                        var row_new = parseInt(rowby_pos(current_cell_pos)[0].slice(1, 2));
                        var col_name = rowby_pos(current_cell_pos)[1];
                        //console.log(ECC_TABLE[row_new]);


                        //console.log(coords.col);

                        current_cell = [jsonData[row_new]['log_num'], columnIndexArray[coords.col]];
                        //console.log("Cell Registering");


                        if (!(coords.col === 0 || coords.col === 2 || coords.col === 6)) {

                            //if((coords.col !==3 && col_name ==='COMMENTS' ))
                            if (event.detail === 2 && isLoggedIn && (cellMeta.className !== 'locked-cell')) {
                                console.log(col_name);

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

                mergeCellsPlugin = hot.getPlugin('mergeCells');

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



                function buttonRenderer(instance, td, row, col, prop, value, cellProperties) {
                    Handsontable.renderers.TextRenderer.apply(this, arguments);
                    if (instance.getSourceData()[row].__children) {
                        //debugPrint("Inside buttonRenderer");
                        td.innerHTML = '<button id="filter1" class="filter1-button"> + </button>';
                        td.querySelector('.filter1-button').addEventListener('click', function() {
                            var parent = instance.getSourceData()[row];
                            filterRows(parent, row);

                        });
                    }
                }

                function logRowsWithChildren(data) {
                    data.forEach((row, index) => {
                        if (row.__children && row.__children.length > 0) {
                            // console.log(`Row ${index} has children:`, row);
                            row.__children.forEach((child, childIndex) => {
                                // console.log(`  Child ${childIndex}:`, child);
                            });
                        }
                    });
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
                        //debugPrint("Collapsing Row[" + rev + "]");
                        action = "contract";
                        debugPrint("Action is :" + action);
                        insert_into(rev, action, num);
                        render_table(ECC_TABLE);

                        var flattenedData = jsonData[num].__children;
                        activeData[num].__children = flattenedData.filter(row => parseInt(row.N1) <= 0);

                        hot.updateSettings({ data: activeData });
                        activeData[num].state = 0;

                    } else { // if contracted, expand
                        debugPrint("Expending Row[" + rev + "]");
                        debugPrint("Parent row = " + num);

                        var expandedData = jsonData[num].__children;
                        activeData[num].__children = expandedData;
                        hot.updateSettings({ data: activeData });
                        action = "expand";
                        debugPrint("Action is :" + action);
                        insert_into(rev, action, num);
                        render_table(ECC_TABLE);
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

    // FIXME: Impliment way for table to refresh to active data
    function refreshTable() {
        const d = new Date();
        debugPrint("refreshing table at" + d.getSeconds());
        loadData();
    }
    /* FIXME: Update the existing table, do not change current cell being edited nor the users layout 
              of the table
    */
    function updateTable(data) {
        hot.loadData(data);
        hot.
        hot.render();
    }


    function loadData() {
        fetch('mysql_JSON.php?p=' + Math.random())
            .then(response => response.json())
            .then(data => {
                if (hot) {
                    updateTable(data);
                } else {
                    initializeTable();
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
