import { validation } from "winjs"

function ajoutePlant(task='ajoute'){
     const form=document.querySelector("")

     form.addEventListener("submit",(event) => {
     const {
      namePlant,
      nameSciPlant,
      categoryPlant,
      expositionPlant,
      imgPlant,
      quantityPlant,
      pricePlant
    } = form.elements;
    let isValid=true
    const regexNom=/^[a-zA-Z]{2,}$/
    const regexNum=/^[0-9]d{1,}$/
    const regexImg=/\.(jpg|jpeg|png|gif|webp|svg|avif)(\?.*)?$/i
    if(!regexNom.test(namePlant.value)){
        return
    }
    if(!regexNom.test(nameSciPlant.value)){
        isValid=false
        return
    }
    if(categoryPlant.value===""){
        isValid=false
        return
    }
    if(expositionPlant.value===""){
        isValid=false
        return
    }
    
    if(!regexNum.test(quantityPlant.value)){
        isValid=false
        return
    }
    if(!regexNum.test(pricePlant.value)){
        isValid=false
        return
    }
    if(!regexImg.test(imgPlant.value)){
        isValid=false

        return
    }
    if(isValid &task==="ajoute"){
    const obj={
      id: `p_${Date.now().slice(0,10)}`,
      name: "Yucca Gloriosa",
      scientificName: "Yucca gloriosa",
      category: "Plante ornementale",
      exposition: "Plein soleil",
      watering: "Faible",
      quantity: 22,
      price: 165.5,
      image: "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=600&q=80"
    }
       alert("Créature ajoutée avec succès !");
       form.reset () 
    }
    else if(isValid & task==="modify"){
    const obj={
      id: ``,
      name: "Yucca Gloriosa",
      scientificName: "Yucca gloriosa",
      category: "Plante ornementale",
      exposition: "Plein soleil",
      watering: "Faible",
      quantity: 22,
      price: 165.5,
      image: "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=600&q=80"
    }
        alert("Plante Modifier avec succès !");
        form.reset ()
    }

})
}

function fillForm(form,plant){
   form.elements.namePlant.value = plant.name
   form.elements.nameSciPlant.value = plant.scientificName
   form.elements.categoryPlant.value = plant.category
   form.elements.expositionPlant.value = plant.exposition
   form.elements.imgPlant.value = plant.image
   form.elements.quantityPlant.value = plant.quantity
   form.elements.pricePlant.value = plant.price
}
function planStats(liste){
    let totChiffres=liste.reduce()
    let total=liste.reduce()
    let typesInIven=liste.reduce()
    return {
        references:typesInIven,
        quantityTotal: total,
        chiffres:totChiffres
    }
}
