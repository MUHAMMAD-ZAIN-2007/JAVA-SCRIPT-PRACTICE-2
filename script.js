// 1 Question
// var cityName = prompt("Enter your city name:");

// if(cityName.toLocaleLowerCase() === "karachi"){
//     alert("Welcome to the city of lights");
// } else {
//     alert("Welcome to " + cityName);
// }

// 2 Question

// var gender = prompt("Enter Your Gender;");

// if(gender.toLocaleLowerCase()==="male"){
//     alert("Good Morning Sir");
// }else if(gender.toLocaleLowerCase()==="female"){
//     alert("Good Morning Ma'am");
// }else{
//     alert("Invalid prompt");
// }

// 3 Question
// var color = prompt("Enter the color of road traffic signal:");

// if(color.toLocaleLowerCase() === "red"){
//     alert("Must Stop");
// }else if(color.toLocaleLowerCase() === "yellow"){
//     alert("Ready to move");
// }else if(color.toLocaleLowerCase() === "green"){
//     alert("Move now");
// }else{
//     alert("Invalid Color");
// }

// 4 Question

// var fuel = +prompt("kitna petrol ha car ma");

// if (fuel < 0.25){
//     alert("Please Refill in your Car")
// } else {
//     alert("Fuel is full")
// }

// 5 Question

//   // Total marks
//   var totalMarks = 500;

//   // Subject marks (user se input)
//   var eng = +prompt("Enter English marks");
//   var math = +prompt("Enter Math marks");
//   var urdu = +prompt("Enter Urdu marks");
//   var sci = +prompt("Enter Science marks");
//   var isl = +prompt("Enter Islamiat marks");

//   // Obtained marks
//   var obtained = eng + math + urdu + sci + isl;

//   // Percentage
//   var percentage = (obtained / totalMarks) * 100;

//   // Grade & Result
//   var grade, result;

//   if (percentage >= 80) {
//     grade = "A+";
//     result = "Pass";
//   } else if (percentage >= 70) {
//     grade = "A";
//     result = "Pass";
//   } else if (percentage >= 60) {
//     grade = "B";
//     result = "Pass";
//   } else if (percentage >= 50) {
//     grade = "C";
//     result = "Pass";
//   } else {
//     grade = "Fail";
//     result = "Fail";
//   }

//   // Output
//   document.write("<h2>Mark Sheet</h2>");
//   document.write("Total Marks: " + totalMarks + "<br>");
//   document.write("Obtained Marks: " + obtained + "<br>");
//   document.write("Percentage: " + percentage + "%<br>");
//   document.write("Grade: " + grade + "<br>");
//   document.write("Result: " + result);


// 6  Question
 var num1 = +prompt("Enter first number");
  var num2 = +prompt("Enter second number");
  var operator = prompt("Enter operator (+, -, *, /)");

  var result;

  if (operator === "+") {
    result = num1 + num2;
  } 
  else if (operator === "-") {
    result = num1 - num2;
  } 
  else if (operator === "*") {
    result = num1 * num2;
  } 
  else if (operator === "/") {
    result = num1 / num2;
  } 
  else {
    result = "Invalid operator";
  }

  document.write("<h3>Result: " + result + "</h3>");