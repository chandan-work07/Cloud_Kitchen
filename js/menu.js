// ===============================
// MENU DATA (Part 1)
// ===============================

const menuItems = [
{
    id:1,
    name:"Margherita Pizza",
    category:"pizza",
    price:299,
    oldPrice:349,
    rating:4.8,
    image:"images/food1.jpg",
    badge:"Best Seller",
    description:"Classic mozzarella cheese pizza with fresh basil."
},

{
    id:2,
    name:"Farmhouse Pizza",
    category:"pizza",
    price:399,
    oldPrice:449,
    rating:4.9,
    image:"images/food2.jpg",
    badge:"Popular",
    description:"Loaded with fresh vegetables and mozzarella cheese."
},

{
    id:3,
    name:"Chicken Burger",
    category:"burger",
    price:229,
    oldPrice:269,
    rating:4.7,
    image:"images/food3.jpg",
    badge:"Hot",
    description:"Grilled chicken patty with cheese and lettuce."
},

{
    id:4,
    name:"Cheese Burger",
    category:"burger",
    price:199,
    oldPrice:249,
    rating:4.6,
    image:"images/food4.jpg",
    badge:"Chef Choice",
    description:"Juicy beef patty with cheddar cheese."
},

{
    id:5,
    name:"Chicken Biryani",
    category:"biryani",
    price:299,
    oldPrice:349,
    rating:4.9,
    image:"images/food5.jpg",
    badge:"Top Rated",
    description:"Traditional dum biryani with tender chicken."
},

{
    id:6,
    name:"Veg Biryani",
    category:"biryani",
    price:229,
    oldPrice:279,
    rating:4.5,
    image:"images/food6.jpg",
    badge:"Healthy",
    description:"Fresh vegetables cooked with aromatic basmati rice."
},

{
    id:7,
    name:"Hakka Noodles",
    category:"chinese",
    price:199,
    oldPrice:249,
    rating:4.6,
    image:"images/food7.jpg",
    badge:"Spicy",
    description:"Chinese style noodles tossed with vegetables."
},

{
    id:8,
    name:"Fried Rice",
    category:"chinese",
    price:189,
    oldPrice:229,
    rating:4.5,
    image:"images/food8.jpg",
    badge:"Popular",
    description:"Vegetable fried rice with authentic Asian flavors."
},

// Remaining items in Part 2
];


// ===============================
// RENDER MENU
// ===============================

const menuGrid = document.getElementById("menuGrid");

