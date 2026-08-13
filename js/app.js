import { store } from "./store.js";
import { el, ICONS } from "./utils.js";
import { mockUser } from "./data/mock-data.js";
import { renderDashboard } from "./pages/dashboard.js";
import { renderInventory } from "./pages/inventory.js";
import { renderMealPlanner } from "./pages/meal-planner.js";
import { renderGrocery } from "./pages/grocery.js";
import { renderRecipes, renderRecipeDetail } from "./pages/recipes.js";
import { renderAnalytics } from "./pages/analytics.js";
import { renderSettings } from "./pages/settings.js";

const routes = {
  dashboard: { title: "Dashboard", render: renderDashboard },
  inventory: { title: "Inventory", render: renderInventory },
  "meal-planner": { title: "Meal Planner", render: renderMealPlanner },
  grocery: { title: "Grocery List", render: renderGrocery },
  recipes: { title: "Recipe Discovery", render: (c) => renderRecipes(c, navigate) },
  analytics: { title: "Analytics", render: renderAnalytics },
  settings: { title: "Settings", render: renderSettings },
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: ICONS.dashboard },
  { id: "inventory", label: "Inventory", icon: ICONS.inventory },
  { id: "meal-planner", label: "Meal Planner", icon: ICONS.planner },
  { id: "grocery", label: "Grocery List", icon: ICONS.grocery },
  { id: "recipes", label: "Recipes", icon: ICONS.recipes },
  { id: "analytics", label: "Analytics", icon: ICONS.analytics },
  { id: "settings", label: "Settings", icon: ICONS.settings },
];

function navigate(path) {
  location.hash = path;
}

function getRoute() {
  const hash = location.hash.slice(1) || "dashboard";
  if (hash.startsWith("recipes/")) return { type: "recipe", id: hash.split("/")[1] };
  return { type: "page", id: hash };
}

function renderSidebar(activeId) {
  const sidebar = document.getElementById("sidebar");
  sidebar.innerHTML = "";
  sidebar.appendChild(el("div", { className: "sidebar-header" },
    el("a", { href: "index.html", className: "logo" },
      el("span", { className: "logo-mark" }, "F"),
      "FreshFlow"
    )
  ));

  const nav = el("nav", { className: "sidebar-nav" });
  navItems.forEach((item) => {
    const btn = el("button", {
      className: `nav-item ${activeId === item.id ? "active" : ""}`,
      onClick: () => { navigate(item.id); sidebar.classList.remove("open"); },
    });
    btn.innerHTML = item.icon;
    btn.appendChild(document.createTextNode(item.label));
    nav.appendChild(btn);
  });
  sidebar.appendChild(nav);

  const { user, theme } = store.getState();
  sidebar.appendChild(el("div", { className: "sidebar-footer" },
    el("button", {
      className: "nav-item", style: "width:100%",
      onClick: () => store.setTheme(theme === "dark" ? "light" : "dark"),
    }, theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"),
    el("div", { className: "user-row" },
      el("img", { src: user.avatar, alt: user.name }),
      el("div", { style: "min-width:0" },
        el("p", { style: "font-size:.875rem;font-weight:500;overflow:hidden;text-overflow:ellipsis" }, user.name),
        el("small", {}, user.email)
      )
    )
  ));
}

function renderPage() {
  const route = getRoute();
  const content = document.getElementById("app-content");
  const title = document.getElementById("page-title");

  if (route.type === "recipe") {
    title.textContent = "Recipe";
    renderSidebar("recipes");
    renderRecipeDetail(content, route.id, navigate);
    return;
  }

  const page = routes[route.id] || routes.dashboard;
  title.textContent = page.title;
  renderSidebar(route.id);
  page.render(content, navigate);
}

function initApp() {
  document.getElementById("menu-btn")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  window.addEventListener("hashchange", renderPage);
  renderPage();
}

document.addEventListener("DOMContentLoaded", initApp);
