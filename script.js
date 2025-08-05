
function convertTemperature() {
    const temperature = parseFloat(document.getElementById("temperatureInput").value);

    const unit = document.getElementById("unitSelect").value;

    const resultDisplay = document.getElementById("result");


    //Validate input
    if (isNaN(temperature)) {
        resultDisplay.innerHTML = "Please enter a valid number.";
        return;
    }

    let convertedTemp = [];

    //Convert temperature based on the selected unit
    switch (unit) {
        case "Celsius":
            convertedTemp.push(`${(temperature * 9 / 5 + 32).toFixed(2)} &#176 F(Fahrenheit)`);
            convertedTemp.push(`${(temperature + 273.15).toFixed(2)} K (Kelvin)`);
            break;

        case "Fahrenheit":
            convertedTemp.push(`${((temperature - 32) * 5 / 9).toFixed(2)} &#176 C(Celsius)`);
            convertedTemp.push(`${((temperature - 32) * 5 / 9 + 273.15).toFixed(2)} K (Kelvin)`);
            break;

        case "Kelvin":
            convertedTemp.push(`${(temperature - 273.15).toFixed(2)} &#176 C(Celsius)`);
            convertedTemp.push(`${((temperature - 273.15) * 9 / 5 + 32).toFixed(2)} &#176F(Fahrenheit)`);
            break;

        default:
            convertedTemp.push("Invalid unit");
    }
    resultDisplay.innerHTML = `Converted Temperature: <br> ${convertedTemp.join("<br>")}`;
}