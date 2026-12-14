import axios from "axios";

const STORAGE_KEY = "berryRecordsV1";

function setText(root, selector, value) {
  const element = root.querySelector(selector);
  if (element) element.textContent = value;
}

function setClass(root, selector, value) {
  const element = root.querySelector(selector);
  if (element) element.className = value;
}

function initializeWorkspace(root) {
  const form = root.querySelector("#record-form");
  const list = root.querySelector("#records-list");
  if (!form || !list) return () => {};

  const titleInput = root.querySelector("#record-title");
  const categoryInput = root.querySelector("#record-category");
  const priorityInput = root.querySelector("#record-priority");
  const descriptionInput = root.querySelector("#record-description");
  const idInput = root.querySelector("#record-id");
  const searchInput = root.querySelector("#record-search");
  const filterInput = root.querySelector("#record-filter");
  const status = root.querySelector("#record-form-status");
  const cancelButton = root.querySelector("#cancel-edit");

  let records = [];
  let storageReady = true;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) throw new Error("Saved record data is not an array.");
      records = parsed;
    }
  } catch (error) {
    storageReady = false;
    console.error("Unable to read Berry Local Storage:", error);
  }

  const storageStatus = message => {
    const node = root.querySelector("#storage-status");
    if (node) {
      node.textContent = message;
      node.className = "mt-2 text-xl font-black " +
        (message.toLowerCase().includes("fail") || message.toLowerCase().includes("unavailable")
          ? "text-rose-600" : "text-emerald-600");
    }
  };

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      storageReady = true;
      storageStatus("Saved successfully");
      return true;
    } catch (error) {
      storageReady = false;
      console.error("Unable to save Berry records:", error);
      storageStatus("Storage unavailable");
      if (status) status.textContent = "Your browser could not save the records. Check Local Storage permissions.";
      return false;
    }
  };

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));

  const updateSummary = () => {
    const categories = [...new Set(records.map(record => record.category))];
    setText(root, "#total-count", records.length);
    setText(root, "#category-count", categories.length);
  };

  const render = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = filterInput?.value || "All";
    const visible = records.filter(record => {
      const matchesText = [record.title, record.category, record.description, record.priority]
        .some(value => String(value || "").toLowerCase().includes(query));
      return matchesText && (category === "All" || record.category === category);
    });

    setText(root, "#result-count", `${visible.length} of ${records.length} record${records.length === 1 ? "" : "s"} shown`);

    if (!visible.length) {
      list.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">${records.length ? "No records match your search/filter." : "No records yet. Add your first record using the form."}</div>`;
      updateSummary();
      return;
    }

    list.innerHTML = visible.map(record => `
      <article class="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-rose-200 hover:shadow-sm">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="break-words font-bold text-slate-900">${escapeHTML(record.title)}</h3>
              <span class="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-700">${escapeHTML(record.category)}</span>
              <span class="rounded-full ${record.priority === "High" ? "bg-rose-50 text-rose-700" : record.priority === "Low" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"} px-2.5 py-1 text-[11px] font-bold">${escapeHTML(record.priority)} priority</span>
            </div>
            <p class="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-500">${escapeHTML(record.description || "No description provided.")}</p>
            <p class="mt-3 text-[11px] text-slate-400">Created: ${escapeHTML(record.createdAt ? new Date(record.createdAt).toLocaleString() : "Unknown")}</p>
          </div>
          <div class="flex shrink-0 gap-2">
            <button type="button" data-action="edit" data-id="${escapeHTML(record.id)}" class="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:border-violet-300 hover:text-violet-700">Edit</button>
            <button type="button" data-action="delete" data-id="${escapeHTML(record.id)}" class="rounded-lg border border-rose-100 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50">Delete</button>
          </div>
        </div>
      </article>
    `).join("");
    updateSummary();
  };

  const resetForm = () => {
    form.reset();
    idInput.value = "";
    setText(root, "#record-form-title", "Add a record");
    setText(root, "#save-record", "＋ Save record");
    cancelButton?.classList.add("hidden");
  };

  const onSubmit = event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title) {
      status.textContent = "Please enter a record title.";
      titleInput.focus();
      return;
    }

    if (idInput.value) {
      const existing = records.find(record => record.id === idInput.value);
      if (existing) {
        existing.title = title;
        existing.category = categoryInput.value;
        existing.priority = priorityInput.value;
        existing.description = descriptionInput.value.trim();
        existing.updatedAt = new Date().toISOString();
        status.textContent = "✓ Record updated successfully.";
      }
    } else {
      records.unshift({
        id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title,
        category: categoryInput.value,
        priority: priorityInput.value,
        description: descriptionInput.value.trim(),
        createdAt: new Date().toISOString()
      });
      status.textContent = "✓ New record added successfully.";
    }

    const saved = save();
    resetForm();
    render();
    if (!saved) status.textContent = "Record changed on screen, but saving failed.";
  };

  const onListClick = event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const record = records.find(item => item.id === button.dataset.id);
    if (!record) return;

    if (button.dataset.action === "edit") {
      idInput.value = record.id;
      titleInput.value = record.title;
      categoryInput.value = record.category;
      priorityInput.value = record.priority;
      descriptionInput.value = record.description || "";
      setText(root, "#record-form-title", "Update record");
      setText(root, "#save-record", "Save changes");
      cancelButton?.classList.remove("hidden");
      status.textContent = "Editing selected record.";
      titleInput.focus();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (button.dataset.action === "delete") {
      if (!window.confirm(`Delete "${record.title}"?`)) return;
      records = records.filter(item => item.id !== record.id);
      save();
      if (idInput.value === record.id) resetForm();
      status.textContent = "Record deleted.";
      render();
    }
  };

  const onCancel = () => {
    resetForm();
    status.textContent = "Edit cancelled.";
  };
  const onSearch = () => render();
  const onClear = () => {
    searchInput.value = "";
    filterInput.value = "All";
    render();
  };

  form.addEventListener("submit", onSubmit);
  list.addEventListener("click", onListClick);
  cancelButton?.addEventListener("click", onCancel);
  searchInput?.addEventListener("input", onSearch);
  filterInput?.addEventListener("change", onSearch);
  root.querySelector("#clear-search")?.addEventListener("click", onClear);

  if (!storageReady) storageStatus("Storage unavailable");
  else storageStatus(records.length ? "Records loaded" : "No saved records");
  render();

  // Load the public API through Axios and render its response.
  const apiStatus = root.querySelector("#api-status");
  const apiProducts = root.querySelector("#api-products");

  const loadProducts = async () => {
    if (!apiStatus || !apiProducts) return;
    apiStatus.textContent = "Loading products from DummyJSON...";
    apiStatus.className = "mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600";
    apiProducts.innerHTML = "";
    try {
      const response = await axios.get("https://dummyjson.com/products?limit=8&select=title,description,price,thumbnail,category,rating");
      const products = response.data.products || [];
      if (!products.length) throw new Error("The API returned no products.");
      apiProducts.innerHTML = products.map(product => `
        <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="grid h-40 place-items-center bg-slate-50 p-4">
            <img src="${escapeHTML(product.thumbnail)}" alt="${escapeHTML(product.title)}" loading="lazy" class="h-full max-w-full object-contain"/>
          </div>
          <div class="p-4">
            <p class="text-[11px] font-bold uppercase tracking-wide text-violet-600">${escapeHTML(product.category)}</p>
            <h3 class="mt-2 line-clamp-2 min-h-12 font-bold">${escapeHTML(product.title)}</h3>
            <p class="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">${escapeHTML(product.description)}</p>
            <div class="mt-4 flex items-center justify-between gap-2">
              <span class="text-lg font-black text-rose-600">$${Number(product.price).toFixed(2)}</span>
              <span class="text-xs font-semibold text-amber-600">★ ${Number(product.rating).toFixed(1)}</span>
            </div>
          </div>
        </article>
      `).join("");
      apiStatus.textContent = `✓ Successfully loaded ${products.length} products using Axios GET.`;
      apiStatus.className = "mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700";
    } catch (error) {
      console.error("API request failed:", error);
      apiStatus.textContent = "Unable to load API data right now. Please check your internet connection and try again.";
      apiStatus.className = "mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700";
    }
  };

  const reloadButton = root.querySelector("#reload-api");
  reloadButton?.addEventListener("click", loadProducts);
  loadProducts();

  return () => {
    form.removeEventListener("submit", onSubmit);
    list.removeEventListener("click", onListClick);
    cancelButton?.removeEventListener("click", onCancel);
    searchInput?.removeEventListener("input", onSearch);
    filterInput?.removeEventListener("change", onSearch);
    root.querySelector("#clear-search")?.removeEventListener("click", onClear);
    reloadButton?.removeEventListener("click", loadProducts);
  };
}

