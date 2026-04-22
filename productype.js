var heading = document.getElementById("heading");
heading.innerHTML = "<h1>Product Lists</h1>";

async function getAllproducts() {
  const response = await fetch("https://fakestoreapi.com/products");
  const products = await response.json();

  var productCardList = document.getElementById("productcardContainer");
  var productCard = "";
  for (var p of products) {
    productCard =
      productCard +
      `
    
      <div class="product-card">
        <div class="product-image">
        <img src="${p.image}" alt="product image">
        </div>
        <div class="product-info">
          <div class="title">${p.title}</div>
          <div class="price">${p.price}</div>
        </div>
      </div>
    `;
  }
  productCardList.innerHTML = productCard;
}

getAllproducts();
