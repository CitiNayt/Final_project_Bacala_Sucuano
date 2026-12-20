
// STYLEHUB SHOPPING CART

let cart = [];
let total = 0;

// ADD TO CART
function addCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total += price;

    updateCart();

    alert(name + " successfully added to cart!");
}

// UPDATE CART
function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const count = document.getElementById("count");
    const totalDisplay = document.getElementById("total");

    if (!cartItems || !count || !totalDisplay) {
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((product, index) => {

        let item = document.createElement("li");

        item.textContent =
            product.name + " - ₱" +
            product.price.toLocaleString();

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            removeCart(index);
        };

        item.appendChild(removeButton);

        cartItems.appendChild(item);
    });

    count.textContent = cart.length;

    totalDisplay.textContent =
        total.toLocaleString();
}

// REMOVE PRODUCT
function removeCart(index) {

    total -= cart[index].price;

    cart.splice(index, 1);

    updateCart();
}

// CLEAR CART
function clearCart() {

    cart = [];
    total = 0;

    updateCart();
}

