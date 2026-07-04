const products = [
    {
        id:1,
        name: "Headphonesa",
        price: 1499,
        category: "Electronics",
        image: "https://via.placeholder.com/200"
    },
    {
    id: 2,
    name: "T-Shirt",
    price: 799,
    category: "Clothing",
    image: "https://via.placeholder.com/200"
    },
   {
     id: 3,
    name: "Shoes",
    price: 2499,
    category: "Shoes",
    image: "https://via.placeholder.com/200"
   },
   {
     id: 4,
    name: "Smart Watch",
    price: 3999,
    category: "Electronics",
    image: "https://via.placeholder.com/200"
   }
];
const productContainer =
document.getElementById("product-container");
function displayProducts() {
    productContainer.innerHTML = "";
    products.forEach((product) => {
        productContainer.innerHTML += `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <button> Add to Cart </button>
        </div>
        `;
    });
}
displayProducts();

const search = document.getElementById("search");
search.addEventListener("keyup", function(){
    const value = search.value.toLowerCase();
    const filteredProducts = products.filter((product) => {
        return product.name.toLowerCase().includes(value);
    });
    productContainer.innerHTML = "" ;
    filteredProducts.forEach((product) => {
        productContainer.innerHTML += `
        <div class="card"> 
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p> ${product.price}</p>
        <button> Add To Cart</button>
        </div>
        `;
    });
});

let cart = 0;
const cartCount = document.getElementById("cart-count");

function addToCart(){
    cart++;
    cartCount.textContent = cart;
}
const allBtn =document.getElementById("all")
const electronicsBtn =document.getElementById("electronics")
const clothingBtn =document.getElementById("clothing")
const shoesBtn =document.getElementById("shoes")

function filterProducts(category) {
    const filteredProducts =products.filter((product) => {
        return product.category === category;
    });
    productContainer.innerHTML ="";
    filteredProducts.forEach((product) => {
        productContainer.innerHTML += `
         <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p> ${product.category}</p>
            
            <button onclick="addToCart(${product.id})">
             Add To Cart
            </button>
        </div>
        `;
    });
}
allBtn.addEventListener("click", () 
=> {
     displayProducts( all); 
});
electronicsBtn.addEventListener("click", ()
=> {
    filterProducts("electronics");
});
clothingBtn.addEventListener("click", ()
=> {
    filterProducts("clothing");
});
shoesBtn.addEventListener("click", ()
=> {
    filterProducts("shoes");
});
 
function addToCart(id) {
    const product = products.find((item) => item.id === id);
    cart.push(product);
    cartCount.textContent = cart.lenght;
    alert(product.name + " added to cart ! ");
}