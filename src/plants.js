

export function ajoutePlant(task='ajoute', objet=null){
     const form=document.querySelector("#add-plant form")
     const titleForm=document.querySelector("#head-form")
     
     titleForm.textContent='Add a new plant'
     form.addEventListener("submit",(event) => {
     event.preventDefault()   
     const {
      plantName,
      scientificName,
      category,
      exposure,
      quantity,
      plantImg,
      unitPrice
    } = form.elements;

    let isValid=true
    if(task==='modify'){
        titleForm.textContent='Edit a plant'
        fillForm(form,objet)
    }
    const regexNom=/^[a-zA-ZÀ-ÿ]{2,}$/
    const regexNum=/^[0-9]\d{1,}$/
    const regexImg=/^https?:\/\/.+\.(png|jpg|jpeg|webp|gif)$/i
    if(!regexNom.test(plantName.value)){
        showError(plantName, "Nom is Not Valid")
        return
    }
    if(!regexNom.test(plantName.value)){
        showError(plantName, "Nom is Not Valid")
        return
    }
   
    if(!regexNom.test(scientificName.value)){
        isValid=false
        showError(scientificName, "Nom is Not Valid")
        return
    }
    if(category.value===""){
        isValid=false
        showError(category, "Select One Category")
        return
    }
    if(exposure.value===""){
        isValid=false
        showError(exposure, "Select One Exposure")
        return
    }
    
    if(!regexNum.test(quantity.value)){
        isValid=false
        showError(quantity, "Enter a Number Valid")
        return
    }
    if(!regexNum.test(unitPrice.value)){
        isValid=false
        showError(unitPrice, "Enter a Number Valid")
        return
    }
    if(!regexImg.test(plantImg.value)){
        isValid=false
        showError(plantImg, "Enter a Link Valid(https:// ref:jpg/jpeg/png...")
        return
    }
    if(isValid & task==="ajoute"){
    const obj={
      id: `p_${Date.now().toString().slice(0,10)}`,
      name: plantName.value,
      scientificName: scientificName.value,
      category: category.value,
      exposition: exposure.value,
      watering: "Faible",
      quantity: Number(quantity.value),
      price: Number(unitPrice.value),
      image: plantImg.value
    }
       alert("Créature ajoutée avec succès !");
       clearError()
       form.reset () 
    }
    else if(isValid & task==="modify"){
    objet={
      id: objet.id,
      name: plantName.value,
      scientificName: scientificName.value,
      category: category.value,
      exposition: exposure.value,
      watering: "Faible",
      quantity: Number(quantity.value),
      price: Number(unitPrice.value),
      image: plantImg.value
    }
        alert("Plante Modifier avec succès !");
        clearError()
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
export function planStats(liste){
    let totChiffres=liste.reduce((somme,plant)=>somme+(plant.quantity* plant.price),0)
    let total=liste.reduce((somme,plant)=>somme+plant.quantity,0)
    let typesInIven=liste.filter(plant=>plant.quantity > 0).length
    return {
        references:typesInIven,
        quantityTotal: total,
        chiffres:totChiffres
    }

}
function showError(input, message) {
  const errorSpan = input.parentElement.querySelector(".error-message");
  errorSpan.textContent = message;
  errorSpan.style.color = "#ff4d4d";
}

function clearError() {
  document.querySelectorAll(".error-message").forEach(span => {
    span.textContent = "";
  });
}
function deletePlant(arr, plantId) {
  const index=arr.findIndex(pl=>pl.id===plantId)
  if(confirm( `Voulez vous de supprimer cette plante " ${arr[index].name} "` )){
      arr.splice(index,1)
  }
}
