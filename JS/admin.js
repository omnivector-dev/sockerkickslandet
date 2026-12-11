const SUPABASE_URL = "https://ggftnotriqthpbqkhdeg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_YiL8q5Nfs1Blbqp6IgX_5g_TTF0aqjC";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let allProducts = [];
let isAdmin = false;

// Add new brand/category/tag keys and row IDs here as you expand pages
const sectionContainers = {
  limitedEdition: "limited-edition-row",

  seasonalSnacks: "seasonal-snacks-row",
  seasonalDrinks: "seasonal-drinks-row",
  
  cocaCola: "coca-cola-row",
  pepsi: "pepsi-row",
  fanta: "fanta-row",
  sprite: "sprite-row",
  sevenUp: "sevenup-row",
  takis: "takis-row",

  ramune: "ramune-row",
};

// Ensure carousel arrows stay bound and visible when rows overflow
function syncCarouselArrows() {
  const wrappers = document.querySelectorAll(".carousel-wrapper");
  wrappers.forEach((wrapper) => {
    const row = wrapper.querySelector(".image-row");
    const leftBtn = wrapper.querySelector(".scroll-btn.left");
    const rightBtn = wrapper.querySelector(".scroll-btn.right");
    if (!row || !leftBtn || !rightBtn) return;

    if (!wrapper.dataset.arrowsBound) {
      leftBtn.addEventListener("click", () => {
        row.scrollBy({ left: -320, behavior: "smooth" });
      });
      rightBtn.addEventListener("click", () => {
        row.scrollBy({ left: 320, behavior: "smooth" });
      });
      wrapper.dataset.arrowsBound = "true";
    }

    const hasOverflow = row.scrollWidth > row.clientWidth + 1;
    leftBtn.style.display = hasOverflow ? "" : "none";
    rightBtn.style.display = hasOverflow ? "" : "none";
  });
}

// Load all products from Supabase
async function loadProducts() {
  const { data, error } = await db
    .from("sockerkickslandet")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Kunde inte hämta produkter:", error);
    return;
  }

  allProducts = data || [];
  renderAllSections();
}

function renderAllSections() {
  Object.entries(sectionContainers).forEach(([groupKey, containerId]) => {
    const items = allProducts.filter(
      (item) =>
        item.brand === groupKey ||
        (Array.isArray(item.tags) && item.tags.includes(groupKey))
    );
    renderProducts(items, containerId);
  });

  requestAnimationFrame(syncCarouselArrows);
}

function renderProducts(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = items
    // Visitors never see hidden items; admins see them dimmed so they can unhide them
    .filter((product) => isAdmin || !product.hidden)
    .map((product) => {
      const classes = ["product-group"];
      if (product.out_of_stock) classes.push("out-of-stock");
      if (isAdmin && product.hidden) classes.push("admin-hidden-preview");

      const textClass = product.tall_text ? "product-text tall-text" : "product-text";

      const adminControls = isAdmin
        ? `
          <div class="admin-controls">
            <button type="button"
                    class="admin-toggle ${product.out_of_stock ? "active-oos" : ""}"
                    onclick="toggleStatus(${product.id}, 'out_of_stock', ${!product.out_of_stock})">
              ${product.out_of_stock ? "Slut ✓" : "I lager"}
            </button>
            <button type="button"
                    class="admin-toggle ${product.hidden ? "active-hidden" : ""}"
                    onclick="toggleStatus(${product.id}, 'hidden', ${!product.hidden})">
              ${product.hidden ? "Dold ✓" : "Synlig"}
            </button>
          </div>
        `
        : "";

      return `
        <div class="${classes.join(" ")}">
          <div class="product-images">
            <img src="${product.img}" alt="${product.alt}" draggable="false" onerror="this.onerror=null; this.src='${product.fallback}'">
          </div>
          <p class="${textClass}">${product.name}<br>${product.size}</p>
          ${adminControls}
        </div>
      `;
    })
    .join("");
}

// Toggle out_of_stock or hidden live in Supabase
async function toggleStatus(id, field, newValue) {
  const { error } = await db
    .from("sockerkickslandet")
    .update({ [field]: newValue })
    .eq("id", id);

  if (error) {
    alert("Kunde inte uppdatera: " + error.message);
    return;
  }

  const item = allProducts.find((p) => p.id === id);
  if (item) item[field] = newValue;
  renderAllSections();
}
window.toggleStatus = toggleStatus;

// --- Auth & Modal Logic ---
const authBtn = document.getElementById("admin-auth-btn");
const modal = document.getElementById("admin-modal");
const loginForm = document.getElementById("admin-login-form");
const cancelBtn = document.getElementById("admin-cancel-btn");
const errorEl = document.getElementById("admin-error");

if (authBtn) {
  authBtn.addEventListener("click", async () => {
    if (isAdmin) {
      await db.auth.signOut();
    } else if (modal) {
      if (errorEl) errorEl.textContent = "";
      modal.classList.remove("hidden");
    }
  });
}

if (cancelBtn && modal) {
  cancelBtn.addEventListener("click", () => modal.classList.add("hidden"));
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const email = document.getElementById("admin-email").value;
    const password = document.getElementById("admin-password").value;

    const { error } = await db.auth.signInWithPassword({ email, password });
    if (error) {
      if (errorEl) errorEl.textContent = "Fel e-post eller lösenord.";
    } else {
      if (modal) modal.classList.add("hidden");
      loginForm.reset();
    }
  });
}

// Listen for login/logout changes (persists session across refreshes)
db.auth.onAuthStateChange((_event, session) => {
  isAdmin = !!session;
  if (authBtn) {
    authBtn.textContent = isAdmin ? "Logga ut (Admin)" : "Admin";
  }
  renderAllSections();
});

window.addEventListener("resize", syncCarouselArrows);

// Start
loadProducts();