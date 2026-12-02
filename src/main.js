import { fetchData } from "./api.js"
import { loadData } from "./storage.js"
import { renderPlants } from "./ui.js"
import { weatherVille } from "./weather.js"
import { planStats, ajoutePlant } from "./plants.js"
let data=loadData()
if(data.length===0){
   data=await fetchData()
}
ajoutePlant()
await weatherVille("safi")
console.log(data)
renderPlants(data)
console.log(planStats(data))
console.log(Date.now())