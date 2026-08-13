import { mockAnalytics, mockDashboardStats } from "../data/mock-data.js";
import { el, formatCurrency, animateCount } from "../utils.js";

const COLORS = ["#6B7F3B", "#C4714A", "#D4A853", "#1C1C1E", "#8FA055"];

export function renderAnalytics(container) {
  const { wasteReduction, spending, categoryBreakdown } = mockAnalytics;
  const stats = mockDashboardStats;

  container.innerHTML = "";
  const heroStats = el("div", { className: "stats-grid", style: "margin-bottom:24px" });
  [
    ["Waste Saved This Month", stats.wasteSaved + " lbs"],
    ["Money Saved", formatCurrency(stats.moneySaved)],
    ["Freshness Score", stats.freshnessScore + "%"],
  ].forEach(([label, val]) => {
    const valEl = el("p", { className: "text-display", style: "font-size:1.75rem;font-weight:600" }, val);
    heroStats.appendChild(el("div", { className: "card card-elevated" },
      el("p", { className: "text-muted", style: "font-size:.75rem" }, label), valEl));
  });
  container.appendChild(heroStats);

  const grid = el("div", { className: "grid", style: "grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px" });

  // Waste reduction chart
  const maxWaste = Math.max(...wasteReduction.flatMap((d) => [d.saved, d.wasted]));
  const wasteChart = el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Waste Reduction"),
    el("div", { className: "chart-bars" },
      ...wasteReduction.map((d) => el("div", { className: "chart-bar-group" },
        el("div", { className: "flex gap-1", style: "width:100%;align-items:flex-end;height:160px" },
          el("div", { className: "chart-bar", style: `height:${(d.saved / maxWaste) * 100}%;background:var(--olive);flex:1` }),
          el("div", { className: "chart-bar", style: `height:${(d.wasted / maxWaste) * 100}%;background:var(--terracotta);flex:1` })
        ),
        el("span", { className: "chart-label" }, d.month)
      ))
    ),
    el("div", { className: "flex gap-4", style: "margin-top:12px;font-size:.75rem" },
      el("span", {}, "🟢 Saved"), el("span", {}, "🔴 Wasted")
    )
  );
  grid.appendChild(wasteChart);

  // Spending chart
  const maxSpend = Math.max(...spending.map((d) => d.amount));
  grid.appendChild(el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Spending Trends"),
    el("div", { className: "chart-bars" },
      ...spending.map((d) => el("div", { className: "chart-bar-group" },
        el("div", { className: "chart-bar", style: `height:${(d.amount / maxSpend) * 160}px;background:var(--terracotta);width:100%` }),
        el("span", { className: "chart-label" }, d.month)
      ))
    )
  ));

  // Category breakdown
  grid.appendChild(el("div", { className: "card card-elevated", style: "grid-column:1/-1" },
    el("h3", { className: "card-title" }, "Spending by Category"),
    el("div", { className: "flex gap-4", style: "flex-wrap:wrap;margin-top:16px" },
      ...categoryBreakdown.map((c, i) => el("div", { style: "flex:1;min-width:120px;text-align:center" },
        el("div", { style: `width:80px;height:80px;border-radius:50%;background:${COLORS[i]};margin:0 auto 8px;display:grid;place-items:center;color:#fff;font-weight:700;font-size:1.25rem` }, c.value + "%"),
        el("p", { style: "font-size:.875rem" }, c.category)
      ))
    )
  ));

  container.appendChild(grid);
}
