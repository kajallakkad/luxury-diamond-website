const productGrid = document.querySelector("#productGrid");


if(productGrid){


    productGrid.innerHTML = products.map(product => {


        return `

        <div class="luxury-product-card">


            <img src="${product.image}">


            <h3>
            ${product.name}
            </h3>


            <p>
            ${product.description}
            </p>


            <div class="stars">
            ★★★★★
            </div>


            <h4>
            ₹${product.price.toLocaleString()}
            </h4>


            <a href="product-details.html?id=${product.id}" 
            class="product-btn">

            View Details

            </a>


        </div>

        `;


    }).join("");

}