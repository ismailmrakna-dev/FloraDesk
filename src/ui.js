function renderPlants(arr,forme='board'){
    const canPlant=document.querySelector("#")
    canPlant.innerHTML=""
    arr.forEach(elem => {
        if (forme='board'){
        const plant=document.createElement("tr")
        plant.className='transition hover:bg-slate-50/70'
        plant.dataset.id= `${elem.id}`
        plant.innerHTML=`<td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-2xl">
                                                ${elem.id} img
                                            </div>
                                            <div>
                                                <p class="text-sm font-semibold text-slate-800">${elem.id} nom</p>
                                                <p class="mt-0.5 text-xs text-slate-400">${elem.id} id</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-4 py-4">
                                        <span class="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-700">${elem.id} category</span>
                                    </td>
                                    <td class="px-4 py-4 text-sm text-slate-500">${elem.id} exposition</td>
                                    <td class="px-4 py-4 text-sm font-semibold text-slate-800">${elem.id}quantity</td>
                                    <td class="px-4 py-4 text-sm text-slate-600">${elem.id}prix</td>
                                    <td class="px-4 py-4">
                                        <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700">
                                            <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                                            ${elem.id} stock
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <button type="button" aria-label="More actions for Lavender" class="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                                            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                                <circle cx="5" cy="12" r="1.5"/>
                                                <circle cx="12" cy="12" r="1.5"/>
                                                <circle cx="19" cy="12" r="1.5"/>
                                            </svg>
                                        </button>
                                    </td>`


        canPlant.append(plant) 
        }                      
    });
}