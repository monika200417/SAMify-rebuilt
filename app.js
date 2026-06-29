const heroWords = ["Think Digital.", "Build Smarter.", "Scale Globally.", "Deliver Value."];

const pillars = [
  {
    number: "001",
    title: "Core Development",
    subtitle: "Web & Mobile Engineering",
    body: "Full-stack custom web with React, Next.js, Node.js, Python & PHP. Scalable mobile with Flutter, React Native, Swift & Kotlin.",
    tags: ["React", "Next.js", "Node.js", "Flutter", "Python"],
    accent: "#77f4f3"
  },
  {
    number: "002",
    title: "Intuitive UX/UI Design",
    subtitle: "Human-centered Digital Craft",
    body: "End-to-end design systems - wireframing, hi-fi prototyping, and design-to-dev handoffs via Figma & Adobe XD.",
    tags: ["Figma", "Adobe XD", "Design Systems", "Prototyping"],
    accent: "#885cff"
  },
  {
    number: "003",
    title: "Growth & Optimization",
    subtitle: "AI-driven Marketing Engine",
    body: "AI SEO, SEM, Google & Meta Ads, and Social Media that generate compounding organic growth.",
    tags: ["AI SEO", "SEM", "Google Ads", "SMM"],
    accent: "#df4ff2"
  },
  {
    number: "004",
    title: "Digital Marketing",
    subtitle: "Strategic Brand Scaling",
    body: "High-ROI Search Engine Marketing, Google & Meta paid ads, custom lead generation, and social branding.",
    tags: ["Google Ads", "Meta Ads", "Branding", "SEO", "SEM"],
    accent: "#7af5c8"
  },
  {
    number: "005",
    title: "Global Operations & ITES",
    subtitle: "BPO - Data - Virtual Ops",
    body: "Scalable back-office: BPO, precision data entry, CRM management, lead gen, and virtual technical assistance.",
    tags: ["BPO", "Data Entry", "CRM", "Lead Gen"],
    accent: "#f5c15c"
  }
];

