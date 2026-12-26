const grid = document.querySelector("#products");
const empty = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
let selectedCategory = "All";
let query = "";

function renderProducts() {
  const products = (window.BUYNEST_PRODUCTS || []).filter(p =>
    (selectedCategory === "All" || p.category === selectedCategory) &&
    (p.name + " " + p.category + " " + p.retailer).toLowerCase().includes(query.toLowerCase())
  );

  grid.innerHTML = products.map(p => {
    const affiliateUrl = getAffiliateUrl(p);
    const action = affiliateUrl
      ? `<a class="view-deal" href="${escapeHtml(affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" data-product-id="${escapeHtml(p.id)}">Buy Now ↗</a>`
      : `<span class="view-deal unavailable" aria-disabled="true" title="A verified affiliate link has not been added yet">Affiliate link coming soon</span>`;

    return `
      <article class="product-card">
        <div class="product-art" aria-hidden="true">${escapeHtml(p.emoji || "🛍️")}</div>
        <div class="product-info">
          <span class="tag">${escapeHtml(p.category)}</span>
          <h3>${escapeHtml(p.name)}</h3>
          <div class="retailer">Available from ${escapeHtml(p.retailer)}</div>
          <div class="price-row"><span class="price">${escapeHtml(p.price)}</span></div>
          ${action}
        </div>
      </article>`;
  }).join("");

  empty.hidden = products.length !== 0;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
}

function getAffiliateUrl(product) {
  const value = product.affiliateUrl || product.url;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    if (url.hostname === "example.com" || url.hostname.endsWith(".example.com")) return "";
    if (/YOUR[-_]?AFFILIATE|PLACEHOLDER|REPLACE[-_]?ME/i.test(value)) return "";
    return url.href;
  } catch {
    return "";
  }
}

document.querySelectorAll(".category").forEach(btn => btn.addEventListener("click", () => {
  selectedCategory = btn.dataset.category;
  document.querySelectorAll(".category").forEach(b => b.classList.toggle("active", b === btn));
  renderProducts();
}));

document.querySelector("#search-form").addEventListener("submit", e => {
  e.preventDefault();
  query = searchInput.value.trim();
  renderProducts();
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  renderProducts();
});

grid.addEventListener("click", e => {
  const link = e.target.closest("a[data-product-id]");
  if (link) {
    console.info("BuyNest outbound click", {
      productId: link.dataset.productId,
      destination: link.href,
      at: new Date().toISOString()
    });
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
