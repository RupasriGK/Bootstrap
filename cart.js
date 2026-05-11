
function loadCart() {
  var saved = localStorage.getItem('bloomCart');
  var cart  = saved ? JSON.parse(saved) : [];

  document.getElementById('cartCount').textContent = cart.length;

  var subtotal = 0;
  for (var i = 0; i < cart.length; i++) {
    subtotal += Number(cart[i].price);
  }

  updateSummary(subtotal);
}

function updateSummary(subtotal) {
  var delivery    = subtotal > 0 ? (subtotal >= 60 ? 0 : 5) : 0;
  var total = subtotal + delivery;

  document.getElementById('subtotal').textContent = '$' + subtotal + '.00';
  document.getElementById('delivery').textContent = delivery === 0 ? 'FREE' : '$' + delivery + '.00';
  document.getElementById('total').textContent    = '$' + total + '.00';
}

function clearCart() {
  localStorage.removeItem('bloomCart');
  loadCart();
}

function checkout() {
  var saved = localStorage.getItem('bloomCart');
  var cart  = saved ? JSON.parse(saved) : [];

  if (cart.length === 0) {
    alert('Your cart is empty! Add some flowers first.');
    return;
  }

  alert('Order placed! Thank you for shopping at BloomShop!');
  localStorage.removeItem('bloomCart');
  loadCart();
}

window.addEventListener('load', function() {
  loadCart();
});