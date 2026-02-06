// Carrinho Compartilhado

// Estado do carrinho (mantém os itens)
let cart = [];

// Função para formatar o preço em Real
function formatPrice(value) {
  return value.toFixed(2).replace('.', ',');
}

// Atualizar contador e total do carrinho
function updateCartDisplay() {
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');
  const modalTotalEl = document.getElementById('modal-cart-total');

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);

  countEl.textContent = totalQuantity;
  totalEl.textContent = formatPrice(totalPrice);
  modalTotalEl.textContent = formatPrice(totalPrice);
}

// Renderizar itens dentro do modal do carrinho
function renderCartItems() {
  const cartItemsContainer = document.getElementById('cart-items');
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    return;
  }

  cart.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <div><strong>${item.name}</strong></div>
      <div class="cart-item-quantity">
        <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
      </div>
      <div class="cart-item-details">
        <div>R$ ${formatPrice(item.price * item.quantity)}</div>
        <button class="remove-item-btn" data-id="${item.id}">🗑️</button>
      </div>
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  // Botões de aumentar/diminuir
  document.querySelectorAll('.qty-btn').forEach(button => {
    button.addEventListener('click', e => {
      const id = parseInt(button.dataset.id);
      const action = button.dataset.action;
      const item = cart.find(i => i.id === id);

      if (action === 'increase') item.quantity++;
      else if (action === 'decrease') item.quantity--;

      if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
      renderCartItems();
      updateCartDisplay();
    });
  });

  // Botões de remover
  document.querySelectorAll('.remove-item-btn').forEach(button => {
    button.addEventListener('click', () => {
      const id = parseInt(button.dataset.id);
      cart = cart.filter(item => item.id !== id);
      renderCartItems();
      updateCartDisplay();
    });
  });
}

// Adicionar produto ao carrinho
function addToCart(produto, quantidade = 1) { 
    const existing = cart.find(item => item.id === produto.id);

    // Converte a quantidade para um número inteiro e positivo
    const qtyToAdd = Math.max(1, parseInt(quantidade)); 

    if (existing) {
        existing.quantity += qtyToAdd; // Adiciona a quantidade especificada
    } else {
        // Usa a quantidade para o primeiro item
        cart.push({...produto, quantity: qtyToAdd}); 
    }

    updateCartDisplay();
}
// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  const cartBtn = document.getElementById('cart-btn');
  const cartModal = document.getElementById('cart-modal');
  const closeCartBtn = document.getElementById('close-cart');

  updateCartDisplay();

  cartBtn.addEventListener('click', () => {
    cartModal.classList.add('active');
    renderCartItems();
  });

  closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('active');
  });

  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('active');
  });
});