const projects = [
  {
    title: "School ERP System",
    category: "Education Management Platform",
    year: "2024",
    description: "Comprehensive cloud-based School ERP managing 1,200+ students across 3 campuses - admissions, attendance, fees, and reporting.",
    tags: ["Node.js", "PostgreSQL", "Figma"],
    result: "Reduced admin workload by 68%, fee collection accuracy hit 99.8%, adopted across 3 campuses.",
    accent: "#77f4f3",
    stats: [
      ["1,284", "Students Active"],
      ["84", "Teachers Online"],
      ["99.8%", "Fee Accuracy"]
    ],
    tableTitle: "School Command Center",
    rows: [
      ["Admissions", "284 new", "Parent portal", "Live"],
      ["Attendance", "96%", "3 campuses", "Synced"],
      ["Fee Desk", "Rs 12.8L", "Today", "Cleared"],
      ["Transport", "42 routes", "GPS enabled", "Active"]
    ]
  },
  {
    title: "Vizag Port Logistics",
    category: "Logistics Web App",
    year: "2024",
    description: "Real-time cargo tracking and berth scheduling platform for port logistics management.",
    tags: ["Next.js", "Python", "MongoDB"],
    result: "40% faster vessel turnaround, paperless operations across 6 departments.",
    accent: "#885cff",
    stats: [
      ["14", "Vessels Active"],
      ["8", "Berths Available"],
      ["2,340T", "Cargo Today"]
    ],
    tableTitle: "Live Vessel Tracker",
    rows: [
      ["MV Vizag Star", "Berth 3", "Iron Ore - 850T", "Unloading"],
      ["MV Krishna Bay", "Berth 7", "Containers - 420T", "Loading"],
      ["MV Godavari", "Berth 1", "Coal - 1,200T", "Waiting"],
      ["MV Srikakulam", "Berth 9", "Fertiliser - 600T", "Berthed"]
    ]
  },
  {
    title: "FarmerConnect AP",
    category: "Mobile App - Agritech",
    year: "2023",
    description: "Bilingual Telugu/English mobile app connecting 12,000+ AP farmers directly to buyers, crop advisory, and government schemes.",
    tags: ["Flutter", "Firebase", "GCP"],
    result: "Rs 2.3 Cr in direct farmer transactions within 4 months of launch.",
    accent: "#df4ff2",
    stats: [
      ["12K+", "Farmers"],
      ["Rs 2.3Cr", "Direct Sales"],
      ["96%", "Advisory Opens"]
    ],
    tableTitle: "Crop Marketplace",
    rows: [
      ["Mango", "Chittoor", "42 tons", "Matched"],
      ["Chilli", "Guntur", "18 tons", "Quoted"],
      ["Paddy", "Godavari", "76 tons", "In transit"],
      ["Turmeric", "Kadapa", "12 tons", "Verified"]
    ]
  },
  {
    title: "Rushikonda Resort",
    category: "Hospitality Booking Platform",
    year: "2023",
    description: "End-to-end booking platform with dynamic pricing, room management, and integrated payment gateway.",
    tags: ["React", "Node.js", "Stripe"],
    result: "Online bookings up 220%, revenue from direct bookings increased 3x.",
    accent: "#f5c15c",
    stats: [
      ["28", "Rooms Available"],
      ["Rs 85K", "Revenue Today"],
      ["94%", "Occupancy"]
    ],
    tableTitle: "Today's Bookings",
    rows: [
      ["Arjun Sharma", "Sea View Suite", "Rs 4,500", "Check-in"],
      ["Priya Reddy", "Deluxe Room", "Rs 2,800", "Booked"],
      ["Venkat Rao", "Beach Cottage", "Rs 6,200", "Check-out"]
    ]
  },
  {
    title: "Tirupati SME Hub",
    category: "B2B E-commerce Portal",
    year: "2024",
    description: "B2B marketplace for 500+ local SMEs to list products, manage orders, and connect with wholesale buyers across AP.",
    tags: ["Next.js", "Stripe", "Algolia"],
    result: "500+ SMEs onboarded in 60 days, Rs 1.8 Cr GMV in first quarter.",
    accent: "#7af5c8",
    stats: [
      ["500+", "SMEs Active"],
      ["Rs 1.8Cr", "Quarter GMV"],
      ["3,200", "Orders"]
    ],
    tableTitle: "B2B Order Flow",
    rows: [
      ["Handlooms", "Vizag buyer", "84 units", "Packed"],
      ["Temple Brass", "Retail chain", "120 units", "Paid"],
      ["Food Staples", "Hostel group", "2.4 tons", "Dispatched"],
      ["Crafts", "Export lead", "38 cartons", "Quoted"]
    ]
  },
  {
    title: "DigiPulse Marketing",
    category: "Digital Growth Engine",
    year: "2024",
    description: "End-to-end SEO, paid media, and automated growth campaigns with analytics dashboards.",
    tags: ["Google Ads", "Meta Ads", "SEO", "Analytics"],
    result: "Clients saw avg. 340% increase in organic reach within 3 months.",
    accent: "#df4ff2",
    stats: [
      ["340%", "Organic Reach"],
      ["6x", "Growth Return"],
      ["24/7", "Reports"]
    ],
    tableTitle: "Growth Campaigns",
    rows: [
      ["Search Ads", "Rs 4.2L spend", "8.6x ROAS", "Scaling"],
      ["SEO Sprint", "42 keywords", "Top 10", "Active"],
      ["Meta Funnel", "13 creatives", "2.1% CTR", "Testing"],
      ["Analytics", "Live board", "Daily sync", "Online"]
    ]
  }
];

const differences = [
  {
    title: "Enterprise Architecture",
    body: "Built for 10x scale from day one - clean codebases, documented APIs, and reliable cloud infra.",
    icon: "E",
    accent: "#f5c15c"
  },
  {
    title: "Timezone Overlap",
    body: "IST, EST, and GMT coverage. Your team always has someone live - no overnight blockers.",
    icon: "G",
    accent: "#77f4f3"
  },
  {
    title: "Senior-Only Teams",
    body: "No juniors on production code. Every engagement is staffed with 4+ year domain specialists.",
    icon: "S",
    accent: "#df4ff2"
  },
  {
    title: "Data-First Decisions",
    body: "Every design, copy, and ad decision is backed by analytics, A/B tests, and conversion data.",
    icon: "D",
    accent: "#7af5c8"
  },
  {
    title: "NDA on Day One",
    body: "Mutual NDAs signed before any scoping begins. Your IP, data, and strategy stay protected.",
    icon: "L",
    accent: "#f5c15c"
  },
  {
    title: "No Agency Bloat",
    body: "Direct access to the people building your product - no layers, no scripts, and no bureaucracy.",
    icon: "N",
    accent: "#885cff"
  }
];

