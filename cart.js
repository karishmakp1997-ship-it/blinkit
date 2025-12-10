// cart.js

function getStoredCart() {
  const data = localStorage.getItem('cartItems');
  return data ? JSON.parse(data) : [];
}

let cartItems = getStoredCart();

const cartBody       = document.getElementById('cartBody');
const cartItemsCount = document.getElementById('cartItemsCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartShippingEl = document.getElementById('cartShipping');
const cartTaxesEl    = document.getElementById('cartTaxes');
const cartTotalEl    = document.getElementById('cartTotal');

function renderCart() {
  cartBody.innerHTML = '';

  let items = 0;
  let subtotal = 0;

  cartItems.forEach((item, index) => {
    const lineTotal = item.price * item.qty;
    items += item.qty;
    subtotal += lineTotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${item.img}" class="cart-card-img" alt="${item.title}"></td>
      <td>${item.title}</td>
      <td>
        <div class="d-inline-flex align-items-center border rounded-pill px-2 py-1 bg-light">
          <button class="btn btn-sm btn-outline-secondary qty-btn"
                  onclick="changeQty(${index}, -1)">-</button>
          <span class="mx-2 qty-box">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary qty-btn"
                  onclick="changeQty(${index}, 1)">+</button>
        </div>
      </td>
      <td>$${lineTotal.toFixed(2)}</td>
      <td class="text-end">
        <button class="btn btn-link text-danger p-0"
                onclick="removeItem(${index})">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    cartBody.appendChild(tr);
  });

  const shipping = 0;
  const taxes    = items ? 10 : 0;
  const total    = subtotal + shipping + taxes;

  cartItemsCount.textContent = items;
  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartShippingEl.textContent = `$${shipping.toFixed(2)}`;
  cartTaxesEl.textContent    = `$${taxes.toFixed(2)}`;
  cartTotalEl.textContent    = `$${total.toFixed(2)}`;

  localStorage.setItem('cartItems', JSON.stringify(cartItems)); // keep in sync [web:163]
}

function changeQty(index, delta) {
  const item = cartItems[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cartItems.splice(index, 1);
  }
  renderCart();
}
window.changeQty = changeQty;

function removeItem(index) {
  cartItems.splice(index, 1);
  renderCart();
}
window.removeItem = removeItem;

// initial render
renderCart();
