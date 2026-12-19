(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      navigation.classList.toggle("open", open);
    });
  }

  const products = window.GOODWORK_PRODUCTS || [];
  const catalog = document.querySelector("[data-catalog]");
  if (catalog) {
    const categories = ["All", ...new Set(products.map(product => product.category))];
    const filters = document.querySelector("[data-filters]");
    let activeCategory = "All";
    const render = () => {
      catalog.innerHTML = products
        .filter(product => activeCategory === "All" || product.category === activeCategory)
        .map(product => `<article class="card">
          <a class="card-visual" href="products/${product.id}.html" aria-label="Preview ${product.name}"><span aria-hidden="true">${product.mark}</span></a>
          <span class="pill">${product.category}</span>
          <h3><a href="products/${product.id}.html">${product.name}</a></h3>
          <p>${product.summary}</p>
          <div class="card-bottom"><span class="price">$${product.price} USD</span><a class="button secondary small" href="products/${product.id}.html">Preview</a></div>
        </article>`).join("");
    };
    if (filters) {
      filters.innerHTML = categories.map((category, index) =>
        `<button class="filter-chip" type="button" aria-pressed="${index === 0}" data-category="${category}">${category}</button>`
      ).join("");
      filters.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;
        activeCategory = button.dataset.category;
        filters.querySelectorAll("[data-category]").forEach(item =>
          item.setAttribute("aria-pressed", String(item === button))
        );
        render();
      });
    }
    render();
  }

  const productRoot = document.querySelector("[data-product]");
  if (productRoot) {
    const product = products.find(item => item.id === productRoot.dataset.product);
    if (product) {
      document.title = `${product.name} | Goodwork Studio`;
      productRoot.querySelectorAll("[data-product-name]").forEach(node => node.textContent = product.name);
      productRoot.querySelectorAll("[data-product-summary]").forEach(node => node.textContent = product.summary);
      productRoot.querySelectorAll("[data-product-price]").forEach(node => node.textContent = `$${product.price} USD`);
      productRoot.querySelectorAll("[data-product-file]").forEach(node => node.href = `../${product.file}`);
      const checkout = productRoot.querySelector("[data-checkout]");
      if (checkout) checkout.href = product.checkout;
    }
  }

  const invoiceForm = document.querySelector("[data-invoice-form]");
  if (invoiceForm) {
    const rows = document.querySelector("[data-line-items]");
    const preview = document.querySelector("#invoice-preview");
    const addButton = document.querySelector("[data-add-line]");
    const money = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
    const addRow = (description = "", quantity = 1, rate = "") => {
      const row = document.createElement("div");
      row.className = "line-item";
      row.innerHTML = `<label class="sr-only">Item description<input data-desc aria-label="Item description" value=""></label>
        <label class="sr-only">Quantity<input data-qty aria-label="Quantity" type="number" min="0" step="1" value=""></label>
        <label class="sr-only">Rate in dollars<input data-rate aria-label="Rate in dollars" type="number" min="0" step="0.01" value=""></label>
        <button class="remove-line" type="button" aria-label="Remove item">×</button>`;
      row.querySelector("[data-desc]").value = description;
      row.querySelector("[data-qty]").value = quantity;
      row.querySelector("[data-rate]").value = rate;
      rows.append(row);
    };
    const updatePreview = () => {
      const sender = invoiceForm.elements.sender.value.trim() || "Your name or studio";
      const client = invoiceForm.elements.client.value.trim() || "Client name";
      const number = invoiceForm.elements.number.value.trim() || "INV-001";
      const date = invoiceForm.elements.date.value || "Add a due date";
      const entries = [...rows.querySelectorAll(".line-item")].map(row => {
        const description = row.querySelector("[data-desc]").value.trim() || "Service";
        const quantity = Math.max(0, Number(row.querySelector("[data-qty]").value) || 0);
        const rate = Math.max(0, Number(row.querySelector("[data-rate]").value) || 0);
        return { description, quantity, rate, total: quantity * rate };
      });
      const total = entries.reduce((sum, item) => sum + item.total, 0);
      preview.innerHTML = `<p class="eyebrow">${escapeHtml(sender)}</p><h2>Invoice</h2><p><strong>${escapeHtml(number)}</strong><br>Bill to ${escapeHtml(client)}<br>Due ${escapeHtml(date)}</p>
        <table><thead><tr><th>Description</th><th>Qty × Rate</th><th>Amount</th></tr></thead><tbody>${entries.map(item =>
          `<tr><td>${escapeHtml(item.description)}</td><td>${item.quantity} × ${money(item.rate)}</td><td>${money(item.total)}</td></tr>`
        ).join("")}</tbody></table><p class="invoice-total">Total: ${money(total)}</p><p>Thank you for your business.</p>`;
    };
    const escapeHtml = text => text.replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
    addButton.addEventListener("click", () => { addRow(); updatePreview(); });
    rows.addEventListener("input", updatePreview);
    rows.addEventListener("click", event => {
      const button = event.target.closest(".remove-line");
      if (!button) return;
      if (rows.children.length > 1) button.closest(".line-item").remove();
      updatePreview();
    });
    invoiceForm.addEventListener("input", updatePreview);
    invoiceForm.addEventListener("submit", event => event.preventDefault());
    addRow("Design services", 1, 750);
    updatePreview();
  }
})();
