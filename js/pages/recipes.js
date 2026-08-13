import { mockRecipes } from "../data/mock-data.js";
import { el } from "../utils.js";

let search = "", activeTag = "All";
const allTags = ["All", "Quick", "High Protein", "Breakfast", "Vegetarian", "Uses Inventory", "Meal Prep"];

export function renderRecipes(container, navigate) {
  function render() {
    const filtered = mockRecipes.filter((r) => {
      const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchTag = activeTag === "All" || r.tags.includes(activeTag);
      return matchSearch && matchTag;
    });

    container.innerHTML = "";
    container.appendChild(el("input", {
      className: "input", placeholder: "Search recipes...", style: "max-width:400px;height:44px;margin-bottom:16px",
      onInput: (e) => { search = e.target.value; render(); }
    }));

    container.appendChild(el("div", { className: "flex gap-2", style: "flex-wrap:wrap;margin-bottom:24px" },
      ...allTags.map((tag) => el("button", {
        className: `chip ${activeTag === tag ? "active" : ""}`,
        onClick: () => { activeTag = tag; render(); }
      }, tag))
    ));

    const masonry = el("div", { className: "recipes-masonry" });
    filtered.forEach((recipe, i) => {
      const aspects = ["aspect-ratio:4/5", "aspect-ratio:1", "aspect-ratio:4/3"];
      const tile = el("div", { className: "card card-hover recipe-tile", onClick: () => navigate("recipes/" + recipe.id) },
        el("div", { className: "recipe-tile-img", style: aspects[i % 3] },
          el("img", { src: recipe.image, alt: recipe.title, style: "width:100%;height:100%;object-fit:cover" }),
          el("div", { className: "recipe-tile-overlay" },
            el("h3", { className: "text-display", style: "font-size:1.125rem;color:#fff" }, recipe.title),
            el("p", { style: "font-size:.75rem;opacity:.8" }, `${recipe.prepTime + recipe.cookTime}m · ${recipe.servings} servings`)
          )
        ),
        el("div", { style: "padding:12px" },
          ...recipe.tags.slice(0, 3).map((t) => el("span", { className: "badge badge-outline", style: "margin-right:4px" }, t))
        )
      );
      masonry.appendChild(tile);
    });
    container.appendChild(masonry);
  }
  render();
}

export function renderRecipeDetail(container, id, navigate) {
  const recipe = mockRecipes.find((r) => r.id === id);
  if (!recipe) { container.innerHTML = "<p>Recipe not found.</p>"; return; }

  let cookingMode = false, step = 0;

  function render() {
    container.innerHTML = "";
    if (cookingMode) {
      const wrap = el("div", { className: "cooking-mode" });
      wrap.appendChild(el("div", { className: "flex", style: "justify-content:space-between;padding:16px;border-bottom:1px solid rgba(255,255,255,.1)" },
        el("button", { className: "btn btn-ghost", style: "color:rgba(245,240,232,.6)", onClick: () => { cookingMode = false; step = 0; render(); } }, "← Exit cooking mode"),
        el("span", { style: "color:rgba(245,240,232,.6);font-size:.875rem" }, `Step ${step + 1} of ${recipe.steps.length}`)
      ));
      wrap.appendChild(el("div", { className: "cooking-step" },
        el("div", { style: "width:64px;height:64px;border-radius:50%;background:rgba(196,113,74,.2);display:grid;place-items:center;margin-bottom:32px;font-family:var(--font-display);font-size:1.5rem;font-weight:700;color:var(--terracotta)" }, String(step + 1)),
        el("h2", {}, recipe.steps[step]),
        el("div", { className: "progress-bar" }, el("div", { className: "progress-fill", style: `width:${((step + 1) / recipe.steps.length) * 100}%` })),
        el("div", { className: "flex gap-3" },
          step < recipe.steps.length - 1
            ? el("button", { className: "btn btn-primary btn-lg", onClick: () => { step++; render(); } }, "Next Step →")
            : el("button", { className: "btn btn-olive btn-lg", onClick: () => { cookingMode = false; step = 0; render(); } }, "Done! 🎉")
        )
      ));
      container.appendChild(wrap);
      return;
    }

    container.appendChild(el("div", { style: "position:relative;border-radius:var(--radius-lg);overflow:hidden;margin-bottom:24px" },
      el("img", { src: recipe.image, alt: recipe.title, style: "width:100%;max-height:360px;object-fit:cover" }),
      el("button", { className: "btn btn-ghost", style: "position:absolute;top:16px;left:16px;background:rgba(255,255,255,.2);color:#fff", onClick: () => navigate("recipes") }, "← Back")
    ));
    container.appendChild(el("h2", { className: "text-display", style: "font-size:2rem;margin-bottom:8px" }, recipe.title));
    container.appendChild(el("p", { className: "text-muted", style: "margin-bottom:16px" }, recipe.description));
    container.appendChild(el("div", { className: "flex gap-2", style: "margin-bottom:24px;flex-wrap:wrap" },
      el("span", { className: "badge badge-outline" }, `${recipe.prepTime + recipe.cookTime} min`),
      el("span", { className: "badge badge-outline" }, `${recipe.servings} servings`),
      el("span", { className: "badge badge-outline" }, `${recipe.calories} cal`)
    ));

    container.appendChild(el("div", { className: "card", style: "margin-bottom:24px" },
      el("h3", { className: "card-title" }, "Nutrition per serving"),
      el("div", { className: "stats-grid" },
        ...[["Calories", recipe.calories], ["Protein", recipe.protein + "g"], ["Carbs", recipe.carbs + "g"], ["Fat", recipe.fat + "g"]]
          .map(([l, v]) => el("div", { style: "text-align:center" },
            el("p", { className: "text-display", style: "font-size:1.5rem;font-weight:600" }, String(v)),
            el("p", { className: "text-muted", style: "font-size:.75rem" }, l)
          ))
      )
    ));

    container.appendChild(el("h3", { className: "card-title" }, "Ingredients"));
    const ingList = el("ul", { style: "margin-bottom:24px" });
    recipe.ingredients.forEach((ing) => ingList.appendChild(el("li", { className: "card", style: "padding:12px 16px;margin-bottom:8px;display:flex;gap:12px;align-items:center" },
      el("span", { style: "width:8px;height:8px;border-radius:50%;background:var(--terracotta);flex-shrink:0" }), ing)));
    container.appendChild(ingList);

    container.appendChild(el("div", { className: "flex", style: "justify-content:space-between;align-items:center;margin-bottom:16px" },
      el("h3", { className: "card-title", style: "margin:0" }, "Instructions"),
      el("button", { className: "btn btn-primary", onClick: () => { cookingMode = true; render(); } }, "👨‍🍳 Start Cooking")
    ));
    recipe.steps.forEach((s, i) => container.appendChild(el("div", { className: "flex gap-4", style: "margin-bottom:16px" },
      el("span", { style: "width:32px;height:32px;border-radius:50%;background:rgba(196,113,74,.1);color:var(--terracotta);display:grid;place-items:center;font-weight:600;flex-shrink:0" }, String(i + 1)),
      el("p", { style: "padding-top:4px" }, s)
    )));
  }
  render();
}
