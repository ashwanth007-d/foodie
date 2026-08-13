import { mockInventory, mockGroceryList, mockMealPlan, mockUser } from "./data/mock-data.js";

const STORAGE_KEY = "freshflow-store";

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    user: mockUser,
    inventory: [...mockInventory],
    groceryList: [...mockGroceryList],
    mealPlan: [...mockMealPlan],
    inventoryView: "grid",
    theme: localStorage.getItem("freshflow-theme") || "light",
  };
}

let state = load();
const listeners = new Set();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    inventory: state.inventory,
    groceryList: state.groceryList,
    mealPlan: state.mealPlan,
    inventoryView: state.inventoryView,
  }));
}

export const store = {
  getState: () => state,
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  notify() { listeners.forEach((fn) => fn(state)); save(); },

  setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    localStorage.setItem("freshflow-theme", theme);
    this.notify();
  },

  setInventoryView(view) { state.inventoryView = view; this.notify(); },

  addInventoryItem(item) { state.inventory.push(item); this.notify(); },
  removeInventoryItem(id) { state.inventory = state.inventory.filter((i) => i.id !== id); this.notify(); },
  updateInventoryItem(id, updates) {
    state.inventory = state.inventory.map((i) => i.id === id ? { ...i, ...updates } : i);
    this.notify();
  },
  reorderInventory(items) { state.inventory = items; this.notify(); },

  toggleGroceryItem(id) {
    state.groceryList = state.groceryList.map((g) => g.id === id ? { ...g, checked: !g.checked } : g);
    this.notify();
  },
  removeGroceryItem(id) { state.groceryList = state.groceryList.filter((g) => g.id !== id); this.notify(); },
  addGroceryItem(item) { state.groceryList.push(item); this.notify(); },

  addMealPlanEntry(entry) { state.mealPlan.push(entry); this.notify(); },
  removeMealPlanEntry(id) { state.mealPlan = state.mealPlan.filter((m) => m.id !== id); this.notify(); },
};

// Init theme
document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
