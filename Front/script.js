let products = [];   // Aquí guardamos los productos que vienen del backend
let cart = [];       // Carrito de compras

// --- Renderizar productos ---
function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">$${p.price.toLocaleString()}</p>
      <button onclick="addToCart(${p.id})">Agregar al carrito</button>
    `;

    productList.appendChild(card);
  });
}

// --- Agregar al carrito ---
function addToCart(id) {
  const product = products.find(p => p.id === id); // Buscamos el producto en el array global
  if (product) {
    cart.push(product);
    updateCart();
  }
}

// --- Actualizar carrito ---
function updateCart() {
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartCount.textContent = cart.length;
  cartTotal.textContent = cart.reduce((acc, p) => acc + p.price, 0).toLocaleString();
}

// --- Obtener productos desde el backend ---
async function fetchProducts() {
  try {
    const response = await fetch("http://localhost:3000/api/products");
    products = await response.json(); // Guardamos en la variable global
    renderProducts();                 // Renderizamos productos
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}

// --- Inicializar ---
fetchProducts();
