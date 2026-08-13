import { mockRecipes } from "../data/mock-data.js";
import { el } from "../utils.js";
import { store } from "../store.js";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mealTypes = ["breakfast", "lunch", "dinner"];
let draggedRecipe = null;

export function renderMealPlanner(container) {
  function getEntry(day, mealType) {
    return store.getState().mealPlan.find((e) => e.day === day && e.mealType === mealType);
  }

  function render() {
    container.innerHTML = "";
    container.appendChild(el("h3", { className: "card-title", style: "margin-bottom:16px" }, "Drag recipes to your calendar"));

    const palette = el("div", { className: "recipe-palette" });
    mockRecipes.forEach((recipe) => {
      const card = el("div", { className: "palette-card", draggable: "true" },
        el("img", { src: recipe.image, alt: recipe.title }),
        el("div", {}, recipe.title)
      );
      card.addEventListener("dragstart", () => { draggedRecipe = recipe.id; });
      card.addEventListener("dragend", () => { draggedRecipe = null; });
      palette.appendChild(card);
    });
    container.appendChild(palette);

    const wrap = el("div", { className: "planner-grid" });
    const table = el("table", { className: "planner-table" });
    const headerRow = el("tr", {}, el("td"), ...days.map((d) => el("td", { style: "text-align:center;font-weight:500;font-size:.875rem" }, d.slice(0, 3))));
    table.appendChild(headerRow);

    mealTypes.forEach((mealType) => {
      const row = el("tr", {},
        el("td", { style: "font-size:.75rem;color:var(--charcoal-muted);text-transform:capitalize;padding-right:8px" }, mealType)
      );
      days.forEach((day) => {
        const entry = getEntry(day, mealType);
        const recipe = entry ? mockRecipes.find((r) => r.id === entry.recipeId) : null;
        const cell = el("td", {},
          el("div", {
            className: "planner-cell",
            onDragover: (e) => { e.preventDefault(); e.currentTarget.classList.add("drag-over"); },
            onDragleave: (e) => e.currentTarget.classList.remove("drag-over"),
            onDrop: (e) => {
              e.preventDefault();
              e.currentTarget.classList.remove("drag-over");
              if (!draggedRecipe) return;
              const existing = getEntry(day, mealType);
              if (existing) store.removeMealPlanEntry(existing.id);
              store.addMealPlanEntry({ id: "mp-" + Date.now(), day, mealType, recipeId: draggedRecipe });
              render();
            },
          },
            recipe ? el("div", {},
              el("img", { src: recipe.image, alt: recipe.title }),
              el("p", {}, recipe.title),
              el("button", { className: "btn btn-ghost btn-sm", style: "font-size:.65rem;padding:2px 6px", onClick: () => { store.removeMealPlanEntry(entry.id); render(); } }, "✕")
            ) : el("p", { style: "text-align:center;color:rgba(28,28,30,.2);font-size:1.25rem" }, "+")
          )
        );
        row.appendChild(cell);
      });
      table.appendChild(row);
    });
    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  store.subscribe(render);
  render();
}
