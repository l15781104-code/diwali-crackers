// Sample crackers catalog data
const crackers = [
  {
    id: 1,
    name: "Sparkler",
    price: 20,
    img: "https://cdn-icons-png.flaticon.com/512/2331/2331923.png",
  },
  {
    id: 2,
    name: "Flower Pot",
    price: 30,
    img: "https://cdn-icons-png.flaticon.com/512/858/858796.png",
  },
  {
    id: 3,
    name: "Chakra",
    price: 40,
    img: "https://cdn-icons-png.flaticon.com/512/2173/2173443.png",
  },
  {
    id: 4,
    name: "Rocket",
    price: 50,
    img: "https://cdn-icons-png.flaticon.com/512/1087/1087996.png",
  },
];

// DOM elements
const itemsContainer = document.getElementById("items-container");
const cartItemsList = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const orderForm = document.getElementById("orderForm");

let cart = [];

// Render cracker catalog
function renderCatalog() {
  itemsContainer.innerHTML = "";
  crackers.forEach((item) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "item";

    itemDiv.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <div class="item-details">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
      </div>
      <button onclick="addToCart(${item.id})">Add</button>
    `;

    itemsContainer.appendChild(itemDiv);
  });
}

// Add item to cart
function addToCart(id) {
  const item = crackers.find((i) => i.id === id);
  const found = cart.find((i) => i.id === id);

  if (found) {
    found.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

// Remove item from cart
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  renderCart();
}

// Render cart
function renderCart() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} x${item.qty} - ₹${item.price * item.qty} 
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItemsList.appendChild(li);
  });

  cartTotalEl.textContent = total;
}

// Handle order submission
orderForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const orderData = {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim(),
    items: cart,
    orderDate: new Date().toISOString(),
  };

  // For demo: just show order summary
  alert(
    `Thank you for your order, ${orderData.name}!\nTotal: ₹${cart.reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    )}\nWe will contact you soon.`
  );

  // Clear cart and form
  cart = [];
  renderCart();
  orderForm.reset();
});

// Initialize page
renderCatalog();
renderCart();
