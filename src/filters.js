
export function searchPlant(data,searchValue){
    if(searchValue.trim()===""){
        return data
    }
    return data.filter(plant=>
        plant.name.toLowerCase().includes(searchValue.trim().toLowerCase())
    )
    
}
export function filterPlant(data,filterValue){
    if(filterValue===""){
        return data
    }
    return data.filter(plant=>
       plant.category.trim().toLowerCase()===filterValue.toLowerCase()
    )    
   
}
export function filterStock(data,filterValue){
    if(filterValue===""){
        return data
    }
    return data.filter(plant=>
       plant.stock[0].toLowerCase()===filterValue.toLowerCase()
    )    
   
}

export function combineFilters(data, stat) {
    let copy = [...data];
    copy = filterPlant(copy, stat.category);
    copy=filterStock(copy,stat.stock)
    copy = searchPlant(copy, stat.searchValue);
    return sortPlant(copy, stat.sort, stat.order);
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