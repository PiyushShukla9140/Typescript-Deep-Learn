const ChaiFlavour: string[] = ["Masala","Adarak","Chai"]


const chaiPrice: number[] = [10,20]


const rating : Array<number> =[]


type chai = {
    name:string;
    price:number
}


const menu : chai[] = [
    {name:"Masala",price:15},
    {name:"Adarak",price:25}
]


menu.push()// it works here for the menu
// but this property doesnt work when the array is defined as read only type

const cities:readonly string[] = ["Delhi","Lucknow"]

// cities.push() now this is giving error

// multidimension array
const table : number[][] = [
    [1,2,3],
    [1,2,3]
]



// now we are going to discuss about tuple

let chaituple : [string,number];
// when you have to insert any value in the tuple it should be in the same format
chaituple = ["masala",29]


// now if you want to update the tuple it should be in the same order 
// chaituple = [30,"masala chao"] this gives error
chaituple = ["masala chao",40]



// read only tuples
const location : readonly[string,number] = ["Lucknow",28]


/*
Enums in TypeScript
1. Core Definition
What it is: An Enum (short for Enumerated type) is a feature in TypeScript that allows developers to define a set of named constants.

Core Philosophy: Enums make code more readable, maintainable, and type-safe by replacing unorganized "magic numbers" or hardcoded strings (like "ADMIN", "PENDING", 1, 2) with descriptive, strongly-typed named values.
 */


enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE


// increamental enum
// when in enum you assign a value to field and others are fields remain unaasigned then those filed automaticallly get the increamented value


enum status{
    PENDING=100,
    SERVED,// This automatically get the 101 vlaue

    CANCELLED// this will also get 102 valoe
}


enum chaiType{
    MASALA = "masala",
    GINGER="GINGER"
}

function makeChai (type: chaiType){
    console.log(`Making ${type}`)
}


makeChai(chaiType.MASALA)


// we can also define enum using const

const enum Sugars{
    LOW = 1,
    MEDIUM=2,
    HIGH = 3
}

let t: [string,number] = ["chai",0]
t.push("extra")




    
