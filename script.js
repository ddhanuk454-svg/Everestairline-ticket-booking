const AIRPORTS = {
  Ahmedabad: ["AMD", "Sardar Vallabhbhai Patel International", "India"],
  Amritsar: ["ATQ", "Sri Guru Ram Dass Jee International", "India"],
  Bengaluru: ["BLR", "Kempegowda International", "India"],
  Bangkok: ["BKK", "Suvarnabhumi Airport", "Thailand"],
  Cairo: ["CAI", "Cairo International Airport", "Egypt"],
  "Cape Town": ["CPT", "Cape Town International Airport", "South Africa"],
  Chennai: ["MAA", "Chennai International Airport", "India"],
  Delhi: ["DEL", "Indira Gandhi International", "India"],
  Doha: ["DOH", "Hamad International Airport", "Qatar"],
  Dubai: ["DXB", "Dubai International Airport", "United Arab Emirates"],
  Hyderabad: ["HYD", "Rajiv Gandhi International", "India"],
  Istanbul: ["IST", "Istanbul Airport", "Turkey"],
  Jaipur: ["JAI", "Jaipur International Airport", "India"],
  Johannesburg: ["JNB", "O. R. Tambo International Airport", "South Africa"],
  Kathmandu: ["KTM", "Tribhuvan International Airport", "Nepal"],
  Kochi: ["COK", "Cochin International Airport", "India"],
  Kolkata: ["CCU", "Netaji Subhas Chandra Bose International", "India"],
  London: ["LHR", "Heathrow Airport", "United Kingdom"],
  Mumbai: ["BOM", "Chhatrapati Shivaji Maharaj International", "India"],
  Muscat: ["MCT", "Muscat International Airport", "Oman"],
  Nairobi: ["NBO", "Jomo Kenyatta International Airport", "Kenya"],
  "New York": ["JFK", "John F. Kennedy International Airport", "United States"],
  Paris: ["CDG", "Charles de Gaulle Airport", "France"],
  Rajkot: ["HSR", "Rajkot International Airport", "India"],
  Rome: ["FCO", "Leonardo da Vinci–Fiumicino Airport", "Italy"],
  Singapore: ["SIN", "Singapore Changi Airport", "Singapore"],
  Sydney: ["SYD", "Sydney Kingsford Smith Airport", "Australia"],
  Tokyo: ["HND", "Haneda Airport", "Japan"],
  Toronto: ["YYZ", "Toronto Pearson International Airport", "Canada"],
  "Los Angeles": ["LAX", "Los Angeles International Airport", "United States"],
};

