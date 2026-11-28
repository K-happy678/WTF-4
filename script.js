let heading = document.getElementById("heading");

let products = document.getElementsByClassName("product");

let buttons = document.getElementsByTagName("button");

let firstProduct = document.querySelector(".product");

let allProducts = document.querySelectorAll(".product");

console.log(heading);
console.log(products);
console.log(buttons);
console.log(firstProduct);
console.log(allProducts);



document.getElementById("themeBtn").addEventListener("click", function() {

    if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "#f2f2f2";
    }
    else {
        document.body.style.backgroundColor = "black";
    }

});


document.getElementById("menuBtn").addEventListener("click", function() {

    let menu = document.getElementById("menu");

    menu.hidden = !menu.hidden;

});


let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({name: name, price: price});

    total += price;

    let list = document.getElementById("cartList");

    let item = document.createElement("li");

    item.textContent = name + " - ₹" + price;

    list.appendChild(item);

    document.getElementById("total").textContent =
        "Total: ₹" + total;

}


document.getElementById("removeBtn").addEventListener("click", function() {

    if (cart.length > 0) {

        let removed = cart.pop();

        total -= removed.price;

        let list = document.getElementById("cartList");

        list.removeChild(list.lastElementChild);

        document.getElementById("total").textContent =
            "Total: ₹" + total;

    }
    else {
        alert("Cart is empty");
    }

});



document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;

    let rating = document.getElementById("rating").value;

    document.getElementById("message").textContent =
        "Thank you " + name + "! Your rating: " + rating;

});



document.getElementById("addProductBtn").addEventListener("click", function() {

    let newItem = document.createElement("p");

    newItem.id = "extraProduct";

    newItem.textContent = "New Product: Smart Watch - ₹3,000";

    document.getElementById("newProduct").appendChild(newItem);

});


document.getElementById("replaceBtn").addEventListener("click", function() {

    let newHeading = document.createElement("h2");

    newHeading.textContent = "Welcome to ShopEase Shopping!";

    heading.replaceWith(newHeading);

    heading = newHeading;

});


document.getElementById("removeProductBtn").addEventListener("click", function() {

    let product = document.getElementById("extraProduct");

    if (product) {
        product.remove();
    }
    else {
        alert("No new product to remove");
    }

});
