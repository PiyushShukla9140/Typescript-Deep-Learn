function getChai(kind:string|number){
    if(typeof kind==="string"){
        return `Making ${kind} chai` 
    }

    return `Chai order ${kind}`
}


// upar wale function me if block ke andar hume kind ka return type define kr diya string
// toh jab block me kind ke baad . lagao ge toh method bata dega konse use kr skte h konse nhi
// If block me kind ke liye alag methods define aur if block ke bahar kind ke alag liye methods available h
// this is known as type narrowing 


// here comes the example of type narrowing
// jab bhi hum type narrowing krte hai,
// hume pata lagana hota h kis type data aa rha hai, ek eg hai type of wala


function serveChai(msg?:string){
    if(msg){
        return `serving ${msg}`
    }

    return `serving default chai`
}


function chaiSize(size:"small"|"medium"|"large"){
    if(size==="small"){
        return `smaall cutting chai`
    }

    if(size==="medium"|| size==="large"){
        return `${size} cutting chai`
    }

    return `chai order of ${size}`
}




class kulhadChai{
    serve(){
        return `serve cutting chai`
    }
}


class CuttingChai{
    serve(){
        return `serve Cutting Chai`
    }
}


function serve(chai:kulhadChai|CuttingChai){
    if(chai instanceof kulhadChai){
        return chai.serve()
    }
}


type masalaChai  = {type:"masala",spicelevel:number}
type ElaichiChai  = {type:"elaichi",aroma:number}
type GingerChai  = {type:"ginger",qunatity:number}



type Chai = masalaChai|ElaichiChai|GingerChai

function MakeChai(order:Chai){
    switch (order.type) {
        case "elaichi":
            return `elaichi chai`
        break;

        case "masala":
            return `masala chai`
        break;

        case "ginger":
            return `ginger chai`
        break;
    
        // there is no need for the default case here
    }
}
