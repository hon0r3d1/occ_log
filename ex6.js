const tableData1 = [
    ['REQUESTOR:', 'John Doe', 'WORK GROUP:', 'Engineering', 'EXT/PHONE', 'john.doe@example.com']
];

const tableData2 = [
    ['DATE_TIME:', '2024-07-31 10:30:00', 'EOM:', 'EOM001', 'ECC LEAD:', 'Jane Smith']
];

const tableData3 = [
    ['PROBLEM STATEMENT:', 'The ESP (Electrostatic Precipitator) is showing signs of reduced efficiency, leading to higher particulate matter emissions.']
];

// Create table for Row 1
const hot1 = new Handsontable(document.getElementById('table-row-1'), {
    data: tableData1,
    colHeaders: false,
    rowHeaders: false,
    columns: [
        { width: 80 }, // Column A width
        { width: 200 }, // Column B width
        { width: 150 }, // Column C width
        { width: 180 }, // Column D width
        { width: 120 }, // Column E width
        { width: 220 } // Column F width
    ]
});

// Create table for Row 2
const hot2 = new Handsontable(document.getElementById('table-row-2'), {
    data: tableData2,
    colHeaders: false,
    rowHeaders: false,
    columns: [
        { width: 120 }, // Column A width
        { width: 180 }, // Column B width
        { width: 150 }, // Column C width
        { width: 160 }, // Column D width
        { width: 140 }, // Column E width
        { width: 200 } // Column F width
    ]
});

// Create table for Row 3
const hot3 = new Handsontable(document.getElementById('table-row-3'), {
    data: tableData3,
    colHeaders: false,
    rowHeaders: false,
    columns: [
        { width: 400 }, // Column A width
        { width: 0 }, // Column B width (hidden)
        { width: 0 } // Column C width (hidden)
    ]
});

// Repeat for other rows as needed...
