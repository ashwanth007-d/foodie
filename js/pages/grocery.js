import { el, toast } from "../utils.js";
import { store } from "../store.js";

export function renderGrocery(container) {
  function render() {
    const { groceryList } = store.getState();
    const fromMealPlan = groceryList.filter((g) => g.fromMealPlan && !g.checked);
    const fromLowStock = groceryList.filter((g) => g.fromLowStock && !g.checked);
    const unchecked = groceryList.filter((g) => !g.checked);
    const checked = groceryList.filter((g) => g.checked);

    container.innerHTML = "";
    container.appendChild(el("div", { className: "grocery-summary" },
      el("div", { className: "card card-elevated" }, el("p", { className: "text-muted", style: "font-size:.875rem" }, "✨ From Meal Plan"), el("p", { className: "text-display", style: "font-size:2rem;font-weight:600" }, String(fromMealPlan.length))),
      el("div", { className: "card card-elevated" }, el("p", { className: "text-muted", style: "font-size:.875rem" }, "🛒 Low Stock Restock"), el("p", { className: "text-display", style: "font-size:2rem;font-weight:600" }, String(fromLowStock.length)))
    ));

    const addRow = el("div", { className: "flex gap-2", style: "margin-bottom:24px" });
    const input = el("input", { className: "input", placeholder: "Add item...", style: "flex:1;height:44px" });
    addRow.appendChild(input);
    addRow.appendChild(el("button", { className: "btn btn-primary", onClick: () => {
      if (!input.value.trim()) return;
      store.addGroceryItem({ id: "groc-" + Date.now(), name: input.value.trim(), quantity: "1", category: "Other", checked: false });
      toast("Added", "Item added to grocery list.");
      input.value = ""; render();
    }}, "Add"));
    container.appendChild(addRow);

    const grouped = unchecked.reduce((acc, item) => {
      (acc[item.category] = acc[item.category] || []).push(item);
      return acc;
    }, {});

    Object.entries(grouped).forEach(([cat, items]) => {
      container.appendChild(el("h3", { className: "card-title", style: "margin:16px 0 12px" }, cat));
      items.forEach((item) => container.appendChild(renderItem(item)));
    });

    if (checked.length) {
      container.appendChild(el("h3", { className: "card-title text-muted", style: "margin:32px 0 12px;padding-top:24px;border-top:1px solid rgba(28,28,30,.1)" }, `Completed (${checked.length})`));
      checked.forEach((item) => container.appendChild(renderItem(item)));
    }

    if (!groceryList.length) {
      container.appendChild(el("div", { className: "empty-state" },
        el("span", { className: "emoji" }, "🛒"),
        el("h3", { className: "text-display" }, "List is empty"),
        el("p", { className: "text-muted" }, "Plan meals or track inventory to auto-generate your list")
      ));
    }
  }

  function renderItem(item) {
    return el("div", { className: `grocery-item ${item.checked ? "checked" : ""}` },
      el("div", {
        className: `grocery-check ${item.checked ? "checked" : ""}`,
        onClick: () => { store.toggleGroceryItem(item.id); render(); },
      }, item.checked ? "✓" : ""),
      el("div", { style: "flex:1" },
        el("p", { style: `font-weight:500${item.checked ? ";text-decoration:line-through" : ""}` }, item.name),
        el("p", { className: "text-muted", style: "font-size:.75rem" }, item.quantity)
      ),
      item.fromMealPlan ? el("span", { className: "badge badge-olive" }, "Meal Plan") : null,
      item.fromLowStock ? el("span", { className: "badge badge-amber" }, "Restock") : null,
      el("button", { className: "btn btn-ghost btn-sm", onClick: () => { store.removeGroceryItem(item.id); render(); } }, "✕")
    );
  }

  store.subscribe(render);
  render();
}
