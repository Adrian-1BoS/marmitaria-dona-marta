import {
  FREQUENT_CUSTOMERS,
  calculateOrderTotal,
  createOrder,
  advanceOrderStatus,
  toggleOrderPaid,
  calculateDailySummary
} from './orderService.js';

const STORAGE_KEY = 'marmitaria_dona_marta_orders_v1';

let orders = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let selectedSize = 'M';
let selectedExtras = new Set();

function saveOrders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function updateLiveTotal() {
  const total = calculateOrderTotal(selectedSize, Array.from(selectedExtras));
  document.getElementById('live-total').textContent = formatBRL(total);
}

function renderFrequentCustomers() {
  const container = document.getElementById('frequent-customers');
  container.innerHTML = '';

  FREQUENT_CUSTOMERS.forEach((customer) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = customer.name;
    btn.addEventListener('click', () => {
      document.getElementById('customer-name').value = customer.name;
      document.getElementById('customer-address').value = customer.address;
    });
    container.appendChild(btn);
  });
}

function getNextStepLabel(status) {
  if (status === 'FILA') return 'Montar →';
  if (status === 'PREPARO') return 'Motoboy →';
  if (status === 'ENTREGA') return 'Concluir ✓';
  return '';
}

function renderBoard() {
  const columns = ['FILA', 'PREPARO', 'ENTREGA'];

  columns.forEach((status) => {
    const listEl = document.getElementById(`list-${status}`);
    const countEl = document.getElementById(`count-${status}`);
    const filtered = orders.filter((o) => o.status === status);

    countEl.textContent = filtered.length;
    listEl.innerHTML = '';

    filtered.forEach((order) => {
      const card = document.createElement('article');
      card.className = 'order-card';

      const extrasHtml = order.extras.length
        ? `<div class="order-extras">${order.extras.map((e) => `<span class="extra-tag">${e}</span>`).join('')}</div>`
        : '';

      card.innerHTML = `
        <div class="order-card-top">
          <strong>${order.customerName} <small>(${order.createdAt})</small></strong>
          <span class="order-size-badge">Marmita ${order.size}</span>
        </div>
        ${extrasHtml}
        <p class="order-address"> ${order.address}</p>
        <div class="card-actions">
          <button type="button" class="pay-status-btn ${order.isPaid ? 'paid' : 'unpaid'}">
            ${order.isPaid ? `PAGO (${order.paymentMethod})` : `COBRAR ${formatBRL(order.total)}`}
          </button>
          <button type="button" class="advance-btn">${getNextStepLabel(order.status)}</button>
        </div>
      `;

      card.querySelector('.pay-status-btn').addEventListener('click', () => {
        orders = orders.map((o) => (o.id === order.id ? toggleOrderPaid(o) : o));
        saveOrders();
        renderAll();
      });

      card.querySelector('.advance-btn').addEventListener('click', () => {
        orders = orders.map((o) => (o.id === order.id ? advanceOrderStatus(o) : o));
        saveOrders();
        renderAll();
      });

      listEl.appendChild(card);
    });
  });
}

function renderSummary() {
  const summary = calculateDailySummary(orders);
  document.getElementById('summary-count').textContent = summary.totalOrders;
  document.getElementById('summary-paid').textContent = formatBRL(summary.totalPaid);
  document.getElementById('summary-pending').textContent = formatBRL(summary.totalPending);
  document.getElementById('summary-total').textContent = formatBRL(summary.totalRevenue);
}

function renderAll() {
  renderBoard();
  renderSummary();
}

// Eventos de seleção de tamanho
document.querySelectorAll('.size-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
    updateLiveTotal();
  });
});

// Eventos dos chips de ajustes/adicionais
document.querySelectorAll('#extras-selector .chip-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const extra = btn.dataset.extra;
    if (selectedExtras.has(extra)) {
      selectedExtras.delete(extra);
      btn.classList.remove('active');
    } else {
      selectedExtras.add(extra);
      btn.classList.add('active');
    }
    updateLiveTotal();
  });
});

// Envio do novo pedido
document.getElementById('order-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const customerName = document.getElementById('customer-name').value;
  const address = document.getElementById('customer-address').value;
  const paymentMethod = document.getElementById('payment-method').value;
  const isPaid = document.getElementById('is-paid').checked;

  const newOrder = createOrder({
    customerName,
    address,
    size: selectedSize,
    extras: Array.from(selectedExtras),
    paymentMethod,
    isPaid
  });

  orders.push(newOrder);
  saveOrders();
  renderAll();

  // Limpa formulário para o próximo pedido
  e.target.reset();
  selectedExtras.clear();
  document.querySelectorAll('#extras-selector .chip-btn').forEach((b) => b.classList.remove('active'));
  updateLiveTotal();
});

// Encerrar dia
document.getElementById('reset-day-btn').addEventListener('click', () => {
  if (confirm('Deseja limpar todos os pedidos para iniciar um novo dia?')) {
    orders = [];
    saveOrders();
    renderAll();
  }
});

renderFrequentCustomers();
updateLiveTotal();
renderAll();