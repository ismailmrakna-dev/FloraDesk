export function searchPlant(data,searchValue){
    if(searchValue===""){
        return data
    }
    const searchResult=data.filter((plant)=>{
        return plant.name.toLowerCase().includes(searchValue.toLowerCase())
    })
    return searchResult
}
export function filterPlant(data,filterValue){
    if(filterValue===""){
        return data
    }
    const filterResult=data.filter((plant)=>{
        return plant.category.toLowerCase()===filterValue.toLowerCase()
    })    
    return filterResult
}
export function sortPlant(dataArr ,sortValue ,order){
    const data=[...dataArr]
    if(sortValue===""){
        return data
    }
    if(sortValue==="name"){
        if(order==="asc"){
            return data.sort((a,b)=> a.name.localeCompare(b.name))
        }
        if(order==="desc"){
            return data.sort((a,b)=> b.name.localeCompare(a.name))
    }
}
    if(sortValue==="price"){
            if(order==="asc"){
                return data.sort((a,b)=>a.price-b.price)
            }
            if(order==="desc"){
                return data.sort((a,b)=> b.price-a.price)
            }
    }
    if(sortValue==="quantity"){
        if(order==="asc"){
            return data.sort((a,b)=> a.quantity-b.quantity)
        }
        if(order==="desc"){
            return data.sort((a,b)=>b.quantity-a.quantity)
        }
    }
}