function displayMenu(items){

    menuGrid.innerHTML = "";

    items.forEach(food=>{

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

        <div class="food-image">

            <img src="${food.image}" alt="${food.name}">

            <span class="badge">${food.badge}</span>

        </div>

        <div class="food-content">

            <p class="food-category">
                ${food.category.toUpperCase()}
            </p>

            <h3 class="food-title">
                ${food.name}
            </h3>

            <p class="food-desc">
                ${food.description}
            </p>

            <div class="rating">

                <div class="stars">

                    ⭐⭐⭐⭐⭐

                </div>

                <span>

                    ${food.rating}

                </span>

            </div>

            <div class="price-row">

                <div>

                    <span class="price">

                        ₹${food.price}

                    </span>

                    <span class="old-price">

                        ₹${food.oldPrice}

                    </span>

                </div>

            </div>

            <div class="card-buttons">

                <button class="add-cart"

                data-id="${food.id}">

                <i class="bi bi-cart-plus"></i>

                Add Cart

                </button>

                <button

                class="whatsapp-order"

                data-name="${food.name}"

                >

                <i class="bi bi-whatsapp"></i>

                </button>

            </div>

        </div>

        `;

        menuGrid.appendChild(card);

    });

}

// ===============================
// MENU DATA (Part 2)
// ===============================

menuItems.push(

{
    id:9,
    name:"Paneer Tikka",
    category:"starter",
    price:249,
    oldPrice:299,
    rating:4.7,
    image:"images/food9.jpg",
    badge:"Veg Special",
    description:"Grilled paneer cubes marinated with Indian spices."
},

{
    id:10,
    name:"Chicken Tikka",
    category:"starter",
    price:329,
    oldPrice:379,
    rating:4.8,
    image:"images/food10.jpg",
    badge:"BBQ",
    description:"Tender chicken grilled to perfection."
},

{
    id:11,
    name:"Chocolate Cake",
    category:"dessert",
    price:179,
    oldPrice:219,
    rating:4.9,
    image:"images/food11.jpg",
    badge:"Sweet",
    description:"Rich chocolate cake topped with chocolate ganache."
},

{
    id:12,
    name:"Ice Cream Sundae",
    category:"dessert",
    price:149,
    oldPrice:189,
    rating:4.7,
    image:"images/food12.jpg",
    badge:"Cold",
    description:"Vanilla ice cream served with chocolate syrup."
},

{
    id:13,
    name:"Cold Coffee",
    category:"drinks",
    price:129,
    oldPrice:159,
    rating:4.6,
    image:"images/food13.jpg",
    badge:"Refreshing",
    description:"Creamy cold coffee topped with whipped cream."
},

{
    id:14,
    name:"Fresh Lime Soda",
    category:"drinks",
    price:99,
    oldPrice:129,
    rating:4.5,
    image:"images/food14.jpg",
    badge:"Fresh",
    description:"Refreshing lime soda with mint."
},

{
    id:15,
    name:"Chicken Momos",
    category:"chinese",
    price:199,
    oldPrice:249,
    rating:4.8,
    image:"images/food15.jpg",
    badge:"Hot",
    description:"Steamed chicken momos served with spicy chutney."
},

{
    id:16,
    name:"Veg Momos",
    category:"chinese",
    price:169,
    oldPrice:209,
    rating:4.6,
    image:"images/food16.jpg",
    badge:"Popular",
    description:"Soft vegetable momos with schezwan sauce."
}

);


// ===============================
// INITIAL LOAD
// ===============================

displayMenu(menuItems);


// ===============================
// SEARCH
// ===============================

const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const filtered = menuItems.filter(item =>

        item.name.toLowerCase().includes(value) ||

        item.category.toLowerCase().includes(value)

    );

    displayMenu(filtered);

});


// ===============================
// CATEGORY FILTER
// ===============================

const categoryButtons =
document.querySelectorAll(".categories button");

categoryButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        categoryButtons.forEach(btn=>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category =
        button.dataset.category;

        if(category==="all"){

            displayMenu(menuItems);

        }else{

            const filtered =
            menuItems.filter(food=>

                food.category===category

            );

            displayMenu(filtered);

        }

    });

});

// ======================================
// MENU.JS PART 3
// Add to Cart & WhatsApp
// ======================================

// Attach events after rendering
function attachMenuEvents() {

    // Add to Cart
    document.querySelectorAll(".add-cart").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            const item = menuItems.find(food => food.id === id);

            if (typeof addToCart === "function") {

                addToCart(item);

            } else {

                console.log("Cart.js not loaded.");

            }

        });

    });



    // WhatsApp Order

    document.querySelectorAll(".whatsapp-order").forEach(button => {

        button.addEventListener("click", () => {

            const foodName = button.dataset.name;

            const message =
`Hello 👋

I would like to order

🍽️ ${foodName}

Please share the total price and delivery details.

Thank you!`;

            const whatsappURL =
`https://wa.me/919901978471?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");

        });

    });

}



// ======================================
// Override displayMenu()
// So events work after filtering
// ======================================

function displayMenu(items){

    menuGrid.innerHTML = "";

    items.forEach(food=>{

        menuGrid.innerHTML += `

<div class="food-card">

<div class="food-image">

<img src="${food.image}" alt="${food.name}">

<span class="badge">${food.badge}</span>

</div>

<div class="food-content">

<p class="food-category">

${food.category.toUpperCase()}

</p>

<h3 class="food-title">

${food.name}

</h3>

<p class="food-desc">

${food.description}

</p>

<div class="rating">

<div class="stars">

★★★★★

</div>

<span>${food.rating}</span>

</div>

<div class="price-row">

<div>

<span class="price">

₹${food.price}

</span>

<span class="old-price">

₹${food.oldPrice}

</span>

</div>

</div>

<div class="card-buttons">

<button

class="add-cart"

data-id="${food.id}">

<i class="bi bi-cart-plus"></i>

Add Cart

</button>

<button

class="whatsapp-order"

data-name="${food.name}">

<i class="bi bi-whatsapp"></i>

</button>

</div>

</div>

</div>

`;

    });

    attachMenuEvents();

}



// ======================================
// Initial Load
// ======================================

displayMenu(menuItems);



// ======================================
// Search
// ======================================

searchBox.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const filtered = menuItems.filter(food =>

        food.name.toLowerCase().includes(value) ||

        food.category.toLowerCase().includes(value)

    );

    displayMenu(filtered);

});



// ======================================
// Category Filter
// ======================================

categoryButtons.forEach(button=>{

button.addEventListener("click",()=>{

categoryButtons.forEach(btn=>
btn.classList.remove("active")
);

button.classList.add("active");

const category=button.dataset.category;

if(category==="all"){

displayMenu(menuItems);

}else{

const filtered=menuItems.filter(food=>

food.category===category

);

displayMenu(filtered);

}

});

});



// ======================================
// End of menu.js
// ======================================