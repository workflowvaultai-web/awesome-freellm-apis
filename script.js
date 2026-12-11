const products = [
  {
    id: 1,
    name: "Cloud Mini Humidifier",
    category: "Home",
    price: 29,
    oldPrice: 39,
    rating: 4.8,
    reviews: 428,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85",
    description: "A quiet, compact humidifier with a soft glow and auto shut-off for calmer desks and bedside tables.",
  },
  {
    id: 2,
    name: "Orbit Magnetic Charger",
    category: "Tech",
    price: 34,
    oldPrice: 49,
    rating: 4.7,
    reviews: 316,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=700&q=85",
    description: "A sleek charging stand that keeps your phone upright, visible, and ready throughout the day.",
  },
  {
    id: 3,
    name: "Sip & Go Glass Cup",
    category: "Lifestyle",
    price: 18,
    oldPrice: 24,
    rating: 4.9,
    reviews: 742,
    badge: "Loved",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=85",
    description: "A reusable glass tumbler with a bamboo lid and straw for smoother iced drinks on the move.",
  },
  {
    id: 4,
    name: "Aura Sunset Lamp",
    category: "Home",
    price: 26,
    oldPrice: 36,
    rating: 4.6,
    reviews: 529,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    description: "Project a warm sunset glow across your room with a compact lamp made for cozy evenings.",
  },
  {
    id: 5,
    name: "Pocket Pro Projector",
    category: "Tech",
    price: 89,
    oldPrice: 119,
    rating: 4.7,
    reviews: 205,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1572177812156-58036aae439c?auto=format&fit=crop&w=700&q=85",
    description: "Turn any blank wall into a movie night with a palm-sized projector and simple HDMI setup.",
  },
  {
    id: 6,
    name: "Dusk Diffuser",
    category: "Home",
    price: 32,
    oldPrice: 42,
    rating: 4.8,
    reviews: 387,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=700&q=85",
    description: "An understated essential-oil diffuser with a soft ambient light and whisper-quiet operation.",
  },
  {
    id: 7,
    name: "TravelCable Kit",
    category: "Tech",
    price: 22,
    oldPrice: 29,
    rating: 4.8,
    reviews: 611,
    badge: "Useful",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=85",
    description: "A tidy all-in-one cable case that keeps chargers and adapters together wherever you go.",
  },
  {
    id: 8,
    name: "FlexiGrip Phone Stand",
    category: "Tech",
    price: 19,
    oldPrice: 27,
    rating: 4.7,
    reviews: 289,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=700&q=85",
    description: "A flexible, foldable phone stand for hands-free calls, recipes, streaming, and travel.",
  },
  {
    id: 9,
    name: "Silk Sleep Mask",
    category: "Lifestyle",
    price: 16,
    oldPrice: 22,
    rating: 4.9,
    reviews: 836,
    badge: "Loved",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=85",
    description: "A soft, breathable sleep mask with an adjustable strap for deeper rest at home or away.",
  },
  {
    id: 10,
    name: "Mini Heat Press",
    category: "Lifestyle",
    price: 45,
    oldPrice: 59,
    rating: 4.6,
    reviews: 174,
    badge: "New",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=700&q=85",
    description: "A compact heat press for quick fixes, creative projects, and wrinkle-free finishing touches.",
  },
  {
    id: 11,
    name: "Glow Peel-off Mask",
    category: "Beauty",
    price: 24,
    oldPrice: 31,
    rating: 4.8,
    reviews: 455,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85",
    description: "A refreshing peel-off treatment that leaves skin looking smooth, clear, and visibly brighter.",
  },
  {
    id: 12,
    name: "Fresh Ice Roller",
    category: "Beauty",
    price: 21,
    oldPrice: 28,
    rating: 4.7,
    reviews: 507,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85",
    description: "A cooling facial roller for a quick morning refresh and a soothing self-care ritual.",
  },
  {
    id: 13,
    name: "Moss Desk Planter",
    category: "Home",
    price: 27,
    oldPrice: 35,
    rating: 4.8,
    reviews: 293,
    badge: "Calm",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=85",
    description: "A modern self-watering planter that brings a low-maintenance touch of green to any desk.",
  },
  {
    id: 14,
    name: "Slim UV Sanitizer",
    category: "Lifestyle",
    price: 49,
    oldPrice: 64,
    rating: 4.6,
    reviews: 221,
    badge: "Smart",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=85",
    description: "A compact sanitizer box for everyday essentials, earbuds, keys, and small personal items.",
  },
  {
    id: 15,
    name: "Pocket Fan Mini",
    category: "Lifestyle",
    price: 17,
    oldPrice: 23,
    rating: 4.7,
    reviews: 638,
    badge: "Summer",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=85",
    description: "A rechargeable pocket fan with three speeds for instant comfort wherever the day takes you.",
  },
  {
    id: 16,
    name: "Glow LED Mirror",
    category: "Beauty",
    price: 37,
    oldPrice: 49,
    rating: 4.9,
    reviews: 376,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85",
    description: "A portable LED mirror with adjustable brightness for makeup, skincare, and travel.",
  },
  {
    id: 17,
    name: "Sculpt Microcurrent Tool",
    category: "Beauty",
    price: 39,
    oldPrice: 52,
    rating: 4.8,
    reviews: 684,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1570197788417-0fb1e2f2a554?auto=format&fit=crop&w=700&q=85",
    description: "A compact facial tool designed to add a refreshing lift to your daily skincare ritual.",
  },
  {
    id: 18,
    name: "QuietSleep Earbuds",
    category: "Tech",
    price: 42,
    oldPrice: 57,
    rating: 4.7,
    reviews: 412,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",
    description: "Low-profile earbuds made for sleep, travel, focus, and a softer world at the end of the day.",
  },
  {
    id: 19,
    name: "Twist Storage Baskets",
    category: "Home",
    price: 25,
    oldPrice: 34,
    rating: 4.8,
    reviews: 266,
    badge: "Organizer",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=700&q=85",
    description: "Flexible woven baskets that keep daily clutter contained without adding visual noise.",
  },
  {
    id: 20,
    name: "Wave Massage Gun",
    category: "Lifestyle",
    price: 55,
    oldPrice: 72,
    rating: 4.7,
    reviews: 348,
    badge: "Recovery",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=700&q=85",
    description: "A compact percussion massager with multiple heads for post-workout recovery and daily relief.",
  },
];

