const productDatabase = {
  1: {
    name: "Xbox Series Controller",
    price: 150.00,
    image: "images/xbox-elite-series-2-controller.jpeg",
    specs: [
      "Experience the modernized design of the Xbox Wireless Controller.",
      "Textured grip on the triggers, bumpers, and back-case.",
      "New hybrid D-pad for accurate yet familiar input.",
      "Seamlessly capture and share content with the Share button."
    ]
  },
  2: {
    name: "Apple iMac 21.5-inch",
    price: 750.00,
    image: "images/apple.jpeg",
    specs: [
      "Processor: Intel Core i5",
      "Memory: 8GB RAM",
      "Storage: 1TB Hard Drive",
      "Includes keyboard and gaming mouse."
    ]
  },
  3: {
    name: "Red Dead Gaming PC",
    price: 950.00,
    image: "images/gaming1.jpeg",
    specs: [
      "Cooler Master Elite Tower",
      "Ready for AAA titles like Red Dead Redemption 2.",
      "Includes Monitor, RGB Gaming Keyboard, and Mouse.",
      "Ideal for an immersive gaming experience."
    ]
  },
  4: {
    name: "ASUS Business PC Set",
    price: 650.00,
    image: "images/gaming2.jpeg",
    specs: [
      "Reliable ASUS Tower with Windows 11.",
      "Perfect for work, school, or light gaming.",
      "Complete set with Monitor, Keyboard, and Mouse.",
      "Compact and efficient design."
    ]
  },
  5: {
    name: "DOOM Slasher PC Bundle",
    price: 1100.00,
    image: "images/pc1.jpeg",
    specs: [
      "High-performance gaming PC.",
      "Dell Widescreen Monitor.",
      "Bundle includes RGB Keyboard and Gaming Headset.",
      "Built to handle intense games like DOOM."
    ]
  },
  6: { name: "Need for Speed PC Bundle", price: 1050.00, image: "images/pc2.jpeg", specs: ["ASUS Tower optimized for racing games.", "Dell Widescreen Monitor.", "Includes Gaming Headset and RGB Keyboard.", "Get ready to hit the virtual streets."] },
  7: { name: "Dell Optiplex i5 Set", price: 550.00, image: "images/delli5.jpeg", specs: ["Processor: Intel Core i5", "Memory: 8GB RAM", "Storage: 500GB Hard Drive", "Complete set with monitor, keyboard, mouse, and cables."] },
  8: { name: "WD 2TB Portable HD", price: 180.00, image: "images/portable.jpeg", specs: ["Massive 2TB of storage for your games and files.", "USB 3.0 for high-speed data transfer.", "Compact and durable design.", "Plug-and-play on PC and consoles."] }
};

