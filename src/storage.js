export function saveData(arr){
    localStorage.setItem("plant-Dt", JSON.stringify(arr))
}
export function loadData(){
    return JSON.parse(localStorage.getItem("plant-Dt"))||[]
}
export function saveVille(ville,weather){
    localStorage.setItem("ville-weather", JSON.stringify({name:ville,weather:weather}))
}
export function loadVille(){
    return JSON.parse(localStorage.getItem("ville-weather"))||{}
}
export function clearData(){
    localStorage.removeItem("plant-Dt")
    localStorage.removeItem("ville-weather")
}