//carosel in home page
document.addEventListener("DOMContentLoaded", function () {

  let myCarousel = document.querySelector('#petHeroCarousel');

  let carousel = new bootstrap.Carousel(myCarousel, {
    interval: 3000,
    pause: "hover",
    wrap: true,
    ride: "carousel"
  });

});

//SHOP BY PET SECTION 
const slider = document.querySelector('.slider');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

if(slider && nextBtn && prevBtn){

let scrollAmount = 0;

function getCardWidth(){
  return document.querySelector('.pet-item').offsetWidth;
}

nextBtn.addEventListener('click', () => {

  let cardWidth = getCardWidth();
  let maxScroll = slider.scrollWidth - slider.parentElement.offsetWidth;

  scrollAmount += cardWidth;

  if(scrollAmount > maxScroll){
    scrollAmount = 0;
  }

  slider.style.transform = `translateX(-${scrollAmount}px)`;

});

prevBtn.addEventListener('click', () => {

  let cardWidth = getCardWidth();

  scrollAmount -= cardWidth;

  if(scrollAmount < 0){
    scrollAmount = slider.scrollWidth - slider.parentElement.offsetWidth;
  }

  slider.style.transform = `translateX(-${scrollAmount}px)`;

});

}

  

// TOP RATED PRODUCTS 
if(document.querySelector(".prod-slider")){

let prodIndex = 0;

function moveProducts(direction){

  const slider = document.querySelector(".prod-slider");
  const card = document.querySelector(".prod-card");

  const cardWidth = card.offsetWidth + 20;
  const totalCards = document.querySelectorAll(".prod-card").length;

  prodIndex += direction;

  if(prodIndex < 0){
    prodIndex = 0;
  }

  if(prodIndex > totalCards - 4){
    prodIndex = totalCards - 4;
  }

  slider.style.transform =
  `translateX(-${prodIndex * cardWidth}px)`;

}

}
//dog pagintion

const pages = document.querySelectorAll(".custom-pagination .page-item");

if(pages.length > 0){

pages.forEach((item)=>{
  item.addEventListener("click",()=>{
    pages.forEach((el)=>el.classList.remove("active"));
    item.classList.add("active");
  })
});

}


//add to cart
// ------------------ CART JS ------------------

// Get cart from localStorage or initialize
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------------- UPDATE NAVBAR COUNT ----------------
function updateCartCount() {
    let totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.innerText = totalQty;
}

// ---------------- SAVE CART ----------------
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ---------------- DISPLAY CART ----------------
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        cartItems.innerHTML += `
        <div class="border p-2 mb-2 d-flex align-items-center justify-content-between">
            <div>
                <h6>${item.name}</h6>
                <p>${item.price}</p>
            </div>
            <div>
                <button class="cart-btn decrease" data-name="${item.name}">-</button>
                <span class="mx-2">${item.quantity}</span>
                <button class="cart-btn increase" data-name="${item.name}">+</button>
                <button class="cart-btn remove" data-name="${item.name}">Remove</button>
            </div>
        </div>
        `;
    });
}

// ---------------- ADD TO CART ----------------
document.addEventListener("click", function (e) {
    // Add product
    if (e.target.classList.contains("add-cart")) {
        const card = e.target.closest(".card");
        const name = card.querySelector(".product-name").innerText;
        const price = card.querySelector(".product-price").innerText;

        let existing = cart.find(item => item.name === name);

        if (existing) {
            if (existing.quantity >= 3) {
                alert("Only 3 quantity available");
                return;
            }
            existing.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        saveCart();
        displayCart();
    }

    // Event delegation for cart buttons
    const target = e.target;
    const itemName = target.dataset.name;

    if (target.classList.contains("remove")) removeItem(itemName);
    if (target.classList.contains("increase")) increaseQty(itemName);
    if (target.classList.contains("decrease")) decreaseQty(itemName);
});

// ---------------- REMOVE ----------------
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    displayCart();
}

// ---------------- INCREASE ----------------
function increaseQty(name) {
    const item = cart.find(i => i.name === name);
    if (!item) return;

    if (item.quantity >= 3) {
        alert("Only 3 quantity available");
        return;
    }
    item.quantity++;
    saveCart();
    displayCart();
}

// ---------------- DECREASE ----------------
function decreaseQty(name) {
    const item = cart.find(i => i.name === name);
    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        // optional: remove if quantity reaches 0
        removeItem(name);
        return;
    }
    saveCart();
    displayCart();
}

// ---------------- RUN ON PAGE LOAD ----------------
updateCartCount();
displayCart();


//popup

 // Optional: Handle form submission
  document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent default form submission

    // Get form values
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("emailId").value;
    const phone = document.getElementById("phoneNumber").value;

    // Example: log values to console (replace with actual signup logic)
    console.log({ firstName, lastName, email, phone });

    // Close the modal after signup
    const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
    signupModal.hide();

    alert("Sign up successful!");
  });