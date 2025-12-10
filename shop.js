// shop.js

let products = [];
const productContainer = document.getElementById('productContainer');

// load products from product.json
fetch('product.json')
  .then(r => r.json())
  .then(data => {
    products = data;
    renderProducts(products);
  });


// render cards
function renderProducts(list) {
  productContainer.innerHTML = '';

  list.forEach((p, index) => {
    const col = document.createElement('div');
    col.className = 'col-md-4';

    col.innerHTML = `
      <div class="product-card p-3 h-100 d-flex flex-column">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <span class="badge bg-success rounded-circle p-2">
<a href="pen.html"><i class='bx bx-heart fs-2' style='color:#fff'></i>
</a>          </span>
          <span class="product-tag text-end">${p.tag}</span>
        </div>

        <p class="small text-success mb-1">${p.badge}</p>
        <h6 class="fw-semibold mb-3">${p.title}</h6>

        <div class="text-center mb-3">
          <img src="${p.img}" class="img-fluid" alt="${p.title}">
        </div>

        <p class="mb-2 price-text">Price : $ ${p.price}</p>

        <div class="mt-auto d-flex justify-content-between align-items-center">
          <button class="btn btn-success btn-sm rounded-pill px-3"
                  onclick="addToCartAndGo(${index})">
            Shop now
          </button>

          <button class="btn btn-outline-success btn-sm rounded-circle"
                  onclick="addToCartAndGo(${index})">
            <i class='bx bxs-cart-alt fs-5'></i>
          </button>

          <img src="images/v1.png" class="w-75" alt="users">
        </div>
      </div>
    `;
    productContainer.appendChild(col);
  });
}

// helper: get cart array from localStorage
function getStoredCart() {
  const data = localStorage.getItem('cartItems');
  return data ? JSON.parse(data) : [];
}

// add product to localStorage cart and go to cart.html
function addToCartAndGo(i) {
  const p = products[i];
  if (!p) return;

  const cartItems = getStoredCart();

  const existingIndex = cartItems.findIndex(item => item.id === p.id);
  if (existingIndex >= 0) {
    cartItems[existingIndex].qty += 1;
  } else {
    cartItems.push({ ...p, qty: 1 });
  }

  localStorage.setItem('cartItems', JSON.stringify(cartItems)); // [web:144][web:149]

  window.location.href = 'cart.html';
}
window.addToCartAndGo = addToCartAndGo;
