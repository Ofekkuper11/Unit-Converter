/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

function convertLength(number){ 
    let calc = ""
    let feet = number * 3.281
    let meter = number / 3.281
    calc += `<p>${number} meters = ${feet.toFixed(3)} feet | ${number} feet = ${meter.toFixed(3)} meters</p>`
    lengthEl.innerHTML += calc
}
function convertVolume(number){
    let calc = ""
    let liter = number * 0.264
    let gallon = number / 0.264
    calc += `<p>${number} liters = ${liter.toFixed(3)} gallons | ${number} gallons = ${gallon.toFixed(3)} liters</p>`
    volumeEl.innerHTML += calc
}
function convertMass(number){
    let calc = ""
    let kilogram = number * 2.204
    let pound = number / 2.204
    calc += `<p>${number} kilos = ${kilogram.toFixed(3)} pounds| ${number} pounds = ${pound.toFixed(3)} kilos</p>`
    massEl.innerHTML += calc
}
convertBtn.addEventListener("click", function(){
    clear()
    let unit = Number(inputEl.value)
    render(unit)
    
})
function clear(){
    lengthEl.innerHTML = "<h2>Length (Meter/Feet)</h2>"
    volumeEl.innerHTML = "<h2>Volume (Liter/Gallon)</h2>"
    massEl.innerHTML = "<h2>Mass (Kilogram/Pounds)</h2>"
}
function render(unit){
    convertLength(unit)
    convertVolume(unit)
    convertMass(unit)
}