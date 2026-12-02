import { saveVille } from "./storage.js";
export async function getCordonneVille(ville) {
    const url= `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`;
    const res=await fetch(url)
    if(!res.ok){
        throw new Error(`Response Status: ${res.status}`)
    }
    const data= await res.json()
    if(!data.results || data.results.length===0){
        throw new Error("Ville Introuvable")
    }
    return {
        latitude: data.results[0].latitude,
        long: data.results[0].longitude,
        name: data.results[0].name
    }
}
export async function getWeatherVille(latitude, long) {
    const url= `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m&timezone=auto`
    const res=await fetch(url)
    if(!res.ok){
        throw new Error(`Response Status: ${res.status}`)
    }
    const data= await res.json()
    return data.current
}
export async function weatherVille(ville) {
   try{
    const {latitude,long, name}=await getCordonneVille(ville)
    const weather=await getWeatherVille(latitude,long)
    weather.location=ville
    saveVille(weather)
    return weather
    
   }catch(error){
    console.log(error.message)
   }

}
    
    