document.addEventListener('DOMContentLoaded', function() {
  // --- GLOBAL SCRIPTING ---
  handleCartIcon();

  // --- PAGE-SPECIFIC SCRIPTING ---
  if (document.querySelector('.products-grid')) {
    // This code runs only on products.html
    initializeProductsPage();
  }

  function initializeProductsPage() {
    const productsGrid = document.getElementById('productsGrid');
    const allProductCards = document.querySelectorAll('.product-card');
    const productsCountSpan = document.querySelector('.products-count');

    // --- VIEW TOGGLE ---
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
      button.addEventListener('click', function() {
        viewButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        const view = this.dataset.view;
        if (view === 'list') {
          productsGrid.style.gridTemplateColumns = '1fr';
        } else {
          productsGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
        }
      });
    });

    // --- FILTERING & SORTING ---
    function updateProductCount() {
      const visibleProducts = document.querySelectorAll('.product-card:not([style*="display: none"])').length;
      if (productsCountSpan) {
        productsCountSpan.textContent = `${visibleProducts} products`;
      }
    }

    // Category Filter
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        categoryLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        const selectedCategory = this.dataset.category;
        
        allProductCards.forEach(card => {
          const cardCategory = card.dataset.category;
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
        updateProductCount();
      });
    });

    // Price Filter
    const priceFilterBtn = document.querySelector('.price-filter-btn');
    if (priceFilterBtn) {
      priceFilterBtn.addEventListener('click', function() {
        const fromInput = document.querySelector('.price-input:first-of-type');
        const toInput = document.querySelector('.price-input:last-of-type');
        console.log('Price filter:', fromInput.value, 'to', toInput.value);
      });
    }

    // Sort
    const sortSelect = document.querySelector('.sort-select');
    sortSelect.addEventListener('change', function() {
      console.log('Sort changed:', this.value);
    });

    // --- PRODUCT MODAL LOGIC ---
    const modal = document.getElementById('product-modal');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    const modalImage = document.getElementById('modal-image');
    const modalInfoContainer = document.querySelector('.modal-info-container');

    if (productsGrid && modal) {
      productsGrid.addEventListener('click', function(e) {
        const productCard = e.target.closest('.product-card');
        if (!productCard) return;

        const productId = productCard.querySelector('.product-image').dataset.productId;
        const productData = productDatabase[productId];

        if (productData) {
          // Populate modal
          modalImage.src = productData.image;
          modalImage.alt = productData.name;

          const originalPriceHTML = productData.originalPrice ? `<span class="original-price">$${productData.originalPrice.toFixed(2)}</span>` : '';

          modalInfoContainer.innerHTML = `
            <h3>${productData.name}</h3>
            <div class="product-price">
              <span class="current-price">$${productData.price.toFixed(2)}</span>
              ${originalPriceHTML}
            </div>
            <ul class="product-specs">
              ${productData.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            <button class="btn add-to-cart-btn" data-product-id="${productId}">Add to Cart</button>
          `;

          // Add event listener for the new button
          modalInfoContainer.querySelector('.add-to-cart-btn').addEventListener('click', function() {
            addToCart(this.dataset.productId);
          });

          // Show modal
          modal.style.display = 'flex';
        }
      });
    }

    function closeModal() {
      if (modal) {
        modal.style.display = 'none';
      }
    }

    if (modal) {
      modalCloseBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', function(e) {
        // Close modal if overlay is clicked
        if (e.target === modal) {
          closeModal();
        }
      });
    }

    // Initial product count
    updateProductCount();
  }

  if (document.getElementById('cart-container')) {
    // This code runs only on cart.html
    initializeCartPage();
  }

  // --- CART LOGIC ---
  function getCart() {
    // Get cart from localStorage or return an empty array
    return JSON.parse(localStorage.getItem('victoryCart')) || [];
  }

  function saveCart(cart) {
    // Save cart to localStorage and update the header total
    localStorage.setItem('victoryCart', JSON.stringify(cart));
    updateCartTotal();
  }

  function addToCart(productId) {
    const cart = getCart();
    const existingProductIndex = cart.findIndex(item => item.id === productId);

    if (existingProductIndex > -1) {
      // If product is already in cart, increase quantity
      cart[existingProductIndex].quantity += 1;
    } else {
      // Otherwise, add it as a new item
      cart.push({ id: productId, quantity: 1 });
    }
    saveCart(cart);
    alert(`${productDatabase[productId].name} has been added to your cart!`);
  }

  function updateCartTotal() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => {
      const product = productDatabase[item.id];
      return sum + (product.price * item.quantity);
    }, 0);

    const cartTotalSpan = document.querySelector('.cart-total');
    if (cartTotalSpan) {
      cartTotalSpan.textContent = `$${total.toFixed(2)}`;
    }
  }

  function handleCartIcon() {
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        window.location.href = 'cart.html';
      });
    }
    // Update total on page load
    updateCartTotal();
  }

  function initializeCartPage() {
    const cart = getCart();
    const container = document.getElementById('cart-container');
    
    if (cart.length === 0) {
      container.innerHTML = `
        <p>Your cart is empty.</p>
        <a href="products.html" class="btn" style="margin-top: 20px;">Continue Shopping</a>
      `;
      return;
    }

    let cartHTML = '<div class="cart-items">';
    let subtotal = 0;

    cart.forEach(item => {
      const product = productDatabase[item.id];
      const itemTotal = item.quantity * product.price;
      subtotal += itemTotal;
      cartHTML += `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" class="cart-item-image">
          <div class="cart-item-details">
            <h3>${product.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>Price: $${product.price.toFixed(2)}</p>
          </div>
          <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
        </div>
      `;
    });

    cartHTML += '</div>';
    cartHTML += `<div class="cart-summary"><h3>Subtotal: $${subtotal.toFixed(2)}</h3><button class="btn" id="checkout-btn">Proceed to Checkout</button></div>`;
    container.innerHTML = cartHTML;

    // --- CHECKOUT MODAL LOGIC ---
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeModalBtn = checkoutModal.querySelector('.modal-close-btn');

    function openCheckoutModal() {
      if (checkoutModal) {
        const orderNumber = `VG-${Math.floor(100000 + Math.random() * 900000)}`;
        const cart = getCart();
        let orderDetailsHTML = cart.map(item => {
          const product = productDatabase[item.id];
          return `<li>${item.quantity}x ${product.name} - $${(item.quantity * product.price).toFixed(2)}</li>`;
        }).join('');

        const modalBody = checkoutModal.querySelector('.modal-body');
        const bankOptionsHTML = modalBody.querySelector('.bank-options').innerHTML;

        modalBody.innerHTML = `
          <p>Please use the Order Number below as the reference for your bank transfer.</p>
          <div class="order-summary"><strong>Order #: ${orderNumber}</strong><ul>${orderDetailsHTML}</ul></div>
          <p style="margin-top: 20px;">Select your bank to proceed:</p>
          <div class="bank-options">${bankOptionsHTML}</div>
        `;

        checkoutModal.style.display = 'flex';
      }
    }

    function closeCheckoutModal() {
      if (checkoutModal) {
        checkoutModal.style.display = 'none';
      }
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', openCheckoutModal);
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeCheckoutModal);
    }

    if (checkoutModal) {
      checkoutModal.addEventListener('click', function(e) {
        if (e.target === checkoutModal) {
          closeCheckoutModal();
        }
      });
    }
  }

});
