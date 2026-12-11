/* ==========================================================================
   EVENT MASTER — Complete Application Logic (44 Uzbek Events, UZS, Demo Booking)
   ========================================================================== */

const STORAGE_KEYS = {
  CART: "event_master_cart_v1",
  FAVORITES: "event_master_favorites_v1",
  BOOKINGS: "event_master_bookings_v1",
  PROFILE: "event_master_profile_v1",
  THEME: "event_master_theme_v1"
};

const UZBEK_CITIES = [
  "Tashkent",
  "Samarkand",
  "Bukhara",
  "Khiva",
  "Andijan",
  "Fergana",
  "Namangan",
  "Nukus",
  "Termez",
  "Navoi",
  "Jizzakh",
  "Qarshi"
];

// Curated Unsplash photography by category
const CATEGORY_IMAGES = {
  Concerts: [
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=80"
  ],
  Technology: [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80"
  ],
  Sports: [
    "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80"
  ],
  Festivals: [
    "https://images.unsplash.com/photo-1533174072543-7a7ac694a3d6?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80"
  ]
};

// Generate 44 realistic upcoming events across Uzbekistan (relative to current runtime)
function buildEventsCatalog() {
  const specs = [
    { title: "Humo Arena Symphony & Synth Night", cat: "Concerts", city: "Tashkent", venue: "Humo Ice Dome", price: 180000, days: 4, featured: true, desc: "A sweeping fusion of orchestral strings, live analog synthesizers, and light projections in central Tashkent." },
    { title: "Silk Road AI & Cloud Summit", cat: "Technology", city: "Tashkent", venue: "CAEx Uzbekistan Expo", price: 450000, days: 7, featured: true, desc: "Keynotes, engineering workshops, and startup showcases exploring applied AI, fintech, and cloud infrastructure." },
    { title: "Registan Twilight Acoustic Gala", cat: "Concerts", city: "Samarkand", venue: "Registan Cultural Plaza", price: 240000, days: 10, featured: true, desc: "Intimate live acoustic and chamber performances framed by illuminated Samarkand architecture." },
    { title: "Tashkent International Marathon", cat: "Sports", city: "Tashkent", venue: "Magic City Start/Finish", price: 120000, days: 12, featured: true, desc: "City-wide road race featuring 42K full marathon, 21K half marathon, and 5K community runs." },
    { title: "Bukhara Heritage & Craft Festival", cat: "Festivals", city: "Bukhara", venue: "Lyabi-Hauz Promenade", price: 95000, days: 15, featured: true, desc: "Celebrate traditional ceramics, miniature art, street food, and live folk ensembles in historic Bukhara." },
    { title: "Ichan Kala Lantern & Music Night", cat: "Festivals", city: "Khiva", venue: "Ichan Kala Courtyard", price: 110000, days: 18, desc: "Evening cultural celebration with traditional dotar recitals, artisan markets, and warm lantern walks." },
    { title: "Central Asia Fintech & Product Forum", cat: "Technology", city: "Tashkent", venue: "Hilton Tashkent City", price: 520000, days: 20, desc: "Product leaders and payment innovators discuss digital banking, cross-border commerce, and scaling teams." },
    { title: "Fergana Valley Cup Basketball Showdown", cat: "Sports", city: "Fergana", venue: "Fergana Sport Majmuasi", price: 85000, days: 22, desc: "High-intensity regional basketball championship matchups with live DJs and fan zone activities." },
    { title: "Andijan Indie & Folk Live Session", cat: "Concerts", city: "Andijan", venue: "Bobur Amphitheater", price: 115000, days: 25, desc: "An energetic evening of contemporary Uzbek indie bands and acoustic storytellers." },
    { title: "Namangan Flower & Garden Spring Prelude", cat: "Festivals", city: "Namangan", venue: "Zahiddin Muhammad Bobur Park", price: 75000, days: 28, desc: "Botanical installations, family workshops, and open-air cultural performances in Namangan." },
    { title: "Aral Sea Art & Ecology Biennale", cat: "Festivals", city: "Nukus", venue: "Savitsky Museum District", price: 130000, days: 30, desc: "Contemporary installations, panel talks, and desert soundscapes highlighting Aral Sea sustainability." },
    { title: "Termez Southern Trail Run & MTB", cat: "Sports", city: "Termez", venue: "Surkhan Riverside Trail", price: 90000, days: 33, desc: "Scenic cross-country running and mountain biking challenge along southern Uzbek routes." },
    { title: "DevOps & Rust Systems Workshop", cat: "Technology", city: "Samarkand", venue: "Samarkand IT Park Hub", price: 280000, days: 35, desc: "Hands-on technical sessions covering high-throughput microservices, observability, and systems programming." },
    { title: "Tashkent Jazz & Soul Quartet", cat: "Concerts", city: "Tashkent", venue: "Turkiston Palace", price: 210000, days: 38, desc: "Smooth brass, upright bass, and soulful vocals in an acoustic concert hall setting." },
    { title: "Navoi Industrial & Green Tech Expo", cat: "Technology", city: "Navoi", venue: "Navoi Innovation Center", price: 190000, days: 41, desc: "Showcasing clean energy, smart grids, and industrial automation across Central Asia." },
    { title: "Jizzakh Highland Cycling Classic", cat: "Sports", city: "Jizzakh", venue: "Zaamin Foothills Route", price: 140000, days: 44, desc: "Endurance road cycling tour through crisp mountain air and rolling foothill gradients." },
    { title: "Qarshi Autumn Harvest & Palov Feast", cat: "Festivals", city: "Qarshi", venue: "Qarshi Central Park", price: 80000, days: 46, desc: "Culinary showcase celebrating regional Uzbek pilaf recipes, harvest produce, and live music." },
    { title: "Cybersecurity & Cloud Defense Summit", cat: "Technology", city: "Tashkent", venue: "International Hotel Tashkent", price: 490000, days: 49, desc: "Practical threat modeling, zero-trust architectures, and live incident response simulations." },
    { title: "Samarkand Electronic & Ambient Live", cat: "Concerts", city: "Samarkand", venue: "Silk Road Samarkand Arena", price: 260000, days: 52, desc: "Modular synth sets and spatial audio visuals tailored for late-night electronic enthusiasts." },
    { title: "Bukhara Silk & Carpet Expo", cat: "Festivals", city: "Bukhara", venue: "Toki Zargaron Square", price: 70000, days: 55, desc: "Discover natural-dyed textiles, handwoven carpets, and master weaver demonstrations." },
    { title: "Tashkent Open Tennis & Padel Invitational", cat: "Sports", city: "Tashkent", venue: "Olympic Tennis Center", price: 165000, days: 58, desc: "Competitive court action featuring top regional players, clinics, and spectator lounges." },
    { title: "Mobile & AI App Builders Hackathon", cat: "Technology", city: "Fergana", venue: "Fergana Digital Campus", price: 150000, days: 61, desc: "48-hour collaborative build sprint with mentor office hours, API sandboxes, and demo day." },
    { title: "Khiva Desert Drums & Folklore", cat: "Concerts", city: "Khiva", venue: "Kunya Ark Stage", price: 135000, days: 64, desc: "Percussive rhythms, traditional dances, and open-air storytelling under desert stars." },
    { title: "Andijan Street Food & Coffee Rally", cat: "Festivals", city: "Andijan", venue: "Andijan City Promenade", price: 65000, days: 67, desc: "Specialty espresso tastings, artisanal bakeries, and acoustic street performances." },
    { title: "Data Science & ML Engineering Day", cat: "Technology", city: "Tashkent", venue: "IT Park Tashkent", price: 340000, days: 70, desc: "Deep dives into LLM evaluation, recommendation systems, and production data pipelines." },
    { title: "Namangan Football Legends Exhibition", cat: "Sports", city: "Namangan", venue: "Navbahor Stadium", price: 95000, days: 73, desc: "Exciting stadium match bringing together veteran players and rising local talent." },
    { title: "Nukus Indie Rock & Visuals Night", cat: "Concerts", city: "Nukus", venue: "Karakalpak Music Hall", price: 120000, days: 76, desc: "High-energy alternative rock sets paired with bold projection mapping." },
    { title: "Samarkand Cinema & Short Film Fest", cat: "Festivals", city: "Samarkand", venue: "Samarkand Arts Cinema", price: 105000, days: 79, desc: "Screenings of independent Central Asian short films, documentaries, and director Q&As." },
    { title: "Termez Riverfront Triathlon Sprint", cat: "Sports", city: "Termez", venue: "Amu Darya Sports Complex", price: 175000, days: 82, desc: "Swim, bike, and run sprint challenge designed for amateur and seasoned triathletes." },
    { title: "Web3, Cryptography & Ledger Forum", cat: "Technology", city: "Tashkent", venue: "Tashkent City Congress Hall", price: 550000, days: 85, desc: "Technical sessions on zero-knowledge proofs, enterprise settlement, and digital security." },
    { title: "Tashkent Chamber Orchestra Classics", cat: "Concerts", city: "Tashkent", venue: "State Conservatory Hall", price: 195000, days: 88, desc: "Timeless classical repertoire performed by accomplished conservatory soloists." },
    { title: "Bukhara Night Bazaar & Lights", cat: "Festivals", city: "Bukhara", venue: "Old Bukhara Historic Quarter", price: 85000, days: 91, desc: "Evening artisan stalls, calligraphy workshops, and live traditional instrumentation." },
    { title: "Jizzakh Mountain Trail Ultra", cat: "Sports", city: "Jizzakh", venue: "Nuratau Ridge Trail", price: 185000, days: 94, desc: "Challenging alpine trail race through rocky ridges and high-altitude valleys." },
    { title: "Product Design & UX Craft Conference", cat: "Technology", city: "Tashkent", venue: "C-Space Lab Tashkent", price: 310000, days: 97, desc: "Design systems, usability research, and interactive prototyping workshops for product teams." },
    { title: "Fergana Pop & Dance Showcase", cat: "Concerts", city: "Fergana", venue: "Istiqlol Cultural Center", price: 155000, days: 100, desc: "Choreographed stage production featuring chart-topping artists and live band arrangements." },
    { title: "Qarshi Heritage & Archery Festival", cat: "Festivals", city: "Qarshi", venue: "Qarshi Cultural Grounds", price: 75000, days: 103, desc: "Traditional archery tournaments, equestrian displays, and regional crafts." },
    { title: "Navoi Robotics & Automation Cup", cat: "Technology", city: "Navoi", venue: "Navoi Tech Arena", price: 220000, days: 106, desc: "Student and pro robotics competitions, autonomous rover demos, and engineering talks." },
    { title: "Tashkent Boxing & Martial Arts Night", cat: "Sports", city: "Tashkent", venue: "Yunusabad Sports Arena", price: 230000, days: 109, desc: "Action-packed ring bouts featuring national contenders and championship undercards." },
    { title: "Khiva Architectural Soundscape", cat: "Concerts", city: "Khiva", venue: "Islam Khoja Minaret Plaza", price: 170000, days: 112, desc: "Ambient and neoclassical compositions echoing across Khiva's historic courtyard." },
    { title: "Andijan Book & Creative Writers Fest", cat: "Festivals", city: "Andijan", venue: "Andijan Regional Library Square", price: 50000, days: 115, desc: "Book launches, poetry readings, and creative writing panels with local authors." },
    { title: "Cloud Native & Kubernetes Summit", cat: "Technology", city: "Samarkand", venue: "Samarkand Tech Pavilion", price: 390000, days: 118, desc: "Container orchestration, platform engineering, and high-availability cluster operations." },
    { title: "Samarkand Half Marathon & Run", cat: "Sports", city: "Samarkand", venue: "Samarkand Boulevard", price: 130000, days: 121, desc: "Scenic morning run passing landmark boulevards with live cheer stations." },
    { title: "Tashkent Winter Lights & Music Fest", cat: "Festivals", city: "Tashkent", venue: "Central Park Tashkent", price: 125000, days: 124, desc: "Seasonal light sculptures, hot beverage stalls, and live DJ and acoustic sets." },
    { title: "Nukus Grand Finale Concert", cat: "Concerts", city: "Nukus", venue: "Nukus Amphitheater", price: 160000, days: 128, desc: "Closing night concert bringing together regional musicians, light art, and community vibes." }
  ];

  const now = Date.now();
  return specs.map((item, idx) => {
    const imgs = CATEGORY_IMAGES[item.cat];
    const image = imgs[idx % imgs.length];
    const startDate = new Date(now + item.days * 86400000 + (idx % 5) * 3600000);

    return {
      id: `evt-${String(idx + 1).padStart(3, "0")}`,
      title: item.title,
      category: item.cat,
      city: item.city,
      venue: item.venue,
      dateISO: startDate.toISOString(),
      basePrice: item.price,
      featured: Boolean(item.featured),
      image,
      description: item.desc,
      tiers: [
        {
          id: "standard",
          name: "Standard Pass",
          perk: "General admission & main program access",
          price: item.price
        },
        {
          id: "vip",
          name: "VIP Lounge",
          perk: "Priority entry, reserved seating & welcome kit",
          price: Math.round(item.price * 1.65)
        },
        {
          id: "backstage",
          name: "All-Access / Backstage",
          perk: "Front-row/VIP zone, lounge access & event merchandise",
          price: Math.round(item.price * 2.4)
        }
      ]
    };
  });
}

