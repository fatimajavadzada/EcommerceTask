const basket = document.getElementById("basket");
const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

function renderBasketUi(items) {
  let str = "";
  items.forEach(item => {
    str += `
      <div class="basket-item">
        <img src="${item.image}" alt="Game Image" class="basket-img">
        <div class="basket-info">
          <h3 class="basket-title">${item.title}</h3>
          <p class="basket-desc">${item.description}</p>
          <p class="basket-price">$${item.price}</p>
        </div>
        <div class="basket-actions">
          <button onclick="removeGameFromWishlist('${item.id}')" class="remove-btn">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      </div>`;
  });

  basket.innerHTML = str;
  basketCount.innerHTML = basketItems.length;
}

renderBasketUi(basketItems);

function removeGameFromWishlist(id) {
  const target = basketItems.find((x) => x.id == id);
  const indexOfTarget = basketItems.indexOf(target);
  basketItems.splice(indexOfTarget, 1)
  localStorage.setItem("basketItems", JSON.stringify(basketItems)); 
  renderBasketUi(basketItems); 
}