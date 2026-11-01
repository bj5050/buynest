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
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${escapeHtml(p.emoji || "🛍️")}</div>
      <div class="product-info">
        <span class="tag">${escapeHtml(p.category)}</span>
        <h3>${escapeHtml(p.name)}</h3>
        <div class="retailer">Available from ${escapeHtml(p.retailer)}</div>
        <div class="price-row"><span class="price">${escapeHtml(p.price)}</span></div>
        <a class="view-deal" href="${safeUrl(p.url)}" target="_blank" rel="sponsored nofollow noopener" data-product-id="${p.id}">View deal ↗</a>
      </div>
    </article>`).join("");
  empty.hidden = products.length !== 0;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function safeUrl(value) {
  try { const u = new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : "#"; }
  catch { return "#"; }
}
document.querySelectorAll(".category").forEach(btn => btn.addEventListener("click", () => {
  selectedCategory = btn.dataset.category;
  document.querySelectorAll(".category").forEach(b => b.classList.toggle("active", b === btn));
  renderProducts();
}));
document.querySelector("#search-form").addEventListener("submit", e => { e.preventDefault(); query = searchInput.value.trim(); renderProducts(); });
searchInput.addEventListener("input", () => { query = searchInput.value.trim(); renderProducts(); });
grid.addEventListener("click", e => {
  const link = e.target.closest("[data-product-id]");
  if (link) console.info("BuyNest outbound click", {productId:link.dataset.productId, at:new Date().toISOString()});
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
