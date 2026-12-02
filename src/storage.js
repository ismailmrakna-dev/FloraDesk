export function saveData(arr){
    localStorage.setItem("plant-Dt", JSON.stringify(arr))
}
export function loadData(arr){
    return JSON.parse(localStorage.getItem("plant-Dt"))
}
    