import { Order } from './Order.js';


export class OnlineOrder extends Order {
constructor(id, productName, price, quantity, isDelivered) {
super(id, productName, price, quantity);
this._isDelivered = isDelivered;
}


get isDelivered() {
return this._isDelivered;
}


set isDelivered(value) {
this._isDelivered = value;
}


show() {
console.log('OnlineOrder:', {
id: this.id,
productName: this.productName,
price: this.price,
quantity: this.quantity,
isDelivered: this._isDelivered
});
}


delete() {
super.delete();
}


copy() {
return this;
}


static clone(order) {
return new OnlineOrder(
order.id,
order.productName,
order.price,
order.quantity,
order.isDelivered
);
}
}