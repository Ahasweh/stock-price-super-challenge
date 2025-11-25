import { getStockPrice } from './stockAPI.js';

let prevPrice = 0;

setInterval(async function () {
    const data = await getStockPrice();   // FIXED: await async call
    renderStockData(data);
}, 1500);

const container = document.getElementById("container");
container.style.display = 'none'

function renderStockData(stockData) {

    
    const stockName = document.getElementById("company-el");
    const stockSymbol = document.getElementById("symbol-el");
    const stockPrice = document.getElementById("price-el");
    const stockPriceIcon = document.getElementById("icon-el");
    const stockTime = document.getElementById("time-el");

    let { company, symbol, price, time } = stockData[0];

    const numericPrice = Number(price);
  
    stockName.textContent = "Company: "+ company;
    stockSymbol.textContent = symbol;
    stockPrice.textContent = numericPrice;
    stockTime.textContent = time;

    // Compute color
    const color =
        numericPrice > prevPrice ? "green" :
        numericPrice < prevPrice ? "red" :
        "grey";

        const direction  =
        numericPrice > prevPrice ? "up" :
        numericPrice < prevPrice ? "down" :
        "grey";

    // Reset icon then add classes
    stockPriceIcon.className = "";  
    stockPriceIcon.classList.add("fa", "fa-arrow-"+direction, color);
      container.style.display = ''
    prevPrice = numericPrice;
 

   
}
