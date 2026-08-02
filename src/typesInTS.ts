// In TypeScript, Type Inference and Type Annotation are the two fundamental ways TypeScript understands and tracks the data types of variables, parameters, and return values.

// 1. Type Annotation (Explicit)
//      Type Annotation is when you explicitly tell TypeScript what type a variable, parameter, or function return value should be using a colon (:) followed by the type.

// When to use Type Annotations:
    // Function Parameters: TypeScript cannot infer what arguments a function will receive, so parameters almost always need type annotations.

    // Function Return Types: To guarantee a function always returns a specific structure or data type.

    // Complex Objects / Interfaces: When defining structured objects, API payloads, or database models.

    // Delayed Initialization: When you declare a variable first and assign a value to it later.

// 2. Type Inference (Implicit)
    // Type Inference is when TypeScript automatically figures out the type on its own based on the value you assign to a variable, without you needing to write explicit type annotations.

    // TypeScript’s inference engine is smart—it analyzes assigned values, default function parameters, and return statements to determine types.






// Example of type inferernce

let drink = "chai";
//drink=45 now this line wil give error, that type number is not assignable to type string



// Example of type annotation
// Explicitly annotating variables
let username: string = "Piyush";
let age: number = 21;
let isStudent: boolean = true;

// Explicitly annotating function parameters and return type
function greet(person: string): string {
    return `Hello, ${person}`;
}


// console.log(greet(45)) this will also give error because 45 is not assignable to string
