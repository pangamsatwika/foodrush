
let cart = [];
let websiteName = "FoodRush";
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("show");
    });
});
function filterFood(category, button) {
    const cards = document.querySelectorAll(".food-card");
    cards.forEach(card => {
        if (category === "all" || card.dataset.name === category) {
            card.classList.remove("hide");
        } else {
            card.classList.add("hide");
        }
    });
    document.querySelectorAll(".filter-buttons button").forEach(btn => {
        btn.classList.remove("active");
    });
    if (button) {
        button.classList.add("active");
    } else {
        document.querySelectorAll(".filter-buttons button").forEach(btn => {
            if (btn.textContent.toLowerCase().includes(category)) {
                btn.classList.add("active");
            }
        });
    }
    document.getElementById("popular").scrollIntoView({
        behavior: "smooth"
    });
}
function searchFood() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();
    if (!search) {
        return;
    }
    const cards = document.querySelectorAll(".food-card");
    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.name;
        if (name.includes(search) || category.includes(search)) {
            card.classList.remove("hide");
        } else {
            card.classList.add("hide");
        }
    });
    document.querySelectorAll(".filter-buttons button").forEach(btn => {
        btn.classList.remove("active");
    });
    document.getElementById("popular").scrollIntoView({
        behavior: "smooth"
    });
}
function toggleLike(button) {
    button.classList.toggle("liked");
    const icon = button.querySelector("i");
    if (button.classList.contains("liked")) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
    } else {
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");
    }
}
function addToCart(name, price, button) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    button.textContent = "Added ✓";
    button.classList.add("added");
    updateCart();
}
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    let count = 0;
    let total = 0;
    cartItems.innerHTML = "";
    cart.forEach((item, index) => {
        count += item.quantity;
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} × ${item.quantity}
                </div>
                <button onclick="removeItem(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });
    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
}
function removeItem(index) {
    cart[index].quantity--;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}
function showCart() {
    document.getElementById("cartPopup").classList.toggle("show");
}
function closeCart() {
    document.getElementById("cartPopup").classList.remove("show");
}
function openLogin() {
    document.getElementById("loginModal").classList.add("show");
}
function closeLogin() {
    document.getElementById("loginModal").classList.remove("show");
}
function loginUser(event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    alert("Welcome to FoodRush, " + username + "!");
    closeLogin();
    event.target.reset();
}
function showPrompt() {
    let username = prompt("Enter your name:");
    if (username) {
        alert("Welcome " + username + "!");
    }
}
function foodCounter() {
    let count = 0;
    return function () {
        count++;
        alert("Food clicked: " + count);
    };
}
const countFood = foodCounter();
function showHoisting() {
    console.log(message);
    var message = "Welcome to FoodRush";
    console.log(message);
}
function showScope() {
    let foodName = "Burger";
    console.log(websiteName);
    console.log(foodName);
}
function showFoodItems() {
    let foods = ["Burger", "Pizza", "Biryani"];
    for (let i = 0; i < foods.length; i++) {
        console.log(foods[i]);
    }
}
function showAssignment() {
    let price = 100;
    price += 50;
    price -= 20;
    price *= 2;
    price /= 2;
    console.log(price);
}
updateCart();