let cartCount = 0;

const buttons = document.querySelectorAll("button");
const cart = document.getElementById("cart-count");

buttons.forEach(button => {

  button.addEventListener("click", () => {

    cartCount++;

    cart.textContent = cartCount;

    alert("🛒 Product Added to Cart!");

  });

});

async function loginUser(){

    const email = document.getElementById("login-email").value;

    const password = document.getElementById("login-password").value;

    try{

        const response = await fetch("http://localhost:5000/login", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        alert(data.message);

        if(response.ok){

            window.location.href = "index.html";

        }

    }catch(err){

        alert("❌ Login Failed");

    }

}
async function addProduct(){

    const name = document.getElementById("name").value;

    const price = document.getElementById("price").value;

    const image = document.getElementById("image").value;

    const productData = {
        name,
        price,
        image
    };

    try{

        const response = await fetch("http://localhost:5000/add-product", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(productData)

        });

        const data = await response.json();

        alert(data.message);

    }catch(err){

        alert("❌ Error Adding Product");

    }

}
async function loadProducts(){

    try{

        const response = await fetch("http://localhost:5000/products");

        const products = await response.json();

        const productsContainer = document.getElementById("products");

        if(productsContainer){

            productsContainer.innerHTML = "";

            products.forEach(product => {

                productsContainer.innerHTML += `

                <div class="card">

    <img src="${product.image}" alt="">

    <h2>${product.name}</h2>

    <p>₹${product.price}</p>

    <button>Add to Cart</button>

    <button onclick="deleteProduct('${product._id}')">
      🗑 Delete
    </button>

</div>

                `;

            });

        }

    }catch(err){

        console.log(err);

    }

}

loadProducts();
async function deleteProduct(id){

    try{

        const response = await fetch(`http://localhost:5000/delete-product/${id}`, {

            method:"DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadProducts();

    }catch(err){

        alert("❌ Error deleting product");

    }

}
async function registerUser(){

    const email = document.getElementById("register-email").value;

    const password = document.getElementById("register-password").value;

    const userData = {
        email,
        password
    };

    try{

        const response = await fetch("http://localhost:5000/register", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(userData)

        });

        const data = await response.json();

        alert(data.message);

        window.location.href = "login.html";

    }catch(err){

        alert("❌ Registration Failed");

    }

}