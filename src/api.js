const url='http://localhost:3000/plants'
async function fetchData() {
    const res= await fetch("../plants.json")
    if(!res.ok){
     throw new Error(`Response Status: ${res.status}`)
    }
    return await res.json()
}
async function fetchDataApi() {
    const res= await fetch(url)
    if(!res.ok){
     throw new Error(`Response Status: ${res.status}`)
    }
    return await res.json()
}