const testimonials = [
  {
    initials: "SR",
    name: "Dr. Suresh Kumar Reddy",
    role: "Chairman, St. Paul's English Medium School",
    location: "Vijayawada, AP",
    quote: "SAMify built our School ERP from scratch in 14 weeks. 1,200 students, 84 teachers, 3 campuses - managed from one screen. The team understood our Telugu-medium challenges and delivered beyond expectations.",
    accent: "#77f4f3"
  },
  {
    initials: "PD",
    name: "Padmavathi Devi",
    role: "MD, Vizag Textiles & Handlooms",
    location: "Visakhapatnam, AP",
    quote: "Our e-commerce platform saw a 3x increase in direct orders within 90 days. SAMify redesigned our entire buying experience - clean, fast, and beautifully crafted. Truly a Vizag gem.",
    accent: "#885cff"
  },
  {
    initials: "RR",
    name: "Ravi Shankar Rao",
    role: "Operations Director, Coastal Data Services",
    location: "Kakinada, AP",
    quote: "We hired SAMify for our ITES data operations and CRM migration. They processed 400,000+ records with 99.6% accuracy. Professional, on-time, and completely transparent about every step.",
    accent: "#df4ff2"
  },
  {
    initials: "AL",
    name: "Anitha Lakshmi",
    role: "Founder, Shoreline Travel Collective",
    location: "Rushikonda, AP",
    quote: "Our tourism booking portal went live in 8 weeks. SAMify built a beautiful bilingual site that tripled our online bookings during peak season. Working with a local Vizag team was a huge advantage.",
    accent: "#7af5c8"
  }
];

const team = [
  {
    initials: "AB",
    name: "Abhishake",
    role: "CEO & Founder",
    skills: "Vision - Strategy - Leadership",
    tag: "Founder",
    accent: "#77f4f3"
  },
  {
    initials: "PA",
    name: "Pallavi",
    role: "Managing Director",
    skills: "Operations - Growth - Partnerships",
    tag: "Director",
    accent: "#885cff"
  },
  {
    initials: "BE",
    name: "Benhur",
    role: "Chief Technical Officer",
    skills: "Architecture - Engineering - AI",
    tag: "CTO",
    accent: "#df4ff2"
  },
  {
    initials: "VA",
    name: "Vamsi",
    role: "Head of Design & Engineering",
    skills: "UX/UI - Frontend - Brand Systems",
    tag: "Head",
    accent: "#f5c15c"
  },
  {
    initials: "PR",
    name: "Prabhu",
    role: "Head of Engineering",
    skills: "Backend - Infra - DevOps",
    tag: "Head",
    accent: "#7af5c8"
  }
];

const state = {
  portfolioIndex: 0,
  differenceIndex: 0
};

function setAccent(element, color) {
  element.style.setProperty("--accent", color);
}

function createTag(tag) {
  return `<span class="tag">${tag}</span>`;
}

function renderPillars() {
  const grid = document.getElementById("pillarGrid");
  grid.innerHTML = pillars
    .map((item) => `
      <article class="pillar-card" style="--accent:${item.accent}">
        <span class="card-number">${item.number}</span>
        <span class="mini-line"></span>
        <h3>${item.title}</h3>
        <h4>${item.subtitle}</h4>
        <p>${item.body}</p>
        <div class="tag-row">${item.tags.map(createTag).join("")}</div>
      </article>
    `)
    .join("");
}

function renderProjects() {
  const track = document.getElementById("portfolioTrack");
  track.innerHTML = projects
    .map((project, index) => `
      <article class="portfolio-card" style="--accent:${project.accent}" data-year="${project.year}" data-index="${index}">
        <small>${String(index + 1).padStart(2, "0")} &nbsp; ${project.category}</small>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tag-row">${project.tags.map(createTag).join("")}</div>
        <div class="result-note">✓ ${project.result}</div>
        <span class="view-preview">View Preview <b>-></b></span>
      </article>
    `)
    .join("");
  track.querySelectorAll(".portfolio-card").forEach((card) => {
    card.addEventListener("click", () => openProject(Number(card.dataset.index)));
  });
  renderDots("portfolioDots", projects.length, state.portfolioIndex);
}

function renderDifferences() {
  const track = document.getElementById("differenceTrack");
  track.innerHTML = differences
    .map((item, index) => `
      <article class="difference-card" style="--accent:${item.accent}" data-index="${String(index + 1).padStart(2, "0")}">
        <span class="difference-icon">${item.icon}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
        <span class="tag">SAMify</span>
      </article>
    `)
    .join("");
  renderDots("differenceDots", differences.length, state.differenceIndex);
}

