let cart = [];

function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(productName + " added to cart!");
}

function loadCart() {
  let savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  displayCart();
}

function displayCart() {
  let cartItemsDiv = document.getElementById("cart-items");
  let total = 0;
  cartItemsDiv.innerHTML = "";

  cart.forEach(item => {
    let itemDiv = document.createElement("div");
    itemDiv.textContent = item.name + " - ₹" + item.price;
    cartItemsDiv.appendChild(itemDiv);
    total += item.price;
  });

  document.getElementById("cart-total").textContent = "₹" + total;
}

function resetCart() {
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
}

// Run loadCart automatically when cart.html opens
if (document.title === "Cart") {
  window.onload = loadCart;
}
