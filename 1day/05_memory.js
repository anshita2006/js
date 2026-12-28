
/*
========================================
       MEMORY IN JAVASCRIPT
========================================

JavaScript memory is commonly explained
using two memory areas:

1. STACK MEMORY
2. HEAP MEMORY

STACK MEMORY:
- Commonly associated with primitive values.
- Variables hold their primitive values.
- When we assign one variable to another,
  the value is copied.
- Changing the copied variable does not
  affect the original variable.

Primitive Data Types:
1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. Symbol
7. BigInt


========================================
          STACK MEMORY EXAMPLE
========================================
*/

let myname = "Anshita";

// A copy of the value "Anshita" is assigned
// to anothername.

let anothername = myname;

// We change only anothername.
// It does not change the value of myname
// because primitive values are copied.

anothername = "Alexa";

console.log(myname);      // Anshita
console.log(anothername); // Alexa


/*
========================================
             HEAP MEMORY
========================================

- Commonly associated with non-primitive
  values such as objects and arrays.
- Objects are stored as objects in memory.
- Variables hold references to these objects.
- When we assign one object variable to
  another, the reference is copied.
- Both variables can refer to the SAME object.
- Changing the object through one reference
  can also be seen through the other reference.

Non-Primitive Data Types:
1. Object
2. Array
3. Function
*/


// HEAP MEMORY EXAMPLE

let userdetail1 = {
    name: "Rmona",
    age: 23
};

// The reference to the same object is copied
// into userdetail2.
// A new independent object is NOT created.

let userdetail2 = userdetail1;

// We update the name using userdetail2.
// Since both variables refer to the same object,
// the change is visible through userdetail1 too.

userdetail2.name = "Rani";

console.log(userdetail1);
// { name: "Rani", age: 23 }

console.log(userdetail2);
// { name: "Rani", age: 23 }


/*
========================================
          IMPORTANT DIFFERENCE
========================================

STACK:
- Primitive value is copied.
- Independent values.
- Changing one does not affect the other.

HEAP:
- Object reference is copied.
- Both variables can refer to the same object.
- Changing the shared object affects what
  both variables observe.

REMEMBER:
Primitive assignment = VALUE COPY
Object assignment    = REFERENCE COPY

IMPORTANT:
Reference copy does NOT mean the complete
object is copied.
*/
