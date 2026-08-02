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