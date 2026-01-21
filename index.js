const volumeEl = document.getElementById('volume-el')
const massEl = document.getElementById('mass-el')
const lengthEl = document.getElementById('length-el')
const inputEl = document.getElementById('input-el')
const convertBtn = document.getElementById('convert-btn')


/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
let metricUnits = []
let imperialUnits = []
function convertToImperialUnits(number) {
    let meterToFeet = (number * 3.281).toFixed(3)
    let literToGallon = (number * 0.264).toFixed(3)
    let kilogramToPound = (number * 2.204).toFixed(3)

    imperialUnits.push(meterToFeet, literToGallon, kilogramToPound)
    console.log(imperialUnits)
    return imperialUnits
}
function convertToMetricUnits(number) {
    console.log(number)
    let feetToMeter = (number / 3.281).toFixed(3)
    let gallonToLiter = (number / 0.264).toFixed(3)
    let poundToKilogram = (number / 2.204).toFixed(3)

    metricUnits.push(feetToMeter, gallonToLiter, poundToKilogram)
    console.log(metricUnits)
    return metricUnits
}
function render(value) {
    convertToImperialUnits(value)
    convertToMetricUnits(value)
    lengthEl.textContent += `${value} meters = ${imperialUnits[0]} feet | ${value} feet = ${metricUnits[0]} meters`
    volumeEl.textContent += `${value} liters = ${imperialUnits[1]} gallons | ${value} gallons = ${metricUnits[1]} liters`
    massEl.textContent += `${value} kilograms = ${imperialUnits[2]} pounds | ${value} pounds = ${metricUnits[2]} kilograms`
}
convertBtn.addEventListener("click", function () {
    let inputValue = inputEl.value
    console.log(inputValue)
    check()
    render(inputValue)
})

function check() {
    if (lengthEl.textContent !== null) {
        lengthEl.textContent = ""
        volumeEl.textContent = ""
        massEl.textContent = ""
        metricUnits = []
        imperialUnits = []
    }
}