// R-ALAB 308.4.1: 
// Working with Data Collections

// Part 1: Refactoring Old Code

// When code is outdated or inefficient, it often goes through a process called “refactoring.” Refactoring code is the process of restructuring that code without changing its original behavior.

// For the first part of this assignment, revisit your code from ALAB 308.3.1, wherein you create a script that parsed CSVs. Now that you have knowledge of arrays and objects, how would you change your approach to this problem? Take a few minutes to examine and refactor the code before continuing.

// For reference, ALAB 308.3.1 is embedded below. The section on CSV parsing is “Part 3.”

// check oldcode.js for my previous code

// Part 1's refactored code:

let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;

let currentRow = [];
let currentCell = "";
for (let i = 0; i < str.length; i++) {
    let current = str[i];

    if (current === ",") {
        currentRow.push(currentCell);
        currentCell = "";
    } else if (current === "\n") {
        currentRow.push(currentCell);
        
        console.log(currentRow.join(', '));
        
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
    console.log(currentRow.join(', '));
}

