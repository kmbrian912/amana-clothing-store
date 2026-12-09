/* ============================================================
   AMANA CLOTHING STORE
   Interactions: fitting room, shop, cart, quick view, search
   ============================================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const money = (n) => "KSh " + n.toLocaleString("en-US");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------
     Catalog
     ---------------------------------------------------------- */

  const products = [
    {
      id: "bronx",
      name: "Bronx Monogram Hoodie",
      category: "Hoodies",
      filter: "hoodies",
      price: 2800,
      img: "assets/products/bronx.jpg",
      meta: "Heavyweight fleece · Navy",
      badge: "new",
      desc: "A heavyweight fleece hoodie in deep navy with the interlocking NY mark and a clean Nike touch. Brushed inside, ribbed cuffs, built for daily rotation.",
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "sunset-palm",
      name: "Sunset Palm Hoodie",
      category: "Hoodies",
      filter: "hoodies",
      price: 2300,
      img: "assets/products/sunset-palm.jpg",
      meta: "Half-zip · Olive",
      badge: null,
      desc: "Half-zip utility hoodie in washed olive with a tangerine sunset graphic. Kangaroo pockets, sleeve zip and contrast drawcords — made for golden hour.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "just-do-it",
      name: "Just Do It Split Hoodie",
      category: "Hoodies",
      filter: "hoodies",
      price: 2800,
      img: "assets/products/just-do-it.jpg",
      meta: "Colourblock · Black / Grey",
      badge: "new",
      desc: "Bold black-to-grey colourblock with a lightning slash and oversized JUST DO IT print. Midweight fleece with a double-layer hood.",
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "recon",
      name: "Recon Tactical Hoodie",
      category: "Hoodies",
      filter: "hoodies",
      price: 2700,
      img: "assets/products/recon.jpg",
      meta: "Utility pockets · Storm grey",
      badge: "bestseller",
      desc: "Storm-grey tactical hoodie with dual chest pockets, a utility zip sleeve and subtle flag detail. A rugged cotton blend for cold Nairobi mornings.",
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: "boom",
      name: "Boom! Comic Hoodie",
      category: "Hoodies",
      filter: "hoodies",
      price: 2400,
      img: "assets/products/boom.jpg",
      meta: "All-over print · White",
      badge: "last",
      desc: "An all-over comic print zip hoodie in crisp white. A wearable graphic novel — BOOM across the chest, soft fleece inside. Loud in the best way.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "golden-bear",
      name: "Golden Bear Crew",
      category: "Sweatshirts",
      filter: "sweatshirts",
      price: 2600,
      img: "assets/products/golden-bear.jpg",
      meta: "Varsity fleece · Navy / Gold",
      badge: "bestseller",
      desc: "A collegiate crew in navy with a golden bear and chenille M patch. Heavier hand-feel, ribbed collar and cuffs, old-school finish.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "buckeye",
      name: "Buckeye Game Day Crew",
      category: "Sweatshirts",
      filter: "sweatshirts",
      price: 2500,
      img: "assets/products/buckeye.jpg",
      meta: "Waffle knit · Charcoal",
      badge: null,
      desc: "Waffle-knit crew with an embroidered football crest and structured shoulder panels. Game-day energy, city-ready cut.",
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: "alpine",
      name: "Alpine Stripe Crew",
      category: "Sweatshirts",
      filter: "sweatshirts",
      price: 2300,
      img: "assets/products/alpine.jpg",
      meta: "Colourblock · Oxblood",
      badge: null,
      desc: "A two-tone stripe crew in oxblood and bone. Clean mountain embroidery, brushed fleece interior and a relaxed, easy fit.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "rudolph",
      name: "Rudolph Quarter-Zip",
      category: "Sweatshirts",
      filter: "sweatshirts",
      price: 2400,
      img: "assets/products/rudolph.jpg",
      meta: "Festive knit · Red",
      badge: null,
      desc: "Festive quarter-zip knit with reindeer intarsia and leather elbow patches. Warm without the bulk — December through February.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "nordic",
      name: "Nordic Sherpa Pullover",
      category: "Sweatshirts",
      filter: "sweatshirts",
      price: 2900,
      img: "assets/products/nordic.jpg",
      meta: "Cable knit · Blue",
      badge: "last",
      desc: "Cable-knit pullover with a sherpa-lined collar and leather elbow patches. The one you reach for all winter, and the one everyone borrows.",
      sizes: ["M", "L", "XL"]
    },
    {
      id: "alpha-varsity",
      name: "Alpha Varsity Jacket",
      category: "Jackets",
      filter: "jackets",
      price: 2900,
      img: "assets/products/alpha-varsity.jpg",
      meta: "Wool blend · Black / Grey",
      badge: "new",
      desc: "A wool-blend varsity jacket in black and heather grey. Chenille A patch, striped rib trim and a classic snap front. The anchor of the drop.",
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "sahara",
      name: "Sahara Colourblock Bomber",
      category: "Jackets",
      filter: "jackets",
      price: 2500,
      img: "assets/products/sahara.jpg",
      meta: "Lightweight shell · Camel",
      badge: null,
      desc: "Colourblock bomber in camel, earth and black with a mandarin collar. Lightweight shell, sharp street silhouette, easy to layer.",
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: "slate",
      name: "Slate Track Jacket",
      category: "Jackets",
      filter: "jackets",
      price: 2200,
      img: "assets/products/slate.jpg",
      meta: "Retro stripe · Slate",
      badge: null,
      desc: "Retro track jacket with contrast stripes and a subtle sheen. Full-zip, stand collar, and the easiest layer in the wardrobe.",
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: "nomad",
      name: "Nomad Hooded Puffer",
      category: "Jackets",
      filter: "jackets",
      price: 3000,
      img: "assets/products/nomad.jpg",
      meta: "Sherpa-lined · Cocoa",
      badge: "bestseller",
      desc: "Sherpa-lined hooded puffer in cocoa. A wind-resistant shell, deep pockets and a clean matte finish. Built for cold mornings and late nights.",
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: "caterpillar",
      name: "Caterpillar Utility Hoodie",
      category: "Jackets",
      filter: "jackets",
      price: 2700,
      img: "assets/products/caterpillar.jpg",
      meta: "Heavy fleece · Black / Grey",
      badge: null,
      desc: "Heavy fleece hoodie in black and grey with a bold CAT graphic. Athletic cut, reinforced cuffs and a kangaroo pocket. Built tough.",
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: "frostline",
      name: "Frostline Denim Jacket",
      category: "Denim",
      filter: "denim",
      price: 3000,
      img: "assets/products/frostline.jpg",
      meta: "Sherpa lined · Indigo",
      badge: "new",
      desc: "A sherpa-lined denim jacket in mid-indigo. Trucker details, a warm lining and enough room to layer a hoodie underneath on the cold days.",
      sizes: ["S", "M", "L", "XL"]
    }
  ];

  const byId = (id) => products.find((p) => p.id === id);

  const badgeLabel = { new: "New in", bestseller: "Bestseller", last: "Last pieces" };

  /* ----------------------------------------------------------
     Toast
     ---------------------------------------------------------- */

  const toastWrap = $("#toastWrap");

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="live-dot"></span><span>${message}</span>`;
    toastWrap.appendChild(el);
    while (toastWrap.children.length > 3) toastWrap.firstElementChild.remove();
    window.setTimeout(() => {
      el.classList.add("is-out");
      window.setTimeout(() => el.remove(), 320);
    }, 3200);
  }

  /* ----------------------------------------------------------
     Scroll lock
     ---------------------------------------------------------- */

  let locks = 0;
  function lockScroll() {
    locks += 1;
    document.body.classList.add("no-scroll");
  }
  function unlockScroll() {
    locks = Math.max(0, locks - 1);
    if (!locks) document.body.classList.remove("no-scroll");
  }

  /* ----------------------------------------------------------
     Product grid
     ---------------------------------------------------------- */

  const grid = $("#productGrid");
  const resultCount = $("#resultCount");
  const sortSelect = $("#sortSelect");
  let activeFilter = "all";

  function visibleProducts() {
    let list = [...products];
    if (activeFilter === "new") list = list.filter((p) => p.badge === "new");
    else if (activeFilter !== "all") list = list.filter((p) => p.filter === activeFilter);
    if (sortSelect.value === "low") list.sort((a, b) => a.price - b.price);
    if (sortSelect.value === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }

  function cardMarkup(p, index) {
    const badge = p.badge
      ? `<span class="product-badge ${p.badge === "bestseller" ? "hot" : p.badge === "last" ? "last" : ""}">${badgeLabel[p.badge]}</span>`
      : "";
    return `
      <article class="product-card" data-id="${p.id}" style="animation-delay:${Math.min(index, 12) * 45}ms">
        <div class="product-media">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          ${badge}
          <button class="quick-add" data-add="${p.id}" type="button" aria-label="Quick add ${p.name} to bag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>
          </button>
          <button class="product-open" data-open="${p.id}" type="button">Quick view</button>
        </div>
        <div class="product-info">
          <div>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-meta">${p.meta}</p>
            <div class="product-sizes">${p.sizes.map((s) => `<span>${s}</span>`).join("")}</div>
          </div>
          <span class="product-price">${money(p.price)}</span>
        </div>
      </article>
    `;
  }

  function renderGrid() {
    const list = visibleProducts();
    grid.innerHTML = list.map(cardMarkup).join("");
    const label = activeFilter === "new" ? "new piece" : "piece";
    resultCount.textContent = `${list.length} ${label}${list.length === 1 ? "" : "s"}`;
  }

  function applyFilter(filter) {
    activeFilter = filter;
    $$(".filter").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.filter === filter));
    renderGrid();
  }

  renderGrid();

  $("#filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".filter");
    if (!btn) return;
    applyFilter(btn.dataset.filter);
  });

  sortSelect.addEventListener("change", renderGrid);

  grid.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      event.stopPropagation();
      const p = byId(add.dataset.add);
      if (p) {
        addToCart(p.id, p.sizes[1] || p.sizes[0], 1);
        toast(`${p.name} · ${p.sizes[1] || p.sizes[0]} added to bag`);
      }
      return;
    }
    const open = event.target.closest("[data-open]");
    if (open) {
      openQuickView(open.dataset.open);
      return;
    }
    const card = event.target.closest(".product-card");
    if (card) openQuickView(card.dataset.id);
  });

  $$("[data-nav-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      applyFilter(link.dataset.navFilter);
    });
  });

  /* ----------------------------------------------------------
     Cart
     ---------------------------------------------------------- */

  const cartDrawer = $("#cartDrawer");
  const cartBody = $("#cartBody");
  const cartTotal = $("#cartTotal");
  const cartCount = $("#cartCount");
  const cartLabel = $("#cartItemsLabel");
  const cartOpenBtn = $("#cartOpen");
  const scrim = $("#scrim");
  const shipMessage = $("#shipMessage");
  const shipBar = $("#shipBar");
  const FREE_SHIP = 3000;
  const STORAGE_KEY = "amana-cart-v1";

  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      cart = saved.filter((item) => item && byId(item.id) && item.qty > 0);
    }
  } catch (err) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (err) { /* storage may be unavailable */ }
  }

  function cartSubtotal() {
    return cart.reduce((sum, item) => {
      const p = byId(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function cartQuantity() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function addToCart(id, size, qty = 1) {
    const existing = cart.find((item) => item.id === id && item.size === size);
    if (existing) existing.qty = Math.min(10, existing.qty + qty);
    else cart.push({ id, size, qty });
    saveCart();
    renderCart();
    bumpCart();
  }

  function bumpCart() {
    cartOpenBtn.classList.remove("is-bump");
    void cartOpenBtn.offsetWidth;
    cartOpenBtn.classList.add("is-bump");
  }

  function renderCart() {
    const qty = cartQuantity();
    cartCount.textContent = qty > 9 ? "9+" : String(qty);
    cartCount.classList.toggle("has-items", qty > 0);
    cartLabel.textContent = `(${qty})`;

    if (!cart.length) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 8h12l1.2 12H4.8L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>
          <h3>Your bag is empty</h3>
          <p>Good things are waiting in the drop. Start with a layer you'll keep.</p>
          <button class="btn btn-ink" id="emptyShop">Shop the drop</button>
        </div>`;
      const emptyShop = $("#emptyShop");
      if (emptyShop) emptyShop.addEventListener("click", () => {
        closeCart();
        document.querySelector("#shop").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      });
    } else {
      cartBody.innerHTML = cart.map((item) => {
        const p = byId(item.id);
        return `
          <div class="cart-item" data-id="${item.id}" data-size="${item.size}">
            <div class="cart-item-img"><img src="${p.img}" alt="${p.name}" /></div>
            <div class="cart-item-main">
              <p class="cart-item-name">${p.name}</p>
              <p class="cart-item-meta">Size ${item.size} · ${p.category}</p>
              <div class="cart-item-actions">
                <div class="qty">
                  <button type="button" data-cart="dec" data-id="${item.id}" data-size="${item.size}" aria-label="Decrease quantity of ${p.name}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart="inc" data-id="${item.id}" data-size="${item.size}" aria-label="Increase quantity of ${p.name}">+</button>
                </div>
                <button class="cart-remove" type="button" data-cart="remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
              </div>
            </div>
            <span class="cart-item-sum">${money(p.price * item.qty)}</span>
          </div>`;
      }).join("");
    }

    const subtotal = cartSubtotal();
    cartTotal.textContent = money(subtotal);
    const remaining = FREE_SHIP - subtotal;
    if (subtotal <= 0) {
      shipMessage.textContent = "Free Nairobi delivery on orders over KSh 3,000.";
    } else if (remaining > 0) {
      shipMessage.textContent = `Add ${money(remaining)} for free Nairobi delivery.`;
    } else {
      shipMessage.textContent = "You've unlocked free Nairobi delivery.";
    }
    shipBar.style.width = Math.min(100, (subtotal / FREE_SHIP) * 100) + "%";
    saveCart();
  }

  function openCart() {
    if (!cartDrawer.classList.contains("is-open")) lockScroll();
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    scrim.classList.add("is-open");
    $("#cartClose").focus({ preventScroll: true });
  }

  function closeCart() {
    if (!cartDrawer.classList.contains("is-open")) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    scrim.classList.remove("is-open");
    unlockScroll();
    cartOpenBtn.focus({ preventScroll: true });
  }

  cartOpenBtn.addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#cartContinue").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);

  cartBody.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cart]");
    if (!btn) return;
    const { id, size } = btn.dataset;
    const item = cart.find((entry) => entry.id === id && entry.size === size);
    if (!item) return;
    const action = btn.dataset.cart;
    if (action === "inc") item.qty = Math.min(10, item.qty + 1);
    if (action === "dec") item.qty -= 1;
    if (action === "remove") item.qty = 0;
    if (item.qty <= 0) cart = cart.filter((entry) => entry !== item);
    saveCart();
    renderCart();
  });

  const WA_NUMBER = "254718744581";
  const WA_BASE = `https://wa.me/${WA_NUMBER}`;

  function orderMessage() {
    const lines = cart.map((item, i) => {
      const p = byId(item.id);
      return `${i + 1}. ${p.name}\n   ${p.desc}\n   Size ${item.size} × ${item.qty} — ${money(p.price * item.qty)}`;
    }).join("\n\n");
    return (
      "Hello Amana! I'd like to place an order:\n\n" +
      lines +
      `\n\nSubtotal: ${money(cartSubtotal())}` +
      "\n\nName:\nDelivery address:\nPreferred payment (M-Pesa / card):" +
      "\n\n(Product photos attached where supported.)"
    );
  }

  async function orderOnWhatsApp() {
    if (!cart.length) {
      toast("Your bag is empty — add a piece first.");
      return;
    }

    const message = orderMessage();

    // Share the real product photos + description through the device share
    // sheet so WhatsApp receives the images. Fall back to a text order link.
    try {
      if (navigator.share && navigator.canShare) {
        const files = [];
        const ids = [...new Set(cart.map((item) => item.id))];
        for (const id of ids) {
          const p = byId(id);
          try {
            const res = await fetch(p.img);
            if (!res.ok) continue;
            const blob = await res.blob();
            const ext = (blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
            files.push(new File([blob], `amana-${p.id}.${ext}`, { type: blob.type || "image/jpeg" }));
          } catch (e) { /* skip a single image */ }
        }
        const shareData = { title: "Amana order", text: message };
        if (files.length) shareData.files = files;
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          toast("Order handed to WhatsApp with product photos.");
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }

    window.open(WA_BASE + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    toast("Opening WhatsApp with your order…");
  }

  $("#checkoutBtn").addEventListener("click", orderOnWhatsApp);

  renderCart();

  /* ----------------------------------------------------------
     Quick view
     ---------------------------------------------------------- */

  const quickView = $("#quickView");
  const qvImage = $("#qvImage");
  const qvTag = $("#qvTag");
  const qvCategory = $("#qvCategory");
  const qvName = $("#qvName");
  const qvPrice = $("#qvPrice");
  const qvDesc = $("#qvDesc");
  const qvSizes = $("#qvSizes");
  const qvQty = $("#qvQty");
  const qvAdd = $("#qvAdd");
  let qvProduct = null;
  let qvSize = "M";
  let qvCount = 1;

  function renderSizes() {
    if (!qvProduct) return;
    qvSizes.innerHTML = qvProduct.sizes.map((size) => `
      <button type="button" class="size-option${size === qvSize ? " is-active" : ""}" data-size="${size}" aria-pressed="${size === qvSize}">${size}</button>
    `).join("");
  }

  function openQuickView(id) {
    const p = byId(id);
    if (!p) return;
    qvProduct = p;
    qvSize = p.sizes.includes("M") ? "M" : p.sizes[0];
    qvCount = 1;
    qvQty.textContent = "1";
    qvImage.src = p.img;
    qvImage.alt = p.name;
    qvTag.textContent = p.badge ? badgeLabel[p.badge] : "Amana drop 04";
    qvCategory.textContent = p.category;
    qvName.textContent = p.name;
    qvPrice.textContent = money(p.price);
    qvDesc.textContent = p.desc;
    renderSizes();
    if (!quickView.open) {
      quickView.showModal();
      lockScroll();
    }
    qvAdd.focus({ preventScroll: true });
  }

  $("#qvClose").addEventListener("click", closeQuickView);

  function closeQuickView() {
    if (quickView.open) {
      quickView.close();
      unlockScroll();
    }
  }

  quickView.addEventListener("close", () => {
    // Native Escape / backdrop path can bypass closeQuickView.
    if (document.body.classList.contains("no-scroll") && locks > 0) {
      // handled by explicit close in most cases; guard against double unlock
    }
  });

  quickView.addEventListener("click", (event) => {
    if (event.target === quickView) closeQuickView();
  });

  qvSizes.addEventListener("click", (event) => {
    const btn = event.target.closest(".size-option");
    if (!btn) return;
    qvSize = btn.dataset.size;
    renderSizes();
  });

  $("#qvMinus").addEventListener("click", () => {
    qvCount = Math.max(1, qvCount - 1);
    qvQty.textContent = String(qvCount);
  });
  $("#qvPlus").addEventListener("click", () => {
    qvCount = Math.min(10, qvCount + 1);
    qvQty.textContent = String(qvCount);
  });

  qvAdd.addEventListener("click", () => {
    if (!qvProduct) return;
    addToCart(qvProduct.id, qvSize, qvCount);
    toast(`${qvProduct.name} · ${qvSize} × ${qvCount} added to bag`);
    closeQuickView();
    window.setTimeout(openCart, 120);
  });

  /* ----------------------------------------------------------
     Search
     ---------------------------------------------------------- */

  const searchModal = $("#searchModal");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");

  function searchMarkup(list, query) {
    if (!list.length) {
      return `<div class="search-empty"><strong>Nothing here yet.</strong>Try “hoodie”, “denim”, “varsity” or browse the drop.</div>`;
    }
    return list.map((p) => `
      <button type="button" class="search-result" data-search-id="${p.id}">
        <img src="${p.img}" alt="" />
        <div>
          <strong>${p.name}</strong>
          <span>${p.category} · ${p.meta}</span>
        </div>
        <em>${money(p.price)}</em>
      </button>
    `).join("");
  }

  function renderSearch(query = "") {
    const q = query.trim().toLowerCase();
    if (!q) {
      const popular = [byId("bronx"), byId("alpha-varsity"), byId("frostline"), byId("nomad")];
      searchResults.innerHTML = searchMarkup(popular, q);
      return;
    }
    const list = products.filter((p) =>
      [p.name, p.category, p.meta, p.desc, p.badge || ""].join(" ").toLowerCase().includes(q)
    );
    searchResults.innerHTML = searchMarkup(list, q);
  }

  function openSearch() {
    renderSearch("");
    searchInput.value = "";
    if (!searchModal.open) {
      searchModal.showModal();
      lockScroll();
    }
    window.setTimeout(() => searchInput.focus({ preventScroll: true }), 60);
  }

  function closeSearch() {
    if (searchModal.open) {
      searchModal.close();
      unlockScroll();
    }
  }

  $("#searchOpen").addEventListener("click", openSearch);
  $("#searchClose").addEventListener("click", closeSearch);
  searchInput.addEventListener("input", (event) => renderSearch(event.target.value));
  searchModal.addEventListener("click", (event) => {
    if (event.target === searchModal) closeSearch();
  });
  searchResults.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-search-id]");
    if (!btn) return;
    closeSearch();
    window.setTimeout(() => openQuickView(btn.dataset.searchId), 80);
  });

  document.addEventListener("keydown", (event) => {
    const tag = (event.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if ((event.key === "/" && !typing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      openSearch();
    }
  });

  /* ----------------------------------------------------------
     Help / info modal
     ---------------------------------------------------------- */

  const infoModal = $("#infoModal");
  const infoContent = $("#infoContent");

  const help = {
    sizes: `
      <div class="eyebrow"><span class="eyebrow-line"></span>Size guide</div>
      <h2 id="infoTitle">Find your fit.</h2>
      <p>Our tops run true to size with a relaxed streetwear cut. If you like a closer fit, take one size down. If you layer heavy, stay true.</p>
      <table>
        <thead><tr><th>Size</th><th>Chest (in)</th><th>Length (in)</th><th>Shoulder (in)</th></tr></thead>
        <tbody>
          <tr><td>S</td><td>38–40</td><td>26</td><td>17</td></tr>
          <tr><td>M</td><td>40–42</td><td>27</td><td>18</td></tr>
          <tr><td>L</td><td>42–44</td><td>28</td><td>19</td></tr>
          <tr><td>XL</td><td>44–46</td><td>29</td><td>20</td></tr>
          <tr><td>XXL</td><td>46–48</td><td>30</td><td>21</td></tr>
        </tbody>
      </table>
      <p class="info-note">Between sizes? Message us on WhatsApp with your height and usual size — we'll point you the right way.</p>`,
    delivery: `
      <div class="eyebrow"><span class="eyebrow-line"></span>Delivery &amp; returns</div>
      <h2 id="infoTitle">From us to you.</h2>
      <p>We dispatch from Nairobi, Monday to Saturday. Orders placed before 2pm go out the same day.</p>
      <ul>
        <li><strong>Nairobi:</strong> 24 hours — KSh 250, free over KSh 3,000.</li>
        <li><strong>Countrywide:</strong> 2–3 working days — from KSh 350 via courier.</li>
        <li><strong>Pickup:</strong> free at Bihi Towers, Moi Avenue, Nairobi.</li>
        <li><strong>Exchanges:</strong> within 7 days, unworn with tags. Size swaps are free.</li>
      </ul>
      <p class="info-note">Need it faster? WhatsApp us before ordering and we'll see what we can do.</p>`,
    mpesa: `
      <div class="eyebrow"><span class="eyebrow-line"></span>Payment</div>
      <h2 id="infoTitle">Pay with M-Pesa.</h2>
      <p>Checkout on WhatsApp and we'll send you a payment request. It takes about 20 seconds.</p>
      <ul>
        <li>Tap <strong>Checkout on WhatsApp</strong> in your bag.</li>
        <li>Confirm your pieces, size and delivery details.</li>
        <li>We send an M-Pesa prompt to your phone.</li>
        <li>Enter your PIN. We pack and dispatch.</li>
      </ul>
      <p class="info-note">We also accept Visa and Mastercard on delivery in Nairobi. A receipt is issued for every order.</p>`
  };

  function openHelp(key) {
    if (!help[key]) return;
    infoContent.innerHTML = help[key];
    if (!infoModal.open) {
      infoModal.showModal();
      lockScroll();
    } else {
      infoModal.scrollTop = 0;
    }
  }

  function closeHelp() {
    if (infoModal.open) {
      infoModal.close();
      unlockScroll();
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-help]");
    if (trigger) {
      event.preventDefault();
      openHelp(trigger.dataset.help);
    }
  });
  $("#infoClose").addEventListener("click", closeHelp);
  infoModal.addEventListener("click", (event) => {
    if (event.target === infoModal) closeHelp();
  });

  // Keep body locking consistent when dialogs are dismissed with Escape.
  [quickView, searchModal, infoModal].forEach((dialog) => {
    dialog.addEventListener("cancel", () => {
      window.setTimeout(() => {
        if (!quickView.open && !searchModal.open && !infoModal.open) {
          // Only release if nothing else is open.
          if (locks > 0) {
            locks = 0;
            document.body.classList.remove("no-scroll");
          }
        }
      }, 10);
    });
  });

  /* ----------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------- */

  const mobileMenu = $("#mobileMenu");
  const menuOpen = $("#menuOpen");

  function openMenu() {
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuOpen.setAttribute("aria-expanded", "true");
    lockScroll();
    $("#menuClose").focus({ preventScroll: true });
  }

  function closeMenu() {
    if (!mobileMenu.classList.contains("is-open")) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuOpen.setAttribute("aria-expanded", "false");
    unlockScroll();
    menuOpen.focus({ preventScroll: true });
  }

  menuOpen.addEventListener("click", openMenu);
  $("#menuClose").addEventListener("click", closeMenu);
  $$(".mobile-links a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (mobileMenu.classList.contains("is-open")) closeMenu();
    if (cartDrawer.classList.contains("is-open")) closeCart();
    if (infoModal.open) closeHelp();
    if (searchModal.open) closeSearch();
    if (quickView.open) closeQuickView();
  });

  /* ----------------------------------------------------------
     Newsletter
     ---------------------------------------------------------- */

  const newsletterForm = $("#newsletterForm");
  const newsletterMsg = $("#newsletterMsg");

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = $("#email").value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!valid) {
      newsletterMsg.textContent = "Please enter a valid email address.";
      $("#email").focus();
      return;
    }
    newsletterMsg.textContent = "You're in. Watch your inbox for drop 05.";
    toast("You're on the Amana list. Welcome.");
    newsletterForm.reset();
  });

  /* ----------------------------------------------------------
     Reveal on scroll, nav state, progress
     ---------------------------------------------------------- */

  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 3, 2) * 70}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  const nav = $("#nav");
  const progress = $("#scrollProgress");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || 0;
    nav.classList.toggle("is-scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  $("#year").textContent = String(new Date().getFullYear());

})();
