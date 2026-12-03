import { fetchData } from "./api.js"
import { loadData } from "./storage.js"
import { renderPlants , renderStats, renderWeather} from "./ui.js"
import { weatherVille } from "./weather.js"
import { planStats, ajoutePlant, deletePlant} from "./plants.js"

const plantsContainer = document.querySelector("#plant-Container")
const searchInput = document.querySelector("#plant-search")
const categorySelect = document.querySelector("#category-filter")
const stockSelect = document.querySelector("#stock-filter")
const sortSelect = document.querySelector("#sort-filter")
const orderSelect = document.querySelector("#order-filter")
let data=loadData()
if(data.length===0){
   console.log(data)
   data=await fetchData()
}
let weatherData=await weatherVille("rabat")
const state = {
    category: "",
    searchvalue: "",
    price: "",
    quantity: "",
    order: ""
}


function init(){
    renderPlants(data)
    renderStats(planStats(data))
    renderWeather(weatherData) 
}   
init()
// Event delegation for edit and delete buttons
plantsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    
    
    if (!button) return;
    event.stopPropagation();
    const id = button.dataset.id;
    const action = button.dataset.action;
    const plant = data.find(plant => plant.id === id);
    if(!plant){
        console.log("Plant not found:", id);
        return;
    }
    if (action === "edit") {
        
        ajoutePlant(data, "modify", plant);
        renderPlants(data)
        renderStats(planStats(data))
        console.log("Edit plant:", id);
    }
      

    if (action === "delete") {
        deletePlant(data, id);
        renderPlants(data);
        renderStats(planStats(data))
        console.log("Delete plant:", id);
    }
     
});
/// filters search and sort events
searchInput.addEventListener("input", (event) => {
    state.searchvalue = event.target.value;
    renderPlants(data, state);
});
categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
    renderPlants(data, state);
});
stockSelect.addEventListener("change", (event) => {
    state.stock = event.target.value;
    renderPlants(data, state);
});
sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderPlants(data, state);
});
orderSelect.addEventListener("change", (event) => {
    state.order = event.target.value;
    renderPlants(data, state);
});
