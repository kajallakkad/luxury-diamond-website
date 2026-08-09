const productName = document.querySelector("#productName");
let product;


if(productName){


const params = new URLSearchParams(
    window.location.search
);


const id = Number(
    params.get("id")
);



 product = products.find(
    item => item.id === id
);



if(product){


document.querySelector("#productImage").src = product.image;


document.querySelector("#productName").innerText = product.name;


document.querySelector("#productPrice").innerText =
"₹" + product.price.toLocaleString();



document.querySelector("#productDescription").innerText =
product.description;



document.querySelector("#carat").innerText =
product.details.carat;


document.querySelector("#colour").innerText =
product.details.colour;


document.querySelector("#clarity").innerText =
product.details.clarity;


document.querySelector("#certification").innerText =
product.details.certification;


document.querySelector("#metal").innerText =
product.details.metal;


}

}

/* ==========================
   Add Product To Cart
========================== */


const addToCartButton = document.querySelector("#addToCart");


if(addToCartButton && product){


    addToCartButton.addEventListener("click",()=>{

             console.log(product);
        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];



        const existingProduct = cart.find(
            item => item.id === product.id
        );



        if(existingProduct){


            existingProduct.quantity += 1;


        }

        else{


            cart.push({

                id: product.id,

                name: product.name,

                price: product.price,

                image: product.image,

                quantity: 1

            });


        }



        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );



        alert("Product added to cart 💎");


        window.location.href = "cart.html";


    });


}