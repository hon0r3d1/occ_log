// Variables
var debug = 1; //change to 1 for debug console logs
// Ex: debugPrint("Helloworld"); ==> console: Helloworld
// \n character is included
function debugPrint(message) {
    if (debug) {
        console.log(message);
    }
}
var ECC_CALL_SHEET = [];
var activeData_;
var jsonData;
var user_data = [];
var current_cell;
var current_cell_pos;
var isLoggedIn = false; //default setting
var data1 = {};
// Now using activeData in the table data as placeholder for example, additional objects are included for demonstration
const activeData0 = {
    "LOG_NUM": "7",
    "REQUESTOR": "JOHN DOE",
    "WORK_GROUP": "ENGINEERING",
    "EXT_PHONE": "JOHN.DOE@example.com",
    "DATE_TIME": "2024-07-31 10:30:00",
    "EOM": "EOM001",
    "ECC_LEAD": "JANE SMITH",
    "N1": "N1-001",
    "PROCEDURE_": "PROC-123",
    "STEP": "STEP1: INITIAL SETUP",
    "FLOC_SYSTEM": "FLOC-456",
    "STOPPAGE_OF_WORK": "YES",
    "CRITICAL_PATH": "NO",
    "DISCOVERY": "YES",
    "FIELD_SUPPORT": "NO",
    "TAGS_REQUIRED": "YES",
    "TAG_AGENT": "AGENT X",
    "NOTIF_GENERATED": "YES",
    "NOTIF_NUM": "NOTIF-789",
    "PICTURES_TAKEN": "YES",
    "EXT": "123-456-7890",
    "APPLICABLE_BOARDS": "EIM, EOM",
    "REQUESTED_DELIVERABLE": "Detailed report including root cause analysis, suggested corrective actions, timeline for implementation, and cost estimates. The report should also cover potential risks associated with delayed action and include a comparison of alternative solutions.",
    "NEED_BY": "2024-08-31",
    "assigned_to": "JOHN SMITH",
    "COMMENTS": "The ESP (Electrostatic Precipitator) is showing signs of reduced efficiency, leading to higher particulate matter emissions."
};
const activeData1 = {
    "LOG_NUM": "8",
    "REQUESTOR": "ALICE JOHNSON",
    "WORK_GROUP": "OPERATIONS",
    "EXT_PHONE": "ALICE.JOHNSON@example.com",
    "DATE_TIME": "2024-08-02 14:45:00",
    "EOM": "EOM002",
    "ECC_LEAD": "ROBERT BROWN",
    "N1": "N1-002",
    "PROCEDURE_": "PROC-456",
    "STEP": "STEP2: SYSTEM DIAGNOSTICS",
    "FLOC_SYSTEM": "FLOC-789",
    "STOPPAGE_OF_WORK": "NO",
    "CRITICAL_PATH": "YES",
    "DISCOVERY": "NO",
    "FIELD_SUPPORT": "YES",
    "TAGS_REQUIRED": "NO",
    "TAG_AGENT": "AGENT Y",
    "NOTIF_GENERATED": "NO",
    "NOTIF_NUM": "NOTIF-123",
    "PICTURES_TAKEN": "NO",
    "EXT": "987-654-3210",
    "APPLICABLE_BOARDS": "OCC, DZ MECH",
    "REQUESTED_DELIVERABLE": "Comprehensive diagnostics report focusing on system performance issues, including identified bottlenecks and potential causes. The report should provide a recommended action plan with associated costs and implementation strategies.",
    "NEED_BY": "2024-09-05",
    "assigned_to": "Emily Davis",
    "COMMENTS": "The system diagnostics have revealed inconsistencies in the processing speed, which may affect overall production output."
};
const activeData2 = {
    "LOG_NUM": "11",
    "REQUESTOR": "MICHAEL LEE",
    "WORK_GROUP": "MAINTENANCE",
    "EXT_PHONE": "MICHAEL.LEE@example.com",
    "DATE_TIME": "2024-08-15 09:20:00",
    "EOM": "EOM003",
    "ECC_LEAD": "SUSAN WHITE",
    "N1": "N1-003",
    "PROCEDURE_": "PROC-789",
    "STEP": "STEP3: EQUIPMENT CALIBRATION",
    "FLOC_SYSTEM": "FLOC-101",
    "STOPPAGE_OF_WORK": "YES",
    "CRITICAL_PATH": "NO",
    "DISCOVERY": "YES",
    "FIELD_SUPPORT": "NO",
    "TAGS_REQUIRED": "YES",
    "TAG_AGENT": "AGENT Z",
    "NOTIF_GENERATED": "YES",
    "NOTIF_NUM": "NOTIF-456",
    "PICTURES_TAKEN": "YES",
    "EXT": "456-789-1234",
    "APPLICABLE_BOARDS": "DZ CIVIL, DZ ELEC, UNKNOWN",
    "REQUESTED_DELIVERABLE": "Calibration report detailing adjustments made to the equipment, calibration results, and any deviations from expected performance. The report should include recommendations for ongoing maintenance and potential upgrades to improve efficiency.",
    "NEED_BY": "2024-09-10",
    "assigned_to": "David Green",
    "COMMENTS": "During routine calibration, several instruments were found to be out of tolerance, which may impact future operations if not addressed promptly."
};
// Define activeData globally

