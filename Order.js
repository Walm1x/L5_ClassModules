// Order.js
export class Order {
#calculateTotal() {
return this._price * this._quantity;
}


constructor(id, productName, price, quantity) {
this._id = id;
this._productName = productName;
this._price = price;
this._quantity = quantity;
}


get id() {
return this._id;
}

set id(value) {
this._id = value;
}


get productName() {
return this._productName;
}


set productName(value) {
this._productName = value;
}


get price() {
return this._price;
}


set price(value) {
this._price = value;
}

get quantity() {
return this._quantity;
}


set quantity(value) {
this._quantity = value;
}


show() {

    console.log('Order:', {
id: this._id,
productName: this._productName,
price: this._price,
quantity: this._quantity,
total: this.#calculateTotal()
});
}


delete() {
for (let key in this) {
delete this[key];
}
}


copy() {
return this;
}

static clone(order) {
return new Order(
order.id,
order.productName,
order.price,
order.quantity
);
}
}