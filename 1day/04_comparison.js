//for comparison all the variables have same datatype
// JavaScript is a Dynamically Typed Language.
console.log(2>1);
console.log(2<1);
console.log(2!=1);
// these all are folow same data type 

// 2. avoidable comparisons
console.log("avoidable")
console.log(null > 0); //When JavaScript uses relational operators (>, <, >=, <=), it converts null into a number. false
console.log(null == 0);//JavaScript does not convert null into 0 for this equality comparison.-false
console.log(null >= 0);//JavaScript converts null into a number---true

console.log(undefined>null);
console.log(undefined>0);
console.log(undefined>0)
console.log(undefined!=0);
console.log(undefined==0);

// loose equality
console.log("2"==2);//true -only check value

// strict equality
console.log("2"===2);  //check both value and datatype

