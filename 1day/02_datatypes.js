"use strict";    // treat all JS code as a newer version 
// alert(3+3) we basically use it to give any type of pop up and we are using node js not browser
// code readability should be high
// datatypes
// Primitive data types -have only single value
// non primitive -have collection of values
let name="Alexa";
let marks=100;
let age=100n;
let teacher =true;
let doctor=null;
let you;
console.log(typeof name);//string
console.log(typeof marks); //number (2^53 − 1) 
console.log(typeof age);//bigInt A BigInt is created by appending n to the end of an integer or by calling the BigInt() function.
console.log(typeof teacher);//boolean
console.log(typeof doctor); // object
console.log(typeof you);//undefined
console.log(typeof Symbol());     // symbol
console.log(typeof {});           // object
console.log(typeof []);           // object
console.log(typeof function(){}); // function
// A return statement with no value (return;) implicitly returns undefined.
