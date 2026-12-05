import { fetchData } from "./api.js"
import { loadData , loadVille} from "./storage.js"
import { renderPlants , renderStats, renderWeather, renderAlertStock} from "./ui.js"
import { weatherVille, getWeather } from "./weather.js"
import { planStats, ajoutePlant, deletePlant } from "./plants.js"
import {combineFilters } from "./filters.js"

const plantsContainer = document.querySelector("#plant-Container")
const searchInput = document.querySelector("#plant-search")
const categorySelect = document.querySelector("#category-filter")
const stockSelect = document.querySelector("#stock-filter")
const sortSelect = document.querySelector("#sort-filter")
const orderSelect = document.querySelector("#order-filter")
const viewIventory=document.querySelector('#viewIventory')
let data=loadData()
if(data.length===0){
   data=await fetchData()
}
await getWeather("casa")
renderAlertStock(data)

const todayWeather=loadVille()
renderWeather(todayWeather)
if(!todayWeather){
let weatherData=await weatherVille("Rabat")
renderWeather(weatherData)
}
console.log(data)
const state = {
    category: "",
    stock: "",
    searchValue: "",
    sort:"",
    order: "asc",
    view:"grid"
}
async function init(){
const todayWeather=loadVille()
renderWeather(todayWeather)
if(!todayWeather){
let weatherData=await weatherVille("Rabat")
renderWeather(weatherData)
}   
renderPlants(combineFilters(data,state),state.view)
renderStats(planStats(data));
}
init()

let activeButton = viewIventory.querySelector(`[data-view="${state.view}"]`);

viewIventory.addEventListener("click",(e)=>{
   const btnView=e.target.closest("button")
   if(!btnView) return
   e.stopPropagation()
   activeButton.classList.remove("text-green-700", "shadow-sm","bg-white");
   activeButton.classList.add("text-gray-500");
   activeButton=btnView
   activeButton.classList.remove("text-gray-500");
   activeButton.classList.add("text-green-700", "shadow-sm","bg-white");
   console.log(btnView.dataset.view)
   state.view=btnView.dataset.view
   renderPlants(combineFilters(data,state),state.view)
   renderStats(planStats(data));
})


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
        renderPlants(combineFilters(data,state),state.view)
        renderStats(planStats(data));
        
        console.log("Edit plant:", id);
    }
      

    if (action === "delete") {
        deletePlant(data, id);
        renderPlants(combineFilters(data,state),state.view)
        renderStats(planStats(data));
        console.log("Delete plant:", id);
    }
     
});
/// filters search and sort events
searchInput.addEventListener("input", (event) => {
    state.searchValue = event.target.value.trim();
    renderPlants(combineFilters(data,state),state.view)
});
categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
   renderPlants(combineFilters(data,state),state.view)
});
stockSelect.addEventListener("change", (event) => {
   
    state.stock = event.target.value.trim();
   renderPlants(combineFilters(data,state),state.view)
});
sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderPlants(combineFilters(data,state),state.view)
});
orderSelect.addEventListener("change", (event) => {
   state.order = event.target.value;
   renderPlants(combineFilters(data,state),state.view)
});








// function longstring(data){
//    let max = data[0].name
//    for( let i=1;i< data.length;i++){
//        if(data[i].name.length>max.length)
//          max=data[i].name

//    }
//    return max
// }

// function longstring1(data){
//    let max = data.sort((a,b)=>b.name.length-a.name.length).map(p=>p.name)
   
//    return max[max.length-1]
// }
// console.log("Long name "+longstring1(data))
// console.log("Long name "+longstring(data))
// function price5(data){
//    let max = data.filter((p)=>p.quantity<5).length
//    return max
// }
// console.log("quantity + 5 : " + price5(data))


// const obj=selectCategory(data)
// function plcategory(obj){
//    const arr=[]
//    for ( const cle in obj){
//        arr.push(cle,obj[cle].reduce((somme,pl)=>somme+(pl.quantity*pl.price),somme))
//    }
//    return arr.sort((a,b)=>)
// }