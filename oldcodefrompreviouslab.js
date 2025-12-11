// Starting string - input
let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26`;

// Variables - to store data
let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";
// Tracks number of commas encountered in the current row / which cell we are on
let commas = 0;

// Looped over entire string.
for (let i = 0; i < str.length; i++) {
  // Saving value current char at the current index into a variable to make easier to use.
  let current = str[i];

  if (current == ",") {
    // Move to the next cell
    commas++;
  } else if (current == "\n") {
    // **Action 1: Log the completed row**
    console.log(cell1, cell2, cell3, cell4);

    // **Action 2: Print all cells & reset cell/comma values for next line**
    commas = 0;
    cell1 = "";
    cell2 = "";
    cell3 = "";
    cell4 = "";
  } else {
    // For all other chars (data)
    // Add data to the correct cell based on the number of commas seen
    if (commas == 0) {
      // If 0 commas, add current char to the first cell
      cell1 += current;
    } else if (commas == 1) {
      cell2 += current;
    } else if (commas == 2) {
      cell3 += current;
    } else {
      cell4 += current;
    }
  }
}


if (cell1.length > 0) {
    // Check if the last row actually contains data before logging
    console.log(cell1, cell2, cell3, cell4);
}