function initializeGeneralInteractions(root) {
  const cleanups = [];

  root.querySelectorAll("[data-password-toggle]").forEach(button => {
    const handler = () => {
      const target = root.querySelector(`#${CSS.escape(button.dataset.passwordToggle)}`);
      if (!target) return;
      const visible = target.type === "text";
      target.type = visible ? "password" : "text";
      button.textContent = visible ? "Show" : "Hide";
      button.setAttribute("aria-label", visible ? "Show password" : "Hide password");
    };
    button.addEventListener("click", handler);
    cleanups.push(() => button.removeEventListener("click", handler));
  });

  const password = root.querySelector("#password");
  const strength = root.querySelector("#password-strength");
  const strengthText = root.querySelector("#password-strength-text");
  if (password && strength && strengthText) {
    const handler = () => {
      const value = password.value;
      let score = 0;
      if (value.length >= 8) score++;
      if (/[A-Z]/.test(value)) score++;
      if (/[a-z]/.test(value)) score++;
      if (/[0-9]/.test(value)) score++;
      if (/[^A-Za-z0-9]/.test(value)) score++;
      const labels = ["Enter a password", "Very weak", "Weak", "Fair", "Strong", "Very strong"];
      strength.style.width = `${score * 20}%`;
      strengthText.textContent = labels[score];
      strength.className = "h-full rounded-full transition-all " +
        (score <= 2 ? "bg-rose-500" : score === 3 ? "bg-amber-500" : "bg-emerald-500");
    };
    password.addEventListener("input", handler);
    cleanups.push(() => password.removeEventListener("input", handler));
  }

  root.querySelectorAll("[data-demo-alert]").forEach(button => {
    const handler = () => window.alert(button.dataset.demoAlert);
    button.addEventListener("click", handler);
    cleanups.push(() => button.removeEventListener("click", handler));
  });

  root.querySelectorAll("[data-demo-form]").forEach(form => {
    const handler = event => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent = form.dataset.success || "✓ Demo action completed successfully.";
        status.className = "mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-semibold text-emerald-700";
      }
    };
    form.addEventListener("submit", handler);
    cleanups.push(() => form.removeEventListener("submit", handler));
  });

  const signupForm = root.querySelector("#signup-form");
  if (signupForm) {
    const handler = event => {
      const passwordField = signupForm.querySelector("#password");
      const confirm = signupForm.querySelector("#confirm-password");
      const error = signupForm.querySelector("#password-error");
      if (passwordField && confirm && passwordField.value !== confirm.value) {
        event.preventDefault();
        if (error) error.textContent = "Passwords do not match.";
        confirm.focus();
      } else if (error) {
        error.textContent = "";
      }
    };
    signupForm.addEventListener("submit", handler);
    cleanups.push(() => signupForm.removeEventListener("submit", handler));
  }

  return () => cleanups.forEach(cleanup => cleanup());
}

export function initializePageFeatures(root, page) {
  const generalCleanup = initializeGeneralInteractions(root);
  const workspaceCleanup = page === "workspace" ? initializeWorkspace(root) : () => {};
  return () => {
    generalCleanup();
    workspaceCleanup();
  };
}
