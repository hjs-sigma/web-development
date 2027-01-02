
let cart = [];

// ADD PRODUCT TO CART
function addToCart(id, name, price) {

    let product = cart.find(item => item.id === id);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to cart!");
}


// UPDATE CART DISPLAY
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let totalAmount = document.getElementById("total-amount");
    let cartCount = document.getElementById("cart-count");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="text-muted">Your cart is currently empty.</p>';
    }

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="d-flex justify-content-between align-items-center mb-3">

                <div>
                    <h6>${item.name}</h6>
                    <p class="mb-0">
                        $${item.price.toFixed(2)} x ${item.quantity}
                    </p>
                    <small>Subtotal: $${subtotal.toFixed(2)}</small>
                </div>

                <button class="btn btn-danger btn-sm"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>

            <hr>
        `;
    });

    totalAmount.innerText = "$" + total.toFixed(2);

    if (cartCount) {
        cartCount.innerText = count;
    }
}


// REMOVE PRODUCT FROM CART
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}


// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at TechCart!");

    cart = [];

    updateCart();
}

