let subs : number | string = "1M"

subs = 2 // yes it woikrs
subs = "4m"// yes it works too


let apiRequest : "pending"|"success"|"error" = "pending"


// apiRequest = "done" this will create a error because you have already defined defined types  for the apiRequest 
// this type of wriitng the types using | is knowm as unions

const orders = ["13","25","56","78"]



// this is the case for any

// Note: (Important) Always avoid any in every case, instead use union of types 
let currentOrder: string | undefined;

for(let order of orders){
    if(order=="28"){
        currentOrder=order
    }
}


console.log(currentOrder)