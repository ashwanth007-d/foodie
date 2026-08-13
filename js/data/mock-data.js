function daysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export const mockUser = {
  id: "user-1",
  name: "Sarah Chen",
  email: "sarah@freshflow.app",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
};

export const mockInventory = [
  { id: "inv-1", name: "Organic Spinach", category: "Produce", quantity: 2, unit: "bags", expiryDate: daysFromNow(2), location: "Fridge", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-2", name: "Free-Range Eggs", category: "Dairy", quantity: 8, unit: "eggs", expiryDate: daysFromNow(7), location: "Fridge", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&h=200&fit=crop", lowStockThreshold: 4 },
  { id: "inv-3", name: "Salmon Fillet", category: "Protein", quantity: 2, unit: "fillets", expiryDate: daysFromNow(1), location: "Fridge", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-4", name: "Greek Yogurt", category: "Dairy", quantity: 1, unit: "tub", expiryDate: daysFromNow(5), location: "Fridge", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-5", name: "Avocados", category: "Produce", quantity: 3, unit: "pcs", expiryDate: daysFromNow(3), location: "Counter", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d979b1?w=200&h=200&fit=crop", lowStockThreshold: 2 },
  { id: "inv-6", name: "Whole Milk", category: "Dairy", quantity: 1, unit: "L", expiryDate: daysFromNow(4), location: "Fridge", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-7", name: "Chicken Breast", category: "Protein", quantity: 4, unit: "pcs", expiryDate: daysFromNow(3), location: "Fridge", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200&h=200&fit=crop", lowStockThreshold: 2 },
  { id: "inv-8", name: "Cherry Tomatoes", category: "Produce", quantity: 1, unit: "pint", expiryDate: daysFromNow(4), location: "Fridge", image: "https://images.unsplash.com/photo-1592920038532-5d229a814e3e?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-9", name: "Basmati Rice", category: "Pantry", quantity: 1, unit: "kg", expiryDate: daysFromNow(180), location: "Pantry", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-10", name: "Olive Oil", category: "Pantry", quantity: 1, unit: "bottle", expiryDate: daysFromNow(90), location: "Pantry", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-11", name: "Blueberries", category: "Produce", quantity: 1, unit: "box", expiryDate: daysFromNow(2), location: "Fridge", image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=200&h=200&fit=crop", lowStockThreshold: 1 },
  { id: "inv-12", name: "Sourdough Bread", category: "Bakery", quantity: 1, unit: "loaf", expiryDate: daysFromNow(3), location: "Counter", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop", lowStockThreshold: 1 },
];

export const mockRecipes = [
  { id: "rec-1", title: "Pan-Seared Salmon with Spinach", description: "Quick, healthy dinner using ingredients you already have.", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", prepTime: 10, cookTime: 15, servings: 2, calories: 420, protein: 38, carbs: 8, fat: 26, tags: ["Quick", "High Protein", "Uses Inventory"], ingredients: ["2 salmon fillets", "2 cups spinach", "2 tbsp olive oil", "Salt & pepper", "Lemon wedge"], steps: ["Pat salmon dry and season.", "Heat oil in pan over medium-high.", "Sear salmon 4 min per side.", "Wilt spinach in same pan.", "Serve with lemon."], difficulty: "easy" },
  { id: "rec-2", title: "Avocado Toast with Poached Eggs", description: "Classic breakfast elevated with fresh avocados and farm eggs.", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop", prepTime: 5, cookTime: 10, servings: 2, calories: 380, protein: 18, carbs: 32, fat: 22, tags: ["Breakfast", "Vegetarian"], ingredients: ["2 slices sourdough", "1 avocado", "2 eggs", "Cherry tomatoes", "Red pepper flakes"], steps: ["Toast bread until golden.", "Mash avocado with salt.", "Poach eggs 3 minutes.", "Assemble and garnish."], difficulty: "easy" },
  { id: "rec-3", title: "Chicken & Rice Bowl", description: "Meal prep friendly bowl with tender chicken and fluffy basmati.", image: "https://images.unsplash.com/photo-1603133872871-684760365b36?w=400&h=300&fit=crop", prepTime: 15, cookTime: 25, servings: 4, calories: 520, protein: 42, carbs: 48, fat: 14, tags: ["Meal Prep", "High Protein"], ingredients: ["4 chicken breasts", "2 cups basmati rice", "Mixed vegetables", "Soy sauce", "Ginger & garlic"], steps: ["Cook rice according to package.", "Season and grill chicken.", "Sauté vegetables.", "Slice chicken and assemble bowls."], difficulty: "medium" },
  { id: "rec-4", title: "Greek Yogurt Parfait", description: "Layered parfait with fresh berries and honey drizzle.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop", prepTime: 5, cookTime: 0, servings: 1, calories: 280, protein: 15, carbs: 38, fat: 8, tags: ["Breakfast", "Quick", "Uses Inventory"], ingredients: ["1 cup Greek yogurt", "1/2 cup blueberries", "Granola", "Honey"], steps: ["Layer yogurt in a glass.", "Add berries and granola.", "Drizzle with honey."], difficulty: "easy" },
  { id: "rec-5", title: "Caprese Salad", description: "Fresh tomatoes, mozzarella, and basil with balsamic glaze.", image: "https://images.unsplash.com/photo-1592417817097-125247875447?w=400&h=300&fit=crop", prepTime: 10, cookTime: 0, servings: 2, calories: 220, protein: 12, carbs: 8, fat: 16, tags: ["Salad", "Vegetarian", "Quick"], ingredients: ["Cherry tomatoes", "Fresh mozzarella", "Fresh basil", "Balsamic glaze", "Olive oil"], steps: ["Slice tomatoes and mozzarella.", "Arrange on plate.", "Tear basil leaves.", "Drizzle oil and balsamic."], difficulty: "easy" },
  { id: "rec-6", title: "Spinach & Mushroom Omelette", description: "Fluffy omelette packed with wilted spinach and earthy mushrooms.", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop", prepTime: 5, cookTime: 8, servings: 1, calories: 320, protein: 22, carbs: 4, fat: 24, tags: ["Breakfast", "Uses Inventory"], ingredients: ["3 eggs", "1 cup spinach", "Mushrooms", "Butter", "Salt & pepper"], steps: ["Whisk eggs with salt.", "Sauté mushrooms.", "Add spinach until wilted.", "Pour eggs and fold."], difficulty: "easy" },
];

export const mockGroceryList = [
  { id: "groc-1", name: "Fresh Mozzarella", quantity: "8 oz", category: "Dairy", checked: false, fromMealPlan: true },
  { id: "groc-2", name: "Mushrooms", quantity: "8 oz", category: "Produce", checked: false, fromMealPlan: true },
  { id: "groc-3", name: "Honey", quantity: "1 jar", category: "Pantry", checked: true, fromMealPlan: true },
  { id: "groc-4", name: "Bananas", quantity: "1 bunch", category: "Produce", checked: false, fromLowStock: true },
  { id: "groc-5", name: "Almond Milk", quantity: "1 carton", category: "Dairy", checked: false, fromLowStock: true },
  { id: "groc-6", name: "Fresh Basil", quantity: "1 bunch", category: "Produce", checked: false, fromMealPlan: true },
  { id: "groc-7", name: "Granola", quantity: "1 bag", category: "Pantry", checked: false, fromMealPlan: true },
  { id: "groc-8", name: "Lemons", quantity: "3 pcs", category: "Produce", checked: true },
];

export const mockMealPlan = [
  { id: "mp-1", day: "Monday", mealType: "breakfast", recipeId: "rec-2" },
  { id: "mp-2", day: "Monday", mealType: "dinner", recipeId: "rec-1" },
  { id: "mp-3", day: "Tuesday", mealType: "breakfast", recipeId: "rec-4" },
  { id: "mp-4", day: "Tuesday", mealType: "lunch", recipeId: "rec-5" },
  { id: "mp-5", day: "Wednesday", mealType: "dinner", recipeId: "rec-3" },
  { id: "mp-6", day: "Thursday", mealType: "breakfast", recipeId: "rec-6" },
  { id: "mp-7", day: "Friday", mealType: "dinner", recipeId: "rec-1" },
];

export const mockDashboardStats = {
  totalItems: 12, expiringSoon: 4, lowStock: 2, wasteSaved: 12.4, moneySaved: 847, freshnessScore: 78,
};

export const mockAnalytics = {
  wasteReduction: [
    { month: "Mar", saved: 8.2, wasted: 3.1 }, { month: "Apr", saved: 9.5, wasted: 2.8 },
    { month: "May", saved: 10.1, wasted: 2.4 }, { month: "Jun", saved: 11.3, wasted: 2.0 },
    { month: "Jul", saved: 12.0, wasted: 1.8 }, { month: "Aug", saved: 12.4, wasted: 1.5 },
  ],
  spending: [
    { month: "Mar", amount: 420 }, { month: "Apr", amount: 385 }, { month: "May", amount: 360 },
    { month: "Jun", amount: 340 }, { month: "Jul", amount: 310 }, { month: "Aug", amount: 295 },
  ],
  categoryBreakdown: [
    { category: "Produce", value: 35 }, { category: "Protein", value: 28 },
    { category: "Dairy", value: 18 }, { category: "Pantry", value: 12 }, { category: "Bakery", value: 7 },
  ],
};

export const testimonials = [
  { id: 1, name: "Emily Rodriguez", role: "Home Chef", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop", quote: "FreshFlow cut our food waste by 40%. The expiry alerts alone saved us hundreds." },
  { id: 2, name: "James Park", role: "Busy Parent", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop", quote: "Meal planning used to take hours. Now I drag recipes onto the calendar and groceries auto-generate." },
  { id: 3, name: "Lisa Thompson", role: "Nutrition Coach", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop", quote: "The analytics dashboard is gorgeous. My clients love seeing their waste reduction progress." },
];

export const partnerLogos = ["Whole Foods", "Trader Joe's", "Instacart", "Amazon Fresh", "Kroger", "Safeway"];

export const features = [
  { icon: "📦", title: "Smart Inventory", desc: "Track every item with expiry countdowns and low-stock alerts that actually work.", color: "terracotta" },
  { icon: "📅", title: "Meal Planner", desc: "Drag recipes onto your weekly calendar. Groceries auto-generate.", color: "olive" },
  { icon: "🛒", title: "Grocery Lists", desc: "Auto-built from your meal plan and inventory gaps.", color: "amber" },
  { icon: "👨‍🍳", title: "Recipe Discovery", desc: "Find recipes based on what's in your fridge. Step-by-step cooking mode.", color: "terracotta" },
  { icon: "📊", title: "Waste Analytics", desc: "See your waste reduction progress and spending trends.", color: "olive" },
  { icon: "🔔", title: "Expiry Alerts", desc: "Color-coded countdown rings shift from green to amber to red.", color: "amber" },
];

export const plans = [
  { name: "Free", price: 0, desc: "Perfect for getting started", features: ["Up to 25 inventory items", "Basic meal planner", "Expiry alerts", "Mobile app access"], highlight: false },
  { name: "Pro", price: 9, desc: "For serious home cooks", features: ["Unlimited inventory", "Smart grocery lists", "Recipe discovery", "Waste analytics", "Family sharing (up to 4)", "Priority support"], highlight: true },
  { name: "Family", price: 15, desc: "Feed the whole household", features: ["Everything in Pro", "Up to 8 family members", "Shared meal plans", "Multi-location inventory", "API access"], highlight: false },
];
