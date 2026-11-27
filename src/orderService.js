export const MENU_PRICES = {
  P: 18.00,
  M: 22.00,
  G: 26.00
};

export const EXTRA_PRICES = {
  'Sem Feijão': 0.00,
  'Troca Salada por Farofa': 0.00,
  'Sem Cebola': 0.00,
  'Carne Extra': 6.00,
  'Ovo Frito': 2.50
};

export const FREQUENT_CUSTOMERS = [
  { name: 'Seu Carlos (Oficina)', address: 'Rua das Acácias, 142 - Oficina' },
  { name: 'Dona Lúcia', address: 'Av. Brasil, 890 - Ap 12' },
  { name: 'Marcos (Salão)', address: 'Rua São José, 55' },
  { name: 'Patrícia (Mercado)', address: 'Rua da Paz, 310' }
];

export function calculateOrderTotal(size, extras = []) {
  const basePrice = MENU_PRICES[size];
  if (!basePrice) {
    throw new Error('Tamanho de marmita inválido');
  }

  const extrasTotal = extras.reduce((sum, item) => {
    return sum + (EXTRA_PRICES[item] || 0);
  }, 0);

  return Number((basePrice + extrasTotal).toFixed(2));
}

export function createOrder({ customerName, address, size, extras = [], paymentMethod, isPaid = false }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nome do cliente é obrigatório');
  }

  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    customerName: customerName.trim(),
    address: address && address.trim() ? address.trim() : 'Retirada no balcão',
    size,
    extras: [...extras],
    total: calculateOrderTotal(size, extras),
    paymentMethod: paymentMethod || 'Pix',
    isPaid: Boolean(isPaid),
    status: 'FILA', // 'FILA' -> 'PREPARO' -> 'ENTREGA' -> 'CONCLUIDO'
    createdAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  };
}

export function advanceOrderStatus(order) {
  const flow = ['FILA', 'PREPARO', 'ENTREGA', 'CONCLUIDO'];
  const currentIndex = flow.indexOf(order.status);
  if (currentIndex === -1 || currentIndex === flow.length - 1) {
    return order;
  }
  return { ...order, status: flow[currentIndex + 1] };
}

export function toggleOrderPaid(order) {
  return { ...order, isPaid: !order.isPaid };
}

export function calculateDailySummary(orders) {
  return orders.reduce(
    (acc, order) => {
      acc.totalOrders += 1;
      acc.totalRevenue = Number((acc.totalRevenue + order.total).toFixed(2));
      if (order.isPaid) {
        acc.totalPaid = Number((acc.totalPaid + order.total).toFixed(2));
      } else {
        acc.totalPending = Number((acc.totalPending + order.total).toFixed(2));
      }
      return acc;
    },
    { totalOrders: 0, totalRevenue: 0, totalPaid: 0, totalPending: 0 }
  );
}