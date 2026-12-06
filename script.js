
const products = [
  {
    id: 1,
    name: "Classic Blue Shirt",
    category: "Men",
    price: 999,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
  },
  {
    id: 2,
    name: "Women's Fashion",
    category: "Women",
    price: 1499,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
  },
  {
    id: 3,
    name: "Casual T-Shirt",
    category: "Men",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 4,
    name: "Fashion Bag",
    category: "Accessories",
    price: 899,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
  },
  {
    id: 5,
    name: "Denim Jeans",
    category: "Women",
    price: 1299,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
  },
  {
    id: 6,
    name: "Stylish Jacket",
    category: "Men",
    price: 1999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 7,
    name: "Classic Watch",
    category: "Accessories",
    price: 1199,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 8,
    name: "Modern Outfit",
    category: "Women",
    price: 1799,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
  }
];

let cart = [];

function displayProducts(list = products) {
  const container = document.getElementById("products");

  container.innerHTML = list.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">
        Add to Bag
      </button>
    </div>
  `).join("");
}

function filterProducts(category) {
  if (category === "All") {
    displayProducts();
  } else {
    displayProducts(
      products.filter(p => p.category === category)
    );
  }
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const container = document.getElementById("cartItems");
  const count = document.getElementById("count");

  count.textContent = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  let total = 0;

  container.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    total += p.price * item.quantity;

    return `
      <div class="cart-item">
        <div>
          <strong>${p.name}</strong><br>
          ₹${p.price} × ${item.quantity}
        </div>
        <div>
          <button onclick="changeQuantity(${p.id},-1)">−</button>
          <button onclick="changeQuantity(${p.id},1)">+</button>
          <button onclick="removeItem(${p.id})">✕</button>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("total").textContent = total;
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  updateCart();
}

function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  updateCart();
}

document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cart").classList.add("active");
};

function closeCart() {
  document.getElementById("cart").classList.remove("active");
}

function checkout() {
  const message = document.getElementById("checkoutMessage");

  if (cart.length === 0) {
    message.textContent = "Your bag is empty!";
    return;
  }

  message.textContent =
    "Demo checkout only. Online payment is not connected yet.";
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  document.getElementById("message").textContent =
    "Thank you! Your demo message was submitted.";

  this.reset();
});

displayProducts();
updateCart();
