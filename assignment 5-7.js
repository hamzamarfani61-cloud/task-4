Q1
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;

document.write("Sum of " + num1 + " and " + num2 + " is " + sum);
Q2
var num1 = 10;
var num2 = 5;

document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2));
Q3
var number;

document.write("Value after variable declaration is: " + number + "<br>");

number = 3;
document.write("Initial value: " + number + "<br>");

number++;
document.write("Value after increment is: " + number + "<br>");

number = number + 7;
document.write("Value after addition is: " + number + "<br>");

number--;
document.write("Value after decrement is: " + number + "<br>");

var remainder = number % 3;
document.write("The remainder is: " + remainder);
Q4
var ticketPrice = 600;
var totalCost = ticketPrice * 5;

document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");
Q5
var table = 4;

document.write("<h2>Table of " + table + "</h2>");

for (var i = 1; i <= 10; i++) {
    document.write(table + " x " + i + " = " + (table * i) + "<br>");
}
