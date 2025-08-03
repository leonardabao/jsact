// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...
// Descriptions
const descriptions = cart.map(item => `${item.name} - ₱${item.price}`);
document.getElementById("item_descriptions").innerHTML = descriptions
  .map(desc => `<li>${desc}</li>`)
  .join("");

// Total per item
const itemTotals = cart.map(item => item.price * item.quantity);
document.getElementById("item_totals").innerHTML = itemTotals
  .map((total, i) => `<li>${cart[i].name}: ₱${total}</li>`)
  .join("");

// Total cart value
const totalValue = itemTotals.reduce((sum, val) => sum + val, 0);
document.getElementById("cart_total").textContent = `₱${totalValue}`;