const productGrid = document.querySelector("#product-grid");
const productCount = document.querySelector("#product-count");
const categoryButtons = document.querySelectorAll(".category-button");
const sortSelect = document.querySelector("#sort-select");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector("#search-input");
const noResults = document.querySelector(".no-results");
const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartFooter = document.querySelector(".cart-footer");
const cartCount = document.querySelector(".cart-count");
const cartTitleCount = document.querySelector(".cart-title-count");
const cartSubtotal = document.querySelector(".cart-subtotal");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const toast = document.querySelector(".toast");

let activeCategory = "All";
let searchTerm = "";
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("nova-drop-cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("nova-drop-cart", JSON.stringify(cart));
}

function money(value) {
  return `$${value.toFixed(2)}`;
}

function filteredProducts() {
  let result = products.filter((product) => {
    const categoryMatch = activeCategory === "All" || product.category === activeCategory;
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return categoryMatch && haystack.includes(searchTerm.toLowerCase());
  });

  switch (sortSelect.value) {
    case "rating":
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
    case "low":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "high":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
  }

  return result;
}

function renderProducts() {
  const visibleProducts = filteredProducts();
  productCount.textContent = visibleProducts.length;
  noResults.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image-wrap" data-product-id="${product.id}">
            <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="product-badge">${product.badge}</span>
            <button class="quick-add" type="button" data-product-id="${product.id}" aria-label="Add ${product.name} to cart">+</button>
          </div>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <div class="product-title-row">
              <h3 class="product-title" data-product-id="${product.id}">${product.name}</h3>
              <span class="product-price"><del>$${product.oldPrice}</del>$${product.price}</span>
            </div>
            <div class="product-rating"><strong>★ ${product.rating}</strong> · ${product.reviews} reviews</div>
          </div>
        </article>
      `
    )
    .join("");
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
  renderCart();
  const product = products.find((item) => item.id === productId);
  showToast(`${product.name} added to cart`);
}

function updateQuantity(productId, change) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartCount.textContent = itemCount;
  cartTitleCount.textContent = `(${itemCount})`;
  cartSubtotal.textContent = money(subtotal);
  cartEmpty.hidden = itemCount > 0;
  cartFooter.hidden = itemCount === 0;

  cartItems.innerHTML = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="" />
          <div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="quantity-controls">
              <button type="button" data-change="-1" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-change="1" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <span class="cart-item-price">${money(product.price * item.quantity)}</span>
        </div>
      `;
    })
    .join("");
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartOverlay.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartOverlay.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  document.querySelector(".dialog-content").innerHTML = `
    <div class="dialog-image">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="dialog-copy">
      <span class="eyebrow">${product.category} / ${product.badge}</span>
      <h2>${product.name}</h2>
      <div class="dialog-rating">★ ${product.rating} · ${product.reviews} verified reviews</div>
      <div class="dialog-price">$${product.price} <del>$${product.oldPrice}</del></div>
      <p class="dialog-description">${product.description}</p>
      <ul class="dialog-features">
        <li>Tracked shipping</li>
        <li>30-day easy returns</li>
        <li>Secure payment</li>
      </ul>
      <button class="primary-button dialog-add" type="button" data-product-id="${product.id}">
        Add to cart · $${product.price}
      </button>
    </div>
  `;
  productDialog.showModal();
}

