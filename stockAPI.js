export function getStockPrice(){

    return [{
        company: "Qatar Airways",
        symbol: "QTA",
        price: (Math.random()*3).toFixed(2),
        time: new Date().toLocaleTimeString(),
    }]
}



