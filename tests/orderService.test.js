import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderTotal,
  createOrder,
  advanceOrderStatus,
  toggleOrderPaid,
  calculateDailySummary
} from '../src/orderService.js';

test('Calcula valor da marmita M com trocas gratuitas e adicional pago', () => {
  const total = calculateOrderTotal('M', ['Sem Feijão', 'Troca Salada por Farofa', 'Ovo Frito']);
  assert.equal(total, 24.50);
});

test('Lança erro se tamanho de marmita for inválido', () => {
  assert.throws(() => calculateOrderTotal('GG', []), /Tamanho de marmita inválido/);
});

test('Cria pedido com retirada no balcão quando endereço fica vazio', () => {
  const order = createOrder({
    customerName: 'Seu Carlos',
    address: '',
    size: 'G',
    extras: ['Sem Feijão'],
    paymentMethod: 'Pix',
    isPaid: true
  });

  assert.equal(order.status, 'FILA');
  assert.equal(order.address, 'Retirada no balcão');
  assert.equal(order.total, 26.00);
});

test('Avança o status do pedido pela cozinha até CONCLUIDO sem ultrapassar', () => {
  let order = createOrder({ customerName: 'Ana', size: 'P', paymentMethod: 'Dinheiro', isPaid: false });
  assert.equal(order.status, 'FILA');

  order = advanceOrderStatus(order);
  assert.equal(order.status, 'PREPARO');

  order = advanceOrderStatus(order);
  assert.equal(order.status, 'ENTREGA');

  order = advanceOrderStatus(order);
  assert.equal(order.status, 'CONCLUIDO');

  order = advanceOrderStatus(order);
  assert.equal(order.status, 'CONCLUIDO');
});

test('Alterna status de pagamento e atualiza o fechamento de caixa', () => {
  let order1 = createOrder({ customerName: 'João', size: 'M', paymentMethod: 'Pix', isPaid: true });
  let order2 = createOrder({ customerName: 'Maria', size: 'G', paymentMethod: 'Dinheiro', isPaid: false });

  let summary = calculateDailySummary([order1, order2]);
  assert.equal(summary.totalOrders, 2);
  assert.equal(summary.totalRevenue, 48.00);
  assert.equal(summary.totalPaid, 22.00);
  assert.equal(summary.totalPending, 26.00);

  order2 = toggleOrderPaid(order2);
  summary = calculateDailySummary([order1, order2]);
  assert.equal(summary.totalPaid, 48.00);
  assert.equal(summary.totalPending, 0.00);
});