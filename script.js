const products = [
  {
    id: 1,
    name: 'Shampoo automotivo',
    price: 49.9,
    description: 'Limpeza suave para pinturas e superfícies com brilho duradouro.',
    image: 'https://images.unsplash.com/photo-1583267746140-0f831e06b290?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Cera líquida premium',
    price: 79.9,
    description: 'Proteção fácil e brilho intenso para todos os tipos de pintura.',
    image: 'https://images.unsplash.com/photo-1563729784478-221b5aa4d03d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Hidratante de pneus',
    price: 39.9,
    description: 'Acabamento escuro e renovado para pneus sem esforço.',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Limpeza de estofados',
    price: 59.9,
    description: 'Kit para higienização e aroma fresco no interior do veículo.',
    image: 'https://images.unsplash.com/photo-1514516870925-67780bbf6b0d?auto=format&fit=crop&w=900&q=80'
  }
];

const cart = [];
const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderProducts() {
  productList.innerHTML = products
    .map(product => {
      return `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-body">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-details">
              <span class="price">${formatCurrency(product.price)}</span>
              <button onclick="addToCart(${product.id})">Adicionar</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const cartItem = cart.find(item => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(productId) {
  const index = cart.findIndex(item => item.id === productId);
  if (index !== -1) cart.splice(index, 1);
  renderCart();
}

function updateQuantity(productId, amount) {
  const cartItem = cart.find(item => item.id === productId);
  if (!cartItem) return;
  cartItem.quantity += amount;
  if (cartItem.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = cart.length
    ? cart
        .map(item => {
          return `
            <li class="cart-item">
              <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span>${item.quantity} x ${formatCurrency(item.price)}</span>
                <strong>${formatCurrency(item.price * item.quantity)}</strong>
              </div>
              <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <button onclick="removeFromCart(${item.id})">Remover</button>
              </div>
            </li>
          `;
        })
        .join('')
    : '<li>Nenhum produto no carrinho ainda.</li>';

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatCurrency(total);
  checkoutBtn.disabled = total === 0;
}

function checkout() {
  if (!cart.length) return;
  alert('Compra simulada com sucesso! Obrigado por testar o carrinho.');
  cart.length = 0;
  renderCart();
}

checkoutBtn.addEventListener('click', checkout);
renderProducts();
renderCart();
