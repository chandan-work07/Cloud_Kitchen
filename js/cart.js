// ======================================
// CART.JS
// ======================================

let cart = [];

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

const cartCount =
document.getElementById("cartCount");

const cartSidebar =
document.getElementById("cartSidebar");

const overlay =
document.getElementById("overlay");



// ======================================
// ADD TO CART
// ======================================

function addToCart(item){

const exists = cart.find(food=>food.id===item.id);

if(exists){

exists.quantity++;

}else{

cart.push({

...item,

quantity:1

});

}

updateCart();

}



// ======================================
// UPDATE CART
// ======================================

function updateCart(){

cartItems.innerHTML="";

let total=0;

let count=0;

cart.forEach(food=>{

total+=food.price*food.quantity;

count+=food.quantity;

cartItems.innerHTML+=`

<div class="cart-item">

<img src="${food.image}">

<div class="cart-details">

<h4>${food.name}</h4>

<p>

₹${food.price}

</p>

<div class="qty-box">

<button onclick="decreaseQty(${food.id})">

-

</button>

<span>

${food.quantity}

</span>

<button onclick="increaseQty(${food.id})">

+

</button>

</div>

<p

class="remove-item"

onclick="removeItem(${food.id})">

Remove

</p>

</div>

</div>

`;

});

cartTotal.innerText=total;

cartCount.innerText=count;

}

// ======================================
// INCREASE QUANTITY
// ======================================

function increaseQty(id){

    const item = cart.find(food => food.id === id);

    if(item){

        item.quantity++;

        updateCart();

    }

}


// ======================================
// DECREASE QUANTITY
// ======================================

function decreaseQty(id){

    const item = cart.find(food => food.id === id);

    if(!item) return;

    if(item.quantity > 1){

        item.quantity--;

    }else{

        cart = cart.filter(food => food.id !== id);

    }

    updateCart();

}


// ======================================
// REMOVE ITEM
// ======================================

function removeItem(id){

    cart = cart.filter(food => food.id !== id);

    updateCart();

}


// ======================================
// CLEAR CART
// ======================================

function clearCart(){

    cart = [];

    updateCart();

}


// ======================================
// OPEN / CLOSE CART
// ======================================

const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");

cartBtn.addEventListener("click", () => {

    cartSidebar.classList.add("active");

    overlay.classList.add("active");

});

closeCart.addEventListener("click", closeSidebar);

overlay.addEventListener("click", closeSidebar);

function closeSidebar(){

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

}


// ======================================
// CHECKOUT VIA WHATSAPP
// ======================================

const checkoutBtn = document.getElementById("checkoutBtn");

checkoutBtn.addEventListener("click", () => {

    if(cart.length === 0){

        alert("Your cart is empty.");

        return;

    }

    let message = "🍽️ *New Food Order*%0A%0A";

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message += `• ${item.name} x ${item.quantity} = ₹${itemTotal}%0A`;

    });

    message += `%0A💰 *Total:* ₹${total}`;

    message += `%0A%0APlease confirm my order.`;

    // Replace this with your client's WhatsApp number
    const phone = "919901978471";

    window.open(
        `https://wa.me/${phone}?text=${message}`,
        "_blank"
    );

});


// ======================================
// INITIAL CART RENDER
// ======================================

updateCart();