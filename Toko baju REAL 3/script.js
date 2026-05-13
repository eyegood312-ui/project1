document.addEventListener('DOMContentLoaded', function(){
    const menuToggle = document.querySelector('.menu-icon');
    const menu = document.getElementById('Menu');

    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });

});

function searchFunction(){
    const query = document.getElementById('searchInput').value.toLowerCase();
    const result = products.filter(product => product.name.toLowerCase().includes(query));
    displayResults(result);

}

function displayResults(result){
    const container = document.querySelector('.product-container');
    container.innerHTML ='';
    results.forEach(product => {
        container.innerHTML += `<div><h4>${product.name}</h4><p>Rp${product.price}</p></div>`;
        
    });
}

let cart = JSON.parse(localStorage.getItem('cart'))

function addToCart(productId){
    const product = products.find(p => p.id === productId);
    const existing = Cart.find(item => item.id === productId);
    if (existing){
        existing.quantity++;
    } else{
        cart.push({...product, quantity: 1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartDisplay(){
    const cartContainer = document.querySelector('.cart-items');
    cartContainer.innerHTML='';
    let total = 0;
    cart.forEach(item =>{
        total += item.price *item.quantity;
        cartContainer.innerHTML += `<div>${item.name} x${item.quantity} - Rp${item.price * item.quantity}</div>`;
    });
    document.querySelector('.total').textContent=`Total: Rp${total}`;
}

function removeFromCart(productId){
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function displayProduct(productId){
    const product = [{id: 1, name: 'Kaos Puma', price: 80000},];
    document.querySelector('.product-title').textContent = product.name;
    document.querySelector('.product-price').textContent = `Rp${product.price}`;
}

document.getElementById('LoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        alert('Login Berhasil!');
        
    } else {
        alert('Isi Semua Field!');
    }
});