function renderTestimonials() {
  const grid = document.getElementById("testimonialGrid");
  grid.innerHTML = testimonials
    .map((client) => `
      <article class="testimonial-card" style="--accent:${client.accent}">
        <span class="quote-mark">"</span>
        <p>"${client.quote}"</p>
        <div class="client-row">
          <div class="client-id">
            <span class="initials">${client.initials}</span>
            <div>
              <h3>${client.name}</h3>
              <small>${client.role}</small>
              <small>${client.location}</small>
            </div>
          </div>
          <span class="stars">★★★★★</span>
        </div>
      </article>
    `)
    .join("");
}

function renderTeam() {
  const grid = document.getElementById("teamGrid");
  grid.innerHTML = team
    .map((person) => `
      <article class="team-card" style="--accent:${person.accent}">
        <span class="photo-slot" data-initials="${person.initials}"></span>
        <h3>${person.name}</h3>
        <p>${person.role}</p>
        <p class="skill-line">${person.skills}</p>
        <span class="role-tag">${person.tag}</span>
      </article>
    `)
    .join("");
}

function renderDots(id, total, active) {
  const dots = document.getElementById(id);
  dots.innerHTML = Array.from({ length: total }, (_, index) => `<i class="${index === active ? "active" : ""}"></i>`).join("");
}

function moveCarousel(type, direction) {
  const track = document.getElementById(type === "portfolio" ? "portfolioTrack" : "differenceTrack");
  const cards = track.children.length;
  const key = type === "portfolio" ? "portfolioIndex" : "differenceIndex";
  state[key] = Math.max(0, Math.min(cards - 1, state[key] + direction));
  const card = track.children[state[key]];
  card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  renderDots(type === "portfolio" ? "portfolioDots" : "differenceDots", cards, state[key]);
}

function openProject(index) {
  const project = projects[index];
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("projectModalTitle");
  const body = document.getElementById("projectModalBody");

  title.textContent = project.title;
  body.style.setProperty("--accent", project.accent);
  body.innerHTML = `
    <div class="modal-meta">
      <span class="modal-category">${project.category}</span>
      ${project.tags.map(createTag).join("")}
    </div>
    <div class="preview-alert">✓ ${project.result}</div>
    <p class="modal-category">Live project preview</p>
    <div class="preview-grid">
      ${project.stats.map(([value, label]) => `<article><strong>${value}</strong><span>${label}</span></article>`).join("")}
    </div>
    <div class="preview-table">
      <h4>${project.tableTitle}</h4>
      ${project.rows.map((row) => `
        <div class="preview-row">
          <span>${row[0]}</span>
          <span>${row[1]}</span>
          <span>${row[2]}</span>
          <span class="status-pill">${row[3]}</span>
        </div>
      `).join("")}
    </div>
  `;

  openModal(modal);
}

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop.open").forEach((modal) => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function initHeroRotation() {
  const word = document.querySelector(".hero-word");
  let index = 0;
  setInterval(() => {
    index = (index + 1) % heroWords.length;
    word.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(10px)" }
      ],
      { duration: 180, easing: "ease", fill: "forwards" }
    ).onfinish = () => {
      word.textContent = heroWords[index];
      word.animate(
        [
          { opacity: 0, transform: "translateY(-10px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 260, easing: "ease", fill: "forwards" }
      );
    };
  }, 2100);
}

function initInteractions() {
  document.querySelectorAll("[data-carousel]").forEach((button) => {
    button.addEventListener("click", () => moveCarousel(button.dataset.carousel, Number(button.dataset.dir)));
  });

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openModal(document.getElementById(button.dataset.open)));
  });

  document.querySelectorAll("[data-close], .modal-backdrop").forEach((element) => {
    element.addEventListener("click", (event) => {
      if (event.target === element || event.target.hasAttribute("data-close")) closeModals();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModals();
  });

  const navWrap = document.querySelector(".nav-wrap");
  const menuToggle = document.querySelector(".menu-toggle");
  menuToggle.addEventListener("click", () => {
    const open = navWrap.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-links a, .nav-actions a").forEach((link) => {
    link.addEventListener("click", () => {
      navWrap.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const chatToggle = document.getElementById("chatToggle");
  const chatPanel = document.getElementById("chatPanel");
  chatToggle.addEventListener("click", () => chatPanel.classList.toggle("open"));

  document.querySelectorAll("#serviceChips button").forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("formNote").textContent = "Message queued - SAMify will respond within 24 hours.";
  });
}

renderPillars();
renderProjects();
renderDifferences();
renderTestimonials();
renderTeam();
initHeroRotation();
initInteractions();
