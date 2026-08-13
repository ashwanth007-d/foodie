import { mockDashboardStats, mockRecipes } from "../data/mock-data.js";
import { daysUntil, el, mountExpiryRing, getFreshnessLabel, getBadgeClass, formatCurrency } from "../utils.js";
import { store } from "../store.js";

export function renderDashboard(container) {
  const { inventory } = store.getState();
  const expiring = inventory.filter((i) => daysUntil(i.expiryDate) <= 3).sort((a, b) => daysUntil(a.expiryDate) - daysUntil(b.expiryDate));
  const lowStock = inventory.filter((i) => i.quantity <= i.lowStockThreshold);
  const recipe = mockRecipes[0];
  const stats = mockDashboardStats;

  container.innerHTML = "";
  container.appendChild(el("div", { className: "card card-elevated card-gradient freshness-banner fade-up visible" },
    mountExpiryRing(stats.freshnessScore / 5, 20, 120),
    el("div", {},
      el("h2", { className: "card-title" }, `Kitchen Freshness: ${stats.freshnessScore}%`),
      el("p", { className: "text-muted" }, `${expiring.length} items need attention this week`),
      el("div", { className: "flex gap-2", style: "margin-top:12px;flex-wrap:wrap" },
        ...expiring.slice(0, 3).map((i) => el("span", { className: "badge badge-terracotta" }, i.name))
      )
    )
  ));

  const statsGrid = el("div", { className: "stats-grid fade-up visible" },
    ...[
      ["Total Items", stats.totalItems, ""],
      ["Expiring Soon", stats.expiringSoon, ""],
      ["Money Saved", formatCurrency(stats.moneySaved), ""],
      ["Waste Reduced", `${stats.wasteSaved} lbs`, ""],
    ].map(([label, val]) => el("div", { className: "card card-hover" },
      el("p", { className: "text-muted", style: "font-size:.75rem" }, label),
      el("p", { className: "text-display", style: "font-size:1.75rem;font-weight:600" }, String(val))
    ))
  );
  container.appendChild(statsGrid);

  const grid = el("div", { className: "dashboard-grid" });
  const expiryCard = el("div", { className: "card card-elevated fade-up visible" },
    el("h3", { className: "card-title" }, "Expiry Alerts"),
    el("div", { className: "expiry-list" },
      ...expiring.map((item) => {
        const days = daysUntil(item.expiryDate);
        return el("div", { className: "expiry-item" },
          el("img", { src: item.image, alt: item.name, width: 48, height: 48 }),
          mountExpiryRing(Math.max(days, 0), 7, 48),
          el("div", { style: "flex:1;min-width:0" },
            el("p", { style: "font-weight:500" }, item.name),
            el("p", { className: "text-muted", style: "font-size:.75rem" }, item.location)
          ),
          el("span", { className: `badge ${getBadgeClass(days)}` }, getFreshnessLabel(days))
        );
      })
    )
  );

  const cookCard = el("div", { className: "card card-elevated card-gradient fade-up visible" },
    el("h3", { className: "card-title" }, "🍳 Cook Tonight"),
    el("div", { className: "recipe-card-img" }, el("img", { src: recipe.image, alt: recipe.title })),
    el("h4", { className: "text-display", style: "font-size:1.125rem;margin-bottom:8px" }, recipe.title),
    el("p", { className: "text-muted", style: "font-size:.875rem;margin-bottom:16px" }, recipe.description),
    el("div", { className: "flex gap-2", style: "margin-bottom:16px" },
      el("span", { className: "badge badge-outline" }, `${recipe.prepTime + recipe.cookTime} min`),
      el("span", { className: "badge badge-outline" }, `${recipe.calories} cal`),
      el("span", { className: "badge badge-olive" }, "Uses inventory")
    ),
    el("a", { href: "#recipes/rec-1", className: "btn btn-primary", style: "width:100%" }, "View Recipe →")
  );

  grid.appendChild(expiryCard);
  grid.appendChild(cookCard);
  container.appendChild(grid);

  if (lowStock.length) {
    container.appendChild(el("div", { className: "card fade-up visible", style: "margin-top:24px" },
      el("h3", { className: "card-title" }, "Restock Nudges"),
      el("div", { className: "flex gap-3", style: "flex-wrap:wrap" },
        ...lowStock.map((i) => el("div", { className: "badge badge-amber", style: "padding:8px 16px;font-size:.875rem" }, `📦 ${i.name} — ${i.quantity} left`))
      )
    ));
  }
}
