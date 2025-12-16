const detailWrapper = document.getElementById("detailWrapper");
const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

basketCount.innerHTML = basketItems.length;

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const products = JSON.parse(localStorage.getItem("products"));

const product = products.find((item) => item.id === id);

if (product) {
  renderDetailUi(product);
} else {
  detailWrapper.innerHTML = "<p>Product not found!</p>";
}

function renderDetailUi(item) {
  let str = "";
  str += `
    <div class="detail-left">
        <img src="${item.image}" alt="Product Image" class="game-img">
    </div>
    <div class="detail-right">
        <h2 class="game-title">${item.title}</h2>
        <p class="game-desc">
           ${item.description}
        </p>
        <p class="game-price">Price: $${item.price}</p>
    </div>`;
  detailWrapper.innerHTML = str;
}
