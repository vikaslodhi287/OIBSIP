function convertTemp() {
    let value = document.getElementById("tempInput").value;
    let unit = document.getElementById("unit").value;
    let resultBox = document.getElementById("result");

    if (value === "" || isNaN(value)) {
        resultBox.style.background = "#ffe6e6";
        resultBox.style.color = "#c0392b";
        resultBox.innerText = "Please enter a valid number";
        return;
    }

    let temp = parseFloat(value);
    let output = "";

    if (unit === "celsius") {
        let f = (temp * 9/5) + 32;
        let k = temp + 273.15;
        output = `Fahrenheit: ${f.toFixed(2)} °F\nKelvin: ${k.toFixed(2)} K`;
    } 
    else if (unit === "fahrenheit") {
        let c = (temp - 32) * 5/9;
        let k = c + 273.15;
        output = `Celsius: ${c.toFixed(2)} °C\nKelvin: ${k.toFixed(2)} K`;
    } 
    else {
        let c = temp - 273.15;
        let f = (c * 9/5) + 32;
        output = `Celsius: ${c.toFixed(2)} °C\nFahrenheit: ${f.toFixed(2)} °F`;
    }

    resultBox.style.background = "#eafaf1";
    resultBox.style.color = "#2d3436";
    resultBox.innerText = output;
}
