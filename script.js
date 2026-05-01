// ==============================
// 1. LOAD CART FROM LOCAL STORAGE
// ==============================

let cart = JSON.parse(localStorage.getItem("cartData")) || [];

const boxes = document.querySelectorAll(".box");
const cartBtn = document.querySelector(".nav-cart");


// ==============================
// 2. UPDATE CART COUNT UI
// ==============================

function updateCartUI(){
  cartBtn.innerHTML = `
    <i class="fa-solid fa-cart-arrow-down"></i>
    Cart (${cart.length})
  `;
}

updateCartUI();


// ==============================
// 3. ADD TO CART SYSTEM
// ==============================

boxes.forEach(box => {
  box.addEventListener("click", () => {

    let title = box.querySelector("h2").innerText;
    let img = box.querySelector(".box-img").style.backgroundImage;

    let product = {
      name: title,
      image: img
    };

    cart.push(product);

    localStorage.setItem("cartData", JSON.stringify(cart));

    updateCartUI();

    alert(title + " added to cart ✅");
  });
});


// ==============================
// 4. GO TO CART PAGE
// ==============================

cartBtn.addEventListener("click", () => {
  window.location.href = "cart.html";
});


// ==============================
// 5. SEARCH FUNCTION (LIVE FILTER)
// ==============================

const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("keyup", () => {
  let value = searchInput.value.toLowerCase();

  boxes.forEach(box => {
    let title = box.querySelector("h2").innerText.toLowerCase();

    if (title.includes(value)) {
      box.style.display = "block";
    } else {
      box.style.display = "none";
    }
  });
});


// ==============================
// 6. BACK TO TOP SMOOTH SCROLL
// ==============================

const backToTop = document.querySelector(".foot-panel1");

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ==============================
// 7. HERO TEXT AUTO CHANGE
// ==============================

const heroText = document.querySelector(".hero-msg p");

let messages = [
  "🔥 Big Deals Today!",
  "💥 50% OFF on Electronics!",
  "🛍️ Shop Now & Save Big!"
];

let index = 0;

setInterval(() => {
  heroText.style.opacity = "0";

  setTimeout(() => {
    heroText.innerText = messages[index];
    heroText.style.opacity = "1";

    index = (index + 1) % messages.length;
  }, 500);

}, 3000);


// ==============================
// 8. IMAGE LIGHTBOX (CLICK ZOOM)
// ==============================

document.querySelectorAll(".box-img").forEach(img => {
  img.addEventListener("click", () => {

    let bg = img.style.backgroundImage;
    let url = bg.slice(5, -2);

    let popup = document.createElement("div");
    popup.style.position = "fixed";
    popup.style.top = "0";
    popup.style.left = "0";
    popup.style.width = "100%";
    popup.style.height = "100%";
    popup.style.background = "rgba(0,0,0,0.8)";
    popup.style.display = "flex";
    popup.style.justifyContent = "center";
    popup.style.alignItems = "center";
    popup.style.zIndex = "1000";

    popup.innerHTML = `
      <img src="${url}" style="max-width:90%; max-height:90%; border-radius:10px;">
    `;

    document.body.appendChild(popup);

    popup.addEventListener("click", () => {
      popup.remove();
    });
  });
});


// ==============================
// 9. HOVER SCALE EFFECT (JS)
// ==============================

boxes.forEach(box => {
  box.addEventListener("mouseenter", () => {
    box.style.transform = "scale(1.05)";
    box.style.transition = "0.3s";
  });

  box.addEventListener("mouseleave", () => {
    box.style.transform = "scale(1)";
  });
});


// ==============================
// PREMIUM SIDEBAR MENU
// ==============================

const sidebar = document.createElement("div");
sidebar.classList.add("sidebar");

sidebar.innerHTML = `
  <div class="sidebar-header">
    <h2>☰ All</h2>
    <span id="closeMenu">✖</span>
  </div>

  <div class="sidebar-content">
    <p>Electronics</p>
    <p>Fashion</p>
    <p>Home & Furniture</p>
    <p>Beauty</p>
    <p>Grocery</p>
  </div>
`;

document.body.appendChild(sidebar);

// overlay
const overlay = document.createElement("div");
overlay.classList.add("overlay");
document.body.appendChild(overlay);

// open
const allBtn = document.querySelector(".panel-all");

allBtn.addEventListener("click", () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
});

// close
document.addEventListener("click", (e) => {
  if (e.target.id === "closeMenu" || e.target.classList.contains("overlay")) {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  }
});