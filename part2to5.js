// part 2
let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;

let result2DArray = [];

let currentRow = [];
let currentCell = "";
let columnCount = 0;

for (let i = 0; i < str.length; i++) {
    let current = str[i];

    if (current === ",") {

        currentRow.push(currentCell);
        currentCell = "";
    } else if (current === "\n") {
        currentRow.push(currentCell);

        result2DArray.push(currentRow);

        if (columnCount === 0) {
            columnCount = currentRow.length;
        }

        currentRow = [];
        currentCell = "";
    } else {
        currentCell += current;
    }
}

if (currentCell.length > 0) {
    currentRow.push(currentCell);
}
if (currentRow.length > 0) {
    result2DArray.push(currentRow);
}

if (result2DArray.length > 0) {
    columnCount = result2DArray[0].length;
}

console.log("--- Part 2 Result (2D Array) ---");
console.log(result2DArray);
console.log(`Calculated Column Count: ${columnCount}`);

//part 3

const headers = result2DArray[0].map(header => header.toLowerCase());

let arrayOfObjects = [];

for (let i = 1; i < result2DArray.length; i++) {
    const row = result2DArray[i];
    const obj = {};

    for (let j = 0; j < row.length; j++) {
        const key = headers[j];
        const value = row[j];
        obj[key] = value;
    }

    arrayOfObjects.push(obj);
}

console.log("--- Part 3 Result (Array of Objects) ---");
console.log(arrayOfObjects);

// part 4

arrayOfObjects.pop();
console.log("--- Part 4, Step 1: After pop() ---");
const barry = { id: "48", name: "Barry", occupation: "Runner", age: "25" };
arrayOfObjects.splice(1, 0, barry);
console.log("--- Part 4, Step 2: After splice() ---");

const bilbo = { id: "7", name: "Bilbo", occupation: "None", age: "111" };
arrayOfObjects.push(bilbo);
console.log("--- Part 4, Step 3: Final Manipulated Array ---");
console.log(arrayOfObjects);

let totalAge = 0;


for (let i = 0; i < arrayOfObjects.length; i++) {
    const age = parseInt(arrayOfObjects[i].age);
    totalAge += age;
}

// calculate average
const averageAge = totalAge / arrayOfObjects.length;

console.log("--- Part 4, Average Age Calculation ---");
console.log(`Total Age: ${totalAge}`);
console.log(`Number of People: ${arrayOfObjects.length}`);
console.log(`Average Age: ${averageAge.toFixed(2)}`); // round to 2 decimal places

//part 5

// starting from arrayOfObjects from part 4

let csvString = "";


const finalHeaders = Object.keys(arrayOfObjects[0]);


csvString += finalHeaders.map(h => h.toUpperCase()).join(",");
csvString += "\n";

for (let i = 0; i < arrayOfObjects.length; i++) {
    const obj = arrayOfObjects[i];
    const rowValues = [];
    

    for (let j = 0; j < finalHeaders.length; j++) {
        const header = finalHeaders[j];
        rowValues.push(obj[header]);
    }
    
    csvString += rowValues.join(",");
    
    if (i < arrayOfObjects.length - 1) {
        csvString += "\n";
    }
}

console.log("--- Part 5 Result (Back to CSV) ---");
console.log(csvString);