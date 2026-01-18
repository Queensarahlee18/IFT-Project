// ===== HAMBURGER MENU & NAVIGATION FUNCTIONALITY =====

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");

console.log("Hamburger:", hamburger);
console.log("NavLinks:", navLinks);
console.log("NavItems:", navItems);

// Toggle hamburger menu
if (hamburger && navLinks) {
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    console.log("Hamburger clicked");
    toggleMenu();
  });

  // Close menu when a link is clicked
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      closeMenu();
      updateActiveLink(item);
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !hamburger.contains(e.target) &&
      !navLinks.contains(e.target) &&
      navLinks.classList.contains("active")
    ) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
      closeMenu();
      hamburger.focus();
    }
  });
} else {
  console.error("Hamburger or navLinks not found");
}

// Function to toggle menu
function toggleMenu() {
  console.log("toggleMenu called");
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
  hamburger.setAttribute(
    "aria-expanded",
    navLinks.classList.contains("active")
  );
  console.log("Menu toggled. Active:", navLinks.classList.contains("active"));
}

// Function to close menu
function closeMenu() {
  navLinks.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
}

// Function to set active link
function updateActiveLink(currentLink) {
  navItems.forEach((item) => {
    item.classList.remove("active");
  });
  currentLink.classList.add("active");
}

// Set active link on page load based on current URL
window.addEventListener("load", () => {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  navItems.forEach((item) => {
    const href = item.getAttribute("href");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      item.classList.add("active");
    }
  });
});

// Keyboard navigation for nav links
navItems.forEach((item, index) => {
  item.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIndex = (index + 1) % navItems.length;
      navItems[nextIndex].focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex = (index - 1 + navItems.length) % navItems.length;
      navItems[prevIndex].focus();
    }
  });
});

// Collection filters functionality
const filterBtns = document.querySelectorAll(".filter-btn");
const collectionGroups = document.querySelectorAll(".collection-group");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      collectionGroups.forEach((group) => {
        if (
          filterValue === "all" ||
          group.getAttribute("data-collection") === filterValue
        ) {
          group.style.display = "block";
        } else {
          group.style.display = "none";
        }
      });
    });
  });
}