var activeData3 = {};
// Function to fetch data and initialize activeData
function initializeData(log) {
    fetch(`item.php?log=${log}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Assign the response data to activeData3
            data1 = {
                "LOG_NUM": data.LOG_NUM || "",
                "REQUESTOR": data.REQUESTOR || "",
                "WORK_GROUP": data.WORK_GROUP || "",
                "EXT_PHONE": data.CONTACT || "",
                "DATE_TIME": data.DATE_TIME || "",
                "EOM": data.EOM || "",
                "ECC_LEAD": data.ECC_LEAD || "",
                "N1": data.N1 || "",
                "PROCEDURE_": data.PROCEDURE_ || "",
                "STEP": data.STEP || "",
                "FLOC_SYSTEM": data.FLOC_SYSTEM || "",
                "STOPPAGE_OF_WORK": data.STOPPAGE_OF_WORK || "",
                "CRITICAL_PATH": data.CRITICAL_PATH || "",
                "DISCOVERY": data.DISCOVERY || "",
                "FIELD_SUPPORT": data.FIELD_SUPPORT || "",
                "TAGS_REQUIRED": data.TAGS_REQUIRED || "",
                "TAG_AGENT": data.TAG_AGENT || "",
                "NOTIF_GENERATED": data.NOTIF_GENERATED || "",
                "NOTIF_NUM": data.NOTIF_NUM || "",
                "PICTURES_TAKEN": data.PICTURES_TAKEN || "",
                "EXT": data.EXT || "",
                "APPLICABLE_BOARDS": data.APPLICABLE_BOARDS || "",
                "REQUESTED_DELIVERABLE": data.REQUESTED_DELIVERABLE || "",
                "NEED_BY": data.NEED_BY || "",
                "assigned_to": data.assigned_to || "",
                "COMMENTS": data.COMMENTS || "",
                "CLOSED": data.CLOSED || "",
                "ACTIONS": data.ACTIONS || "",
                "locked_cells": data.locked_cells || ""
            };



            // Now activeData is populated with the response data
            console.log(data);


            tableData.push(tableData1);
            tableData.push(tableData2);
            tableData.push(tableData3);
            tableData.push(tableData4);
            tableData.push(tableData5);
            tableData.push(tableData6);
            tableData.push(tableData7);
            tableData.push(tableData8);
            tableData.push(tableData9);
            tableData.push(tableData10);
            tableData.push(tableData11);
            tableData.push(tableData12);
            tableData.push(tableData13);
            table_init(tableData);
            return data1;
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
}



// Update activeData based on the latest activeData3
const activeData = activeData1;

function table_init(data_array) {
    debugPrint("In Function table_init()");
    debugPrint(data_array);
    for (var x = 0; x < data_array.length; x++) {
        var z = 0; //used to keep track of header
        var row = [];
        //debugPrint("int x =" + x);
        //debugPrint("length of row =" + data_array[x][0].length);

        if (x == 2 || x == 10 || x == 12) {
            //these rows are treated differentlly, PROB STATEMENT, REQUEST DELIVERABLE, COMMENTS
            const cell = {};
            cell.readOnly = false;
            cell.value = data_array[x][0][0]; //returns what value the cell has
            cell.ID = findKeyByValue(cell.value); //Need the original key so we can reference for a php call
            cell.name = "R" + x + "." + cell.ID;
            cell.locked = false; //change me
            //debugPrint("temp =" + cell.value);
            //debugPrint("cell.ID = " + cell.ID);
            row.push(cell);

        } else {


            for (var y = 0; y < data_array[x][0].length; y++) {

                const cell = {};

                cell.locked = false;
                if (y % 2 != 0) {
                    cell.header = false;
                    cell.readOnly = false;
                    cell.value = data_array[x][0][y]; //returns what value the cell has
                    cell.ID = findKeyByValue(cell.value); //Need the original key so we can reference for a php call

                    cell.name = "R" + x + "." + cell.ID;
                } else {
                    cell.header = true;
                    z++;
                    cell.ID = "Header";
                    cell.name = "R" + x + ".H" + z;
                    cell.readOnly = true;
                    cell.locked = false; //change me
                }
                //debugPrint("temp =" + cell.value);
                //debugPrint("cell.ID = " + cell.ID);
                row.push(cell);
            }
        }





        ECC_CALL_SHEET.push(row);
    }
    debugPrint(ECC_CALL_SHEET);
}
console.log(activeData);

// activeData = activeData2; // activeData0, activeData1, activeData2 switch to see behavior changes
console.log(activeData3);

// Each Table Represents a row
var tableData1 = [
    ['REQUESTOR:', activeData3["REQUESTOR"], 'WORK GROUP:', activeData["WORK_GROUP"], 'EXT/PHONE:', activeData["EXT_PHONE"]]
];

var tableData2 = [
    ['DATE/TIME:', activeData["DATE_TIME"], 'EOM:', activeData["EOM"], 'ECC LEAD:', activeData["ECC_LEAD"]]
];

var tableData3 = [

    [activeData["COMMENTS"]]
];

var tableData4 = [
    ['WORK ORDER-OP:', activeData2["N1"], 'PROCEDURE:', activeData["PROCEDURE_"], 'STEP:', activeData["STEP"]]
];

var tableData5 = [
    ['FLOC/SYSTEM:', activeData["FLOC_SYSTEM"]]
];

var tableData6 = [
    ['STOPPAGE OF WORK?', activeData["STOPPAGE_OF_WORK"], 'CRITICAL PATH?', activeData["CRITICAL_PATH"]]
];

var tableData7 = [
    ['DISCOVERY?', activeData["DISCOVERY"], 'FIELD SUPPORT?', activeData["FIELD_SUPPORT"]]
];

var tableData8 = [
    ['NOTIF. GENERATED', activeData["NOTIF_GENERATED"], 'TAGS REQUIRED?', activeData["TAGS_REQUIRED"], 'TAG AGENT:', activeData["TAG_AGENT"]]
];

var tableData9 = [
    ['NOTIF. #:', activeData["NOTIF_NUM"], 'PICTURES TAKEN?', activeData["PICTURES_TAKEN"], 'EXT:', activeData["EXT"]]
];

var tableData10 = [
    ["APPLICABLE BOARD(S):", activeData["APPLICABLE_BOARDS"]]
];

var tableData11 = [
    [activeData["REQUESTED_DELIVERABLE"]]
];

var tableData12 = [
    ['NEED BY:', activeData["NEED_BY"], 'ASSIGNED TO:', activeData["assigned_to"]]
];

var tableData13 = [
    [activeData["COMMENTS"]]
];
var tableData = [];


//debugPrint(tableData);
// Max Width 8.5" ≅　816px; 7.5" with 0.5" margins left and right ≅ 720
// Adjust Column widths as necessary to depending on data such as names, emails, etc.
const options = [{
    label: 'EIM',
    id: 'EIM'
}, {
    label: 'EOM',
    id: 'EOM'
}, {
    label: 'OCC',
    id: 'OCC'
}, {
    label: 'DZ MECH',
    id: 'DZ_MECH'
}, {
    label: 'DZ CIVIL',
    id: 'DZ_CIVIL'
}, {
    label: 'DZ ELEC',
    id: 'DZ_ELEC'
}, {
    label: 'UNKNOWN',
    id: 'UNKNOWN'
}, {
    label: 'NONE',
    id: 'NONE'
}];
// Custom Renderer to mimic Template for Applicable Boards
const checkboxRenderer = function(instance, td, row, col, prop, value, cellProperties) {
    Handsontable.renderers.TextRenderer.call(this, instance, td, row, col, prop, value, cellProperties);
    // Use commas as the delimiter to avoid issues with spaces
    let selectedOptions = value ? value.split(',').map(v => v.trim()) : [];

    td.innerHTML = options.map(option => `
                    <label>
                        <input type="checkbox" name="${option.id}-${row}-${col}" value="${option.label}" ${selectedOptions.includes(option.label) ? 'checked' : ''}>
                        ${option.label}
                    </label>
                `).join(' ').replace(/\s+/g, ' ').trim(); // Clean up extra spaces and newlines

    const checkboxes = td.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            selectedOptions = Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);
            instance.setDataAtCell(row, col, selectedOptions.join(', ').replace(/\s+/g, ' ').trim()); // Clean up selected options and use comma as delimiter
        });
    });

    return td;
};
// Custom Renderer to mimic Template for 'YES ☐ NO ☐' response
const yesNoCheckboxRenderer = function(instance, td, row, col, prop, value, cellProperties) {
    Handsontable.renderers.TextRenderer.call(this, instance, td, row, col, prop, value, cellProperties);

    td.innerHTML = `
                    <div class="checkbox-container">
                        <label>YES <input type="checkbox" name="yesno-${row}-${col}" value="YES" ${value === 'YES' ? 'checked' : ''}></label>
                        <label>NO <input type="checkbox" name="yesno-${row}-${col}" value="NO" ${value === 'NO' ? 'checked' : ''}></label>
                    </div>
                `.replace(/\s+/g, ' ').trim(); // Remove extra spaces and newlines

    // Only 1 Check Box or Neither can be selected. 

    const yesInput = td.querySelector('input[value="YES"]');
    const noInput = td.querySelector('input[value="NO"]');

    yesInput.addEventListener('change', () => {
        if (yesInput.checked) {
            noInput.checked = false;
            instance.setDataAtCell(row, col, 'YES');
        } else {
            instance.setDataAtCell(row, col, '');
        }
    });

    noInput.addEventListener('change', () => {
        if (noInput.checked) {
            yesInput.checked = false;
            instance.setDataAtCell(row, col, 'NO');
        } else {
            instance.setDataAtCell(row, col, '');
        }
    });

    return td;
};

document.addEventListener("DOMContentLoaded", function() { //Action on Page Load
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
                    user_data = [data.username, data.type]
                        //debugPrint(user_data);
                    debugPrint("Username = " + user_data[0] + " , Type= " + user_data[1]);
                    modal.style.display = 'none';
                    isLoggedIn = true;
                    //debugPrint("TEST--");
                    // Array of Handsontable instances


                    // Example usage
                    updateConditionalSettings(isLoggedIn); // Update settings for hots 3-9, 11
                    updateSpecialSettings(isLoggedIn); // Update settings for hots 2, 10, 12

                    //updateTable(); // Update the table to make it editable
                } else {
                    alert('Login failed! Please check your username and password.');
                    isLoggedIn = false;
                }
            })
            .catch(error => console.error('Error:', error));
    });
});


function posTo_ID(pos) {
    var x = pos[0];
    var y = pos[1];
    //console.log("x = " + x + " | y = " + y);

    if (y) {
        var cell_ID = ECC_CALL_SHEET[x][y].ID;

    }

    return cell_ID;
}

function afterOnCellMouseDown(event, coords, TD, hot, row) {

    current_cell_pos = [row - 1, coords.col];
    //debugPrint("In func afterOnCellMouseDown()");
    //debugPrint("Loggen In = " + isLoggedIn);
    debugPrint("Current Cell Position = " + current_cell_pos);
    //debugPrint("Cell ID = " + posTo_ID(current_cell_pos));

    //debugPrint(hot);
    hot.selectCell(row, coords.col);
    //debugPrint(!isLoggedIn);
}

function afterChange(changes, source) {
    if (source === 'edit' && changes) {
        changes.forEach(([row, prop, oldValue, newValue]) => {
            debugPrint("oldValue," + oldValue + " newValue," + newValue)
            if (oldValue.trimStart() !== newValue.trimStart()) {

                debugPrint("current cell position");
                debugPrint(current_cell_pos);
                var col_name = posTo_ID(current_cell_pos);


                activeData[col_name] = newValue;



                debugPrint("Updating Dtabase");
                debugPrint(activeData);
                //updateDatabase();
            }
        });
    }
}


// Create table for Row 1: Requestor, Work Group, EXT/PHONE
var hot1 = new Handsontable(document.getElementById('table-row-1'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData1,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 84,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 194,
            readOnly: !isLoggedIn,
        }, // Column 2 width
        {
            width: 98,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 110,
            readOnly: !isLoggedIn,
        }, // Column 4 width
        {
            width: 82,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 5 width
        {
            width: 152,
            readOnly: !isLoggedIn,
        } // Column 6 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 1);
    },
    // Other configurations
});
// Create table for Row 2: DATE/TIME, EOM, ECC LEAD
const hot2 = new Handsontable(document.getElementById('table-row-2'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData2,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 84,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 194,

            className: 'bottom-border',
            readOnly: !isLoggedIn,
        }, // Column 2 width
        {
            width: 98,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 110,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        }, // Column 4 width
        {
            width: 82,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 5 width
        {
            width: 152,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        } // Column 6 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 2);
    },
    // Other configurations
});

// Create table for Row 3: PROBLEM STATEMENT
const hot3 = new Handsontable(document.getElementById('table-row-3'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData3,
    colHeaders: ['PROBLEM STATEMENT'],
    rowHeaders: false,
    columns: [{
            width: 720,
            readOnly: !isLoggedIn,

        },

    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 3);
    },
    // Other configurations


});
// Create table for Row 4: WORK ORDER-OP, PROCEDURE, STEP
const hot4 = new Handsontable(document.getElementById('table-row-4'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData4,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 170,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        }, // Column 2 width
        {
            width: 98,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 110,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        }, // Column 4 width
        {
            width: 82,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 5 width
        {
            width: 140,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        } // Column 6 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 4);
    },
    // Other configurations
});

// Create table for Row 5: FLOC/SYSTEM
const hot5 = new Handsontable(document.getElementById('table-row-5'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData5,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 600,
            readOnly: !isLoggedIn,
            className: 'bottom-border',
        } // Column 2 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 5);

    }, // Other configurations
});

// Create table for Row 6: STOPPAGE OF WORK, CRITICAL PATH
const hot6 = new Handsontable(document.getElementById('table-row-6'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData6,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 150,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer, // HandsOnTable lets you create you own renderer for cells.
        }, // Column 2 width
        {
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        } // Column 4 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 6);
    },
    // Other configurations
});
var row;
// Create table for Row 7: DISCOVERY?, FIELD SUPPORT?
const hot7 = new Handsontable(document.getElementById('table-row-7'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData7,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 150,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        }, // Column 2 width
        {
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width,
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        } // Column 4 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, hot7, 7);
    },
    // Other configurations
});

// Create table for Row 8: NOTIF. GENERATED, TAGS REQUIRED?
const hot8 = new Handsontable(document.getElementById('table-row-8'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData8,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 150,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        }, // Column 2 width
        {
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        }, // Column 4 width
        {
            width: 80,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 5 width
        {
            width: 130,
            readOnly: !isLoggedIn,
        } // Column 6 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 8);
    },
    // Other configurations
});

// Create table for Row 9: NOTIF. X, PICTURES TAKEN?
const hot9 = new Handsontable(document.getElementById('table-row-9'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData9,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 80,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 190,
            readOnly: !isLoggedIn,
        }, // Column 2 width
        {
            width: 120,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 120,
            readOnly: !isLoggedIn,
            className: 'no-border', // No borders
            renderer: yesNoCheckboxRenderer,
        }, // Column 4 width
        {
            width: 80,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 5 width
        {
            width: 130,
            readOnly: !isLoggedIn,
        } // Column 6 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 9);
    },
    // Other configurations
});

// Create table for Row 10: APPLICABLE BOARD(S)
const hot10 = new Handsontable(document.getElementById('table-row-10'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData10,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 150,
            readOnly: true,
            className: 'no-border' // No borders

        }, {
            width: 570,
            readOnly: !isLoggedIn,
            renderer: checkboxRenderer,
        }

    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 10);
    },
    // Other configurations
});

// Create table for Row 11: REQUESTED DELIVERABLE
const hot11 = new Handsontable(document.getElementById('table-row-11'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData11,
    colHeaders: false,
    rowHeaders: false,
    colHeaders: ['REQUESTED DELIVERABLE'],
    columns: [{
            width: 720,
            readOnly: !isLoggedIn,

        },

    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 11);
    },
    // Other configurations
});

// Create table for Row 12: NEED BY, ASSIGNED TO
const hot12 = new Handsontable(document.getElementById('table-row-12'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData12,
    colHeaders: false,
    rowHeaders: false,
    columns: [{
            width: 70,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 1 width
        {
            width: 240,
            readOnly: !isLoggedIn,
        }, // Column 2 width
        {
            width: 100,
            readOnly: true,
            className: 'no-border' // No borders
        }, // Column 3 width
        {
            width: 310,
            readOnly: !isLoggedIn,
        } // Column 4 width
    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 12);
    },
    // Other configurations
});

// Create table for Row 13: COMMENTS
const hot13 = new Handsontable(document.getElementById('table-row-13'), {
    licenseKey: 'non-commercial-and-evaluation',
    data: tableData13,
    colHeaders: false,
    rowHeaders: false,
    colHeaders: ['COMMENTS'],
    columns: [{
            width: 720,
            readOnly: !isLoggedIn,

        },

    ],
    afterOnCellMouseDown: function(event, coords, TD) {
        afterOnCellMouseDown(event, coords, TD, this, 13);
    },
    // Other configurations
});
// Repeat for other rows as needed...
// Define cell properties based on login status
const hotInstances = [hot1, hot2, hot4, hot5, hot6, hot7, hot8, hot9, hot10, hot12]; // Instances with conditional logic
const specialHotInstances = [hot3, hot11, hot13]; // Instances with readOnly set unconditionally
hotInstances.forEach(hot => {
    hot.updateSettings({
        afterChange: afterChange
    });
});
specialHotInstances.forEach(hot => {
    hot.updateSettings({
        afterChange: afterChange
    });
});
// Initialize Handsontable instances with the afterChange hook




// Function to apply updateSettings for Handsontable instances with conditional logic
function updateConditionalSettings(isLoggedIn) {
    hotInstances.forEach((hotInstance) => {
        hotInstance.updateSettings({
            cells: function(row, col) {
                if (col % 2 != 0) { // Apply only to odd columns
                    const cellMeta = {};
                    if (posTo_ID([row, col]).ID != "Header") {
                        cellMeta.readOnly = !isLoggedIn;
                        //debugPrint("posTo_ID([" + row + "," + col + "]).ID = " + posTo_ID([row, col]).ID)
                    }
                    return cellMeta;
                }
            }
        });
    });
}

// Function to apply updateSettings for special Handsontable instances without conditions
function updateSpecialSettings(isLoggedIn) {
    specialHotInstances.forEach((hotInstance) => {
        hotInstance.updateSettings({
            cells: function(row, col) {
                return { readOnly: !isLoggedIn };
            }
        });
    });
}

function findKeyByValue(value) {
    for (const [key, val] of Object.entries(activeData)) {
        if (val === value) {
            return key;
        }
    }
    return null; // return null if no match is found
}

function loadData(log) {
    //currently only initializes table
    activeData3 = initializeData(log);
    console.log(activeData3);
    // FIXME: Add Cause Where Table Updates

}
// Get log_num from the query string
//const urlParams = new URLSearchParams(window.location.search);
//const logNum = urlParams.get('log');
// Load data initially
var log_Num = 7;
loadData(log_Num);
