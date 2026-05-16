let products = [
    {
        title: "The Going Merry Pirate Ship",  
        image: "/images/products/Going_marry.png",
        price: 140
    },
    {
        title: "Gum-Gum Fruit",  
        image: "/images/products/Gum-gum.png",
        price: 69.99
    },
    {
        title: "Dr. Hiriluk's Hideout",  
        image: "images/products/Dr_Hiriruk.png",
        price: 29.99
    },
    { 
        title: "Showdown with Captain Smoker",  
        image: "images/products/smoker_san.png",
        price: 69.99
    },
    { 
        title: "Battle at Drum Castle",  
        image: "images/products/drum_castle.png",
        price: 109.99
    },
    { 
        title: "Tony Tony Chopper",  
        image: "images/products/Chopper.png",
        price: 69.99
    },
    { 
        title: "Scuderia Ferrari HP Lewis Hamilton",  
        image: "images/products/Lewis_Hamilton.png",
        price: 89.99
    },
    { 
        title: "Scuderia Ferrari HP Charles Leclerc",  
        image: "images/products/Leclerc.png",
        price: 89.99
    },
    { 
        title: "Ferrari SF-24 F1 Car",  
        image: "images/products/ferarri.png",
        price: 229.99
    },
]

products = products.map((product, index) => (
    {
        id: index + 1,
        ...product
    }
))

let productsContainer = document.querySelector(".catalogue__items")

products.forEach(function(product){
    productsContainer.innerHTML += `<div class="product-card">
                        <img src="${product.image}" alt="Going_Marry" class="product-card__img">
                        <p class="product-card__title">${product.title}</p> 
                        <p class="product-card__price">${product.price}$</p>
                        <button class="product-card__buy">Add to bug</button>
                    </div>`
})