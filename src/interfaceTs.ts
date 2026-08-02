type ChaiOrder={
    type:string,
    sugar:number,
    strong:boolean
}


function Chai(
    order:ChaiOrder
){
    console.log(order)
}




// if you have same type propety in every function then you can use this format instead


type TeaRecipie = {
    milk:number,
    water:number
}


class MasalaChai implements TeaRecipie{
    water=100;
    milk=10
}



interface CupSize{
    size:"small"|"medium"
}


class ChaiElaichi implements CupSize{
    size:"small"|"medium" = "small";
}

// when you have define a type like this size:"small"|"medium", you cannot use types there 
// you need to create a interface 


// now we are going to see the intersection of types
type baseChai = {teaLeaves:number}
type extra ={masala:number}

type ChaiMasala = baseChai & extra // this is knowm as intersection of types

const cup:ChaiMasala={
    teaLeaves:4,
    masala:3
}


type Config={
    readonly appName:string,
    version:number
}

const config:Config={
    appName:"Fitness Tracker",
    version:1
}

//config.appName = "Tracker"// here the appName propety is giving the error because it is a read only type


