import { fetchData } from "./api.js"
import { loadData , loadVille, saveData} from "./storage.js"
import { gestionEtat , renderStats, renderWeather, renderAlertStock,renderDetail,renderPagination,renderCategoryOptions} from "./ui.js"
import { weatherVille, getWeather } from "./weather.js"
import { planStats, ajoutePlant, deletePlant } from "./plants.js"
import {combineFilters } from "./filters.js"


const notification=document.querySelector("#noti-message")
const plantsContainer = document.querySelector("#plant-Container")
const searchInput = document.querySelector("#plant-search")
const categorySelect = document.querySelector("#category-filter")
const stockSelect = document.querySelector("#stock-filter")
const sortSelect = document.querySelector("#sort-filter")
const orderSelect = document.querySelector("#order-filter")
const viewIventory=document.querySelector('#viewIventory')
//details plants
const modal = document.querySelector("#plant-modal")
const btnClose = document.querySelector("#close-modal")

let data = loadData();

if (!data) {
    try {
        data = await fetchData();
        saveData(data);
    } catch (error) {
        gestionEtat(notification,`"Failed to load plants:", ${error}`,"error")
        data = [];
    }
}
renderAlertStock(data)
console.log(data)
// render category
renderCategoryOptions(data)
const state = {
    category: "",
    stock: "",
    searchValue: "",
    sort:"",
    order: "asc",
    view:"grid"
}

const cityInput = document.querySelector("#weather-city");
const searchBtn = document.querySelector("#weather-search-btn");
const message = document.querySelector("#weather-message");
let weatherday=loadVille()
        if(!weatherday){
         weatherday = await getWeather("Safi");
}
renderWeather(weatherday);

ajoutePlant(data)
async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        message.textContent = "Please enter a city name.";
        gestionEtat(message,"Please enter a city name.","noResults")
        return;
    }
    try {
        searchBtn.disabled = true;
        gestionEtat(message,"Loading weather...","loading")
        const weather = await getWeather(city);
        
        if (!weather?.current || !weather?.daily?.data) {
            throw new Error("Weather data not found.");
        }

        renderWeather(weather);
        message.textContent = "";

    } catch (error) {
        gestionEtat(message, error.message || "Unable to load weather.","error")

    } finally {
        searchBtn.disabled = false;
    }
}
searchBtn.addEventListener("click", searchWeather);

async function init(){ 
renderPagination(combineFilters(data,state),20,state.view)
renderStats(planStats(data));
}
init()
// event buttons view change style 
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
   renderPagination(combineFilters(data,state),20,state.view)
   renderStats(planStats(data));
})


btnClose.addEventListener("click",()=>{
   modal.close()
})



// Event delegation for edit and delete buttons
plantsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    
    if(button){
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
        console.log("Edit plant:", id);
        
    }
      

    if (action === "delete") {
        deletePlant(data, id);
        console.log("Delete plant:", id);
        
    }
      renderPagination(combineFilters(data,state),20,state.view)
      renderStats(planStats(data))
   return}

     const card= event.target.closest(".group")
     if(card){
        event.stopPropagation();
        const id = card.dataset.id;
        const plant = data.find(pl=>pl.id===id)
        if (!plant) {
            console.log("Plant not found:", id)
            return
        }
        renderDetail(plant)
        return
     }
});
/// filters search and sort events
searchInput.addEventListener("input", (event) => {
    state.searchValue = event.target.value.trim();
    renderPagination(combineFilters(data,state),20,state.view)
});
categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
   renderPagination(combineFilters(data,state),20,state.view)
});
stockSelect.addEventListener("change", (event) => {
   
    state.stock = event.target.value.trim();
   renderPagination(combineFilters(data,state),20,state.view)
});
sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderPagination(combineFilters(data,state),20,state.view)
});
orderSelect.addEventListener("change", (event) => {
   state.order = event.target.value;
   renderPagination(combineFilters(data,state),20,state.view)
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