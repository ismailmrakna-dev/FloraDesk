import { fetchData } from "./api.js"
import { renderPlants } from "./ui.js"
const data=await fetchData()

console.log(data)
renderPlants(data)
