// interface

// the main goal of interface is to shape your object or data
// interfaces determmine the structure of objects
// but they dont generate any js code

interface Chai{
    flavour: string;
    price:number;
    milk?:boolean
}

const chai:Chai = {
    flavour:"elaichi",
    price:40,
    milk:true
}


interface Shop{
    readonly id:number;
    name:string
}

const shop1 : Shop = {id:1,name:"Cap Shop"}
// shop1.id = 2 cannot update the id, typescript is giving error
// because id is read only property 

interface discountCalculator{
    (price:number) : number
}

const apply50: discountCalculator = (p) => p * 0.5

interface TeaMachine{
    start(price:number):void
    stop():void
    
}

const tea:TeaMachine={
    start(){
        console.log("The tea machine is starting")
    },
    stop(){
        console.log("The tea has stopped working")
    }
}



interface chaiRatings {
    [flavour:string] : number// this is known as index signature, methods banana interface ke andar

}
// lets talk about inteface merging
// interface kitne bhi jgh define kyu na hue hao agar voh same name se h toh woh merge ho jaate h


interface User{
    id:number
}

interface User{
    name:string
}


const u:User = {
    id : 2,
    // still it is not satisfied giving error
    name:"Piyuhs"
}


interface a {a:string}
interface b {b:string}

interface c extends a,b{

}



// generics 