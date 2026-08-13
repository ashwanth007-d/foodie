import { el, toast } from "../utils.js";
import { store } from "../store.js";

export function renderSettings(container) {
  const { user, theme } = store.getState();

  container.innerHTML = "";
  const stack = el("div", { className: "settings-stack" });

  stack.appendChild(el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Profile"),
    el("div", { className: "user-row", style: "margin-bottom:16px" },
      el("img", { src: user.avatar, alt: user.name }),
      el("div", {}, el("p", { style: "font-weight:500" }, user.name), el("small", { className: "text-muted" }, user.email))
    ),
    el("input", { className: "input", value: user.name, style: "margin-bottom:12px;height:44px" }),
    el("input", { className: "input", type: "email", value: user.email, style: "margin-bottom:12px;height:44px" }),
    el("button", { className: "btn btn-primary", onClick: () => toast("Saved", "Profile updated.") }, "Save Changes")
  ));

  stack.appendChild(el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Appearance"),
    el("div", { className: "setting-row" },
      el("div", {}, el("p", { style: "font-weight:500" }, "Dark Mode"), el("p", { className: "text-muted", style: "font-size:.875rem" }, "Switch between light and dark themes")),
      el("button", {
        className: `toggle ${theme === "dark" ? "on" : ""}`,
        onClick: () => { store.setTheme(theme === "dark" ? "light" : "dark"); renderSettings(container); },
        "aria-label": "Toggle dark mode",
      })
    ),
    el("div", { className: "theme-preview" },
      el("button", { className: `theme-option ${theme === "light" ? "active" : ""}`, onClick: () => { store.setTheme("light"); renderSettings(container); } },
        el("div", { className: "theme-swatch", style: "background:var(--cream)" }),
        el("p", { style: "font-size:.875rem" }, "Light")
      ),
      el("button", { className: `theme-option ${theme === "dark" ? "active" : ""}`, onClick: () => { store.setTheme("dark"); renderSettings(container); } },
        el("div", { className: "theme-swatch", style: "background:var(--charcoal)" }),
        el("p", { style: "font-size:.875rem" }, "Dark")
      )
    )
  ));

  const notifs = ["Expiry alerts", "Low stock reminders", "Weekly meal plan summary", "Grocery list updates"];
  stack.appendChild(el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Notifications"),
    ...notifs.map((label, i) => el("div", { className: "setting-row" },
      el("p", { style: "font-size:.875rem" }, label),
      el("button", { className: `toggle ${i !== 2 ? "on" : ""}`, "aria-label": label })
    ))
  ));

  stack.appendChild(el("div", { className: "card card-elevated" },
    el("h3", { className: "card-title" }, "Account"),
    el("button", { className: "btn btn-outline", style: "width:100%;margin-bottom:8px" }, "Change Password"),
    el("button", { className: "btn btn-outline", style: "width:100%;margin-bottom:8px" }, "Connect Google Account"),
    el("button", { className: "btn btn-ghost", style: "width:100%;color:var(--terracotta)" }, "Delete Account")
  ));

  container.appendChild(stack);
}
