import { OnlineOrder } from './OnlineOrder.js';


const order1 = new OnlineOrder(1, 'Ноутбук', 60000, 1, false);
const order2 = new OnlineOrder(2, 'Телефон', 30000, 2, true);


const orders = [order1, order2];


orders.forEach(order => order.show());