const DESTINATIONS = [
  { city: "Dubai", country: "UNITED ARAB EMIRATES", airport: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85" },
  { city: "London", country: "UNITED KINGDOM", airport: "London", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85" },
  { city: "Kathmandu", country: "NEPAL", airport: "Kathmandu", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=85" },
  { city: "New York", country: "UNITED STATES", airport: "New York", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85" },
  { city: "Cape Town", country: "SOUTH AFRICA", airport: "Cape Town", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85" },
  { city: "Tokyo", country: "JAPAN", airport: "Tokyo", image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1000&q=85" },
  { city: "Paris", country: "FRANCE", airport: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85" },
  { city: "Sydney", country: "AUSTRALIA", airport: "Sydney", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=85" },
  { city: "Singapore", country: "SINGAPORE", airport: "Singapore", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85" },
];

const FEATURED_AIRLINES = [
  { name: "Emirates", mark: "E", style: "emirates", logo: "emirates", color: "d71920" },
  { name: "Qatar Airways", mark: "QA", style: "qatar", logo: "qatarairways", color: "5c0f42" },
  { name: "Singapore Airlines", mark: "SQ", style: "singapore", logo: "singaporeairlines", color: "173b70" },
  { name: "Turkish Airlines", mark: "TK", style: "turkish", logo: "turkishairlines", color: "c8102e" },
  { name: "ANA", mark: "ANA", style: "ana", logo: "ana", color: "13448a" },
  { name: "Cathay Pacific", mark: "CX", style: "cathay" },
  { name: "Lufthansa", mark: "LH", style: "lufthansa", logo: "lufthansa", color: "05164d" },
  { name: "Air France", mark: "AF", style: "airfrance", logo: "airfrance", color: "002157" },
  { name: "British Airways", mark: "BA", style: "british", logo: "britishairways", color: "1b3f94" },
  { name: "Qantas", mark: "Q", style: "qantas", logo: "qantas", color: "e40000" },
];

const AIRLINE_DETAILS = {
  "Emirates": { code: "EK", hub: "Dubai, United Arab Emirates", fleet: "Airbus A380 · Boeing 777", type: "International full-service airline", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85" },
  "Qatar Airways": { code: "QR", hub: "Doha, Qatar", fleet: "Airbus A350 · Boeing 787", type: "International full-service airline", image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=85" },
  "Singapore Airlines": { code: "SQ", hub: "Singapore", fleet: "Airbus A350 · Boeing 777", type: "International full-service airline", image: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=85" },
  "Turkish Airlines": { code: "TK", hub: "Istanbul, Turkiye", fleet: "Airbus A350 · Boeing 787", type: "International full-service airline", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85" },
  "ANA": { code: "NH", hub: "Tokyo, Japan", fleet: "Boeing 787 · Airbus A380", type: "International full-service airline", image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=85" },
  "Cathay Pacific": { code: "CX", hub: "Hong Kong", fleet: "Airbus A350 · Boeing 777", type: "International full-service airline", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=85" },
  "Lufthansa": { code: "LH", hub: "Frankfurt, Germany", fleet: "Airbus A350 · Boeing 747", type: "International full-service airline", image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=1200&q=85" },
  "Air France": { code: "AF", hub: "Paris, France", fleet: "Airbus A350 · Boeing 777", type: "International full-service airline", image: "https://images.unsplash.com/photo-1517639493569-5666a7b2f494?auto=format&fit=crop&w=1200&q=85" },
  "British Airways": { code: "BA", hub: "London, United Kingdom", fleet: "Airbus A380 · Boeing 787", type: "International full-service airline", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85" },
  "Qantas": { code: "QF", hub: "Sydney, Australia", fleet: "Airbus A380 · Boeing 787", type: "International full-service airline", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=85" },
};

const DEMO_SCHEDULES = {
  EV218: { depart: "06:20", arrive: "08:45", from: "Mumbai", to: "Dubai" },
  EV406: { depart: "11:35", arrive: "14:15", from: "Mumbai", to: "Dubai" },
  EV732: { depart: "18:10", arrive: "21:05", from: "Mumbai", to: "Dubai" },
};

const HERO_SLIDES = [
  { country: "NEPAL", place: "Himalayan peaks", alt: "Snow-covered Himalayan peaks in Nepal", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=88" },
  { country: "UNITED ARAB EMIRATES", place: "Dubai", alt: "Dubai skyline at golden hour", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2200&q=88" },
  { country: "UNITED KINGDOM", place: "London", alt: "London city skyline beside the River Thames", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2200&q=88" },
  { country: "UNITED STATES", place: "New York", alt: "New York City skyline", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=2200&q=88" },
  { country: "SOUTH AFRICA", place: "Cape Town", alt: "Cape Town and Table Mountain", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=2200&q=88" },
  { country: "JAPAN", place: "Tokyo", alt: "Tokyo city at night", image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=2200&q=88" },
  { country: "SINGAPORE", place: "Singapore", alt: "Singapore skyline at Marina Bay", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=2200&q=88" },
];

const KEYS = {
  search: "everestairline-search",
  flight: "everestairline-selected-flight",
  passenger: "everestairline-passenger",
  seat: "everestairline-selected-seat",
  bookings: "everestairline-bookings",
  current: "everestairline-current-booking",
  manage: "everestairline-manage-reference",
  adminData: "everestairline-admin-data",
  airline: "everestairline-selected-airline",
};
const ADMIN_DEMO_SESSION = "everestairline-admin-demo-session";

const page = document.querySelector("#app").dataset.page;
const toast = document.querySelector("#toast");
let toastTimer;
let activeAdminModule = "dashboard";

const ADMIN_MODULES = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "flights", label: "Flights", icon: "✈", fields: [["number", "Flight number"], ["route", "Route"], ["aircraft", "Aircraft"], ["depart", "Departure"], ["status", "Status"]] },
  { id: "airports", label: "Airports", icon: "⌖", fields: [["code", "IATA code"], ["city", "City"], ["country", "Country"], ["name", "Airport name"]] },
  { id: "destinations", label: "Destinations", icon: "◎", fields: [["city", "City"], ["country", "Country"], ["code", "Airport code"], ["status", "Status"]] },
  { id: "aircraft", label: "Aircraft", icon: "▱", fields: [["model", "Aircraft model"], ["registration", "Registration"], ["capacity", "Seat capacity"], ["status", "Status"]] },
  { id: "seats", label: "Seats", icon: "▤", fields: [["flight", "Flight"], ["seat", "Seat"], ["cabin", "Cabin"], ["status", "Status"]] },
  { id: "bookings", label: "Bookings", icon: "▣", fields: [["reference", "Booking reference"], ["customer", "Customer"], ["route", "Route"], ["amount", "Amount"], ["status", "Status"]] },
  { id: "customers", label: "Customers", icon: "♙", fields: [["name", "Customer name"], ["email", "Email"], ["trips", "Trips"], ["status", "Status"]] },
  { id: "payments", label: "Payments", icon: "₹", fields: [["reference", "Payment reference"], ["customer", "Customer"], ["method", "Method"], ["amount", "Amount"], ["status", "Status"]] },
  { id: "baggage", label: "Baggage", icon: "▣", fields: [["reference", "Booking reference"], ["customer", "Customer"], ["tag", "Baggage tag"], ["weight", "Weight"], ["status", "Status"]] },
  { id: "offers", label: "Offers", icon: "％", fields: [["code", "Offer code"], ["title", "Offer"], ["discount", "Discount"], ["expiry", "Expiry"], ["status", "Status"]] },
  { id: "reports", label: "Reports", icon: "▥" },
];

const ADMIN_SAMPLE_DATA = {
  flights: [
    { number: "EV 218", route: "BOM → DXB", aircraft: "Airbus A320neo", depart: "06:20", status: "Scheduled" },
    { number: "EV 406", route: "BOM → LHR", aircraft: "Boeing 737 MAX 8", depart: "11:35", status: "Scheduled" },
    { number: "EV 732", route: "DEL → KTM", aircraft: "Airbus A321neo", depart: "18:10", status: "Delayed" },
  ],
  airports: [
    { code: "BOM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Maharaj International" },
    { code: "DXB", city: "Dubai", country: "United Arab Emirates", name: "Dubai International Airport" },
    { code: "JFK", city: "New York", country: "United States", name: "John F. Kennedy International Airport" },
  ],
  destinations: [
    { city: "Dubai", country: "United Arab Emirates", code: "DXB", status: "Active" },
    { city: "Cape Town", country: "South Africa", code: "CPT", status: "Active" },
    { city: "Tokyo", country: "Japan", code: "HND", status: "Active" },
  ],
  aircraft: [
    { model: "Airbus A320neo", registration: "EV-A320", capacity: "180", status: "In service" },
    { model: "Boeing 737 MAX 8", registration: "EV-B738", capacity: "189", status: "In service" },
    { model: "Airbus A321neo", registration: "EV-A321", capacity: "220", status: "Maintenance" },
  ],
  seats: [
    { flight: "EV 218", seat: "2A", cabin: "Business", status: "Available" },
    { flight: "EV 218", seat: "12C", cabin: "Economy", status: "Booked" },
    { flight: "EV 406", seat: "4D", cabin: "Business", status: "Available" },
  ],
  bookings: [
    { reference: "EV4821AB", customer: "Asha Sharma", route: "BOM → DXB", amount: "₹13,000", status: "Confirmed" },
    { reference: "EV9035CD", customer: "Raj Patel", route: "AMD → LHR", amount: "₹42,500", status: "Confirmed" },
    { reference: "EV7612EF", customer: "Mina Shah", route: "BOM → CPT", amount: "₹38,200", status: "Pending" },
  ],
  customers: [
    { name: "Asha Sharma", email: "asha@example.com", trips: "4", status: "Active" },
    { name: "Raj Patel", email: "raj@example.com", trips: "2", status: "Active" },
    { name: "Mina Shah", email: "mina@example.com", trips: "1", status: "Active" },
  ],
  payments: [
    { reference: "PAY-10821", customer: "Asha Sharma", method: "UPI", amount: "₹13,000", status: "Paid" },
    { reference: "PAY-10822", customer: "Raj Patel", method: "Card", amount: "₹42,500", status: "Paid" },
    { reference: "PAY-10823", customer: "Mina Shah", method: "UPI", amount: "₹38,200", status: "Pending" },
  ],
  baggage: [
    { reference: "EV4821AB", customer: "Asha Sharma", tag: "BG-104821", weight: "15 kg", status: "Checked in" },
    { reference: "EV9035CD", customer: "Raj Patel", tag: "BG-109035", weight: "20 kg", status: "Booked" },
  ],
  offers: [
    { code: "EVEREST10", title: "First trip savings", discount: "10%", expiry: "2026-12-31", status: "Active" },
    { code: "HORIZON15", title: "Explore more", discount: "15%", expiry: "2026-11-30", status: "Active" },
  ],
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

async function api(action, data = {}) {
  const method = Object.keys(data).length ? "POST" : "GET";
  const response = await fetch(method === "POST" ? "api.php" : `api.php?action=${encodeURIComponent(action)}`, {
    method,
    headers: method === "POST"
      ? { "Content-Type": "application/json", "Accept": "application/json" }
      : { "Accept": "application/json" },
    body: method === "POST" ? JSON.stringify({ action, ...data }) : undefined,
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.message || "Request failed.");
  return payload;
}

function readStore(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    showToast("Saved trip information could not be read in this browser.");
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("Your browser could not save this demo information.");
    return false;
  }
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3300);
}

function getAdminData() {
  const stored = readStore(KEYS.adminData, null);
  if (stored && typeof stored === "object" && !Array.isArray(stored)) {
    ADMIN_MODULES.filter((module) => module.fields).forEach((module) => {
      if (!Array.isArray(stored[module.id])) stored[module.id] = [];
      stored[module.id].forEach((row, index) => {
        if (!row._id) row._id = `admin-${module.id}-${index}`;
      });
    });
    return stored;
  }
  const initial = JSON.parse(JSON.stringify(ADMIN_SAMPLE_DATA));
  ADMIN_MODULES.filter((module) => module.fields).forEach((module) => {
    initial[module.id] = (initial[module.id] || []).map((row, index) => ({ ...row, _id: `admin-${module.id}-${index}` }));
  });
  writeStore(KEYS.adminData, initial);
  return initial;
}

function renderAdmin() {
  if (sessionStorage.getItem(ADMIN_DEMO_SESSION) !== "active") {
    window.location.replace("admin-login.php");
    return;
  }
  const module = ADMIN_MODULES.find((item) => item.id === activeAdminModule) || ADMIN_MODULES[0];
  const data = getAdminData();
  document.querySelector("#app").innerHTML = `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <a class="admin-brand" href="index.php"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M4 29 16.1 10l5.4 8.2L26 12l10 17H4Z" fill="currentColor"/><path d="m12.1 29 5-7.5 4.4 7.5h-9.4Z" fill="#fff" opacity=".7"/></svg></span><span>Everest<span>Airline</span></span></a>
        <div class="admin-sidebar-label">WORKSPACE</div>
        <nav class="admin-nav" aria-label="Admin dashboard">${ADMIN_MODULES.map((item) => `<button class="admin-nav-link${item.id === module.id ? " active" : ""}" data-admin-module="${item.id}" type="button"><span class="admin-nav-icon" aria-hidden="true">${item.icon}</span>${item.label}${item.id === "bookings" ? `<span class="admin-nav-count">${data.bookings?.length || 0}</span>` : ""}</button>`).join("")}</nav>
        <div class="admin-sidebar-footer"><a class="admin-back-link" href="index.php"><span aria-hidden="true">←</span> Back to website</a><button class="admin-signout" id="admin-signout" type="button"><span aria-hidden="true">↪</span> Sign out</button></div>
      </aside>
      <section class="admin-main">
        <header class="admin-topbar"><button class="admin-menu-toggle" type="button" aria-label="Toggle admin menu">☰</button><div class="admin-breadcrumb">Admin <span>/</span> ${module.label}</div><div class="admin-topbar-actions"><div class="admin-user"><span class="admin-user-avatar">EA</span><span>Administrator<small>Demo workspace</small></span></div><button class="admin-topbar-signout" id="admin-topbar-signout" type="button">Sign out</button></div></header>
        <div class="admin-content">
          <div class="admin-demo-notice"><span>DEMO WORKSPACE</span> Sample information is stored only in this browser. This dashboard has no sign-in or live airline-system connection.</div>
          ${module.id === "dashboard" ? renderAdminOverview(data) : module.id === "reports" ? renderAdminReports(data) : renderAdminTable(module, data[module.id] || [])}
        </div>
      </section>
    </div>`;
  bindAdminEvents();
}

function renderAdminOverview(data) {
  const metrics = [
    ["Total flights", data.flights?.length || 0, "Across the sample schedule", "✈"],
    ["Bookings", data.bookings?.length || 0, "Demo reservations", "▣"],
    ["Customers", data.customers?.length || 0, "Sample customer profiles", "♙"],
    ["Payments received", data.payments?.filter((payment) => payment.status === "Paid").length || 0, "Marked paid in demo data", "₹"],
  ];
  const recent = (data.bookings || []).slice(0, 4);
  return `<div class="admin-page-heading"><div><div class="detail-kicker">AIRLINE OPERATIONS</div><h1>Dashboard overview</h1><p>Welcome back. Here’s a quick look at your demo workspace.</p></div><button class="admin-export-button" data-export="bookings" type="button">Export bookings ↓</button></div>
    <div class="admin-metric-grid">${metrics.map(([label, value, note, icon]) => `<article class="admin-metric-card"><span class="admin-metric-icon">${icon}</span><span class="admin-metric-label">${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("")}</div>
    <section class="admin-panel"><div class="admin-panel-heading"><div><h2>Recent bookings</h2><p>Latest sample reservations in this browser.</p></div><button class="admin-text-button" data-admin-module="bookings" type="button">View all →</button></div>${renderAdminTableMarkup(ADMIN_MODULES.find((item) => item.id === "bookings"), recent, false)}</section>
    <section class="admin-shortcuts"><h2>Quick access</h2><div>${ADMIN_MODULES.filter((item) => ["flights", "airports", "destinations", "aircraft"].includes(item.id)).map((item) => `<button class="admin-shortcut" data-admin-module="${item.id}" type="button"><span>${item.icon}</span>${item.label} <b>→</b></button>`).join("")}</div></section>`;
}

function renderAdminTable(module, rows) {
  return `<div class="admin-page-heading"><div><div class="detail-kicker">MANAGE OPERATIONS</div><h1>${escapeHtml(module.label)}</h1><p>Review and update sample ${escapeHtml(module.label.toLowerCase())} records.</p></div><div class="admin-heading-actions"><button class="admin-export-button" data-export="${module.id}" type="button">Export CSV ↓</button><button class="primary-button admin-add-button" id="admin-add" type="button">＋ Add ${escapeHtml(adminRecordLabel(module.id))}</button></div></div>
    <section class="admin-panel"><div class="admin-table-toolbar"><div><h2>${escapeHtml(module.label)} list</h2><span>${rows.length} records</span></div><label class="admin-table-search"><span aria-hidden="true">⌕</span><input id="admin-search" type="search" placeholder="Search ${escapeHtml(module.label.toLowerCase())}..." aria-label="Search ${escapeHtml(module.label.toLowerCase())}" /></label></div>${renderAdminTableMarkup(module, rows, true)}<div id="admin-form-slot"></div></section>`;
}

function adminRecordLabel(moduleId) {
  const labels = { aircraft: "aircraft", baggage: "baggage item" };
  if (labels[moduleId]) return labels[moduleId];
  const module = ADMIN_MODULES.find((item) => item.id === moduleId);
  return module?.label.slice(0, -1).toLowerCase() || "record";
}

function renderAdminTableMarkup(module, rows, withActions) {
  if (!module?.fields) return "";
  const headings = module.fields.map(([, label]) => `<th scope="col">${escapeHtml(label)}</th>`).join("");
  const rowMarkup = rows.length ? rows.map((row) => `<tr>${module.fields.map(([key]) => {
    const value = escapeHtml(row[key] ?? "—");
    const badge = key === "status" ? `<span class="admin-status-badge">${value}</span>` : value;
    return `<td>${badge}</td>`;
  }).join("")}${withActions ? `<td><button class="admin-delete-button" type="button" data-delete-id="${escapeHtml(row._id)}" aria-label="Remove record">×</button></td>` : ""}</tr>`).join("")
    : `<tr><td class="admin-empty-row" colspan="${module.fields.length + (withActions ? 1 : 0)}">No records found.</td></tr>`;
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr>${headings}${withActions ? "<th scope=\"col\">Action</th>" : ""}</tr></thead><tbody>${rowMarkup}</tbody></table></div>`;
}

function renderAdminReports(data) {
  const summaries = ADMIN_MODULES.filter((module) => module.fields).map((module) => ({
    title: module.label,
    rows: data[module.id] || [],
    count: (data[module.id] || []).length,
    module,
  }));
  return `<div class="admin-page-heading"><div><div class="detail-kicker">WORKSPACE INSIGHTS</div><h1>Reports</h1><p>Summary counts from the sample data currently stored in this browser.</p></div><button class="admin-export-button" data-export="all" type="button">Export all data ↓</button></div>
    <div class="admin-report-grid">${summaries.map((item) => `<article class="admin-report-card"><span>${escapeHtml(item.title)}</span><strong>${item.count}</strong><button type="button" data-export="${item.module.id}">Download CSV →</button></article>`).join("")}</div>
    <section class="admin-panel"><div class="admin-panel-heading"><div><h2>Report notes</h2><p>This prototype has no connection to live transactions or operational services.</p></div></div><p class="admin-report-note">Exports contain the local demo records only. Do not use these values as real operational or financial reports.</p></section>`;
}

function bindAdminEvents() {
  document.querySelectorAll("[data-admin-module]").forEach((button) => button.addEventListener("click", () => {
    activeAdminModule = button.dataset.adminModule;
    renderAdmin();
  }));
  const menuToggle = document.querySelector(".admin-menu-toggle");
  menuToggle.addEventListener("click", () => document.querySelector(".admin-sidebar").classList.toggle("open"));
  document.querySelector("#admin-signout").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_DEMO_SESSION);
    window.location.href = "admin-login.php";
  });
  document.querySelector("#admin-topbar-signout").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_DEMO_SESSION);
    window.location.href = "admin-login.php";
  });
  document.querySelectorAll("[data-export]").forEach((button) => button.addEventListener("click", () => exportAdminCsv(button.dataset.export)));

  const search = document.querySelector("#admin-search");
  if (search) {
    search.addEventListener("input", () => {
      const module = ADMIN_MODULES.find((item) => item.id === activeAdminModule);
      const query = search.value.trim().toLowerCase();
      const rows = getAdminData()[module.id] || [];
      const filtered = rows.filter((row) => module.fields.some(([key]) => String(row[key] ?? "").toLowerCase().includes(query)));
      document.querySelector(".admin-table-wrap").outerHTML = renderAdminTableMarkup(module, filtered, true);
      document.querySelector(".admin-table-toolbar > div > span").textContent = `${filtered.length} records`;
      bindDeleteButtons();
    });
  }
  const addButton = document.querySelector("#admin-add");
  if (addButton) addButton.addEventListener("click", toggleAdminForm);
  bindDeleteButtons();
}

function bindDeleteButtons() {
  document.querySelectorAll("[data-delete-id]").forEach((button) => button.addEventListener("click", () => {
    const data = getAdminData();
    const rows = data[activeAdminModule] || [];
    data[activeAdminModule] = rows.filter((row) => row._id !== button.dataset.deleteId);
    if (writeStore(KEYS.adminData, data)) renderAdmin();
  }));
}

function toggleAdminForm() {
  const slot = document.querySelector("#admin-form-slot");
  if (slot.innerHTML) {
    slot.innerHTML = "";
    return;
  }
  const module = ADMIN_MODULES.find((item) => item.id === activeAdminModule);
  slot.innerHTML = `<form class="admin-record-form" id="admin-record-form"><div class="admin-panel-heading"><div><h2>Add ${escapeHtml(adminRecordLabel(module.id))}</h2><p>This record will be saved in the current browser.</p></div><button class="admin-delete-button" type="button" id="close-admin-form" aria-label="Close form">×</button></div><div class="admin-record-fields">${module.fields.map(([key, label]) => `<label>${escapeHtml(label)}<input name="${escapeHtml(key)}" placeholder="${escapeHtml(label)}" required /></label>`).join("")}</div><button class="primary-button" type="submit">Save record</button></form>`;
  document.querySelector("#close-admin-form").addEventListener("click", () => { slot.innerHTML = ""; });
  document.querySelector("#admin-record-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const record = Object.fromEntries(formData.entries());
    record._id = `admin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const data = getAdminData();
    data[activeAdminModule] = [...(data[activeAdminModule] || []), record];
    if (writeStore(KEYS.adminData, data)) renderAdmin();
  });
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function downloadCsv(filename, headers, rows) {
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`${filename} downloaded.`);
}

function exportAdminCsv(moduleId) {
  const data = getAdminData();
  if (moduleId === "all") {
    const modules = ADMIN_MODULES.filter((item) => item.fields);
    const fields = [...new Set(modules.flatMap((item) => item.fields.map(([key]) => key)))];
    const rows = modules.flatMap((item) => (data[item.id] || []).map((record) => [
      item.label, ...fields.map((key) => record[key] ?? ""),
    ]));
    downloadCsv("everestairline-admin-data.csv", ["Module", ...fields], rows);
    return;
  }
  const module = ADMIN_MODULES.find((item) => item.id === moduleId);
  if (!module?.fields) {
    showToast("There are no table records to export for this section.");
    return;
  }
  const rows = data[moduleId] || [];
  downloadCsv(`everestairline-${moduleId}.csv`, module.fields.map(([, label]) => label), rows.map((record) => module.fields.map(([key]) => record[key] ?? "")));
}

function dateValue(offset = 14) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDate(date) {
  if (!date) return "Date to be confirmed";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" });
}

function formatSeats(seats) {
  return Array.isArray(seats) ? seats.join(", ") : (seats || "Not selected");
}

function airportCode(city) {
  return AIRPORTS[city]?.[0] || city.trim().slice(0, 3).toUpperCase();
}

function getHeader() {
  const links = [
    ["Home", "index.php", "home"], ["Flights", "flights.php", "flights"],
    ["Destinations", "destinations.php", "destinations"], ["Manage booking", "manage-booking.php", "manage-booking"],
    ["Check-in", "check-in.php", "check-in"], ["Flight status", "flight-status.php", "flight-status"],
  ];
  document.querySelector("#site-header").innerHTML = `
    <header class="site-header">
      <a class="brand" href="index.php" aria-label="EverestAirline home">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M4 29 16.1 10l5.4 8.2L26 12l10 17H4Z" fill="currentColor"/><path d="m12.1 29 5-7.5 4.4 7.5h-9.4Z" fill="#fff" opacity=".7"/></svg></span>
        <span>Everest<span class="brand-light">Airline</span></span>
      </a>
      <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>
      <nav class="main-nav" aria-label="Main navigation">${links.map(([label, href, id]) => `<a class="nav-link${page === id ? " active" : ""}" href="${href}">${label}</a>`).join("")}</nav>
      <a class="login-link${page === "login" || page === "register" ? " active" : ""}" href="login.php"><span class="user-icon" aria-hidden="true">↗</span> Log in</a>
    </header>`;
  const toggle = document.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = document.querySelector(".main-nav").classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function getFooter() {
  document.querySelector("#site-footer").innerHTML = `
    <footer class="site-footer">
      <a class="brand footer-brand" href="index.php"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M4 29 16.1 10l5.4 8.2L26 12l10 17H4Z" fill="currentColor"/><path d="m12.1 29 5-7.5 4.4 7.5h-9.4Z" fill="#fff" opacity=".7"/></svg></span><span>Everest<span class="brand-light">Airline</span></span></a>
      <p>Take the scenic route.</p><div class="footer-links"><a href="about.php">About us</a><a href="contact.php">Contact</a><a href="manage-booking.php">Help &amp; support</a><a href="admin-login.php">Admin login</a><span>© 2025 EverestAirline</span></div>
    </footer>`;
}

function pageHeading(kicker, title, description = "") {
  return `<div class="page-heading"><div class="eyebrow dark-eyebrow">${escapeHtml(kicker)}</div><h1>${escapeHtml(title)}</h1>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div>`;
}

function searchFormMarkup(compact = false) {
  const saved = readStore(KEYS.search, {});
  const oneWay = saved.trip === "oneway";
  return `<form class="route-search${compact ? " compact-search" : ""}" id="route-search">
    <label>FROM<input name="from" list="airports" value="${escapeHtml(saved.from || "Mumbai")}" required /><small class="airport-help">${escapeHtml(AIRPORTS[saved.from || "Mumbai"]?.[1] || "Airport name")}</small></label>
    <button type="button" class="swap-route" aria-label="Swap route">⇄</button>
    <label>TO<input name="to" list="airports" value="${escapeHtml(saved.to || "Dubai")}" required /><small class="airport-help">${escapeHtml(AIRPORTS[saved.to || "Dubai"]?.[1] || "Airport name")}</small></label>
    <label>DEPARTURE<input name="departure" type="date" min="${dateValue(0)}" value="${escapeHtml(saved.departure || dateValue())}" required /></label>
    <label>RETURN<input name="return" type="date" min="${dateValue(0)}" value="${escapeHtml(saved.return || dateValue(21))}"${oneWay ? " disabled" : ""} /></label>
    <label>TRAVELLERS<select name="passengers">${[1, 2, 3, 4, 5, 6].map((count) => `<option value="${count}"${Number(saved.passengers || 1) === count ? " selected" : ""}>${count} traveller${count > 1 ? "s" : ""}</option>`).join("")}</select></label>
    <label>CABIN<select name="cabin"><option${saved.cabin !== "Business" ? " selected" : ""}>Economy</option><option${saved.cabin === "Business" ? " selected" : ""}>Business</option></select></label>
    <button class="primary-button search-submit" type="submit">Search flights <span>→</span></button>
    <datalist id="airports">${Object.keys(AIRPORTS).map((city) => `<option value="${city}"></option>`).join("")}</datalist>
  </form>`;
}

function renderHome() {
  document.querySelector("#app").innerHTML = `
    <section class="hero home-hero">
      <div class="hero-image" aria-hidden="true"><div class="hero-slides">${HERO_SLIDES.map((slide, index) => `<div class="hero-slide${index === 0 ? " active" : ""}" role="img" aria-label="${escapeHtml(slide.alt)}" aria-hidden="${index !== 0}" style="background-image:url('${slide.image}')"></div>`).join("")}</div></div><div class="hero-content">
        <div class="eyebrow"><span class="eyebrow-line"></span> THE WORLD, A LITTLE CLOSER</div>
        <h1>Fly anywhere,<br /><span>find your horizon.</span></h1>
        <p>From the peaks of the Himalayas to the places you’ve always dreamed of. Your journey starts here.</p>
        <a class="text-link hero-link" href="destinations.php">Explore destinations <span>↗</span></a>
      </div>
      <div class="hero-carousel-controls"><span class="hero-country" id="hero-country" aria-live="polite">${HERO_SLIDES[0].place} · ${HERO_SLIDES[0].country}</span><div class="hero-carousel-buttons"><button class="hero-arrow" type="button" data-slide-direction="-1" aria-label="Previous destination photo">←</button><div class="hero-carousel-dots" role="group" aria-label="Choose a destination photo">${HERO_SLIDES.map((slide, index) => `<button class="hero-dot${index === 0 ? " active" : ""}" type="button" data-slide-index="${index}" aria-label="Show ${escapeHtml(slide.place)} photo"${index === 0 ? ' aria-current="true"' : ""}></button>`).join("")}</div><button class="hero-arrow" type="button" data-slide-direction="1" aria-label="Next destination photo">→</button></div></div>
    </section>
    <section class="home-search content-width"><div class="booking-card"><div class="booking-topline"><div class="trip-tabs"><button class="trip-tab${readStore(KEYS.search, {}).trip === "oneway" ? "" : " selected"}" data-trip="round" type="button">Round trip</button><button class="trip-tab${readStore(KEYS.search, {}).trip === "oneway" ? " selected" : ""}" data-trip="oneway" type="button">One way</button></div><span class="booking-caption"><span class="sparkle">✳</span> Your journey, thoughtfully planned</span></div>${searchFormMarkup()}</div></section>
    <section class="trust-strip"><div class="trust-item"><span class="trust-icon">✳</span><div><strong>Thoughtful journeys</strong><span>Little details make a big difference</span></div></div><div class="trust-item"><span class="trust-icon">◉</span><div><strong>Here when you need us</strong><span>Support for every step of your trip</span></div></div><div class="trust-item"><span class="trust-icon">⌁</span><div><strong>More ways to explore</strong><span>Connecting you to 60+ destinations</span></div></div></section>
    <section class="content-section destinations-preview"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">A WORLD OF POSSIBILITIES</div><h2>Where to next?</h2></div><a href="destinations.php" class="text-link">Discover all destinations <span>↗</span></a></div>${destinationCards()}</section>
    <section class="home-quick-links"><a href="manage-booking.php"><strong>Manage your booking</strong><span>Make your trip yours →</span></a><a href="check-in.php"><strong>Online check-in</strong><span>Ready when you are →</span></a><a href="flight-status.php"><strong>Flight status</strong><span>Up to the minute →</span></a></section>`;
  bindRouteSearch();
  bindTripType();
  bindHeroCarousel();
  document.querySelectorAll(".destination-card").forEach(bindDestinationCard);
}

function bindHeroCarousel() {
  const track = document.querySelector(".hero-slides");
  const dots = [...document.querySelectorAll(".hero-dot")];
  const country = document.querySelector("#hero-country");
  let currentIndex = 0;
  let timer;
  const showSlide = (index) => {
    currentIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    track.style.setProperty("--slide-offset", `${currentIndex * -100}%`);
    track.querySelectorAll(".hero-slide").forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === currentIndex);
      slide.setAttribute("aria-hidden", String(slideIndex !== currentIndex));
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentIndex);
      if (dotIndex === currentIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    country.textContent = `${HERO_SLIDES[currentIndex].place} · ${HERO_SLIDES[currentIndex].country}`;
  };
  const startAutoplay = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || timer) return;
    timer = window.setInterval(() => showSlide(currentIndex + 1), 5200);
  };
  const stopAutoplay = () => {
    window.clearInterval(timer);
    timer = null;
  };
  dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.slideIndex))));
  document.querySelectorAll("[data-slide-direction]").forEach((button) => button.addEventListener("click", () => {
    showSlide(currentIndex + Number(button.dataset.slideDirection));
  }));
  const controls = document.querySelector(".hero-carousel-controls");
  controls.addEventListener("pointerenter", stopAutoplay);
  controls.addEventListener("pointerleave", startAutoplay);
  controls.addEventListener("focusin", stopAutoplay);
  controls.addEventListener("focusout", startAutoplay);
  document.addEventListener("visibilitychange", () => document.hidden ? stopAutoplay() : startAutoplay());
  startAutoplay();
}

function destinationCards(showAll = false) {
  const destinations = showAll ? DESTINATIONS : DESTINATIONS.slice(0, 6);
  return `<div class="destination-grid">${destinations.map(({ city, country, airport, image }) => `<button class="destination-card" style="background-image:url('${image}')" data-destination="${airport}" type="button"><span class="destination-label">${country}</span><span class="destination-name">${city}</span><span class="destination-arrow">↗</span></button>`).join("")}</div>`;
}

function bindDestinationCard(card) {
  card.addEventListener("click", () => {
    const current = readStore(KEYS.search, {});
    current.to = card.dataset.destination;
    writeStore(KEYS.search, current);
    window.location.href = "flights.php";
  });
}

function bindTripType() {
  document.querySelectorAll(".trip-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".trip-tab").forEach((item) => item.classList.toggle("selected", item === tab));
    const returnField = document.querySelector('#route-search [name="return"]');
    returnField.disabled = tab.dataset.trip === "oneway";
    returnField.required = !returnField.disabled;
  }));
  const form = document.querySelector("#route-search");
  const oneWay = readStore(KEYS.search, {}).trip === "oneway";
  form.elements.return.required = !oneWay;
}

function bindRouteSearch() {
  const form = document.querySelector("#route-search");
  form.elements.return.required = !form.elements.return.disabled && readStore(KEYS.search, {}).trip !== "oneway";
  form.querySelector(".swap-route").addEventListener("click", () => {
    const from = form.elements.from.value;
    form.elements.from.value = form.elements.to.value;
    form.elements.to.value = from;
  });
  form.elements.departure.addEventListener("change", () => {
    form.elements.return.min = form.elements.departure.value;
    if (form.elements.return.value && form.elements.return.value < form.elements.departure.value) {
      form.elements.return.value = form.elements.departure.value;
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const from = form.elements.from.value.trim();
    const to = form.elements.to.value.trim();
    if (from.toLowerCase() === to.toLowerCase()) {
      showToast("Choose two different cities for your journey.");
      return;
    }
    const search = Object.fromEntries(new FormData(form).entries());
    search.trip = form.elements.return.disabled ? "oneway" : "round";
    writeStore(KEYS.search, search);
    window.location.href = "flights.php";
  });
}

async function makeFlights() {
  const search = readStore(KEYS.search, { from: "Mumbai", to: "Dubai", departure: dateValue(), return: dateValue(21), passengers: "1", cabin: "Economy" });
  const multiplier = search.cabin === "Business" ? 3.6 : 1;
  const base = (search.from === "Rajkot" ? 7800 : 6500) * multiplier;
  let flights = [];
  try {
    const payload = await api("flights", { from: search.from, to: search.to });
    flights = payload.flights.map((flight) => ({
      airline: "EverestAirline",
      number: flight.number,
      depart: flight.depart,
      arrive: flight.arrive,
      duration: flight.duration,
      stops: flight.stops,
      price: Math.round(Number(flight.price) * multiplier),
      aircraft: flight.aircraft,
      aircraftImage: flight.aircraft_image,
    }));
  } catch (error) {
    showToast(error.message);
  }
  return { search, flights };
}

function routeSummary(search) {
  return `${escapeHtml(search.from)} (${escapeHtml(airportCode(search.from))}) → ${escapeHtml(search.to)} (${escapeHtml(airportCode(search.to))})`;
}

function openAircraftPreview(flight, search) {
  const existingDialog = document.querySelector("#aircraft-preview-dialog");
  if (existingDialog) existingDialog.remove();

  const largeImage = flight.aircraftImage.replace("w=360", "w=1200");
  const passengers = Number(search.passengers) || 1;
  const dialog = document.createElement("dialog");
  dialog.id = "aircraft-preview-dialog";
  dialog.className = "booking-dialog aircraft-preview-dialog";
  dialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close preview">×</button>
    <div class="dialog-kicker">AIRCRAFT PREVIEW</div>
    <h2 class="dialog-title">${escapeHtml(flight.aircraft)}</h2>
    <img class="aircraft-preview-large" src="${escapeHtml(largeImage)}" alt="${escapeHtml(flight.aircraft)} aircraft" />
    <div class="aircraft-preview-details">
      <div><span>Flight</span><strong>${escapeHtml(flight.number)} · ${escapeHtml(flight.airline)}</strong></div>
      <div><span>Route</span><strong>${escapeHtml(search.from)} (${escapeHtml(airportCode(search.from))}) → ${escapeHtml(search.to)} (${escapeHtml(airportCode(search.to))})</strong></div>
      <div><span>Departure</span><strong>${escapeHtml(flight.depart)}</strong></div>
      <div><span>Arrival</span><strong>${escapeHtml(flight.arrive)}</strong></div>
      <div><span>Duration</span><strong>${escapeHtml(flight.duration)}</strong></div>
      <div><span>Journey</span><strong>${escapeHtml(flight.stops)} · ${escapeHtml(search.cabin || "Economy")}</strong></div>
    </div>
    <div class="aircraft-preview-footer">
      <div><span>Price per traveller</span><strong>₹${flight.price.toLocaleString("en-IN")}</strong></div>
      <button class="primary-button" id="preview-select-flight" type="button">Select this flight</button>
    </div>`;
  document.body.appendChild(dialog);

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector("#preview-select-flight").addEventListener("click", () => {
    if (writeStore(KEYS.flight, { ...flight, ...search, total: flight.price * passengers })) {
      window.location.href = "flight-details.php";
    }
  });
  dialog.showModal();
}

async function renderFlights() {
  const { search, flights } = await makeFlights();
  const manageMode = new URLSearchParams(window.location.search).get("manage") === "1";
  document.querySelector("#app").innerHTML = `
    <div class="page-main">${pageHeading("FIND YOUR WAY", "Choose your flight", `${search.from} to ${search.to} · ${formatDate(search.departure)} · ${search.cabin || "Economy"}`)}
      ${airlineSpotlightMarkup()}
      <div class="booking-card flight-search-card"><div class="booking-topline"><strong>Change your search</strong><span class="booking-caption">${Number(search.passengers) || 1} traveller(s)</span></div>${searchFormMarkup(true)}</div>
      <div class="flight-list">${flights.map((flight, index) => `<article class="flight-card" role="button" tabindex="0" data-flight="${index}" aria-label="View details for ${escapeHtml(flight.number)}"><div class="flight-airline"><div class="aircraft-preview"><button class="aircraft-image-button" type="button" data-flight="${index}" aria-label="View large image and details for ${escapeHtml(flight.aircraft)}"><img class="aircraft-image" src="${flight.aircraftImage}" alt="${escapeHtml(flight.aircraft)} aircraft" /></button><div><div class="airline-name">${flight.airline}</div><div class="aircraft-name">${escapeHtml(flight.aircraft)}</div><div class="flight-number">${flight.number} · ${escapeHtml(search.cabin || "Economy")}</div></div></div></div><div><div class="flight-time">${flight.depart}</div><div class="flight-airport">${escapeHtml(airportCode(search.from))}</div></div><div class="flight-route"><span>${flight.duration}</span><span class="route-line">✈</span><span>${flight.stops}</span></div><div><div class="flight-time">${flight.arrive}</div><div class="flight-airport">${escapeHtml(airportCode(search.to))}</div></div><div><div class="flight-price">₹${flight.price.toLocaleString("en-IN")}<small>per traveller</small></div></div><button class="primary-button choose-flight" data-flight="${index}" type="button">Select flight</button></article>`).join("")}</div>
      <p class="demo-note">Sample schedules and fares for demonstration. Live inventory and pricing are not connected.</p>
    </div>`;
  bindRouteSearch();
  const selectFlight = (index) => {
    const flight = flights[index];
    if (writeStore(KEYS.flight, { ...flight, ...search, total: flight.price * (Number(search.passengers) || 1) })) {
      window.location.href = `flight-details.php${manageMode ? "?manage=1" : ""}`;
    }
  };
  document.querySelectorAll(".choose-flight").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    selectFlight(Number(button.dataset.flight));
  }));
  document.querySelectorAll(".aircraft-image-button").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    openAircraftPreview(flights[Number(button.dataset.flight)], search);
  }));
  document.querySelectorAll(".flight-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (!event.target.closest(".choose-flight")) selectFlight(Number(card.dataset.flight));
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectFlight(Number(card.dataset.flight));
      }
    });
  });
  document.querySelectorAll(".airline-logo-card").forEach((card) => card.addEventListener("click", (event) => {
    event.preventDefault();
    const airlineName = decodeURIComponent(new URL(card.href).searchParams.get("airline") || "");
    const detail = AIRLINE_DETAILS[airlineName];
    if (!detail) return;
    writeStore(KEYS.airline, { name: airlineName, ...detail });
    window.location.href = `flight-details.php?airline=${encodeURIComponent(airlineName)}`;
  }));
}

function airlineSpotlightMarkup() {
  return `<section class="airline-spotlight" aria-labelledby="airline-spotlight-title">
    <div class="airline-spotlight-heading"><div><div class="detail-kicker">AROUND THE WORLD</div><h2 id="airline-spotlight-title">10 leading airlines</h2></div><p>Get inspired by airlines connecting travellers worldwide.</p></div>
    <div class="airline-logo-grid">${FEATURED_AIRLINES.map((airline) => `<a class="airline-logo-card" href="flight-details.php?airline=${encodeURIComponent(airline.name)}" aria-label="View details for ${escapeHtml(airline.name)}"><span class="airline-logo-mark ${airline.style}" aria-hidden="true">${airline.logo ? `<img src="https://cdn.simpleicons.org/${airline.logo}/${airline.color}" alt="" loading="lazy" onerror="this.hidden=true" />` : airline.mark}</span><span class="airline-logo-name">${escapeHtml(airline.name)}</span></a>`).join("")}</div>
    <p class="airline-spotlight-note">Independent airline names shown for inspiration. EverestAirline demo flight listings below are illustrative and are not operated by these airlines.</p>
  </section>`;
}

function getFlight() {
  return readStore(KEYS.flight, null);
}

function summaryCard(flight) {
  return `<div class="selected-flight-summary"><div class="summary-route">${routeSummary(flight)}<small>${escapeHtml(flight.number)} · ${escapeHtml(flight.depart)}–${escapeHtml(flight.arrive)} · ${escapeHtml(flight.cabin)}</small></div><div class="summary-fare">₹${Number(flight.total || flight.price).toLocaleString("en-IN")}<small>${Number(flight.passengers || 1)} traveller(s)</small></div></div>`;
}

function requireFlight() {
  const flight = getFlight();
  if (!flight) {
    window.location.href = "flights.php";
    return null;
  }
  return flight;
}

function renderFlightDetails() {
  const airlineQuery = new URLSearchParams(window.location.search).get("airline");
  if (airlineQuery) {
    const storedAirline = readStore(KEYS.airline, null);
    const airlineName = decodeURIComponent(airlineQuery);
    const airlineDetail = AIRLINE_DETAILS[airlineName];
    const airline = storedAirline && storedAirline.name === airlineName
      ? storedAirline
      : (airlineDetail ? { name: airlineName, ...airlineDetail } : null);
    if (!airline) {
      window.location.href = "flights.php";
      return;
    }
    document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("AROUND THE WORLD", "Airline details", "Explore the airline you selected.")}
      <div class="selected-airline-hero"><img src="${escapeHtml(airline.image)}" alt="${escapeHtml(airline.name)} aircraft" /><div><div class="detail-kicker">${escapeHtml(airline.code)} · AIRLINE PROFILE</div><h2>${escapeHtml(airline.name)}</h2><p>${escapeHtml(airline.type)}</p></div></div>
      <div class="detail-grid"><section class="content-card"><div class="detail-kicker">AIRLINE INFORMATION</div><h2>${escapeHtml(airline.name)}</h2><div class="info-row"><span>IATA code</span><strong>${escapeHtml(airline.code)}</strong></div><div class="info-row"><span>Main hub</span><strong>${escapeHtml(airline.hub)}</strong></div><div class="info-row"><span>Fleet</span><strong>${escapeHtml(airline.fleet)}</strong></div><div class="info-row"><span>Service</span><strong>${escapeHtml(airline.type)}</strong></div></section>
      <section class="content-card"><div class="detail-kicker">TRAVEL EXPERIENCE</div><h2>Comfort and service</h2><div class="benefit-row"><span>✓</span><div><strong>Cabin options</strong><small>Economy and premium cabin choices</small></div></div><div class="benefit-row"><span>✓</span><div><strong>International routes</strong><small>Connections across global destinations</small></div></div><div class="benefit-row"><span>✓</span><div><strong>Airport facilities</strong><small>Check-in, lounge and baggage services</small></div></div></section></div>
      <div class="page-actions"><a class="secondary-button" href="flights.php">← Back to flights</a></div><p class="demo-note">Airline information is illustrative and is not operated by EverestAirline.</p></div>`;
    return;
  }
  const flight = requireFlight();
  if (!flight) return;
  const manageMode = new URLSearchParams(window.location.search).get("manage") === "1";
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("YOUR JOURNEY", "Flight details", "A little more about the flight you’ve chosen.")}${summaryCard(flight)}
    <div class="selected-flight-hero"><img src="${escapeHtml(flight.aircraftImage)}" alt="${escapeHtml(flight.aircraft)} aircraft" /><div><div class="detail-kicker">SELECTED AIRCRAFT</div><h2>${escapeHtml(flight.aircraft)}</h2><p>${escapeHtml(flight.airline)} · ${escapeHtml(flight.number)}</p></div></div>
    <div class="detail-grid"><section class="content-card"><div class="detail-kicker">FLIGHT INFORMATION</div><h2>${escapeHtml(flight.number)} · ${escapeHtml(flight.airline)}</h2><div class="info-row"><span>Aircraft</span><strong>${escapeHtml(flight.aircraft)}</strong></div><div class="info-row"><span>Departure</span><strong>${escapeHtml(flight.depart)} · ${escapeHtml(airportCode(flight.from))}</strong></div><div class="info-row"><span>Arrival</span><strong>${escapeHtml(flight.arrive)} · ${escapeHtml(airportCode(flight.to))}</strong></div><div class="info-row"><span>Travel date</span><strong>${formatDate(flight.departure)}</strong></div><div class="info-row"><span>Journey</span><strong>${escapeHtml(flight.duration)} · ${escapeHtml(flight.stops)}</strong></div></section>
      <section class="content-card"><div class="detail-kicker">YOUR FARE INCLUDES</div><h2>Travel with ease</h2><div class="benefit-row"><span>✓</span><div><strong>Baggage allowance</strong><small>7 kg cabin · 15 kg checked</small></div></div><div class="benefit-row"><span>✓</span><div><strong>Refreshments</strong><small>Complimentary meal and beverage</small></div></div><div class="benefit-row"><span>✓</span><div><strong>Changes</strong><small>Changes permitted; fare difference may apply</small></div></div><div class="benefit-row"><span>✓</span><div><strong>Cancellations</strong><small>Refund subject to fare rules and cancellation fees</small></div></div></section></div>
    <div class="page-actions"><a class="secondary-button" href="flights.php${manageMode ? "?manage=1" : ""}">← Choose another flight</a><button class="primary-button" id="continue-details">${manageMode ? "Continue to seat selection →" : "Continue to passenger details →"}</button></div><p class="demo-note">Fare rules and inclusions are examples. Check the airline’s official policy before travel.</p></div>`;
  document.querySelector("#continue-details").addEventListener("click", () => {
    if (!manageMode) {
      window.location.href = "passenger-details.php";
      return;
    }
    const reference = readStore(KEYS.manage, "");
    const managedBooking = readStore(KEYS.current, null);
    if (!reference || !managedBooking || managedBooking.reference !== reference) {
      showToast("Could not find the booking to update.");
      window.location.href = "manage-booking.php";
      return;
    }
    const updatedBooking = { ...managedBooking, flight, seat: "" };
    if (updateBooking(managedBooking, { flight, seat: "" })
      && writeStore(KEYS.current, updatedBooking)
      && writeStore(KEYS.seat, "")) {
      window.location.href = "seat-selection.php?manage=1";
    }
  });
}

function renderPassenger() {
  const flight = requireFlight();
  if (!flight) return;
  const saved = readStore(KEYS.passenger, {});
  const count = Math.max(1, Math.min(6, Number(flight.passengers) || 1));
  const travellerFields = Array.from({ length: count }, (_, index) => {
    const traveller = saved.travellers?.[index] || {};
    const number = index + 1;
    const field = (base) => number === 1 ? base : `traveller${number}${base[0].toUpperCase()}${base.slice(1)}`;
    return `<div class="detail-kicker traveller-kicker">${count > 1 ? `TRAVELLER ${number}` : "TRAVELLER"}</div>
      <label class="wide">Full name<input name="${field("fullName")}" autocomplete="${number === 1 ? "name" : "off"}" value="${escapeHtml(traveller.fullName || (number === 1 ? saved.fullName : ""))}" placeholder="As shown on your travel ID" required /></label>
      <label>Date of birth<input name="${field("dob")}" type="date" max="${dateValue(0)}" value="${escapeHtml(traveller.dob || (number === 1 ? saved.dob : ""))}" required /></label>
      <label>Gender<select name="${field("gender")}" required><option value="">Select</option>${["Female", "Male", "Other", "Prefer not to say"].map((gender) => `<option${(traveller.gender || (number === 1 ? saved.gender : "")) === gender ? " selected" : ""}>${gender}</option>`).join("")}</select></label>
      <label class="wide">Passport / ID number<input name="${field("passport")}" value="${escapeHtml(traveller.passport || "")}" placeholder="Required for international travel" /></label>`;
  }).join("");
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("STEP 1 OF 3", "Passenger details", `Enter details for ${count} traveller${count > 1 ? "s" : ""}, as shown on their travel ID.`)}${summaryCard(flight)}
    <form class="content-card passenger-page-form" id="passenger-form"><div class="form-grid">
      ${travellerFields}
      <div class="detail-kicker wide traveller-kicker">BOOKING CONTACT</div>
      <label>Email address<input name="email" type="email" autocomplete="email" value="${escapeHtml(saved.email || "")}" placeholder="you@example.com" required /></label><label>Phone number<input name="phone" type="tel" autocomplete="tel" value="${escapeHtml(saved.phone || "")}" placeholder="+91 98765 43210" required /></label>
      <label class="wide">Emergency contact<input name="emergency" type="tel" value="${escapeHtml(saved.emergency || "")}" placeholder="Name and phone number" required /></label>
    </div><div class="page-actions"><a class="secondary-button" href="flight-details.php">← Back to flight</a><button class="primary-button" type="submit">Continue to seat selection →</button></div><p class="demo-note">This demo saves passenger information only in this browser.</p></form></div>`;
  document.querySelector("#passenger-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const traveller = (index) => {
      const number = index + 1;
      const field = (base) => number === 1 ? base : `traveller${number}${base[0].toUpperCase()}${base.slice(1)}`;
      return {
        fullName: data.get(field("fullName")).trim(),
        dob: data.get(field("dob")),
        gender: data.get(field("gender")),
        passport: data.get(field("passport")).trim(),
      };
    };
    const travellers = Array.from({ length: count }, (_, index) => traveller(index));
    const passenger = {
      ...travellers[0],
      travellers,
      email: data.get("email").trim(),
      phone: data.get("phone").trim(),
      emergency: data.get("emergency").trim(),
    };
    if (writeStore(KEYS.passenger, passenger)) window.location.href = "seat-selection.php";
  });
}

function seatMapMarkup() {
  const rows = Array.from({ length: 6 }, (_, index) => {
    const row = index + 1;
    const seats = ["A", "B", "C", "D"].map((letter) => {
      const seat = `${row}${letter}`;
      const occupied = [2, 5, 7, 9, 14, 17, 18].includes(row * 4 + letter.charCodeAt(0) - 64);
      return `<button class="seat${occupied ? " occupied" : ""}" type="button" data-seat="${seat}" ${occupied ? "disabled" : ""}>${seat}</button>`;
    }).join("");
    return `<div class="seat-row">${seats}</div>`;
  }).join("");
  return `<div class="seat-legend"><span><i class="seat-dot"></i> Available</span><span><i class="seat-dot selected"></i> Selected</span><span><i class="seat-dot occupied"></i> Unavailable</span></div><div class="seat-map"><div class="seat-front">FRONT OF AIRCRAFT</div>${rows}<div class="seat-exit">EXIT</div></div>`;
}

function renderSeats() {
  const flight = requireFlight();
  if (!flight) return;
  const manageMode = new URLSearchParams(window.location.search).get("manage") === "1";
  const managedBooking = manageMode ? readStore(KEYS.current, null) : null;
  if (manageMode && !managedBooking) {
    window.location.href = "manage-booking.php";
    return;
  }
  const passenger = readStore(KEYS.passenger, {});
  if (!manageMode && !passenger.fullName) {
    window.location.href = "passenger-details.php";
    return;
  }
  const storedSeats = readStore(KEYS.seat, []);
  let selectedSeats = Array.isArray(storedSeats) ? storedSeats : storedSeats ? [storedSeats] : [];
  const seatLimit = Math.max(1, Math.min(6, Number(flight.passengers) || 1));
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("STEP 2 OF 3", "Choose your seat", `Choose ${seatLimit === 1 ? "a seat" : `${seatLimit} seats`}${passenger.fullName ? ` for ${escapeHtml(passenger.fullName)}` : " for your journey"}.`)}${summaryCard(flight)}
    <section class="content-card seat-selection-card"><div class="detail-kicker">SEAT MAP · ${escapeHtml(flight.aircraft)}</div><h2>Make yourself comfortable</h2>${seatMapMarkup()}<p class="seat-choice">Selected seat(s): <strong id="selected-seat-label">${escapeHtml(formatSeats(selectedSeats))}</strong></p><div class="page-actions"><a class="secondary-button" href="${manageMode ? "manage-booking.php" : "passenger-details.php"}">← ${manageMode ? "Manage booking" : "Passenger details"}</a><button class="primary-button" id="continue-seat">${manageMode ? "Save seat change →" : "Continue to payment →"}</button></div></section>
    <p class="demo-note">Seat availability is illustrative. This selection is stored locally for this demo.</p></div>`;
  document.querySelectorAll(".seat:not(.occupied)").forEach((button) => {
    if (selectedSeats.includes(button.dataset.seat)) button.classList.add("selected");
    button.addEventListener("click", () => {
      if (selectedSeats.includes(button.dataset.seat)) {
        selectedSeats = selectedSeats.filter((seat) => seat !== button.dataset.seat);
        button.classList.remove("selected");
      } else {
        if (selectedSeats.length >= seatLimit) {
          showToast(`Choose up to ${seatLimit} seat${seatLimit > 1 ? "s" : ""}.`);
          return;
        }
        selectedSeats.push(button.dataset.seat);
        button.classList.add("selected");
      }
      document.querySelector("#selected-seat-label").textContent = formatSeats(selectedSeats);
      writeStore(KEYS.seat, selectedSeats);
    });
  });
  document.querySelector("#continue-seat").addEventListener("click", () => {
    if (selectedSeats.length < seatLimit) {
      showToast(`Please select ${seatLimit === 1 ? "a seat" : `${seatLimit} seats`} to continue.`);
      return;
    }
    const seat = seatLimit === 1 ? selectedSeats[0] : selectedSeats;
    if (manageMode) {
      if (updateBooking(managedBooking, { seat })) {
        showToast("Your demo booking seat has been updated.");
        window.location.href = "manage-booking.php";
      }
      return;
    }
    window.location.href = "payment.php";
  });
}

function renderPayment() {
  const flight = requireFlight();
  if (!flight) return;
  const passenger = readStore(KEYS.passenger, {});
  const seat = readStore(KEYS.seat, []);
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("STEP 3 OF 3", "Review & payment", "One last look before confirming your trip.")}<div class="detail-grid payment-layout">
    <section class="content-card"><div class="detail-kicker">BOOKING SUMMARY</div><h2>${routeSummary(flight)}</h2><div class="info-row"><span>Flight</span><strong>${escapeHtml(flight.number)} · ${escapeHtml(flight.cabin)}</strong></div><div class="info-row"><span>Date &amp; time</span><strong>${formatDate(flight.departure)} · ${escapeHtml(flight.depart)}</strong></div><div class="info-row"><span>Passenger(s)</span><strong>${escapeHtml((passenger.travellers || []).map((traveller) => traveller.fullName).join(", ") || passenger.fullName || "Passenger details not added")}</strong></div><div class="info-row"><span>Seat(s)</span><strong>${escapeHtml(formatSeats(seat))}</strong></div><div class="info-row"><span>Checked baggage</span><strong>15 kg included</strong></div><div class="info-row"><span>Taxes &amp; fees</span><strong>Included</strong></div><div class="booking-total"><span>Total amount</span><strong>₹${Number(flight.total || flight.price).toLocaleString("en-IN")}</strong></div></section>
    <section class="content-card"><div class="detail-kicker">PAYMENT METHOD</div><h2>Choose how to pay</h2><form id="payment-form"><label class="payment-option"><input type="radio" name="paymentMethod" value="Credit / debit card" checked /> Credit or debit card</label><label class="payment-option"><input type="radio" name="paymentMethod" value="UPI" /> UPI</label><label class="payment-option"><input type="radio" name="paymentMethod" value="Net banking" /> Net banking</label><div class="demo-payment-note">Demo checkout: no card details or real payment are collected.</div><button class="primary-button dialog-action" type="submit">Pay &amp; book ₹${Number(flight.total || flight.price).toLocaleString("en-IN")}</button></form></section>
    </div><a class="secondary-button back-link" href="seat-selection.php">← Back to seat selection</a></div>`;
  document.querySelector("#payment-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const currentPassenger = readStore(KEYS.passenger, {});
    const currentSeat = readStore(KEYS.seat, []);
    const seatCount = Array.isArray(currentSeat) ? currentSeat.length : currentSeat ? 1 : 0;
    if (!currentPassenger.fullName || seatCount < (Number(flight.passengers) || 1)) {
      showToast("Add passenger details and choose a seat before payment.");
      return;
    }
    const reference = `EV${Math.random().toString(36).slice(2, 6).toUpperCase()}${Math.floor(10 + Math.random() * 90)}`;
    const booking = {
      reference, passenger: currentPassenger, flight, seat: currentSeat, checkedIn: false,
      baggage: 15, paymentMethod: new FormData(event.currentTarget).get("paymentMethod"),
    };
    const bookings = readStore(KEYS.bookings, []);
    if (!Array.isArray(bookings)) {
      showToast("Saved bookings are not available in this browser.");
      return;
    }
    bookings.push(booking);
    try {
      const traveller = currentPassenger.travellers?.[0] || currentPassenger;
      const result = await api("create-booking", {
        flightNumber: flight.number,
        passengerName: traveller.fullName || currentPassenger.fullName,
        passengerEmail: traveller.email || currentPassenger.email || "demo@everestairline.local",
        passengerPhone: traveller.phone || currentPassenger.phone || "",
        seatNumbers: Array.isArray(currentSeat) ? currentSeat.join(",") : String(currentSeat),
        baggageKg: 15,
        paymentMethod: new FormData(event.currentTarget).get("paymentMethod"),
        totalAmount: flight.total || flight.price,
      });
      booking.reference = result.reference;
      if (writeStore(KEYS.bookings, bookings) && writeStore(KEYS.current, booking)) window.location.href = "booking-confirmation.php";
    } catch (error) {
      showToast(error.message);
    }
  });
}

function renderConfirmation() {
  const booking = readStore(KEYS.current, null);
  if (!booking) {
    document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("BOOKING CONFIRMATION", "No recent booking found", "Complete the demo booking flow to see your confirmation.")}<a class="primary-button inline-button" href="index.php">Search flights</a></div>`;
    return;
  }
  const passenger = booking.passenger || {};
  const flight = booking.flight || {};
  document.querySelector("#app").innerHTML = `<div class="page-main confirmation-page"><div class="confirmation-mark">✓</div>${pageHeading("YOU’RE ALL SET", "Booking confirmed", `Thank you, ${passenger.fullName || "traveller"}. Your journey is taking shape.`)}
    <div class="pnr-card"><span>BOOKING REFERENCE · PNR</span><strong>${escapeHtml(booking.reference)}</strong><span>Keep this reference handy to manage your booking.</span></div>
    <section class="content-card"><div class="detail-kicker">YOUR ITINERARY</div><div class="confirmation-details">
      <div><span>FLIGHT</span><strong>${escapeHtml(flight.number)} · ${routeSummary(flight)}</strong></div><div><span>DEPARTURE</span><strong>${formatDate(flight.departure)} · ${escapeHtml(flight.depart)}</strong></div>
      <div><span>PASSENGER</span><strong>${escapeHtml((passenger.travellers || []).map((traveller) => traveller.fullName).join(", ") || passenger.fullName)}</strong></div><div><span>SEAT</span><strong>${escapeHtml(formatSeats(booking.seat))}</strong></div>
      <div><span>BAGGAGE</span><strong>${booking.baggage} kg checked</strong></div><div><span>TOTAL · DEMO</span><strong>₹${Number(flight.total || flight.price).toLocaleString("en-IN")}</strong></div>
    </div><p class="demo-note">Demo only — no payment was taken and no email confirmation was sent.</p><div class="page-actions"><button class="secondary-button" id="print-ticket" type="button">Print / save ticket</button><a class="primary-button inline-button" href="manage-booking.php">Manage this booking →</a></div></section></div>`;
  document.querySelector("#print-ticket").addEventListener("click", () => window.print());
}

function lookupBooking(reference, lastName) {
  const bookings = readStore(KEYS.bookings, []);
  if (!Array.isArray(bookings)) return null;
  return bookings.find((booking) => booking.reference.toUpperCase() === reference.trim().toUpperCase()
    && (booking.passenger?.fullName || "").trim().toLowerCase().split(/\s+/).includes(lastName.trim().toLowerCase())) || null;
}

function renderManage() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("YOUR TRIP, YOUR WAY", "Manage booking", "View your trip details and manage the little things before you fly.")}
    <section class="content-card lookup-card"><form id="manage-form" class="form-grid"><label>Booking reference<input name="reference" placeholder="e.g. EV4821AB" required /></label><label>Passenger last name<input name="lastName" placeholder="As on your booking" required /></label><button class="primary-button form-button" type="submit">Find my booking →</button></form><div id="manage-result" aria-live="polite"></div></section>
    <p class="demo-note">Only bookings created in this browser’s demo are available here.</p></div>`;
  document.querySelector("#manage-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = document.querySelector("#manage-result");
    try {
      const payload = await api("lookup-booking", {
        reference: data.get("reference"),
        lastName: data.get("lastName"),
      });
      const row = payload.booking;
      const flight = {
        number: row.flight_number,
        from: row.origin_code === "BOM" ? "Mumbai" : row.origin_code,
        to: row.destination_code === "DXB" ? "Dubai" : row.destination_code,
        depart: row.departure_time,
        arrive: row.arrival_time,
        departure: dateValue(),
        cabin: "Economy",
      };
      const booking = {
        reference: row.reference,
        passenger: { fullName: row.passenger_name, travellers: [{ fullName: row.passenger_name }] },
        flight,
        seat: row.seat_numbers ? row.seat_numbers.split(",").map((seat) => seat.trim()) : [],
        baggage: row.baggage_kg,
        checkedIn: Boolean(Number(row.checked_in)),
      };
      writeStore(KEYS.manage, booking.reference);
      writeStore(KEYS.current, booking);
      result.innerHTML = `<div class="manage-result"><div class="detail-kicker">BOOKING ${escapeHtml(booking.reference)}</div><h2>${routeSummary(booking.flight)}</h2><div class="info-row"><span>Passenger(s)</span><strong>${escapeHtml(booking.passenger.fullName)}</strong></div><div class="info-row"><span>Flight</span><strong>${escapeHtml(booking.flight.number)} · ${formatDate(booking.flight.departure)}</strong></div><div class="info-row" id="seat-baggage-info"><span>Seat · baggage</span><strong>${escapeHtml(formatSeats(booking.seat))} · ${booking.baggage} kg checked</strong></div>
        <div class="manage-actions"><button class="secondary-button" data-manage="flight" type="button">Change flight</button><button class="secondary-button" data-manage="seat" type="button">Change seat</button><button class="secondary-button" data-manage="baggage" type="button">Add baggage</button><button class="secondary-button" data-manage="ticket" type="button">View ticket</button><button class="secondary-button" data-manage="cancel" type="button">Cancellation information</button></div><div class="manage-message" aria-live="polite"></div></div>`;
      result.querySelectorAll("[data-manage]").forEach((button) => button.addEventListener("click", () => manageAction(button.dataset.manage, booking, result)));
    } catch (error) {
      result.innerHTML = `<p class="lookup-error">${escapeHtml(error.message)}</p>`;
    }
  });
}

function updateBooking(booking, changes) {
  const bookings = readStore(KEYS.bookings, []);
  if (!Array.isArray(bookings)) return false;
  const index = bookings.findIndex((item) => item.reference === booking.reference);
  if (index < 0) return false;
  bookings[index] = { ...bookings[index], ...changes };
  if (!writeStore(KEYS.bookings, bookings)) return false;
  const current = readStore(KEYS.current, null);
  if (current?.reference === booking.reference) writeStore(KEYS.current, bookings[index]);
  return true;
}

function manageAction(action, booking, result) {
  const message = result.querySelector(".manage-message");
  if (action === "flight") {
    const search = {
      from: booking.flight.from, to: booking.flight.to, departure: booking.flight.departure,
      return: booking.flight.return || "", passengers: booking.flight.passengers || 1, cabin: booking.flight.cabin || "Economy",
    };
    if (writeStore(KEYS.current, booking) && writeStore(KEYS.manage, booking.reference) && writeStore(KEYS.search, search)) {
      window.location.href = "flights.php?manage=1";
    }
  } else if (action === "seat") {
    if (!writeStore(KEYS.current, booking)) return;
    writeStore(KEYS.flight, { ...booking.flight, total: booking.flight.total || booking.flight.price });
    writeStore(KEYS.passenger, booking.passenger);
    writeStore(KEYS.seat, booking.seat);
    window.location.href = "seat-selection.php?manage=1";
  } else if (action === "baggage") {
    const baggage = Number(booking.baggage || 15) + 5;
    if (updateBooking(booking, { baggage })) {
      booking.baggage = baggage;
      result.querySelector("#seat-baggage-info strong").textContent = `${formatSeats(booking.seat)} · ${baggage} kg checked`;
      message.textContent = `Added 5 kg of checked baggage. New allowance: ${baggage} kg.`;
    }
  } else if (action === "ticket") {
    writeStore(KEYS.current, booking);
    window.location.href = "booking-confirmation.php";
  } else {
    message.textContent = "Cancellations may include a fee and refund eligibility depends on the fare rules. Please contact EverestAirline support to request a cancellation. This demo does not cancel or refund bookings.";
  }
}

function renderCheckin() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("READY WHEN YOU ARE", "Online check-in", "Check in for your flight, confirm your seat, and get ready for take-off.")}
    <section class="content-card lookup-card"><form id="checkin-form" class="form-grid"><label>Booking reference<input name="reference" placeholder="e.g. EV4821AB" required /></label><label>Passenger last name<input name="lastName" placeholder="As on your booking" required /></label><button class="primary-button form-button" type="submit">Find my trip →</button></form><div id="checkin-result" aria-live="polite"></div></section>
    <p class="demo-note">This demo cannot issue a real boarding pass or transmit check-in information.</p></div>`;
  document.querySelector("#checkin-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = document.querySelector("#checkin-result");
    let booking;
    try {
      const payload = await api("lookup-booking", {
        reference: data.get("reference"),
        lastName: data.get("lastName"),
      });
      const row = payload.booking;
      booking = {
        reference: row.reference,
        passenger: { fullName: row.passenger_name, travellers: [{ fullName: row.passenger_name }] },
        flight: {
          number: row.flight_number,
          from: row.origin_code === "BOM" ? "Mumbai" : row.origin_code,
          to: row.destination_code === "DXB" ? "Dubai" : row.destination_code,
          depart: row.departure_time,
          arrive: row.arrival_time,
          departure: dateValue(),
        },
        seat: row.seat_numbers ? row.seat_numbers.split(",").map((seat) => seat.trim()) : [],
        baggage: row.baggage_kg,
        checkedIn: Boolean(Number(row.checked_in)),
      };
    } catch (error) {
      result.innerHTML = `<p class="lookup-error">${escapeHtml(error.message)}</p>`;
      return;
    }
    const isCheckedIn = Boolean(booking.checkedIn);
    result.innerHTML = `    <div class="manage-result"><div class="detail-kicker">${isCheckedIn ? "CHECKED IN" : "CHECK-IN AVAILABLE"}</div><h2>${routeSummary(booking.flight)}</h2><div class="info-row"><span>Passenger(s)</span><strong>${escapeHtml((booking.passenger.travellers || []).map((traveller) => traveller.fullName).join(", ") || booking.passenger.fullName)}</strong></div><div class="info-row"><span>Flight · date</span><strong>${escapeHtml(booking.flight.number)} · ${formatDate(booking.flight.departure)}</strong></div><div class="info-row"><span>Seat(s)</span><strong>${escapeHtml(formatSeats(booking.seat))}</strong></div><div class="info-row"><span>Booking reference</span><strong>${escapeHtml(booking.reference)}</strong></div><div class="manage-actions">${isCheckedIn ? `<button class="secondary-button" id="boarding-pass" type="button">View boarding pass</button>` : `<button class="primary-button" id="complete-checkin" type="button">Confirm check-in</button>`}</div><div class="manage-message" aria-live="polite"></div></div>`;
    const checkinButton = result.querySelector("#complete-checkin");
    if (checkinButton) checkinButton.addEventListener("click", () => {
      if (updateBooking(booking, { checkedIn: true })) {
        booking.checkedIn = true;
        result.querySelector(".detail-kicker").textContent = "CHECKED IN";
        result.querySelector(".manage-message").textContent = "You’re checked in for this demo flight.";
        checkinButton.outerHTML = `<button class="secondary-button" id="boarding-pass" type="button">View boarding pass</button>`;
        result.querySelector("#boarding-pass").addEventListener("click", () => showBoardingPass(booking));
      }
    });
    const boardingButton = result.querySelector("#boarding-pass");
    if (boardingButton) boardingButton.addEventListener("click", () => showBoardingPass(booking));
  });
}

function showBoardingPass(booking) {
  const flight = booking.flight;
  document.querySelector("#checkin-result").innerHTML += `<div class="boarding-pass"><div><span>EVERESTAIRLINE · BOARDING PASS (DEMO)</span><strong>${escapeHtml(flight.number)}</strong></div><div class="boarding-route">${escapeHtml(airportCode(flight.from))}<span>✈</span>${escapeHtml(airportCode(flight.to))}</div><div class="boarding-bottom"><span>${escapeHtml(booking.passenger.fullName)} · SEAT ${escapeHtml(formatSeats(booking.seat))}</span><span>${formatDate(flight.departure)} · ${escapeHtml(flight.depart)}</span><strong>PNR ${escapeHtml(booking.reference)}</strong></div><button class="secondary-button" id="print-boarding" type="button">Print boarding pass</button></div>`;
  document.querySelector("#print-boarding").addEventListener("click", () => window.print());
}

function renderStatus() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("UP TO THE MINUTE", "Flight status", "Check the latest status for your EverestAirline flight.")}
    <section class="content-card lookup-card"><form id="status-form" class="form-grid"><label>Flight number<input name="flightNumber" placeholder="e.g. EV 218" required /></label><label>Flight date<input name="flightDate" type="date" min="${dateValue(0)}" value="${dateValue(0)}" required /></label><button class="primary-button form-button" type="submit">Check flight status →</button></form><div id="status-result" aria-live="polite"></div></section><p class="demo-note">Sample status only — live flight operations data is not connected.</p></div>`;
  document.querySelector("#status-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const number = data.get("flightNumber").trim().toUpperCase().replace(/\s+/g, " ");
    const result = document.querySelector("#status-result");
    if (!/^EV\s?\d{1,4}$/.test(number)) {
      result.innerHTML = `<p class="lookup-error">Enter a valid EverestAirline flight number, for example EV 218.</p>`;
      return;
    }
    try {
      const payload = await api("status", { flightNumber: number });
      const flight = payload.flight;
      result.innerHTML = `<div class="status-result"><span class="status-pill">● ${escapeHtml(flight.status.toUpperCase())}</span><h2>${escapeHtml(flight.number)}</h2><div class="status-timeline"><div><span>DEPARTURE</span><strong>${escapeHtml(flight.depart)}</strong><small>${escapeHtml(flight.origin)} · ${escapeHtml(airportCode(flight.origin))}</small></div><div class="timeline-line">✈</div><div><span>ARRIVAL</span><strong>${escapeHtml(flight.arrive)}</strong><small>${escapeHtml(flight.destination)} · ${escapeHtml(airportCode(flight.destination))}</small></div></div><p>${formatDate(data.get("flightDate"))} · All times are local.</p></div>`;
    } catch (error) {
      result.innerHTML = `<p class="lookup-error">${escapeHtml(error.message)}</p>`;
    }
  });
}

function renderDestinations() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("A WORLD OF POSSIBILITIES", "Find your somewhere", "Explore cities and countries around the world. Select a destination to start planning.")}${destinationCards(true)}<div class="destination-list"><h2>More places to explore</h2><div class="destination-chips">${Object.entries(AIRPORTS).map(([city, [code, , country]]) => `<a href="flights.php" class="destination-chip" data-destination="${city}"><span class="destination-chip-city">${city}</span><span class="destination-chip-country">${country}</span><span class="destination-chip-code">${code}</span></a>`).join("")}</div></div></div>`;
  document.querySelectorAll(".destination-card").forEach(bindDestinationCard);
  document.querySelectorAll(".destination-chip").forEach((link) => link.addEventListener("click", () => {
    const current = readStore(KEYS.search, {});
    current.to = link.dataset.destination;
    writeStore(KEYS.search, current);
  }));
}

