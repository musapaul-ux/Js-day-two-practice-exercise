// part 1 String concatention using + operator

let dealerName = "Thomas";
let location = "Luwero";
let product = "Pineapples";

let message = "\nHello " + dealerName + ", we would like to oerder some " + product + " from your location in " + location + ".\n";

// log out the message.
console.log(message);
// Output: Hello Thomas, we would like to oerder some Pineapples from your location in Luwero.


// part 2 string concatenation using template literals.
let dealerName2 = "Sarah";
let location2 = "Kampala";
let product2 = "Mangoes";

const dealerInfo = `Name: ${dealerName2} | Location: ${location2} | product: ${product2} \n`;

// log delaer information
console.log(dealerInfo);
// Output: Name: Sarah | Location: Kampala | product: Mangoes

// coercion example
 let quantity1 = 10;
 let quantity2 = "7";

 let totalQuantity = quantity1 + quantity2;  // implicitly converts quantity1 to a string and conacatentes them.

 console.log(`Total Quantity:  ${totalQuantity}\n`);  // outputs 107

 let grossWeight = 102;
let allowance = "2";

const netWeight = grossWeight - allowance;  // implicitly converts allowance to number and performs substraction.
console.log(`Gross Weight: ${grossWeight}\nAllowance: ${allowance}`);
console.log(`Net weight: ${netWeight}`);

// type checking and conversion
let studentName = "Alex Musa Paulino Longworong";
let department = "Software Engineering";
let age = 20;
let score = 90.5;
let grade = 'A';
let hasPassed = true;

console.log("Type of Student Name: " + typeof(studentName));
console.log("Type of department: " + typeof(department));
console.log("Type of Age: " + typeof(age));
console.log("Type of Grade: " + typeof(grade));
console.log("Type of hasPassed: " + typeof(hasPassed));
console.log("\n");

// converting to number
console.log(Number(grade));// outpus NaN (Not a Number)
console.log(Number(hasPassed));// outputs 1
console.log(Number(studentName));
console.log("\n");

// converting to string
console.log(String(hasPassed));
console.log(String(score));
console.log("\n");

// string methods
let personName = " alex musa paulino ";
// trim method
let trimmedName = personName.trim();
console.log(personName);
console.log(trimmedName);

// toUpperCase and toLowerCase methods
let upperCasedName = personName.toUpperCase();
console.log(upperCasedName);
console.log(upperCasedName.toLowerCase());
console.log("\n");

// split method.
let splitedName = personName.split();
console.log(splitedName);
console.log("\n");

// includes method
let  statement = "I will try everyday no matter how small the improvement might be. Therefore, I will try again tomorrow";
console.log(statement.includes("I")); // true
console.log(statement.includes("never again")); // false
console.log(statement.includes("again try")); // false
console.log(statement.includes("I will try again tomorrow"));// true
console.log("\n");

// the replace method
console.log(statement.replace("I will try again tomorrow" , "I will never give up" ));