function openCheckout() {
  closeCart();
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  document.querySelector(".checkout-total").textContent = money(subtotal);
  checkoutDialog.showModal();
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

sortSelect.addEventListener("change", renderProducts);

document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.classList.add("is-open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchInput.focus();
});

document.querySelector(".search-close").addEventListener("click", () => {
  searchPanel.classList.remove("is-open");
  searchPanel.setAttribute("aria-hidden", "true");
  searchInput.value = "";
  searchTerm = "";
  renderProducts();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

document.querySelector(".clear-filters").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  searchInput.value = "";
  categoryButtons.forEach((item) => item.classList.toggle("is-active", item.dataset.category === "All"));
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const quickAdd = event.target.closest(".quick-add");
  if (quickAdd) {
    event.stopPropagation();
    addToCart(Number(quickAdd.dataset.productId));
    return;
  }
  const productTarget = event.target.closest("[data-product-id]");
  if (productTarget) openProduct(Number(productTarget.dataset.productId));
});

document.querySelector(".product-dialog").addEventListener("click", (event) => {
  const addButton = event.target.closest(".dialog-add");
  if (addButton) addToCart(Number(addButton.dataset.productId));
});

document.querySelector(".feature-add").addEventListener("click", (event) => {
  addToCart(Number(event.currentTarget.dataset.productId));
});

document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.querySelector(".cart-shop").addEventListener("click", () => {
  closeCart();
  document.querySelector("#shop").scrollIntoView();
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  updateQuantity(Number(button.dataset.productId), Number(button.dataset.change));
});

document.querySelector(".checkout-button").addEventListener("click", openCheckout);
document.querySelector(".checkout-close").addEventListener("click", () => checkoutDialog.close());
document.querySelector(".dialog-close").addEventListener("click", () => productDialog.close());

document.querySelector(".checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector(".checkout-message");
  message.textContent = "Demo order received — thank you!";
  cart = [];
  saveCart();
  renderCart();
  setTimeout(() => {
    checkoutDialog.close();
    event.target.reset();
    message.textContent = "";
  }, 1800);
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector(".form-message");
  message.textContent = "You're on the list.";
  event.target.reset();
});

document.querySelector(".menu-button").addEventListener("click", () => {
  const menu = document.querySelector(".mobile-menu");
  const isOpen = menu.classList.toggle("is-open");
  menu.setAttribute("aria-hidden", String(!isOpen));
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".mobile-menu").classList.remove("is-open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

renderProducts();
renderCart();
