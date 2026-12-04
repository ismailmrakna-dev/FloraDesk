import { renderPlants } from "./ui.js"

export function ajoutePlant(arr, task = 'ajoute', objet = null) {
    const form = document.querySelector("#add-plant form")
    const titleForm = document.querySelector("#head-form")
    const {
            plantName,
            scientificName,
            category,
            exposure,
            quantity,
            plantImg,
            unitPrice
        } = form.elements;

    titleForm.textContent = 'Add a new plant'
    if (task === 'modify' && objet !== null) {
            titleForm.textContent = 'Edit a plant'
            fillForm(form, objet)
        }
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        clearError()

        let isValid = true
        const regexNom = /^[a-zA-ZÀ-ÿ\s'-]{2,}$/
        const regexNum = /^[0-9]+$/
        const regexImg = /^https?:\/\/.+$/
        // plantName validation
        if (task === 'modify' && plantName.value !== objet.name && seacrhPlantNom(arr, plantName.value)) {
            if (seacrhPlantNom(arr, plantName.value)) {
                showError(plantName, "Name is Already Exist")
                isValid = false
                return
                
            }
        }
        if (task === 'ajoute' && seacrhPlantNom(arr, plantName.value)) {
            isValid = false
            showError(plantName, "Name is already exist")
            return
            
        }
        if (!regexNom.test(plantName.value)) {
            isValid = false
            showError( plantName , "Name plant is Not Valid")
            return
           
        }
       
       // scientificName validation
        if (!regexNom.test(scientificName.value )) {
            isValid = false
            showError(scientificName, "Scientific Name is Not Valid")
            return
            
        }
        else if (task === 'modify' && scientificName.value !== objet.scientificName && seacrhPlantScientificNom(arr, scientificName.value)) {
                showError(scientificName, "Scientific Name is Already Exist")
                isValid = false
                return
                
        }
        else if (task === 'ajoute' && seacrhPlantScientificNom(arr, scientificName.value)) {
            isValid = false
            showError(scientificName, "Scientific Name is already exist")
            return
            
        }
        // category and exposure validation
        if (category.value === "") {
            isValid = false
            showError(category, "Select One Category")
            return
            
        }
        if (exposure.value === "") {
            isValid = false
            showError(exposure, "Select One Exposure")
            return
           
        }

        if (!regexNum.test(quantity.value)) {
            isValid = false
            showError(quantity, "Enter a Number Valid")
            return
            
        }
        if (!regexNum.test(unitPrice.value)) {
            isValid = false
            showError(unitPrice, "Enter a Number Valid")
            return
            
        }
        if (!regexImg.test(plantImg.value)) {
            showError(plantImg, "Enter a Link Valid(https://")
            return
        }
        if (isValid && task === "ajoute") {
            const obj = {
                id: `p_${Date.now().toString().slice(0, 10)}`,
                name: plantName.value,
                scientificName: scientificName.value,
                category: category.value,
                exposition: exposure.value,
                watering: "Faible",
                quantity: Number(quantity.value),
                price: Number(unitPrice.value),
                image: plantImg.value
            }
            arr.push(obj)
            alert("Créature ajoutée avec succès !");
            console.log(arr)
            renderPlants(arr)
            clearError()
            form.reset()
        }
        else if (isValid && task === "modify") {
            objet = {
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
            const index = arr.findIndex(pl => pl.id === objet.id)
            arr[index] = objet
            alert("Plante Modifier avec succès !");
            console.log(arr[index])
            renderPlants(arr)
            clearError()
            form.reset()
        }
    })
}

function fillForm(form, plant) {

    form.elements.plantName.value = plant.name
    console.log(form.elements.plantName.value)
    form.elements.scientificName.value = plant.scientificName
    console.log(form.elements.scientificName.value)
    form.elements.category.value = plant.category.trim().split(" ").join("-")
    console.log(form.elements.category.value)
    form.elements.exposure.value = plant.exposition.trim().split(" ").join("-")
    console.log(form.elements.exposure.value)
    form.elements.plantImg.value = plant.image
    console.log(form.elements.plantImg.value)
    form.elements.quantity.value = plant.quantity
    console.log(form.elements.quantity.value)
    form.elements.unitPrice.value = plant.price
    console.log(form.elements.unitPrice.value)
}
export function planStats(liste) {
    let totChiffres = liste.reduce((somme, plant) => somme + (plant.quantity * plant.price), 0)
    let total = liste.reduce((somme, plant) => somme + plant.quantity, 0)
    let typesInIven = liste.filter(plant => plant.quantity > 0).length
    return {
        references: typesInIven,
        quantityTotal: total,
        chiffres: totChiffres
    }

}
function seacrhPlantNom(data, searchValue) {
    return data.some(plant => plant.name.toLowerCase() === searchValue.trim().toLowerCase())
}
function seacrhPlantScientificNom(data, searchValue) {
    return data.some(plant => plant.scientificName.toLowerCase() === searchValue.trim().toLowerCase())
}
function showError(input, message) {
    const errorSpan = input.parentElement.querySelector(".error-message");
    console.log(errorSpan)
    errorSpan.textContent = `${message}`;
    errorSpan.style.color = "#ff4d4d";
}

function clearError() {
    document.querySelectorAll(".error-message").forEach(span => {
        span.textContent = "";
    });
}
export function deletePlant(arr, plantId) {
    const index = arr.findIndex(pl => pl.id === plantId)
    if (confirm(`Voulez vous de supprimer cette plante " ${arr[index].name} "`)) {
        arr.splice(index, 1)
    }
}
export function critiquestock(data){
    return data.map(pl=>{
        if(pl.quantity===0){
            pl.stock=["Repture","bg-gray-100 text-gray-600"]
            return pl
        }
        else if(pl.quantity <= 5){
            pl.stock=["Critical Stock","bg-red-100 text-red-700"]
            return pl
        }
        else if(pl.quantity < 10){
            pl.stock=["Low Stock","bg-amber-100 text-amber-700"]
            return pl
        }
        else {
            pl.stock=["In Stock","bg-green-100 text-green-700"]
            return pl
        }
    })
}
