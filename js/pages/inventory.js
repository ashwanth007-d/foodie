import { el, mountExpiryRing, daysUntil, getFreshnessLabel, getBadgeClass, toast } from "../utils.js";
import { store } from "../store.js";

const categories = ["All", "Produce", "Dairy", "Protein", "Pantry", "Bakery"];
let search = "", category = "All", sortBy = "expiry";

export function renderInventory(container) {
  function render() {
    const { inventory, inventoryView } = store.getState();
    let items = [...inventory];
    if (search) items = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== "All") items = items.filter((i) => i.category === category);
    items.sort((a, b) => sortBy === "expiry" ? daysUntil(a.expiryDate) - daysUntil(b.expiryDate) : a.name.localeCompare(b.name));

    container.innerHTML = "";
    container.appendChild(el("div", { className: "toolbar" },
      el("input", { className: "input", placeholder: "Search items...", value: search,
        onInput: (e) => { search = e.target.value; render(); } }),
      el("div", { className: "view-toggle" },
        el("button", { className: inventoryView === "grid" ? "active" : "", onClick: () => { store.setInventoryView("grid"); render(); } }, "⊞"),
        el("button", { className: inventoryView === "list" ? "active" : "", onClick: () => { store.setInventoryView("list"); render(); } }, "☰")
      ),
      el("button", { className: "btn btn-primary", onClick: showAddModal }, "+ Add Item")
    ));

    container.appendChild(el("div", { className: "flex gap-2", style: "flex-wrap:wrap;margin-bottom:24px" },
      ...categories.map((cat) => el("button", {
        className: `chip ${category === cat ? "active" : ""}`,
        onClick: () => { category = cat; render(); }
      }, cat)),
      el("button", { className: "chip", onClick: () => { sortBy = sortBy === "expiry" ? "name" : "expiry"; render(); } }, `Sort: ${sortBy === "expiry" ? "Expiry" : "Name"}`)
    ));

    if (!items.length) {
      container.appendChild(el("div", { className: "empty-state" },
        el("span", { className: "emoji" }, "🥗"),
        el("h3", { className: "text-display" }, "Your pantry is empty"),
        el("p", { className: "text-muted" }, "Add items to start tracking freshness"),
        el("button", { className: "btn btn-primary", style: "margin-top:16px", onClick: showAddModal }, "+ Add First Item")
      ));
      return;
    }

    if (inventoryView === "grid") {
      const grid = el("div", { className: "inventory-grid" });
      items.forEach((item) => {
        const days = daysUntil(item.expiryDate);
        grid.appendChild(el("div", { className: "card card-hover inventory-card" },
          el("div", { className: "inventory-card-img" },
            el("img", { src: item.image, alt: item.name }),
            el("div", { style: "position:absolute;top:12px;right:12px" }, mountExpiryRing(Math.max(days, 0), 7, 44))
          ),
          el("div", { className: "inventory-card-body" },
            el("p", { style: "font-weight:500" }, item.name),
            el("div", { className: "flex", style: "justify-content:space-between;margin-top:8px" },
              el("span", { className: "badge badge-outline" }, item.category),
              el("span", { className: "text-muted", style: "font-size:.75rem" }, `${item.quantity} ${item.unit}`)
            ),
            el("span", { className: `badge ${getBadgeClass(days)}`, style: "margin-top:8px;display:inline-block" }, getFreshnessLabel(days)),
            el("button", { className: "btn btn-ghost btn-sm", style: "margin-top:8px;width:100%", onClick: () => archive(item) }, "Archive")
          )
        ));
      });
      container.appendChild(grid);
    } else {
      const list = el("div");
      items.forEach((item) => {
        const days = daysUntil(item.expiryDate);
        list.appendChild(el("div", { className: "inventory-list-item", draggable: "true" },
          el("img", { src: item.image, alt: item.name, width: 48, height: 48, style: "border-radius:8px;object-fit:cover" }),
          mountExpiryRing(Math.max(days, 0), 7, 40),
          el("div", { style: "flex:1" },
            el("p", { style: "font-weight:500" }, item.name),
            el("p", { className: "text-muted", style: "font-size:.75rem" }, `${item.quantity} ${item.unit} · ${item.location}`)
          ),
          el("span", { className: `badge ${getBadgeClass(days)}` }, getFreshnessLabel(days)),
          el("button", { className: "btn btn-ghost btn-sm", onClick: () => archive(item) }, "✕")
        ));
      });
      container.appendChild(list);
    }
  }

  function archive(item) {
    store.removeInventoryItem(item.id);
    toast("Archived", `${item.name} removed from inventory.`);
    render();
  }

  function showAddModal() {
    const overlay = el("div", { className: "modal-overlay", onClick: (e) => { if (e.target === overlay) overlay.remove(); } });
    const nameInput = el("input", { className: "input", placeholder: "Item name", style: "margin-bottom:12px" });
    overlay.appendChild(el("div", { className: "modal" },
      el("h3", { className: "card-title" }, "Quick Add Item"),
      el("p", { className: "text-muted", style: "margin-bottom:16px;font-size:.875rem" }, "Enter details manually"),
      nameInput,
      el("button", { className: "btn btn-primary", style: "width:100%;margin-top:16px", onClick: () => {
        if (!nameInput.value.trim()) return;
        store.addInventoryItem({
          id: "inv-" + Date.now(), name: nameInput.value.trim(), category: "Produce",
          quantity: 1, unit: "pcs", expiryDate: new Date(Date.now() + 7 * 864e5).toISOString(),
          location: "Fridge", lowStockThreshold: 1,
        });
        toast("Item added", `${nameInput.value} added to inventory.`);
        overlay.remove(); render();
      }}, "Add to Inventory")
    ));
    document.body.appendChild(overlay);
    nameInput.focus();
  }

  store.subscribe(render);
  render();
}
