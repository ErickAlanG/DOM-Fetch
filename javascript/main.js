const API_URL = "https://fakestoreapi.com/products";
const btnShow = document.getElementById("btnShow");
const prodRow = document.getElementById("prodRow");

async function fetchData(){

    try {
        const response = await fetch(API_URL);
        const products = await response.json(); 
        if(!response.ok){
            throw new Error("No se pudo completar la solicitud...")
        }
        
        console.log(products);
        return products; 
    } catch (error) {
        console.log(error)
    }

}

btnShow.addEventListener("click", async ()=>{
    try {
        const response = await fetch(API_URL);
        const products = await response.json(); 
        if(!response.ok){
            throw new Error("No se pudo completar la solicitud...")
        }
        products.forEach(producto => {

            const col = document.createElement("div");
            col.className = "col-12 col-sm-6 col-md-3";
            col.insertAdjacentHTML("afterbegin",  `
        <div class="card h-100">
            <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
            <div class="card-body">
                <h5 class="card-title">${producto.title}</h5>
                <h6 class="card-text">${producto.category}</h6>
                <p class="card-text">$${producto.price}</p>
            </div>
        </div>
        `);
        prodRow.appendChild(col);
            
        });
    
    } catch (error) {
        console.log(error)
    }
  
})