// Application State
const state = {
  events: buildEventsCatalog(),
  cart: loadJSON(STORAGE_KEYS.CART, []),
  favorites: loadJSON(STORAGE_KEYS.FAVORITES, ["evt-001", "evt-002", "evt-003"]),
  bookings: loadJSON(STORAGE_KEYS.BOOKINGS, []),
  profile: loadJSON(STORAGE_KEYS.PROFILE, {
    name: "Dilshod Rahimov",
    email: "dilshod.rahimov@example.uz",
    city: "Tashkent"
  }),
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  filters: {
    search: "",
    category: "ALL",
    city: "ALL",
    sort: "date-asc"
  },
  activeView: "explore",
  carouselIndex: 0,
  carouselTimer: null,
  activeModalEventId: null
};

// DOM References
const els = {
  body: document.body,
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  navBtns: document.querySelectorAll(".nav-btn"),
  views: {
    explore: document.getElementById("exploreView"),
    favorites: document.getElementById("favoritesView"),
    dashboard: document.getElementById("dashboardView")
  },
  cityFilter: document.getElementById("cityFilter"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  categoryPills: document.getElementById("categoryPills"),
  sortSelect: document.getElementById("sortSelect"),
  resultsTitle: document.getElementById("resultsTitle"),
  resultsSubtitle: document.getElementById("resultsSubtitle"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  eventsGrid: document.getElementById("eventsGrid"),
  emptyState: document.getElementById("emptyState"),
  carouselTrack: document.getElementById("carouselTrack"),
  carouselDots: document.getElementById("carouselDots"),
  carouselPrev: document.getElementById("carouselPrev"),
  carouselNext: document.getElementById("carouselNext"),
  heroCarousel: document.getElementById("heroCarousel"),
  favoritesGrid: document.getElementById("favoritesGrid"),
  favoritesEmpty: document.getElementById("favoritesEmpty"),
  clearFavoritesBtn: document.getElementById("clearFavoritesBtn"),
  navFavCount: document.getElementById("navFavCount"),
  navBookingCount: document.getElementById("navBookingCount"),
  cartBadge: document.getElementById("cartBadge"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartDrawerBackdrop: document.getElementById("cartDrawerBackdrop"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartFeeAmount: document.getElementById("cartFeeAmount"),
  cartTotalAmount: document.getElementById("cartTotalAmount"),
  checkoutForm: document.getElementById("checkoutForm"),
  buyerName: document.getElementById("buyerName"),
  buyerEmail: document.getElementById("buyerEmail"),
  eventModal: document.getElementById("eventModal"),
  closeEventModal: document.getElementById("closeEventModal"),
  eventModalContent: document.getElementById("eventModalContent"),
  confirmationModal: document.getElementById("confirmationModal"),
  closeConfirmModal: document.getElementById("closeConfirmModal"),
  confirmationContent: document.getElementById("confirmationContent"),
  statBookingsCount: document.getElementById("statBookingsCount"),
  statTicketsCount: document.getElementById("statTicketsCount"),
  statSpendAmount: document.getElementById("statSpendAmount"),
  statFavoritesCount: document.getElementById("statFavoritesCount"),
  profileForm: document.getElementById("profileForm"),
  profileName: document.getElementById("profileName"),
  profileEmail: document.getElementById("profileEmail"),
  profileCity: document.getElementById("profileCity"),
  bookingsList: document.getElementById("bookingsList"),
  bookingsEmpty: document.getElementById("bookingsEmpty"),
  clearBookingsBtn: document.getElementById("clearBookingsBtn"),
  toastContainer: document.getElementById("toastContainer"),
  brandHome: document.getElementById("brandHome")
};

// Utility Functions
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatUZS(amount) {
  return `${Number(amount || 0).toLocaleString("en-US")} UZS`;
}

function formatEventDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getCountdownParts(isoString) {
  const diff = new Date(isoString).getTime() - Date.now();
  if (diff <= 0) {
    return { expired: true, text: "Event Live / Started" };
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return {
    expired: false,
    text: `${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`
  };
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(6px)";
    toast.style.transition = "all 220ms ease";
    setTimeout(() => toast.remove(), 230);
  }, 2600);
}

// Theme Management
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

// Populate City Selects
function populateCities() {
  UZBEK_CITIES.forEach((city) => {
    const opt1 = document.createElement("option");
    opt1.value = city;
    opt1.textContent = city;
    els.cityFilter.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = city;
    opt2.textContent = city;
    els.profileCity.appendChild(opt2);
  });
}

// View Navigation
function switchView(viewName) {
  state.activeView = viewName;
  els.navBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  Object.entries(els.views).forEach(([key, section]) => {
    section.classList.toggle("active", key === viewName);
  });
  if (viewName === "favorites") renderFavorites();
  if (viewName === "dashboard") renderDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Carousel Rendering & Controls
function renderCarousel() {
  const featured = state.events.filter((e) => e.featured);
  els.carouselTrack.innerHTML = featured
    .map(
      (evt) => `
      <article class="carousel-slide">
        <img src="${evt.image}" alt="${evt.title}" loading="eager" />
        <div class="carousel-overlay">
          <div>
            <div class="carousel-meta-top">
              <span class="badge-cat">${evt.category}</span>
              <span class="badge-city">📍 ${evt.city} • ${evt.venue}</span>
              <span class="badge-city" data-countdown-id="${evt.id}">⏳ ${getCountdownParts(evt.dateISO).text}</span>
            </div>
            <h1 class="carousel-title">${evt.title}</h1>
            <p class="carousel-desc">${evt.description}</p>
          </div>
          <div class="carousel-right">
            <span class="carousel-price">From ${formatUZS(evt.basePrice)}</span>
            <button class="btn btn-primary" data-open-modal="${evt.id}">Select Tickets →</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  els.carouselDots.innerHTML = featured
    .map(
      (_, i) => `
      <button class="carousel-dot ${i === state.carouselIndex ? "active" : ""}" data-slide="${i}" aria-label="Go to featured slide ${i + 1}"></button>
    `
    )
    .join("");

  updateCarouselTransform();
}

function updateCarouselTransform() {
  const featuredCount = state.events.filter((e) => e.featured).length;
  if (featuredCount === 0) return;
  state.carouselIndex = ((state.carouselIndex % featuredCount) + featuredCount) % featuredCount;
  els.carouselTrack.style.transform = `translateX(-${state.carouselIndex * 100}%)`;
  els.carouselDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === state.carouselIndex);
  });
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  state.carouselTimer = setInterval(() => {
    state.carouselIndex += 1;
    updateCarouselTransform();
  }, 5500);
}

function stopCarouselAutoplay() {
  if (state.carouselTimer) {
    clearInterval(state.carouselTimer);
    state.carouselTimer = null;
  }
}

// Filtering & Sorting
function getFilteredEvents() {
  const q = state.filters.search.trim().toLowerCase();
  const cat = state.filters.category;
  const city = state.filters.city;

  const filtered = state.events.filter((evt) => {
    const matchesCat = cat === "ALL" || evt.category === cat;
    const matchesCity = city === "ALL" || evt.city === city;
    const matchesQuery =
      !q ||
      evt.title.toLowerCase().includes(q) ||
      evt.city.toLowerCase().includes(q) ||
      evt.venue.toLowerCase().includes(q) ||
      evt.category.toLowerCase().includes(q) ||
      evt.description.toLowerCase().includes(q);
    return matchesCat && matchesCity && matchesQuery;
  });

  switch (state.filters.sort) {
    case "price-asc":
      filtered.sort((a, b) => a.basePrice - b.basePrice);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.basePrice - a.basePrice);
      break;
    case "featured":
      filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || new Date(a.dateISO) - new Date(b.dateISO));
      break;
    case "date-asc":
    default:
      filtered.sort((a, b) => new Date(a.dateISO) - new Date(b.dateISO));
      break;
  }

  return filtered;
}

// Event Card Template
function createEventCard(evt) {
  const isFav = state.favorites.includes(evt.id);
  const cd = getCountdownParts(evt.dateISO);

  return `
    <article class="event-card" data-event-id="${evt.id}">
      <div class="card-media">
        <img src="${evt.image}" alt="${evt.title}" loading="lazy" />
        <div class="card-top-badges">
          <span class="badge-cat">${evt.category}</span>
          <button
            type="button"
            class="fav-btn ${isFav ? "active" : ""}"
            data-toggle-fav="${evt.id}"
            title="${isFav ? "Remove from favorites" : "Add to favorites"}"
            aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}"
          >${isFav ? "♥" : "♡"}</button>
        </div>
      </div>
      <div class="countdown-strip">
        <span>Starts in</span>
        <strong data-countdown-id="${evt.id}">${cd.text}</strong>
      </div>
      <div class="card-body">
        <div class="card-location">📍 ${evt.city} • ${evt.venue}</div>
        <h3 class="card-title" data-open-modal="${evt.id}">${evt.title}</h3>
        <div class="card-date">🗓️ ${formatEventDate(evt.dateISO)}</div>
        <div class="card-footer">
          <div>
            <span class="price-label">Starting at</span>
            <span class="price-value">${formatUZS(evt.basePrice)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-open-modal="${evt.id}">
            Tickets
          </button>
        </div>
      </div>
    </article>
  `;
}

// Render Events Grid
function renderEventsGrid() {
  const list = getFilteredEvents();
  const hasActiveFilter =
    state.filters.search.trim() !== "" ||
    state.filters.category !== "ALL" ||
    state.filters.city !== "ALL";

  els.resetFiltersBtn.classList.toggle("hidden", !hasActiveFilter);
  els.clearSearchBtn.classList.toggle("hidden", state.filters.search.trim() === "");

  const catLabel = state.filters.category === "ALL" ? "All Categories" : state.filters.category;
  const cityLabel = state.filters.city === "ALL" ? "Uzbekistan" : state.filters.city;
  els.resultsTitle.textContent = `${catLabel} in ${cityLabel}`;
  els.resultsSubtitle.textContent = `${list.length} of ${state.events.length} curated events available`;

  if (list.length === 0) {
    els.eventsGrid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
  } else {
    els.emptyState.classList.add("hidden");
    els.eventsGrid.innerHTML = list.map(createEventCard).join("");
  }
}

// Favorites Management & Render
function toggleFavorite(eventId) {
  const idx = state.favorites.indexOf(eventId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast("Removed from favorites");
  } else {
    state.favorites.push(eventId);
    showToast("Saved to favorites");
  }
  saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
  updateHeaderBadges();
  renderEventsGrid();
  if (state.activeView === "favorites") renderFavorites();
  if (state.activeView === "dashboard") renderDashboard();
  if (state.activeModalEventId === eventId) renderEventModal(eventId);
}

function renderFavorites() {
  const favEvents = state.events.filter((e) => state.favorites.includes(e.id));
  if (favEvents.length === 0) {
    els.favoritesGrid.innerHTML = "";
    els.favoritesEmpty.classList.remove("hidden");
  } else {
    els.favoritesEmpty.classList.add("hidden");
    els.favoritesGrid.innerHTML = favEvents.map(createEventCard).join("");
  }
}

// Event Details & Interactive Ticket Selection Modal
function openEventModal(eventId) {
  state.activeModalEventId = eventId;
  renderEventModal(eventId);
  els.eventModal.classList.remove("hidden");
}

function closeEventModal() {
  state.activeModalEventId = null;
  els.eventModal.classList.add("hidden");
}

function renderEventModal(eventId) {
  const evt = state.events.find((e) => e.id === eventId);
  if (!evt) return;

  const isFav = state.favorites.includes(evt.id);
  const cd = getCountdownParts(evt.dateISO);

  const getTierQty = (tierId) => {
    const found = state.cart.find((c) => c.eventId === evt.id && c.tierId === tierId);
    return found ? found.qty : 0;
  };

  els.eventModalContent.innerHTML = `
    <div>
      <img src="${evt.image}" alt="${evt.title}" class="modal-hero-img" />
      <div class="carousel-meta-top">
        <span class="badge-cat">${evt.category}</span>
        <span class="badge-city">📍 ${evt.city} • ${evt.venue}</span>
      </div>
      <h2 id="modalEventTitle" style="font-size:1.45rem; margin-bottom:0.4rem;">${evt.title}</h2>
      <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:0.75rem;">${evt.description}</p>
      <p style="font-size:0.85rem; color:var(--text-muted);">🗓️ ${formatEventDate(evt.dateISO)}</p>

      <div class="countdown-box">
        <div class="countdown-label">Event Countdown</div>
        <div class="countdown-clock" data-countdown-id="${evt.id}">${cd.text}</div>
      </div>

      <div style="margin-top:1rem; display:flex; gap:0.6rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm" data-toggle-fav="${evt.id}">
          ${isFav ? "♥ Favorited" : "♡ Add to Favorites"}
        </button>
      </div>
    </div>

    <div>
      <h3 style="font-size:1.1rem; margin-bottom:0.25rem;">Interactive Ticket Selection</h3>
      <p style="font-size:0.8rem; color:var(--text-muted);">Adjust ticket quantities below to update your cart instantly (Demo).</p>

      <div class="ticket-tiers">
        ${evt.tiers
          .map((tier) => {
            const qty = getTierQty(tier.id);
            return `
              <div class="tier-box">
                <div>
                  <div class="tier-name">${tier.name}</div>
                  <div class="tier-perk">${tier.perk}</div>
                </div>
                <div>
                  <div class="tier-price">${formatUZS(tier.price)}</div>
                  <div class="qty-stepper">
                    <button type="button" class="qty-btn" data-tier-step="${evt.id}|${tier.id}|-1" aria-label="Decrease ${tier.name}">−</button>
                    <span class="qty-val">${qty}</span>
                    <button type="button" class="qty-btn" data-tier-step="${evt.id}|${tier.id}|1" aria-label="Increase ${tier.name}">+</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <button type="button" class="btn btn-primary btn-block" style="margin-top:1.15rem;" id="modalProceedCartBtn">
        Review Cart & Demo Checkout
      </button>
    </div>
  `;

  document.getElementById("modalProceedCartBtn").addEventListener("click", () => {
    closeEventModal();
    openCartDrawer();
  });
}

// Shopping Cart Logic
function stepTierQuantity(eventId, tierId, delta) {
  const evt = state.events.find((e) => e.id === eventId);
  if (!evt) return;
  const tier = evt.tiers.find((t) => t.id === tierId);
  if (!tier) return;

  const existingIdx = state.cart.findIndex((c) => c.eventId === eventId && c.tierId === tierId);
  if (existingIdx >= 0) {
    const nextQty = state.cart[existingIdx].qty + delta;
    if (nextQty <= 0) {
      state.cart.splice(existingIdx, 1);
    } else {
      state.cart[existingIdx].qty = Math.min(nextQty, 10);
    }
  } else if (delta > 0) {
    state.cart.push({
      eventId: evt.id,
      eventTitle: evt.title,
      city: evt.city,
      dateISO: evt.dateISO,
      tierId: tier.id,
      tierName: tier.name,
      unitPrice: tier.price,
      qty: 1
    });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateHeaderBadges();
  renderCartDrawer();
  if (state.activeModalEventId === eventId) {
    renderEventModal(eventId);
  }
  if (delta > 0) {
    showToast(`Added ${tier.name} (${evt.city}) to cart`);
  }
}

function openCartDrawer() {
  renderCartDrawer();
  els.buyerName.value = els.buyerName.value || state.profile.name || "";
  els.buyerEmail.value = els.buyerEmail.value || state.profile.email || "";
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.cartDrawerBackdrop.classList.remove("hidden");
}

function closeCartDrawer() {
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartDrawerBackdrop.classList.add("hidden");
}

function renderCartDrawer() {
  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="empty-state compact">
        <p>Your ticket cart is empty.</p>
        <button type="button" class="btn btn-primary btn-sm" id="cartBrowseBtn">Explore Events</button>
      </div>
    `;
    document.getElementById("cartBrowseBtn")?.addEventListener("click", () => {
      closeCartDrawer();
      switchView("explore");
    });
    els.cartFeeAmount.textContent = formatUZS(0);
    els.cartTotalAmount.textContent = formatUZS(0);
    return;
  }

  els.cartItemsContainer.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <span>${item.eventTitle}</span>
          <span>${formatUZS(item.unitPrice * item.qty)}</span>
        </div>
        <div style="font-size:0.78rem; color:var(--text-muted);">
          ${item.tierName} • 📍 ${item.city} • ${formatUZS(item.unitPrice)} each
        </div>
        <div class="cart-item-bottom">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-tier-step="${item.eventId}|${item.tierId}|-1">−</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-tier-step="${item.eventId}|${item.tierId}|1">+</button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-remove-cart="${item.eventId}|${item.tierId}">
            Remove
          </button>
        </div>
      </div>
    `
    )
    .join("");

  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const fee = Math.round(subtotal * 0.05);
  const total = subtotal + fee;

  els.cartFeeAmount.textContent = formatUZS(fee);
  els.cartTotalAmount.textContent = formatUZS(total);
}

// Simulated Booking Checkout
function handleDemoCheckout(e) {
  e.preventDefault();
  if (state.cart.length === 0) {
    showToast("Your cart is empty. Select tickets first.");
    return;
  }

  const buyerName = els.buyerName.value.trim();
  const buyerEmail = els.buyerEmail.value.trim();
  const itemsCopy = state.cart.map((i) => ({ ...i }));
  const subtotal = itemsCopy.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const fee = Math.round(subtotal * 0.05);
  const total = subtotal + fee;
  const totalTickets = itemsCopy.reduce((sum, item) => sum + item.qty, 0);

  const booking = {
    ref: `EM-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
    buyerName,
    buyerEmail,
    items: itemsCopy,
    totalTickets,
    subtotal,
    fee,
    total,
    isDemo: true
  };

  state.bookings.unshift(booking);
  state.cart = [];
  saveJSON(STORAGE_KEYS.BOOKINGS, state.bookings);
  saveJSON(STORAGE_KEYS.CART, state.cart);

  updateHeaderBadges();
  renderCartDrawer();
  closeCartDrawer();
  openConfirmationModal(booking);

  if (state.activeView === "dashboard") {
    renderDashboard();
  }
}

function openConfirmationModal(booking) {
  els.confirmationContent.innerHTML = `
    <div class="success-badge">✓</div>
    <h2 id="confirmTitle" style="font-size:1.45rem;">Demo Booking Confirmed</h2>
    <p style="color:var(--text-secondary); font-size:0.9rem; margin-top:0.25rem;">
      Reference: <span class="booking-ref">${booking.ref}</span>
    </p>

    <div class="demo-alert-box">
      <strong>Simulated Functionality Notice:</strong> This is a local demo confirmation. No real tickets were issued and no actual payment in UZS was processed.
    </div>

    <div class="receipt-box">
      <div style="margin-bottom:0.5rem;"><strong>Attendee:</strong> ${booking.buyerName} (${booking.buyerEmail})</div>
      <div style="margin-bottom:0.65rem;">
        ${booking.items
          .map(
            (item) => `
            <div style="display:flex; justify-content:space-between; margin-bottom:0.25rem;">
              <span>${item.qty}× ${item.eventTitle} — <em>${item.tierName}</em> (${item.city})</span>
              <strong>${formatUZS(item.unitPrice * item.qty)}</strong>
            </div>
          `
          )
          .join("")}
      </div>
      <div style="border-top:1px solid var(--border-subtle); padding-top:0.5rem; display:flex; justify-content:space-between; font-size:1rem;">
        <strong>Total Simulated Amount</strong>
        <strong style="color:var(--accent-secondary);">${formatUZS(booking.total)}</strong>
      </div>
    </div>

    <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" id="viewDashboardFromConfirm">View in My Dashboard</button>
      <button type="button" class="btn btn-secondary" id="closeConfirmBtnSecondary">Continue Exploring</button>
    </div>
  `;

  els.confirmationModal.classList.remove("hidden");

  document.getElementById("viewDashboardFromConfirm").addEventListener("click", () => {
    els.confirmationModal.classList.add("hidden");
    switchView("dashboard");
  });
  document.getElementById("closeConfirmBtnSecondary").addEventListener("click", () => {
    els.confirmationModal.classList.add("hidden");
  });
}

// Header Badges & Dashboard Rendering
function updateHeaderBadges() {
  const cartQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  els.cartBadge.textContent = cartQty;
  els.navFavCount.textContent = state.favorites.length;
  els.navBookingCount.textContent = state.bookings.length;
}

function renderDashboard() {
  const totalTickets = state.bookings.reduce((sum, b) => sum + (b.totalTickets || 0), 0);
  const totalSpend = state.bookings.reduce((sum, b) => sum + (b.total || 0), 0);

  els.statBookingsCount.textContent = state.bookings.length;
  els.statTicketsCount.textContent = totalTickets;
  els.statSpendAmount.textContent = formatUZS(totalSpend);
  els.statFavoritesCount.textContent = state.favorites.length;

  els.profileName.value = state.profile.name || "";
  els.profileEmail.value = state.profile.email || "";
  els.profileCity.value = state.profile.city || "Tashkent";

  if (state.bookings.length === 0) {
    els.bookingsList.innerHTML = "";
    els.bookingsEmpty.classList.remove("hidden");
  } else {
    els.bookingsEmpty.classList.add("hidden");
    els.bookingsList.innerHTML = state.bookings
      .map(
        (b) => `
        <div class="booking-card">
          <div>
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.3rem;">
              <span class="booking-ref">${b.ref}</span>
              <span class="demo-tag-inline">Simulated Demo</span>
              <span style="font-size:0.78rem; color:var(--text-muted);">${formatEventDate(b.createdAt)}</span>
            </div>
            <div style="font-weight:700; font-size:0.98rem;">
              ${b.items.map((i) => `${i.qty}× ${i.eventTitle} (${i.tierName})`).join(" • ")}
            </div>
            <div style="font-size:0.82rem; color:var(--text-muted);">
              Attendee: ${b.buyerName} (${b.buyerEmail})
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.75rem; color:var(--text-muted);">${b.totalTickets} ticket(s)</div>
            <div style="font-weight:800; color:var(--accent-secondary); font-size:1rem;">${formatUZS(b.total)}</div>
          </div>
        </div>
      `
      )
      .join("");
  }
}

// Live Countdown Ticker
function updateAllCountdowns() {
  document.querySelectorAll("[data-countdown-id]").forEach((el) => {
    const evt = state.events.find((e) => e.id === el.dataset.countdownId);
    if (!evt) return;
    const parts = getCountdownParts(evt.dateISO);
    if (el.classList.contains("badge-city")) {
      el.textContent = `⏳ ${parts.text}`;
    } else {
      el.textContent = parts.text;
    }
  });
}

// Event Listeners
function bindEvents() {
  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  els.navBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  els.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("explore");
  });

  document.querySelectorAll("[data-jump-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
  });

  // Carousel controls
  els.carouselPrev.addEventListener("click", () => {
    state.carouselIndex -= 1;
    updateCarouselTransform();
  });
  els.carouselNext.addEventListener("click", () => {
    state.carouselIndex += 1;
    updateCarouselTransform();
  });
  els.carouselDots.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (!dot) return;
    state.carouselIndex = Number(dot.dataset.slide);
    updateCarouselTransform();
  });
  els.heroCarousel.addEventListener("mouseenter", stopCarouselAutoplay);
  els.heroCarousel.addEventListener("mouseleave", startCarouselAutoplay);

  // Filters
  els.searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderEventsGrid();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.filters.search = "";
    els.searchInput.value = "";
    renderEventsGrid();
  });

  els.categoryPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    state.filters.category = pill.dataset.category;
    els.categoryPills.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderEventsGrid();
  });

  els.cityFilter.addEventListener("change", (e) => {
    state.filters.city = e.target.value;
    renderEventsGrid();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderEventsGrid();
  });

  const resetAllFilters = () => {
    state.filters = { search: "", category: "ALL", city: "ALL", sort: "date-asc" };
    els.searchInput.value = "";
    els.cityFilter.value = "ALL";
    els.sortSelect.value = "date-asc";
    els.categoryPills.querySelectorAll(".cat-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.category === "ALL");
    });
    renderEventsGrid();
  };

  els.resetFiltersBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  // Delegated clicks for modals, favorites, ticket steppers, and cart
  document.addEventListener("click", (e) => {
    const openModalBtn = e.target.closest("[data-open-modal]");
    if (openModalBtn) {
      openEventModal(openModalBtn.dataset.openModal);
      return;
    }

    const favBtn = e.target.closest("[data-toggle-fav]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.toggleFav);
      return;
    }

    const stepBtn = e.target.closest("[data-tier-step]");
    if (stepBtn) {
      const [eventId, tierId, deltaStr] = stepBtn.dataset.tierStep.split("|");
      stepTierQuantity(eventId, tierId, Number(deltaStr));
      return;
    }

    const removeBtn = e.target.closest("[data-remove-cart]");
    if (removeBtn) {
      const [eventId, tierId] = removeBtn.dataset.removeCart.split("|");
      state.cart = state.cart.filter((c) => !(c.eventId === eventId && c.tierId === tierId));
      saveJSON(STORAGE_KEYS.CART, state.cart);
      updateHeaderBadges();
      renderCartDrawer();
      if (state.activeModalEventId === eventId) renderEventModal(eventId);
      showToast("Removed item from cart");
    }
  });

  // Modal & Drawer Close Handlers
  els.closeEventModal.addEventListener("click", closeEventModal);
  els.eventModal.addEventListener("click", (e) => {
    if (e.target === els.eventModal) closeEventModal();
  });

  els.closeConfirmModal.addEventListener("click", () => els.confirmationModal.classList.add("hidden"));
  els.confirmationModal.addEventListener("click", (e) => {
    if (e.target === els.confirmationModal) els.confirmationModal.classList.add("hidden");
  });

  els.openCartBtn.addEventListener("click", openCartDrawer);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.cartDrawerBackdrop.addEventListener("click", closeCartDrawer);

  els.checkoutForm.addEventListener("submit", handleDemoCheckout);

  // Favorites & Dashboard Actions
  els.clearFavoritesBtn.addEventListener("click", () => {
    state.favorites = [];
    saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    updateHeaderBadges();
    renderFavorites();
    renderEventsGrid();
    showToast("Cleared favorite events");
  });

  els.profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile = {
      name: els.profileName.value.trim(),
      email: els.profileEmail.value.trim(),
      city: els.profileCity.value
    };
    saveJSON(STORAGE_KEYS.PROFILE, state.profile);
    showToast("Demo attendee profile saved");
  });

  els.clearBookingsBtn.addEventListener("click", () => {
    state.bookings = [];
    saveJSON(STORAGE_KEYS.BOOKINGS, state.bookings);
    updateHeaderBadges();
    renderDashboard();
    showToast("Cleared simulated booking history");
  });

  // Escape key closes active modal or drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeEventModal();
      closeCartDrawer();
      els.confirmationModal.classList.add("hidden");
    }
  });
}

// Initialization
function init() {
  applyTheme(state.theme);
  populateCities();
  renderCarousel();
  startCarouselAutoplay();
  renderEventsGrid();
  updateHeaderBadges();
  bindEvents();
  setInterval(updateAllCountdowns, 1000);
}

init();