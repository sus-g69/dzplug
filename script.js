/* ==========================================================================
   DZ PLUG — Scripts
   ========================================================================== */

/* -------------------------------------------------------------------- */
/* Product data                                                          */
/* -------------------------------------------------------------------- */

const PRODUCTS = [
  {
    id: "p1",
    name: "Apple iPhone 15 Pro Max",
    category: "phones",
    price: 1199,
    rating: 4.8,
    reviews: 256,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1696446702183-cbd16059b160?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "p2",
    name: "Samsung Galaxy S24 Ultra",
    category: "phones",
    price: 1049,
    rating: 4.7,
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "p3",
    name: "Xiaomi 14",
    category: "phones",
    price: 699,
    rating: 4.6,
    reviews: 132,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "p4",
    name: "Samsung Galaxy A55 5G",
    category: "phones",
    price: 399,
    rating: 4.4,
    reviews: 88,
    image:
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "a1",
    name: "AirPods Pro (2nd Gen)",
    category: "audio",
    price: 199,
    rating: 4.8,
    reviews: 410,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "a2",
    name: "JBL Tune Wireless Headphones",
    category: "audio",
    price: 59,
    rating: 4.3,
    reviews: 142,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "w1",
    name: "Apple Watch Series 9",
    category: "wearables",
    price: 399,
    rating: 4.7,
    reviews: 175,
    image:
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "w2",
    name: "Galaxy Watch 6",
    category: "wearables",
    price: 329,
    rating: 4.5,
    reviews: 96,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c1",
    name: "20W USB-C Fast Charger",
    category: "accessories",
    price: 19,
    rating: 4.5,
    reviews: 220,
    image:
      "https://images.unsplash.com/photo-1583863788434-e62bd6a6a1bf?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c2",
    name: "MagSafe Clear Case",
    category: "accessories",
    price: 39,
    rating: 4.3,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1601972602288-3be527b4f18a?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c3",
    name: "Silicone Case - Galaxy S24",
    category: "accessories",
    price: 29,
    rating: 4.2,
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "c4",
    name: "10,000mAh Power Bank",
    category: "accessories",
    price: 35,
    rating: 4.4,
    reviews: 64,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=600&auto=format&fit=crop",
  },
];

const HEART_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
const STAR_ICON = `<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

const wishlist = new Set();

/* -------------------------------------------------------------------- */
/* Render product grid                                                   */
/* -------------------------------------------------------------------- */

function renderProducts(filter = "all") {
  const grid = document.getElementById("menuGrid");
  const items = PRODUCTS.filter((p) => filter === "all" || p.category === filter);

  if (items.length === 0) {
    grid.innerHTML = `<p class="menu__empty">No products found in this category.</p>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (p) => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-card__img-wrap">
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ""}
        <button class="product-card__wish ${wishlist.has(p.id) ? "active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist">
          ${HEART_ICON}
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <h3>${p.name}</h3>
      <div class="product-card__meta">
        <span class="product-card__price"><small>From </small>$${p.price.toLocaleString()}</span>
        <span class="product-card__rating">${STAR_ICON} ${p.rating} (${p.reviews})</span>
      </div>
      <button class="product-card__cta" data-add="${p.id}">Add to Cart</button>
    </div>
  `
    )
    .join("");
}

/* -------------------------------------------------------------------- */
/* Menu tab filtering                                                    */
/* -------------------------------------------------------------------- */

function initMenuTabs() {
  const tabs = document.querySelectorAll("#menuTabs .tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderProducts(tab.dataset.filter);
    });
  });
}

/* -------------------------------------------------------------------- */
/* Wishlist + add to cart (delegated events on the grid)                 */
/* -------------------------------------------------------------------- */

function initGridActions() {
  const grid = document.getElementById("menuGrid");

  grid.addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-wish]");
    const addBtn = e.target.closest("[data-add]");

    if (wishBtn) {
      const id = wishBtn.dataset.wish;
      if (wishlist.has(id)) {
        wishlist.delete(id);
        wishBtn.classList.remove("active");
      } else {
        wishlist.add(id);
        wishBtn.classList.add("active");
      }
    }

    if (addBtn) {
      const product = PRODUCTS.find((p) => p.id === addBtn.dataset.add);
      const original = addBtn.textContent;
      addBtn.textContent = "Added ✓";
      addBtn.style.color = "#4ade80";
      addBtn.style.borderColor = "#4ade80";
      setTimeout(() => {
        addBtn.textContent = original;
        addBtn.style.color = "";
        addBtn.style.borderColor = "";
      }, 1200);
      console.log(`Added to cart: ${product.name} - $${product.price}`);
    }
  });
}

/* -------------------------------------------------------------------- */
/* Mobile burger menu                                                    */
/* -------------------------------------------------------------------- */

function initBurger() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    nav.classList.toggle("open");
  });

  // close menu after clicking a link (mobile)
  nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("open");
      nav.classList.remove("open");
    });
  });
}

/* -------------------------------------------------------------------- */
/* Active nav link on scroll                                             */
/* -------------------------------------------------------------------- */

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav__link");

  window.addEventListener("scroll", () => {
    let current = sections[0].id;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120) {
        current = section.id;
      }
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });
}

/* -------------------------------------------------------------------- */
/* Back to top button                                                    */
/* -------------------------------------------------------------------- */

function initBackToTop() {
  const btn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* -------------------------------------------------------------------- */
/* Contact form                                                          */
/* -------------------------------------------------------------------- */

function initContactForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) return;

    success.classList.add("visible");
    form.reset();

    setTimeout(() => {
      success.classList.remove("visible");
    }, 4000);
  });
}

/* -------------------------------------------------------------------- */
/* Footer year                                                           */
/* -------------------------------------------------------------------- */

function setFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* -------------------------------------------------------------------- */
/* Init                                                                  */
/* -------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initMenuTabs();
  initGridActions();
  initBurger();
  initScrollSpy();
  initBackToTop();
  initContactForm();
  setFooterYear();
});
