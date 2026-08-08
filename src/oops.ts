// class Chai{
//     flavour:string;
//     price :number

//     constructor(flavour:string,price:number){
//         this.flavour=flavour,
//         this.price = price
//     }
// }

// // as we have called constructor now, toh new chai ke andar values put krni hogi
// const masalaChai = new Chai("gonger",45)
// masalaChai.flavour = "masala"





class chai{
    public flavour:string = "masala"

    private secretIngredients = "Cardamom"

    reveal(){
        return this.secretIngredients
    }

    protected shopName = "Chai Corner"
}



// we can also use # instead of private keyword but mostly private keyword is used

class Shop {
    protected shopName = "Chai corner"
}

class Branch extends Shop{
    getName(){
        return this.shopName
    }
}


new Branch().getName



abstract class Drink{
    abstract make(): void
}


class MyChai extends Drink{
    make(){
        console.log("Making brew chai")
    }
}




