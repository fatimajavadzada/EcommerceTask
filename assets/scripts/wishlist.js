const wishlist = document.getElementById("wishlist");
const basketCount = document.getElementById("basketCount");

const wishlistItems = JSON.parse(localStorage.getItem("wishlistItems")) || [];
const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];

basketCount.innerHTML = basketItems.length;

function renderWishlistUi(items) {
  let str = "";
  for (let i = 0; i < items.length; i++) {
    str += ` <div class="wishlist-item">
                <img src="${items[i].image}" alt="Game Image" class="wishlist-img">
                <div class="wishlist-info">
                    <h3 class="wishlist-title">${items[i].title}</h3>
                    <p class="wishlist-desc">${items[i].description}</p>
                    <p class="wishlist-price">$${items[i].price}</p>
                </div>
                <div class="wishlist-actions">
                    <button onclick="removeGameFromWishlist('${items[i].id}')" class="remove-btn">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                    <button onclick="addToBasket('${items[i].id}')" class="buy-btn">
                        <i class="fa-solid fa-cart-shopping"></i> Buy Now
                    </button>
                </div>
            </div>`;
  }
  wishlist.innerHTML = str;
}

renderWishlistUi(wishlistItems);

function removeGameFromWishlist(id) {
  const target = wishlistItems.find((x) => x.id == id);
  const indexOfTarget = wishlistItems.indexOf(target);
  wishlistItems.splice(indexOfTarget, 1);
  localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  renderWishlistUi(wishlistItems);
  basketCount.innerHTML = basketItems.length;
}

function addToBasket(id) {
  const basketItem = basketItems.find((x) => x.id == id);

  if (!basketItem) {
    const product = wishlistItems.find((product) => product.id == id);
    if (product) {
      basketItems.push(product);
      localStorage.setItem("basketItems", JSON.stringify(basketItems));
    }

    removeGameFromWishlist(id);
    renderWishlistUi(wishlistItems);
    basketCount.innerHTML = basketItems.length;
  } else {
    alert("Basket-də item artıq mövcuddur !");
  }
}