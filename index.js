import { data } from "./data.js";

let name = document.getElementById("name");
let symbol = document.getElementById("symbol");
let price = document.getElementById("price");
let time = document.getElementById("time");


function printLogo(oldValue, newValue){

    return oldValue > newValue ? `${newValue} 🔻` : oldValue === newValue ? `${newValue}  ▶`: `${newValue} 🔺`
}


function updateData(){


    name.innerHTML = `<p id="name">Name: ${data.name} </p>`
        symbol.innerHTML = `<p id="symbol">Symbol: ${data.symbol} </p>`
        price.innerHTML = `<p id="price">Price: $${data.price} </p>`
        time.innerHTML = `<p id="time">Time: ${data.time} </p>`
    
    let timer = 0;

    setInterval(() => {
        // timer ++;
        // let hour = Math.floor(timer / 3600);
        // let minute = Math.floor((timer % 3600) / 60);
        // let second = timer % 60;

        // data.time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')}`;

        let oldPrice = Number(data.price);
        let newPrice = (Math.random() *3).toFixed(2);
        data.price = newPrice;

        name.innerText = `Name: ${data.name}`
        symbol.innerText = `Symbol: ${data.symbol}`
        price.innerText = `Price: $${printLogo(oldPrice, newPrice)}`
        time.innerText = `Time: ${data.time}`


    }, 1500)
    
}

updateData();
