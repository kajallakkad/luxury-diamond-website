const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

// Open and close menu
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// Close menu when scrolling
window.addEventListener("scroll", () => {
    navLinks.classList.remove("active");
});

/* ==========================
   Display Cart Product
========================== */


const cartItem = document.querySelector("#cartItem");


if(cartItem){


    const cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    if(cart.length > 0){


        cartItem.innerHTML = cart.map((product,index)=>{


            return `


           <div class="cart-item">


            <img class="cart-img" src="${product.image}">


            <div>


            <h3>
            ${product.name}
            </h3>


            <p>
            ₹${(product.price * product.quantity).toLocaleString()}
            </p>



            <div class="quantity">


            <button class="decreaseQty" data-index="${index}">
            -
            </button>



            <span>
            ${product.quantity}
            </span>



            <button class="increaseQty" data-index="${index}">
            +
            </button>


            </div>


            </div>



            <button class="remove-btn" data-index="${index}">
            Remove
            </button>



            </div>


            `;


        }).join("");



    }

    else{


        cartItem.innerHTML = `


        <h2>
        Your Cart Is Empty
        </h2>


        <p>
        Add products to continue shopping.
        </p>


        <a href="diamond.html" class="checkout-btn">
        Continue Shopping
        </a>


        `;


    }



} /* ==========================
    Quantity Update
 ========================== */

const cartContainer = document.querySelector("#cartItem");

if (cartContainer) {

    cartContainer.addEventListener("click", (event) => {

        /* Find which button was clicked */
        const button = event.target.closest(
            ".increaseQty, .decreaseQty, .remove-btn"
        );

        if (!button) return;


        /* Get product position */
        const index = Number(
            button.dataset.index
        );


        /* Get current cart */
        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];


        /* Make sure product exists */
        if (!cart[index]) return;


        /* Increase quantity */

        if (button.classList.contains("increaseQty")) {

            cart[index].quantity++;

        }


        /* Decrease quantity */

        else if (button.classList.contains("decreaseQty")) {

            if (cart[index].quantity > 1) {

                cart[index].quantity--;

            }

        }


        /* Remove product */

        else if (button.classList.contains("remove-btn")) {

            cart.splice(index, 1);

        }


        /* Save updated cart */

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        /* Refresh cart page */

        window.location.reload();

    });

}

/* ==========================
   Cart Summary
========================== */



const cartSummary = document.querySelector("#cart-summary");


if(cartSummary){


    const cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    if(cart.length > 0){


        const totalAmount = cart.reduce(
            (total, product) =>
            total + (product.price * product.quantity),
            0
        );



        cartSummary.innerHTML = `


        <h2>
        Order Summary
        </h2>



        <div class="summary-products">

        ${cart.map(product => `


            <div class="summary-product">


                <span>
                ${product.name}
                </span>


                <span>
                ₹${(product.price * product.quantity).toLocaleString()}
                </span>


            </div>


        `).join("")}

        </div>



        <div class="order-line">

            <span>
            Subtotal
            </span>


            <span>
            ₹${totalAmount.toLocaleString()}
            </span>

        </div>




        <div class="order-line">

            <span>
            Shipping
            </span>


            <span>
            Free
            </span>

        </div>




        <div class="order-total">

            <span>
            Total
            </span>


            <span>
            ₹${totalAmount.toLocaleString()}
            </span>

        </div>




        <a href="checkout.html" class="checkout-btn">

        Proceed To Checkout

        </a>


        `;



    }

    else{


        cartSummary.innerHTML = `


        <h2>
        Your Cart Is Empty
        </h2>


        <p>
        Add products to continue shopping.
        </p>


        <a href="diamond.html" class="checkout-btn">

        Continue Shopping

        </a>


        `;


    }


}   
/* ==========================
   Checkout Summary
========================== */

const checkoutSummary = document.querySelector("#checkoutSummary");

if (checkoutSummary) {

    const cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];


    if (cart.length === 0) {

        checkoutSummary.innerHTML = `

            <h2>Order Summary</h2>

            <p>Your cart is empty.</p>

            <a href="diamond.html" class="checkout-btn">
                Continue Shopping
            </a>

        `;

    } else {

        let subtotal = 0;


        let productsHTML = cart.map((product) => {

            const productTotal =
                product.price * product.quantity;

            subtotal += productTotal;


            return `

                <div class="checkout-product">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <div class="checkout-product-info">

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            Quantity: ${product.quantity}
                        </p>

                    </div>

                    <span>
                        ₹${productTotal.toLocaleString()}
                    </span>

                </div>

            `;

        }).join("");


        checkoutSummary.innerHTML = `

            <h2>
                Order Summary
            </h2>

            <div class="checkout-products">

                ${productsHTML}

            </div>


            <div class="checkout-line">

                <span>
                    Subtotal
                </span>

                <span>
                    ₹${subtotal.toLocaleString()}
                </span>

            </div>


            <div class="checkout-line">

                <span>
                    Shipping
                </span>

                <span>
                    Free
                </span>

            </div>


            <div class="checkout-total">

                <span>
                    Total
                </span>

                <span>
                    ₹${subtotal.toLocaleString()}
                </span>

            </div>

        `;

    }

}

/* ==========================
   Cart Count
========================== */


const cartCount = document.querySelector("#cartCount");


if(cartCount){


    const cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    const totalItems = cart.reduce(
        (total, product) => total + product.quantity,
        0
    );


    cartCount.textContent = totalItems;


}

/* ==========================
   Place Order
========================== */

const placeOrderBtn = document.querySelector("#placeOrderBtn");

if (placeOrderBtn) {

    placeOrderBtn.addEventListener("click", () => {

        const cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];


        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;

        }


        localStorage.setItem(
            "orderPlaced",
            "true"
        );


        localStorage.removeItem("cart");


        window.location.href = "order-confirmation.html";

    });

}