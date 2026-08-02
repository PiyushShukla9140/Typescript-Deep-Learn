let response : any = "42"

let numericLength : number = (response as string).length

// this kind of type is knowm as type assertion
// Type Assertion in TypeScript
// 1. Core Definition
// What it is: Type assertion is a mechanism in TypeScript that tells the compiler: "I know more about the type of this variable than you do, so trust me and treat it as this specific type."

// Core Philosophy: Type assertion is purely a compile-time construct. It does not perform any runtime checking, data conversion, or sanitization. It simply overrides TypeScript's default type inference engine.

// 2. Syntax Options
// TypeScript provides two syntaxes for type assertions. In modern React / TSX applications, the as syntax is mandatory.

// Syntax A: The as Keyword (Industry Standard & TSX Compatible)


type book={
    name:string
}

let bookString = '{"name":"Trading in the zone"}'
// suppose this data is stored in localstorage, data is stored in the form of string in local storage
// when you want to receive the data from the localStorage, you need to use json.parse and pass this bookString in that
// what is the gurantee that the. bookString passed inside JSON.parse matches the type book
let bookObject = JSON.parse(bookString) as book

// now we have asserted the type here to bookString as book, bookString has book datatype
// agar humne assertion na kiya hota toh koi gurantee nhi thi ke kis type ka data aaya yaa phir kis object se data aaya h
console.log(bookObject.name)



// difference between any and unknown
// Key Differences:

// any (The Opt-Out):

    // When you use any, you essentially disable the TypeScript type checker for that value.
    // You can perform any operation on it (call methods, access properties, assign it to other variables) without the compiler complaining.
    // It is generally discouraged because it bypasses the benefits of TypeScript and can lead to runtime errors.



// unknown (The Strict Counterpart):

    // unknown is a top type that safely represents any value, but it requires explicit validation before you can perform operations on it.
    // You cannot access properties, call methods, or perform arithmetic on an unknown value until you have verified its type (e.g., using a typeof check, instanceof, or a type assertion).
    // It forces you to write safer, more defensive code by acknowledging that the value's type is currently unknown.
 
// Summary for Best Practice:

    // Prefer unknown over any whenever possible. It provides the same flexibility but forces you to handle the type safely, significantly reducing the risk of unexpected bugs in your application.



// Example
let value:any
value = "chai"
value=[1,2,3]
value=2.5
value.toUpperCase()
// here any didnt give error on value.uppercase() but when you will run the code it will give errors


let newValue:unknown
newValue="chai"
newValue=[1,2,3]
//newValue.toUppercase() //now here this line is giving error that it is of type unknown
// we have to first define its type

if(typeof newValue==="string"){
    newValue.toUpperCase()
}// this works 



// Now the type assertion also used in try catch block 
// When writing catch block, we generally define the type of error as any but it is a bad practice 
// Instead we use


try{

}catch(error){
    if(error instanceof Error){
        console.log(error.message)
    }
    console.log("Error ",error)
}

/*  Core Definition
What it is: never represents the type of values that never occur.Core Philosophy: It indicates a state or code path that is impossible to reach or a function that never successfully returns a value (either because it throws an error or loops infinitely).2. never vs void (The Crucial Difference)It is common to confuse never with void, but they represent fundamentally different control flows:TypeMeaningExamplevoidThe function completes its execution, but returns no meaningful value (returns undefined).console.log("Hello")neverThe function never completes or finishes its execution. It yields no return at all.Throwing an exception or an infinite loop.TypeScript// Returns void: Function finishes executing normally
function logMessage(msg: string): void {
  console.log(msg);
}

// Returns never: Function NEVER finishes normally (it terminates execution via error)
function throwError(msg: string): never {
  throw new Error(msg);
}

// Returns never: Function NEVER finishes normally (it runs infinitely)
function keepProcessing(): never {
  while (true) {
    // Process background jobs
  }
}
3. Primary Production Use CasesUse Case A: Exhaustive Type Checking (Switch/If statements)The most powerful production feature of never is ensuring that every possible case of a Discriminated Union is handled in your code. If you add a new type variant later and forget to update your switch statement, TypeScript will flag a compile-time error.TypeScripttype UserRole = "Admin" | "Member" | "Guest";

function getDashboardRedirect(role: UserRole): string {
  switch (role) {
    case "Admin":
      return "/admin/dashboard";
    case "Member":
      return "/feed";
    case "Guest":
      return "/login";
    default:
      // Exhaustive check: If all cases are handled, 'role' falls back to type 'never'
      const _exhaustiveCheck: never = role;
      return _exhaustiveCheck;
  }
}
Why this matters:If a developer adds a new role later (e.g., type UserRole = "Admin" | "Member" | "Guest" | "SuperAdmin";) but forgets to add a case "SuperAdmin": block inside getDashboardRedirect, TypeScript will throw a compile error at const _exhaustiveCheck: never = role; because role is now of type "SuperAdmin", which cannot be assigned to never.Use Case B: Filtering Out Disallowed Types in Conditional TypesIn advanced generics and TypeScript utility types, never is used to strip out unwanted types from a union.TypeScript// Exclude null or undefined types from a union
type NonNullableType<T> = T extends null | undefined ? never : T;

type CleanString = NonNullableType<string | null>; // Resolves cleanly to 'string' */







