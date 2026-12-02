import { fetchData } from "./api.js"
import { loadData } from "./storage.js"
import { renderPlants , renderStats, renderWeather} from "./ui.js"
import { weatherVille } from "./weather.js"
import { planStats, ajoutePlant } from "./plants.js"
let data=loadData()
if(data.length===0){
   data=await fetchData()
}

// ajoutePlant()
let weatherData=await weatherVille("casablanca")
console.log(weatherData)
// console.log(data)
// renderPlants(data)
// console.log(planStats(data))
// console.log(Date.now())

function init(){
    renderPlants(data)
    renderStats(planStats(data))
    renderWeather(weatherData) 
}   
init()