function renderAbout() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("OUR STORY", "A higher kind of travel", "EverestAirline brings a little more care to every part of your journey.")}<div class="about-hero"><div class="about-image"></div><div class="about-copy"><div class="detail-kicker">ROOTED IN POSSIBILITY</div><h2>Every journey opens a new perspective.</h2><p>Inspired by the spirit of the Himalayas, EverestAirline is built around a simple idea: getting there should feel like part of the adventure. We connect people and places with thoughtful service and a little more room to wonder.</p><a class="primary-button inline-button" href="flights.php">Find a flight →</a></div></div><div class="trust-strip about-values"><div class="trust-item"><span class="trust-icon">✳</span><div><strong>Thoughtful by nature</strong><span>Care in every detail of the journey.</span></div></div><div class="trust-item"><span class="trust-icon">◉</span><div><strong>Open to the world</strong><span>Connecting people with new places.</span></div></div><div class="trust-item"><span class="trust-icon">⌁</span><div><strong>Always moving forward</strong><span>Making each journey a little better.</span></div></div></div></div>`;
}

function renderContact() {
  document.querySelector("#app").innerHTML = `<div class="page-main">${pageHeading("HERE WHEN YOU NEED US", "Get in touch", "Our team is here to help you plan and manage your journey.")}<div class="detail-grid"><section class="content-card"><div class="detail-kicker">TRAVEL SUPPORT</div><h2>How can we help?</h2><p class="body-copy">For help with a booking, have your booking reference ready so our team can find your trip.</p><a class="primary-button inline-button" href="manage-booking.php">Manage your booking →</a></section><section class="content-card"><div class="detail-kicker">CONTACT</div><h2>Talk to our team</h2><div class="info-row"><span>Email</span><strong>hello@everestairline.example</strong></div><div class="info-row"><span>Phone</span><strong>+91 1800 000 0000</strong></div><div class="info-row"><span>Hours</span><strong>Daily, 09:00–18:00 IST</strong></div><p class="demo-note">Contact details shown are placeholders for this prototype.</p></section></div></div>`;
}

function renderLogin() {
  document.querySelector("#app").innerHTML = `<div class="page-main narrow-page">${pageHeading("WELCOME BACK", "Log in", "Sign in to your EverestAirline account.")}<form class="content-card login-form" id="login-form"><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required /></label><label>Password<input name="password" type="password" autocomplete="current-password" placeholder="Your password" required /></label><button class="primary-button" type="submit">Log in</button><div class="lookup-message" aria-live="polite"></div><p class="auth-switch">New to EverestAirline? <a href="register.php">Create an account</a></p></form></div>`;
  document.querySelector("#login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const data = new FormData(form);
      await api("login", { email: data.get("email"), password: data.get("password") });
      window.location.href = "index.php";
    } catch (error) {
      form.querySelector(".lookup-message").textContent = error.message;
    }
  });
}

function renderRegister() {
  document.querySelector("#app").innerHTML = `<div class="page-main narrow-page">${pageHeading("JOIN EVERESTAIRLINE", "Create your account", "A little closer to every journey you’ve been dreaming about.")}<form class="content-card login-form" id="register-form"><label>Full name<input name="fullName" type="text" autocomplete="name" placeholder="Your full name" required /></label><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required /></label><label>Phone number <span class="optional-label">(optional)</span><input name="phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210" /></label><label>Password<input name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required /></label><label>Confirm password<input name="confirmPassword" type="password" autocomplete="new-password" minlength="8" placeholder="Enter your password again" required /></label><button class="primary-button" type="submit">Create account</button><div class="lookup-message" aria-live="polite"></div><p class="auth-switch">Already have an account? <a href="login.php">Log in</a></p></form><p class="demo-note">Demo only — registration is not connected to an account service. Details are not stored or transmitted.</p></div>`;
  document.querySelector("#register-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = form.querySelector(".lookup-message");
    const password = form.elements.password.value;
    const confirmation = form.elements.confirmPassword.value;
    if (password !== confirmation) {
      form.elements.confirmPassword.setCustomValidity("Passwords do not match.");
      form.elements.confirmPassword.reportValidity();
      form.elements.confirmPassword.addEventListener("input", () => form.elements.confirmPassword.setCustomValidity(""), { once: true });
      return;
    }
    try {
      await api("register", {
        fullName: form.elements.fullName.value,
        email: form.elements.email.value,
        phone: form.elements.phone.value,
        password,
      });
      message.textContent = "Account created successfully.";
      form.reset();
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

function renderAdminLogin() {
  document.querySelector("#app").innerHTML = `<div class="admin-login-page">
    <a class="admin-login-brand" href="index.php"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M4 29 16.1 10l5.4 8.2L26 12l10 17H4Z" fill="currentColor"/><path d="m12.1 29 5-7.5 4.4 7.5h-9.4Z" fill="#fff" opacity=".7"/></svg></span><span>EVERESTAIRLINE</span></a>
    <section class="admin-login-card"><div class="admin-login-emblem" aria-hidden="true">EA</div><div class="admin-login-kicker">EVERESTAIRLINE</div><h1>ADMIN LOGIN</h1><p class="admin-login-subtitle">Sign in to the airline operations demo.</p>
      <form id="admin-login-form"><label>Email<input name="email" type="email" autocomplete="username" placeholder="Admin email" required /></label><label>Password<input name="password" type="password" autocomplete="current-password" placeholder="Password" required /></label><button class="admin-login-button" type="submit">LOGIN</button><p class="admin-login-message" id="admin-login-message" aria-live="polite"></p></form>
      <p class="admin-login-demo-note"><strong>Demo admin:</strong> admin@everestairline.demo · Everest@123</p>
    </section>
    <a class="admin-login-back" href="index.php">← Back to EverestAirline website</a>
  </div>`;
  document.querySelector("#admin-login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const data = new FormData(form);
      await api("admin-login", { email: data.get("email"), password: data.get("password") });
      sessionStorage.setItem(ADMIN_DEMO_SESSION, "active");
      window.location.href = "admin.php";
    } catch (error) {
      form.querySelector("#admin-login-message").textContent = error.message;
    }
  });
}

if (page !== "admin" && page !== "admin-login") {
  getHeader();
  getFooter();
}
const renderers = {
  home: renderHome,
  flights: renderFlights,
  "flight-details": renderFlightDetails,
  "passenger-details": renderPassenger,
  "seat-selection": renderSeats,
  payment: renderPayment,
  "booking-confirmation": renderConfirmation,
  "manage-booking": renderManage,
  "check-in": renderCheckin,
  "flight-status": renderStatus,
  destinations: renderDestinations,
  about: renderAbout,
  contact: renderContact,
  login: renderLogin,
  register: renderRegister,
  "admin-login": renderAdminLogin,
  admin: renderAdmin,
};

if (renderers[page]) renderers[page]();
else window.location.href = "index.php";
