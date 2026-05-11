var cart = [];

window.addEventListener('load', function() {
  var saved = localStorage.getItem('bloomCart');
  if (saved) {
    cart = JSON.parse(saved);
  }
  document.getElementById('cartCount').textContent = cart.length;
});


function addToCart(name, price) {

  var cart = JSON.parse(localStorage.getItem('bloomCart')) || [];

  cart.push({ name: name, price: price });

  localStorage.setItem('bloomCart', JSON.stringify(cart));

  document.getElementById('cartCount').textContent = cart.length;

  alert(name + " added to cart!");
}

function toggleSearch() {
  var bar = document.getElementById('searchBarDrop');

  if (bar.style.display === 'block') {
   
    bar.style.display = 'none';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchMsg').textContent = '';
    document.querySelectorAll('.product-card').forEach(function(card) {
      card.classList.remove('hidden');
    });
  } else {
    
    bar.style.display = 'block';
    document.getElementById('searchInput').focus();
  }
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('searchInput').addEventListener('keyup', function() {
    searchFlowers();
  });
});

function searchFlowers() {
  var keyword = document.getElementById('searchInput').value.toLowerCase();
  var cards   = document.querySelectorAll('.product-card');
  var found   = 0;

  cards.forEach(function(card) {
    var name = card.getAttribute('data-name').toLowerCase();
    if (name.includes(keyword)) {
      card.classList.remove('hidden');
      found++;
    } else {
      card.classList.add('hidden');
    }
  });

  var msg = document.getElementById('searchMsg');
  if (keyword === '') {
    msg.textContent = '';
  } else if (found === 0) {
    msg.textContent = 'No flowers found for "' + keyword + '"';
  } else {
    msg.textContent = found + ' result(s) found for "' + keyword + '"';
  }
}

function subscribeNewsletter() {
  var email = document.getElementById('emailInput').value.trim();
  var msg   = document.getElementById('newsletterMsg');

  if (!email) {
    msg.style.color   = 'red';
    msg.textContent   = 'Please enter your email.';
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    msg.style.color   = 'red';
    msg.textContent   = 'Please enter a valid email.';
    return;
  }

  msg.style.color   = 'green';
  msg.textContent   = 'Thank you! Check your inbox for 15% off.';
  document.getElementById('emailInput').value = '';
}