// Price filter functionality
if (priceRange) {
  priceRange.addEventListener("input", (e) => {
    const maxPrice = parseFloat(e.target.value);
    priceValue.textContent = "$" + maxPrice;

    document.querySelectorAll(".product-card").forEach((card) => {
      const cardPrice = parseFloat(card.getAttribute("data-price"));
      if (cardPrice <= maxPrice) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

// ===== SHOP PAGE FUNCTIONALITY =====

// Product data
const products = [
  {
    id: 1,
    name: "Velvet Gossamer",
    price: 350,
    collection: "Floral",
    image: "./assets/Velvet Gossamer perf.jpeg",
  },
  {
    id: 2,
    name: "Blush Gardenia",
    price: 250,
    collection: "Floral",
    image: "./assets/Blush gardenia perf.jpeg",
  },
  {
    id: 3,
    name: "Lumiere Rose",
    price: 550,
    collection: "Floral",
    image: "./assets/lumere rose.jpeg",
  },
  {
    id: 4,
    name: "Blossom Sorbet",
    price: 150,
    collection: "Floral",
    image: "./assets/Blossom sorbet perf.jpeg",
  },
  {
    id: 5,
    name: "Gilded Cedar",
    price: 250,
    collection: "Woody",
    image: "./assets/Gilded cedar perf.jpeg",
  },
  {
    id: 6,
    name: "Amber Heritage",
    price: 450,
    collection: "Woody",
    image: "./assets/Amber heritage perf.jpeg",
  },
  {
    id: 7,
    name: "Royal Sandalwood",
    price: 200,
    collection: "Woody",
    image: "./assets/Royal sandalwood.jpeg",
  },
  {
    id: 8,
    name: "Golden Bark",
    price: 850,
    collection: "Woody",
    image: "./assets/Golden bark.jpeg",
  },
  {
    id: 9,
    name: "Velvet Oud",
    price: 250,
    collection: "Woody",
    image: "./assets/velvet oud perf.jpeg",
  },
  {
    id: 10,
    name: "Orchid Noir",
    price: 1000,
    collection: "Oriental",
    image: "./assets/Orchid noir perf.jpeg",
  },
  {
    id: 11,
    name: "Desert Silk",
    price: 1250,
    collection: "Oriental",
    image: "./assets/Desert silk perf.jpeg",
  },
  {
    id: 12,
    name: "Crimson Saffron",
    price: 650,
    collection: "Oriental",
    image: "./assets/Crismon safron.jpeg",
  },
  {
    id: 13,
    name: "Oud Midnight",
    price: 900,
    collection: "Oriental",
    image: "./assets/Oud midnight perf.jpeg",
  },
];

// Initialize cart and orders from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Load products on page load
document.addEventListener("DOMContentLoaded", () => {
  const productsGrid = document.getElementById("productsGrid");
  if (productsGrid) {
    loadProducts();
    updateCartCount();
  }
});

function loadProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = products
    .map(
      (product) => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-description">${product.collection} Collection</p>
      <p class="product-price">$${product.price}</p>
      <button class="cta-button" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountEl.textContent = count;
  }
}

function switchTab(tabName) {
  // Hide all tabs
  document
    .querySelectorAll(".tab-content")
    .forEach((tab) => tab.classList.remove("active"));
  document
    .querySelectorAll(".shop-tab")
    .forEach((btn) => btn.classList.remove("active"));

  // Show selected tab
  const tabElement = document.getElementById(tabName);
  if (tabElement) {
    tabElement.classList.add("active");
  }

  // Set active tab button
  const buttons = document.querySelectorAll(".shop-tab");
  buttons.forEach((btn) => {
    if (
      btn.textContent.includes(
        tabName === "products"
          ? "Products"
          : tabName === "cart"
          ? "Cart"
          : "Orders"
      )
    ) {
      btn.classList.add("active");
    }
  });

  // Load tab content
  if (tabName === "cart") {
    loadCart();
  } else if (tabName === "orders") {
    loadOrders();
  }
}

function loadCart() {
  const cartContent = document.getElementById("cartContent");
  if (!cartContent) return;

  if (cart.length === 0) {
    cartContent.innerHTML =
      '<p class="empty-message">Your cart is empty. <a href="#" onclick="switchTab(\'products\'); return false;" style="color: #ca7015;">Continue shopping</a></p>';
    return;
  }

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const cartHTML = `
    <div class="cart-items">
      ${cart
        .map(
          (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price}</div>
          </div>
          <div class="cart-item-quantity">
            <button class="qty-btn" onclick="updateQuantity(${
              item.id
            }, -1)">−</button>
            <span style="color: #ca7015; font-weight: 600;">${
              item.quantity
            }</span>
            <button class="qty-btn" onclick="updateQuantity(${
              item.id
            }, 1)">+</button>
          </div>
          <div class="cart-item-total">$${(
            item.price * item.quantity
          ).toLocaleString()}</div>
          <button class="remove-btn" onclick="removeFromCart(${
            item.id
          })">Remove</button>
        </div>
      `
        )
        .join("")}
    </div>
    
    <div class="cart-summary">
      <div class="summary-row">
        <span>Subtotal:</span>
        <span>$${cartTotal.toLocaleString()}</span>
      </div>
      <div class="summary-row">
        <span>Shipping:</span>
        <span>$50</span>
      </div>
      <div class="summary-row total">
        <span>Total:</span>
        <span>$${(cartTotal + 50).toLocaleString()}</span>
      </div>
    </div>
    
    <button class="checkout-btn" onclick="proceedToCheckout()">Proceed to Checkout</button>
  `;
  cartContent.innerHTML = cartHTML;
}

function updateQuantity(productId, change) {
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartCount();
      loadCart();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartCount();
  loadCart();
}

function proceedToCheckout() {
  switchTab("orders");
  showCheckoutForm();
}

function showCheckoutForm() {
  const ordersContent = document.getElementById("ordersContent");
  if (!ordersContent) return;

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkoutHTML = `
    <div class="checkout-form">
      <h3 style="color: #ca7015; margin-bottom: 25px; font-size: 24px; font-family: 'Playfair Display', serif; font-weight: 900;">Checkout</h3>
      <form onsubmit="placeOrder(event)">
        <div class="form-row">
          <div class="form-group">
            <label>First Name *</label>
            <input type="text" id="firstName" required>
          </div>
          <div class="form-group">
            <label>Last Name *</label>
            <input type="text" id="lastName" required>
          </div>
        </div>

        <div class="form-group">
          <label>Email *</label>
          <input type="email" id="email" required>
        </div>

        <div class="form-group">
          <label>Phone Number *</label>
          <input type="tel" id="phone" required>
        </div>

        <div class="form-group">
          <label>Address *</label>
          <input type="text" id="address" required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>City *</label>
            <input type="text" id="city" required>
          </div>
          <div class="form-group">
            <label>Postal Code *</label>
            <input type="text" id="postalCode" required>
          </div>
        </div>

        <div class="form-group">
          <label>Payment Method *</label>
          <select id="paymentMethod" required>
            <option value="">Select payment method</option>
            <option value="credit-card">Credit Card</option>
            <option value="debit-card">Debit Card</option>
            <option value="paypal">PayPal</option>
            <option value="bank-transfer">Bank Transfer</option>
          </select>
        </div>

        <div class="form-group">
          <label>Special Instructions (Optional)</label>
          <textarea id="instructions" placeholder="Any special requests or notes for your order..."></textarea>
        </div>

        <div class="cart-summary">
          <div class="summary-row">
            <span>Order Total:</span>
            <span>$${(cartTotal + 50).toLocaleString()}</span>
          </div>
        </div>

        <button type="submit" class="checkout-btn">Place Order</button>
      </form>
    </div>
    <button class="cta-button" style="margin-top: 15px; width: 100%; text-align: center;" onclick="switchTab('cart')">Back to Cart</button>
  `;

  ordersContent.innerHTML = checkoutHTML;
}

function placeOrder(event) {
  event.preventDefault();

  const order = {
    id: "ORD" + Date.now(),
    date: new Date().toLocaleDateString(),
    items: [...cart],
    customer: {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      address: document.getElementById("address").value,
      city: document.getElementById("city").value,
      postalCode: document.getElementById("postalCode").value,
    },
    paymentMethod: document.getElementById("paymentMethod").value,
    instructions: document.getElementById("instructions").value,
    total:
      cart.reduce((total, item) => total + item.price * item.quantity, 0) + 50,
    status: "pending",
    trackingNumber:
      "TRK" + Math.random().toString(36).substr(2, 9).toUpperCase(),
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart after successful order
  cart = [];
  saveCart();
  updateCartCount();

  alert(
    `Order placed successfully!\nOrder ID: ${order.id}\nTracking Number: ${order.trackingNumber}`
  );

  // Show orders tab with success message and options
  showOrderSuccessMessage(order);
}

function showOrderSuccessMessage(order) {
  const ordersContent = document.getElementById("ordersContent");
  if (!ordersContent) return;

  const successHTML = `
    <div style="text-align: center; padding: 40px; background-color: #1a191f; border: 2px solid #2a8c4f; border-radius: 8px; margin-bottom: 30px;">
      <h3 style="color: #2a8c4f; font-size: 24px; margin-bottom: 15px;">✓ Order Placed Successfully!</h3>
      <p style="color: #ca7015; font-size: 18px; font-weight: 600; margin-bottom: 10px;">Order ID: ${order.id}</p>
      <p style="color: #a67c52; margin-bottom: 20px;">Tracking Number: <span style="color: #ca7015; font-weight: 600;">${order.trackingNumber}</span></p>
      <div style="background-color: #2a2935; padding: 20px; border-radius: 5px; margin-bottom: 20px;">
        <p style="color: #b8b8b8; margin: 5px 0;">We've sent a confirmation email to <strong>${order.customer.email}</strong></p>
        <p style="color: #b8b8b8; margin: 5px 0;">Your order will be delivered to: <strong>${order.customer.address}, ${order.customer.city}</strong></p>
      </div>
      <button class="cta-button" style="margin: 10px; cursor: pointer;" onclick="placeAnotherOrder()">Place Another Order</button>
      <button class="cta-button" style="margin: 10px; background-color: #a67c52; cursor: pointer;" onclick="switchTab('orders')">View All Orders</button>
    </div>
  `;
  ordersContent.innerHTML = successHTML;
  const ordersTab = document.getElementById("orders");
  if (ordersTab) {
    ordersTab.classList.add("active");
  }
}

function placeAnotherOrder() {
  switchTab("products");
  alert("Cart cleared! Ready to shop again.");
}

function loadOrders() {
  const ordersContent = document.getElementById("ordersContent");
  if (!ordersContent) return;

  if (orders.length === 0) {
    ordersContent.innerHTML =
      '<p class="empty-message">No orders yet. <a href="#" onclick="switchTab(\'products\'); return false;" style="color: #ca7015;">Start shopping now</a></p>';
    return;
  }

  const ordersHTML = `
    <div style="margin-bottom: 30px; text-align: right;">
      <button class="cta-button" onclick="switchTab('products')" style="background-color: #c56505;">Place New Order</button>
    </div>
    ${orders
      .map(
        (order) => `
      <div class="order-card">
        <div class="order-header">
          <div>
            <div class="order-id">Order ID: ${order.id}</div>
            <div class="order-details">Ordered on ${order.date}</div>
          </div>
          <span class="order-status ${order.status}">${
          order.status.charAt(0).toUpperCase() + order.status.slice(1)
        }</span>
        </div>

        <div class="order-details">
          <p><strong>Customer:</strong> ${order.customer.firstName} ${
          order.customer.lastName
        }</p>
          <p><strong>Email:</strong> ${order.customer.email}</p>
          <p><strong>Tracking Number:</strong> <span style="color: #ca7015; font-weight: 600;">${
            order.trackingNumber
          }</span></p>
        </div>

        <div class="order-items">
          <strong style="color: #ca7015; display: block; margin-bottom: 10px;">Items Ordered:</strong>
          ${order.items
            .map(
              (item) => `
            <div class="order-item-row">
              <span>${item.name} x ${item.quantity}</span>
              <span>$${(item.price * item.quantity).toLocaleString()}</span>
            </div>
          `
            )
            .join("")}
          <div class="order-item-row" style="border-top: 1px solid #3a3945; padding-top: 10px; margin-top: 10px; color: #ca7015; font-weight: 700;">
            <span>Total</span>
            <span>$${order.total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("")}
  `;

  ordersContent.innerHTML = ordersHTML;
}

// ===== CONTACT FORM FUNCTIONALITY =====

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
      showFormMessage("Please fill in all required fields", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormMessage("Please enter a valid email address", "error");
      return;
    }

    // Create contact submission object
    const contactSubmission = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      subject: subject,
      message: message,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Save to localStorage
    let submissions = JSON.parse(localStorage.getItem("contactSubmissions")) || [];
    submissions.push(contactSubmission);
    localStorage.setItem("contactSubmissions", JSON.stringify(submissions));

    // Show success message
    showFormMessage(
      "✓ Thank you for contacting us! We'll get back to you soon.",
      "success"
    );

    // Reset form
    contactForm.reset();

    // Clear message after 5 seconds
    setTimeout(() => {
      if (formMessage) {
        formMessage.classList.remove("success", "error");
        formMessage.textContent = "";
      }
    }, 5000);
  });
}

// Function to display form messages
function showFormMessage(text, type) {
  if (formMessage) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
  }
}


