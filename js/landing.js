import {
  features, testimonials, partnerLogos, plans, mockDashboardStats, mockInventory,
} from "./data/mock-data.js";
import { el, animateCount, initScrollReveal, mountExpiryRing, daysUntil, getFreshnessColor, toast } from "./utils.js";

function initNav() {
  const nav = document.getElementById("landing-nav");
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20), { passive: true });

  document.getElementById("menu-toggle")?.addEventListener("click", () => {
    document.getElementById("nav-mobile").classList.toggle("open");
  });
}

function initHero() {
  const floats = [
    { emoji: "🥑", x: "10%", y: "20%", delay: "0s" },
    { emoji: "🍅", x: "85%", y: "15%", delay: "0.5s" },
    { emoji: "🥬", x: "75%", y: "70%", delay: "1s" },
    { emoji: "🐟", x: "15%", y: "75%", delay: "1.5s" },
    { emoji: "🍋", x: "50%", y: "10%", delay: "0.8s" },
    { emoji: "🥚", x: "90%", y: "50%", delay: "1.2s" },
  ];
  const container = document.getElementById("hero-floats");
  floats.forEach((f) => {
    const d = el("div", { className: "hero-float", style: `left:${f.x};top:${f.y};animation-delay:${f.delay}` }, f.emoji);
    container.appendChild(d);
  });
}

function renderFeatures() {
  const grid = document.getElementById("features-grid");
  features.forEach((f, i) => {
    grid.appendChild(el("div", { className: `feature-card fade-up`, style: `transition-delay:${i * 0.08}s` },
      el("div", { className: `feature-icon ${f.color}` }, f.icon),
      el("h3", { className: "text-display", style: "font-size:1.25rem;margin-bottom:12px" }, f.title),
      el("p", { className: "text-muted" }, f.desc)
    ));
  });
}

function renderPreview() {
  const stats = mockDashboardStats;
  const expiring = mockInventory.filter((i) => daysUntil(i.expiryDate) <= 3).slice(0, 4);

  document.querySelectorAll("[data-count]").forEach((el) => {
    animateCount(el, parseFloat(el.dataset.count), {
      suffix: el.dataset.suffix || "",
      prefix: el.dataset.prefix || "",
      decimals: parseInt(el.dataset.decimals || "0"),
    });
  });

  const expiryList = document.getElementById("preview-expiry");
  expiring.forEach((item) => {
    const days = daysUntil(item.expiryDate);
    expiryList.appendChild(el("div", { className: "flex gap-3", style: "align-items:center;margin-bottom:12px" },
      mountExpiryRing(Math.max(days, 0), 7, 40),
      el("div", { style: "flex:1" },
        el("p", { style: "font-size:.875rem;font-weight:500" }, item.name),
        el("div", { style: "height:4px;background:rgba(255,255,255,.1);border-radius:2px;margin-top:4px;overflow:hidden" },
          el("div", { style: `height:100%;width:${Math.max(days,0)/7*100}%;background:${getFreshnessColor(days)};border-radius:2px` })
        )
      ),
      el("span", { style: `font-size:.75rem;color:${getFreshnessColor(days)}` }, days <= 0 ? "Expired" : days + "d left")
    ));
  });

  const ringWrap = document.getElementById("preview-ring");
  ringWrap.appendChild(mountExpiryRing(stats.freshnessScore / 5, 20, 100));
}

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  testimonials.forEach((t, i) => {
    grid.appendChild(el("div", { className: "testimonial-card fade-up", style: `transition-delay:${i * 0.1}s` },
      el("div", { className: "stars" }, "★★★★★"),
      el("p", { style: "line-height:1.7" }, `"${t.quote}"`),
      el("div", { className: "testimonial-author" },
        el("img", { src: t.avatar, alt: t.name }),
        el("div", {}, el("p", { style: "font-weight:500;font-size:.875rem" }, t.name), el("p", { className: "text-muted", style: "font-size:.75rem" }, t.role))
      )
    ));
  });

  const marquee = document.getElementById("marquee");
  const doubled = [...partnerLogos, ...partnerLogos];
  doubled.forEach((logo) => marquee.appendChild(el("span", {}, logo)));
}

function renderPricing() {
  const grid = document.getElementById("pricing-grid");
  plans.forEach((plan, i) => {
    grid.appendChild(el("div", { className: `pricing-card fade-up ${plan.highlight ? "highlight" : ""}`, style: `transition-delay:${i * 0.08}s` },
      el("h3", { className: "text-display", style: "font-size:1.25rem" }, plan.name),
      el("p", { style: `font-size:.875rem;${plan.highlight ? "opacity:.6" : ""}`, className: plan.highlight ? "" : "text-muted" }, plan.desc),
      el("div", { className: "pricing-price" }, el("span", {}, "$" + plan.price), el("span", { style: "font-size:.875rem;font-weight:400" }, "/month")),
      el("ul", { className: "pricing-features" }, ...plan.features.map((f) => el("li", {}, f))),
      el("a", { href: "app.html", className: `btn ${plan.highlight ? "btn-primary" : "btn-outline"}`, style: "width:100%" }, plan.name === "Free" ? "Start Free" : "Start Trial")
    ));
  });
}

function initMagneticButtons() {
  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.12;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
}

function initNewsletter() {
  document.getElementById("newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    toast("Subscribed!", "Welcome to the FreshFlow newsletter.");
    e.target.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initHero();
  renderFeatures();
  renderPreview();
  renderTestimonials();
  renderPricing();
  initScrollReveal();
  initMagneticButtons();
  initNewsletter();
});
