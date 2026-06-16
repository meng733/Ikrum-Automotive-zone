/* ==========================================================================
   IKRAM AUTOMOTIVE LIVE DATA ENGINE & VIEW CONTROLLER
   ========================================================================== */

// --- 1. MOCK DATABASE (Live Synchronized State) ---
const mockDb = {
  customers: [
    {
      id: "C-01",
      name: "Sarah Jenkins",
      email: "sarah.jenkins@gmail.com",
      phone: "(408) 555-0192",
      vehicles: [
        { make: "2021 Porsche 911 Carrera S", vin: "WP0AB2A92MS12890" },
        { make: "2018 Porsche Macan GTS", vin: "WP1AB2A98JS34291" },
      ],
      spend: 4850,
      status: "Active",
    },
    {
      id: "C-02",
      name: "David Chen",
      email: "d.chen@novatech.io",
      phone: "(650) 555-9831",
      vehicles: [
        { make: "2023 Tesla Model Y Performance", vin: "5YJYGDEE6PF99281" },
      ],
      spend: 1200,
      status: "Active",
    },
    {
      id: "C-03",
      name: "Robert Novak",
      email: "rob.novak@novakcapital.com",
      phone: "(415) 555-8822",
      vehicles: [{ make: "2019 Audi R8 V10 Plus", vin: "WU1BU4GE7KA90821" }],
      spend: 8900,
      status: "Active",
    },
    {
      id: "C-04",
      name: "Jessica Miller",
      email: "jess.miller@designstudio.co",
      phone: "(408) 555-2244",
      vehicles: [{ make: "2020 BMW M4 Competition", vin: "WBA3R9C52LK89128" }],
      spend: 3200,
      status: "Active",
    },
    {
      id: "C-05",
      name: "Tom Harrison",
      email: "t.harrison@ventures.com",
      phone: "(510) 555-1100",
      vehicles: [
        { make: "2022 Land Rover Defender 110", vin: "SALWN2RE3NA89128" },
      ],
      spend: 5400,
      status: "Active",
    },
    {
      id: "C-06",
      name: "Elena Rostova",
      email: "elena.r@luxmotors.com",
      phone: "(415) 555-7733",
      vehicles: [
        { make: "2018 Mercedes-Benz AMG GT C", vin: "WDDFJ4GB2JA77812" },
      ],
      spend: 11200,
      status: "Active",
    },
    {
      id: "C-07",
      name: "Ethan Hunt",
      email: "ethan@imf.agency",
      phone: "(707) 555-0007",
      vehicles: [
        { make: "2024 Ford Mustang Dark Horse", vin: "1FA6P8CF8R528901" },
      ],
      spend: 450,
      status: "Active",
    },
    {
      id: "C-08",
      name: "Marcus Aurelius",
      email: "emperor@meditations.com",
      phone: "(408) 555-1900",
      vehicles: [
        { make: "2023 Porsche Taycan Turbo S", vin: "WP0AB2A99NS22891" },
      ],
      spend: 1800,
      status: "Active",
    },
  ],

  mechanics: [
    {
      id: "M-01",
      name: "Alex Mercer",
      role: "Senior Master Tech",
      specialty: "Forced Induction",
      efficiency: 98,
      activeJobs: 2,
    },
    {
      id: "M-02",
      name: "Marcus Vance",
      role: "EV Specialist",
      specialty: "High Voltage Systems",
      efficiency: 94,
      activeJobs: 2,
    },
    {
      id: "M-03",
      name: "Lucas Sterling",
      role: "Drivetrain Lead",
      specialty: "Performance Gearboxes",
      efficiency: 96,
      activeJobs: 2,
    },
    {
      id: "M-04",
      name: "Elena Thorne",
      role: "Chassis & Suspension",
      specialty: "Suspension Geometry",
      efficiency: 91,
      activeJobs: 1,
    },
  ],

  orders: [
    {
      id: "IK-3001",
      customerId: "C-01",
      vehicle: "2021 Porsche 911 Carrera S",
      service: "Engine Diagnostics & Repair",
      status: "Diagnosing",
      mechanicId: "M-01",
      priority: "Urgent",
      price: 1850,
      notes:
        "Client reports intermittent cylinder misfire at high RPM (>5000 RPM). Hook up ECU telemetrics and verify coil packs.",
      estCompletion: "Today, 4:00 PM",
      checklist: [
        { text: "OBD scan diagnostics", done: true },
        { text: "Verify cylinder 3 & 5 voltage", done: false },
        { text: "Swap coil packs for test run", done: false },
        { text: "Dyno performance validation", done: false },
      ],
    },
    {
      id: "IK-3002",
      customerId: "C-02",
      vehicle: "2023 Tesla Model Y Performance",
      service: "EV Battery & Electrical Systems Diagnostics",
      status: "Repair In Progress",
      mechanicId: "M-02",
      priority: "Standard",
      price: 1200,
      notes:
        "HV battery coolant loop inspection requested. Run thermal imaging sweep under load.",
      estCompletion: "Tomorrow, 11:30 AM",
      checklist: [
        { text: "High voltage safety lock", done: true },
        { text: "Thermal sweep under diagnostic load", done: true },
        { text: "Flush coolant valve seals", done: false },
        { text: "Re-pressure test coolant line", done: false },
      ],
    },
    {
      id: "IK-3003",
      customerId: "C-03",
      vehicle: "2019 Audi R8 V10 Plus",
      service: "Dual-Clutch & Manual Transmission Overhaul",
      status: "Waiting for Parts",
      mechanicId: "M-03",
      priority: "Urgent",
      price: 3400,
      notes:
        "Dual-clutch solenoid engagement delay. Awaiting shipment of replacement OEM solenoid valve block from Germany.",
      estCompletion: "June 2, 2:00 PM",
      checklist: [
        { text: "Gearbox drop & case seal inspection", done: true },
        { text: "Solenoid valve electrical test", done: true },
        { text: "Install replacement solenoid kit", done: false },
        { text: "Fluid flush & ECU calibration", done: false },
      ],
    },
    {
      id: "IK-3004",
      customerId: "C-04",
      vehicle: "2020 BMW M4 Competition",
      service: "Performance Braking Systems",
      status: "Completed",
      mechanicId: "M-01",
      priority: "Standard",
      price: 1450,
      notes:
        "Swap out worn front rotors with ceramic composite rotors. Flush system with high-boiling point brake fluid.",
      estCompletion: "Completed",
      checklist: [
        { text: "Measure runout on hub", done: true },
        { text: "Install carbon-ceramic rotors", done: true },
        { text: "Brake line fluid purge", done: true },
        { text: "Bedding-in test drive runs", done: true },
      ],
    },
    {
      id: "IK-3005",
      customerId: "C-05",
      vehicle: "2022 Land Rover Defender 110",
      service: "High-Speed Tire Balancing & Alignment",
      status: "Pending",
      mechanicId: "M-04",
      priority: "Scheduled",
      price: 480,
      notes:
        "Slight steering wheel vibratory feedback noticed at 65-70 MPH. Align active air suspension profiles.",
      estCompletion: "Today, 5:00 PM",
      checklist: [
        { text: "Check tire wear indicators", done: false },
        { text: "Run computerized laser alignment", done: false },
        { text: "Recalibrate air suspension module", done: false },
      ],
    },
    {
      id: "IK-3006",
      customerId: "C-06",
      vehicle: "2018 Mercedes-Benz AMG GT C",
      service: "Engine Diagnostics & Repair",
      status: "Repair In Progress",
      mechanicId: "M-03",
      priority: "Urgent",
      price: 5600,
      notes:
        "Twin-turbo oil feed pipe leaking seal. Requires radiator frame service access drop.",
      estCompletion: "May 28, 3:00 PM",
      checklist: [
        { text: "Depressurize intake system", done: true },
        { text: "Drop radiator core frame", done: true },
        { text: "Extract leaking oil line gaskets", done: false },
        { text: "Replace seals & pressure test", done: false },
      ],
    },
    {
      id: "IK-3007",
      customerId: "C-07",
      vehicle: "2024 Ford Mustang Dark Horse",
      service: "Precision Oil & Fluid Service",
      status: "Delivered",
      mechanicId: "M-01",
      priority: "Scheduled",
      price: 450,
      notes:
        "First 500-mile break-in oil change. Run oil analysis block on initial metal density parameters.",
      estCompletion: "Delivered",
      checklist: [
        { text: "Drain initial break-in engine oil", done: true },
        { text: "Examine filter magnet deposits", done: true },
        { text: "Refill with Motul performance lube", done: true },
        { text: "Reset diagnostic cluster indicator", done: true },
      ],
    },
  ],

  notifications: [
    {
      id: "N-01",
      title: "Parts Shipment Delivered",
      desc: "Audi R8 solenoid block arrived from Germany. Reallocate task.",
      time: "10 mins ago",
      read: false,
      type: "delivery",
    },
    {
      id: "N-02",
      title: "Action Required: Quote Approval",
      desc: "Client Sarah Jenkins requested dynamic OBD log files before engine drop.",
      time: "42 mins ago",
      read: false,
      type: "approval",
    },
    {
      id: "N-03",
      title: "Diagnostic Flag Triggered",
      desc: "Bay #02 sensor indicates high voltage charger coil temperature alert.",
      time: "2 hrs ago",
      read: true,
      type: "system",
    },
  ],

  testimonials: [
    {
      quote:
        "Ikram Automotive completely changed my perspective on supercar maintenance. The real-time telematics dashboard allowed me to monitor my GT3 RS diagnostics from my office. Absolutely flawless execution.",
      author: "Sarah Jenkins",
      vehicle: "2021 Porsche 911 GT3 RS",
    },
    {
      quote:
        "Finding a shop that genuinely understands double-clutch transmission telemetry is rare. Lucas Novak and the team rebuilt my R8 gearbox with surgical precision. Best workshop UX I have ever seen.",
      author: "Robert Novak",
      vehicle: "2019 Audi R8 V10",
    },
    {
      quote:
        "Enterprise grade operations. They handled our logistics fleet alignment and high-voltage calibrations seamlessly. Fully digitized billing and visual status reports.",
      author: "Jessica Miller",
      vehicle: "2020 BMW M4 Competiton",
    },
  ],
};

// --- 2. PRESENTATION DECK CONTROLLER (Router & Globals) ---
let activeView = "admin-dashboard";
let charts = {};
let selectedCustomerId = null;
let selectedMechanicId = "M-01";
let laborTimerInterval = null;
let laborSeconds = 0;

document.addEventListener("DOMContentLoaded", () => {
  // Inject Lucide icons on page load
  lucide.createIcons();

  // Bind presentation toolbar selector
  document.getElementById("screen-selector").addEventListener("change", (e) => {
    switchView(e.target.value);
  });

  // Bind mobile view toggle
  document.getElementById("toggle-responsive").addEventListener("click", () => {
    const appViewport = document.getElementById("app-viewport");
    const btn = document.getElementById("toggle-responsive");
    if (appViewport.classList.contains("viewport-desktop")) {
      appViewport.classList.replace("viewport-desktop", "viewport-mobile");
      btn.classList.add("active");
    } else {
      appViewport.classList.replace("viewport-mobile", "viewport-desktop");
      btn.classList.remove("active");
    }
  });

  // Setup public-facing elements
  initBeforeAfterSlider();
  initTestimonialsSlider();
  initSparklineChart();

  // Set active sidebar view event listeners
  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.getAttribute("data-view");
      switchSidebarView(view);
    });
  });

  // Trigger initial render of views
  renderAllViews();

  // Auto-select first customer for the HUD details
  if (mockDb.customers.length > 0) {
    selectCustomer(mockDb.customers[0].id);
  }
});

// View switcher for Presentation Selector
function switchView(viewName) {
  activeView = viewName;

  // Update toolbar selection just in case it was triggered via code
  document.getElementById("screen-selector").value = viewName;

  // Define shell layouts
  const publicLayout = document.getElementById("public-layout");
  const internalLayout = document.getElementById("internal-layout");
  const loginLayout = document.getElementById("view-login");

  // Hide all subviews
  document.querySelectorAll(".subview").forEach((view) => {
    view.classList.add("hidden");
  });

  // Handle high-level shell layout switching
  if (
    ["landing", "services", "tracking", "about", "contact"].includes(viewName)
  ) {
    publicLayout.classList.remove("hidden");
    internalLayout.classList.add("hidden");
    loginLayout.classList.add("hidden");

    document.getElementById(`view-${viewName}`).classList.remove("hidden");

    // Update public nav active link
    document.querySelectorAll(".public-nav .nav-link").forEach((link) => {
      if (link.getAttribute("data-view") === viewName) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  } else if (viewName === "login") {
    publicLayout.classList.add("hidden");
    internalLayout.classList.add("hidden");
    loginLayout.classList.remove("hidden");
  } else {
    // Internal Dashboards
    publicLayout.classList.add("hidden");
    internalLayout.classList.remove("hidden");
    loginLayout.classList.add("hidden");

    document.getElementById(`view-${viewName}`).classList.remove("hidden");

    // Match sidebar active styling
    document.querySelectorAll(".sidebar-link").forEach((link) => {
      if (link.getAttribute("data-view") === viewName) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  // Dynamic renders on entry
  if (viewName === "admin-dashboard") {
    initAdminCharts();
  } else if (viewName === "analytics") {
    initAnalyticsCharts();
  } else if (viewName === "tracking") {
    executeTrackingSearch();
  }

  // Refresh icons inside any dynamically updated view
  lucide.createIcons();
}

// Sidebar link routing helper
function switchSidebarView(viewName) {
  switchView(viewName);
}

// --- 3. CORE VIEW RENDERING ENGINES ---
function renderAllViews() {
  renderAdminDashboard();
  renderCustomersView();
  renderKanbanBoard();
  renderMechanicView();
  renderNotifications();
  populateSelectDropdowns();
}

// Populates select dropdown elements in modals
function populateSelectDropdowns() {
  const customerSelect = document.getElementById("order-customer");
  const mechanicSelect = document.getElementById("order-mechanic");
  const mechSwitchSelect = document.getElementById("mechanic-selector-switch");

  if (customerSelect) {
    customerSelect.innerHTML = mockDb.customers
      .map(
        (c) =>
          `<option value="${c.id}">${c.name} (${c.vehicles[0].make})</option>`,
      )
      .join("");
  }
  if (mechanicSelect) {
    mechanicSelect.innerHTML = mockDb.mechanics
      .map((m) => `<option value="${m.id}">${m.name} - ${m.specialty}</option>`)
      .join("");
  }
  if (mechSwitchSelect) {
    mechSwitchSelect.innerHTML = mockDb.mechanics
      .map(
        (m) =>
          `<option value="${m.id}" ${m.id === selectedMechanicId ? "selected" : ""}>Technician: ${m.name}</option>`,
      )
      .join("");
  }
}

// RENDER: Admin Dashboard View
function renderAdminDashboard() {
  // Calculate values
  const totalRevenue = mockDb.orders.reduce(
    (sum, order) => sum + order.price,
    0,
  );
  const activeOrders = mockDb.orders.filter(
    (o) => !["Delivered", "Completed"].includes(o.status),
  ).length;

  // Populate cards
  document.getElementById("kpi-revenue").innerText =
    `$${totalRevenue.toLocaleString()}`;
  document.getElementById("kpi-active-orders").innerText = activeOrders;
  document.getElementById("sidebar-order-badge").innerText = activeOrders;

  const countBays = mockDb.orders.filter(
    (o) => o.status === "Diagnosing",
  ).length;
  document.getElementById("kpi-active-bays-label").innerText =
    `${countBays} diagnostic bays in active test`;
  document.getElementById("stats-bays").innerText = String(countBays).padStart(
    2,
    "0",
  );

  // Populate active bays list
  const bayHudContainer = document.getElementById("bay-hud-container");
  const activeBays = mockDb.orders.filter((o) =>
    ["Diagnosing", "Repair In Progress", "Waiting for Parts"].includes(
      o.status,
    ),
  );

  if (bayHudContainer) {
    if (activeBays.length === 0) {
      bayHudContainer.innerHTML = `
                <div class="empty-state-card">
                    <i data-lucide="shield-alert"></i>
                    <h4>No active bays occupied.</h4>
                </div>`;
    } else {
      bayHudContainer.innerHTML = activeBays
        .slice(0, 4)
        .map((order, idx) => {
          const statusIndicators = {
            Diagnosing: "status-indicator-purple",
            "Repair In Progress": "status-indicator-orange",
            "Waiting for Parts": "status-indicator-red",
          };
          return `
                    <div class="bay-hud-item">
                        <div class="bay-num-block">
                            <span class="bay-label">BAY</span>
                            <span class="bay-num">0${idx + 1}</span>
                        </div>
                        <div class="bay-vehicle-info">
                            <span class="bay-car-name">${order.vehicle}</span>
                            <span class="bay-diagnose-detail">${order.service}</span>
                        </div>
                        <div class="bay-actions">
                            <span class="status-indicator-dot ${statusIndicators[order.status] || ""}"></span>
                            <button class="btn btn-outline btn-sm" onclick="switchView('tracking'); document.getElementById('tracking-input').value = '${order.id}'; executeTrackingSearch();">HUD</button>
                        </div>
                    </div>`;
        })
        .join("");
    }
  }

  // Populate Urgent Table
  const urgentOrdersTable = document.getElementById("dashboard-urgent-orders");
  const urgentOrders = mockDb.orders.filter((o) => o.priority === "Urgent");
  if (urgentOrdersTable) {
    if (urgentOrders.length === 0) {
      urgentOrdersTable.innerHTML = `<tr><td colspan="5" class="text-center">No urgent tickets in cue.</td></tr>`;
    } else {
      urgentOrdersTable.innerHTML = urgentOrders
        .map((order) => {
          const mech = mockDb.mechanics.find((m) => m.id === order.mechanicId);
          const statusBadges = {
            Pending: "badge-outline",
            Diagnosing: "status-indicator-purple",
            "Repair In Progress": "status-indicator-orange",
            "Waiting for Parts": "status-indicator-red",
            Completed: "status-indicator-green",
            Delivered: "status-indicator-blue",
          };
          return `
                    <tr>
                        <td class="font-mono text-orange" style="font-size: 0.8rem;">${order.id}</td>
                        <td>
                            <div class="table-car-model">${order.vehicle}</div>
                            <div class="table-car-subtext">${order.service}</div>
                        </td>
                        <td>${mech ? mech.name : "Unassigned"}</td>
                        <td>
                            <span class="badge badge-outline">${order.status}</span>
                        </td>
                        <td>
                            <span class="badge badge-priority-urgent">Urgent</span>
                        </td>
                    </tr>`;
        })
        .join("");
    }
  }

  // Populate Mechanic Performance Grid
  const mechanicsGrid = document.getElementById(
    "dashboard-mechanics-efficiency",
  );
  if (mechanicsGrid) {
    mechanicsGrid.innerHTML = mockDb.mechanics
      .map((m) => {
        const activeJobsCount = mockDb.orders.filter(
          (o) =>
            o.mechanicId === m.id &&
            !["Delivered", "Completed"].includes(o.status),
        ).length;
        return `
                <div class="mech-eff-card">
                    <div class="mech-eff-name">${m.name}</div>
                    <div class="mech-eff-stat">
                        <span>Load: <strong>${activeJobsCount} Active Jobs</strong></span>
                        <div class="progress-track-mini">
                            <div class="progress-fill-mini" style="width: ${m.efficiency}%"></div>
                        </div>
                    </div>
                    <div class="text-green text-center font-mono" style="font-weight: 700;">${m.efficiency}%</div>
                </div>`;
      })
      .join("");
  }
}

// RENDER: Customers & Fleet View
function renderCustomersView() {
  const listRows = document.getElementById("customers-list-rows");
  if (listRows) {
    listRows.innerHTML = mockDb.customers
      .map(
        (c) => `
            <tr onclick="selectCustomer('${c.id}')" class="customer-row-item ${c.id === selectedCustomerId ? "selected-row" : ""}" style="cursor: pointer;">
                <td>
                    <div class="table-car-model">${c.name}</div>
                    <div class="table-car-subtext">ID: ${c.id}</div>
                </td>
                <td>${c.vehicles.map((v) => v.make).join(", ")}</td>
                <td>${c.email}</td>
                <td class="font-mono">$${c.spend.toLocaleString()}</td>
                <td>
                    <span class="status-indicator-green"></span>
                    <span style="font-size:0.75rem; margin-left: 0.25rem;">Active</span>
                </td>
            </tr>`,
      )
      .join("");
  }

  // Update count label
  const resultsCount = document.getElementById("customer-results-count");
  if (resultsCount) {
    resultsCount.innerText = `Showing ${mockDb.customers.length} Registered Clients`;
  }
}

// Helper to select and display single customer profile inside HUD
function selectCustomer(id) {
  selectedCustomerId = id;

  // Highlight active row
  document.querySelectorAll("#customers-list-rows tr").forEach((row) => {
    row.classList.remove("active-row");
  });

  const customer = mockDb.customers.find((c) => c.id === id);
  const hud = document.getElementById("customer-details-card");

  if (hud && customer) {
    const customerOrders = mockDb.orders.filter((o) => o.customerId === id);

    hud.innerHTML = `
            <div class="hud-header">
                <div class="hud-user-row">
                    <div>
                        <h3 class="hud-name">${customer.name}</h3>
                        <span class="hud-email">${customer.email}</span>
                    </div>
                    <span class="badge badge-outline">${customer.phone}</span>
                </div>
            </div>
            
            <div class="hud-cars-box">
                <h4 class="hud-section-lbl">Garage Inventory</h4>
                ${customer.vehicles
                  .map(
                    (v) => `
                    <div class="hud-car-card">
                        <div>
                            <div class="hud-car-make">${v.make}</div>
                            <div class="hud-car-vin">VIN: ${v.vin}</div>
                        </div>
                        <i data-lucide="gauge" class="text-orange" style="width: 16px; height:16px;"></i>
                    </div>
                `,
                  )
                  .join("")}
            </div>

            <div class="hud-history-box">
                <h4 class="hud-section-lbl">Client Job History</h4>
                ${
                  customerOrders.length === 0
                    ? '<p class="text-muted" style="font-size: 0.8rem;">No service receipts logged yet.</p>'
                    : customerOrders
                        .map(
                          (order) => `
                        <div class="hud-history-item">
                            <div class="hud-hist-title">${order.service}</div>
                            <div class="hud-hist-meta">
                                <span>${order.vehicle}</span>
                                <span class="font-mono text-orange">$${order.price}</span>
                            </div>
                            <div class="hud-hist-meta">
                                <span class="badge badge-outline" style="font-size:0.6rem; padding: 0.1rem 0.3rem; margin-top:0.25rem;">${order.status}</span>
                            </div>
                        </div>
                    `,
                        )
                        .join("")
                }
            </div>
        `;
    lucide.createIcons();
  }

  // Re-render rows to add selection style
  renderCustomersView();
}

// RENDER: Kanban Order Board View
function renderKanbanBoard() {
  const statuses = [
    "Pending",
    "Diagnosing",
    "Repair In Progress",
    "Waiting for Parts",
    "Completed",
    "Delivered",
  ];

  // Initialize/clear columns
  statuses.forEach((status) => {
    const column = document.getElementById(`column-${getStatusId(status)}`);
    const countBadge = document.getElementById(`count-${getStatusId(status)}`);

    if (column) {
      column.innerHTML = "";
      const filteredOrders = mockDb.orders.filter((o) => o.status === status);

      if (countBadge) {
        countBadge.innerText = filteredOrders.length;
      }

      if (filteredOrders.length === 0) {
        column.innerHTML = `<div class="empty-state-card" style="min-height: 120px; padding: 1rem;"><span style="font-size: 0.75rem; color:var(--text-secondary);">Empty</span></div>`;
      } else {
        column.innerHTML = filteredOrders
          .map((order) => {
            const mech = mockDb.mechanics.find(
              (m) => m.id === order.mechanicId,
            );
            const priorityClass = {
              Urgent: "badge-priority-urgent",
              Standard: "badge-priority-standard",
              Scheduled: "badge-priority-scheduled",
            };
            return `
                        <div class="kanban-card" id="card-${order.id}">
                            <div class="k-card-header">
                                <span class="k-card-id">${order.id}</span>
                                <span class="badge ${priorityClass[order.priority]}">${order.priority}</span>
                            </div>
                            <div class="k-card-title">${order.vehicle}</div>
                            <div class="k-card-desc">${order.notes}</div>
                            <div class="k-card-footer">
                                <div class="k-card-tech">
                                    <i data-lucide="wrench" style="width: 12px; height: 12px; color:var(--accent-orange);"></i>
                                    <span>${mech ? mech.name.split(" ")[0] : "Unassigned"}</span>
                                </div>
                                <div class="k-card-actions">
                                    <button class="k-action-btn" title="Move Back" onclick="moveOrderStatus('${order.id}', -1)"><i data-lucide="chevron-left"></i></button>
                                    <button class="k-action-btn" title="Move Forward" onclick="moveOrderStatus('${order.id}', 1)"><i data-lucide="chevron-right"></i></button>
                                </div>
                            </div>
                        </div>`;
          })
          .join("");
      }
    }
  });
  lucide.createIcons();
}

function getStatusId(status) {
  if (status === "Repair In Progress") return "in-progress";
  if (status === "Waiting for Parts") return "waiting-parts";
  return status.toLowerCase();
}

// Function to move order state through flow
function moveOrderStatus(orderId, step) {
  const order = mockDb.orders.find((o) => o.id === orderId);
  if (order) {
    const statuses = [
      "Pending",
      "Diagnosing",
      "Repair In Progress",
      "Waiting for Parts",
      "Completed",
      "Delivered",
    ];
    let currentIdx = statuses.indexOf(order.status);
    let targetIdx = currentIdx + step;

    if (targetIdx >= 0 && targetIdx < statuses.length) {
      order.status = statuses[targetIdx];

      // Add notification alert for workflow stage progress
      addNotification(
        "Order Status Updated",
        `${order.id} (${order.vehicle}) transitioned to "${order.status}" stage.`,
        "system",
      );

      // Re-render and refresh dashboards
      renderAllViews();

      // Update charts dynamically if admin is active
      if (activeView === "admin-dashboard") {
        initAdminCharts();
      }
    }
  }
}

// RENDER: Mechanic Workstation View
function renderMechanicView() {
  const selector = document.getElementById("mechanic-selector-switch");
  const jobsList = document.getElementById("mechanic-jobs-list");
  const activeHud = document.getElementById("mechanic-active-hud");

  const activeMech = mockDb.mechanics.find((m) => m.id === selectedMechanicId);

  // Render list of jobs for selected mechanic
  const mechJobs = mockDb.orders.filter(
    (o) =>
      o.mechanicId === selectedMechanicId &&
      !["Delivered", "Completed"].includes(o.status),
  );

  if (jobsList) {
    if (mechJobs.length === 0) {
      jobsList.innerHTML = `<p class="text-muted" style="font-size:0.85rem;">No active repair jobs assigned.</p>`;
    } else {
      jobsList.innerHTML = mechJobs
        .map(
          (job) => `
                <div class="mech-job-item ${job.id === getActiveJobId() ? "active" : ""}" onclick="selectActiveJob('${job.id}')">
                    <div class="m-job-top">
                        <span>${job.id}</span>
                        <span class="text-orange">${job.priority}</span>
                    </div>
                    <div class="m-job-car">${job.vehicle}</div>
                    <div class="m-job-service">${job.service}</div>
                </div>
            `,
        )
        .join("");
    }
  }

  // Render active ticket details inside workspace HUD
  if (activeHud) {
    const activeJob = mockDb.orders.find((o) => o.id === getActiveJobId());

    if (activeJob) {
      activeHud.innerHTML = `
                <div class="mech-hud-header">
                    <div class="mech-hud-top">
                        <span class="badge badge-priority-urgent">${activeJob.priority} queue</span>
                        <span class="mech-hud-id font-mono">${activeJob.id}</span>
                    </div>
                    <h2 class="mech-hud-title mt-4">${activeJob.vehicle}</h2>
                    <div class="mech-hud-customer">Client: <strong>${getClientName(activeJob.customerId)}</strong> | Service: ${activeJob.service}</div>
                </div>

                <div class="checklist-container">
                    <h4 class="hud-section-lbl">Diagnostic Steps Checklist</h4>
                    ${activeJob.checklist
                      .map(
                        (step, idx) => `
                        <label class="checklist-item ${step.done ? "done" : ""}" style="cursor:pointer;">
                            <input type="checkbox" ${step.done ? "checked" : ""} onchange="toggleChecklistItem('${activeJob.id}', ${idx})">
                            <span>${step.text}</span>
                        </label>
                    `,
                      )
                      .join("")}
                </div>

                <div class="repair-notes-card mt-auto">
                    <div class="notes-header">Diagnostic Intake Comments</div>
                    <p class="notes-body" style="font-size:0.8rem;">${activeJob.notes}</p>
                </div>
            `;
    } else {
      activeHud.innerHTML = `
                <div class="empty-state-card">
                    <i data-lucide="wrench"></i>
                    <h4>Select an assigned job from the left menu to display checklist procedures.</h4>
                </div>`;
    }
  }
}

// Getter and setter helpers for selected job in mechanic workspace
let localActiveJobId = null;
function getActiveJobId() {
  if (localActiveJobId) return localActiveJobId;
  const mechJobs = mockDb.orders.filter(
    (o) =>
      o.mechanicId === selectedMechanicId &&
      !["Delivered", "Completed"].includes(o.status),
  );
  return mechJobs.length > 0 ? mechJobs[0].id : null;
}

function selectActiveJob(id) {
  localActiveJobId = id;
  renderMechanicView();
}

function changeActiveMechanic() {
  selectedMechanicId = document.getElementById(
    "mechanic-selector-switch",
  ).value;
  localActiveJobId = null; // Reset selection
  renderMechanicView();
}

function toggleChecklistItem(orderId, index) {
  const order = mockDb.orders.find((o) => o.id === orderId);
  if (order && order.checklist[index]) {
    order.checklist[index].done = !order.checklist[index].done;

    // If all items are completed, alert mechanic
    const allDone = order.checklist.every((item) => item.done);
    if (allDone && order.status === "Repair In Progress") {
      addNotification(
        "Inspection Procedure Completed",
        `${order.id} tasks completed. Move to QA clearance column.`,
        "system",
      );
    }

    renderMechanicView();
    renderKanbanBoard();
  }
}

function getClientName(customerId) {
  const cust = mockDb.customers.find((c) => c.id === customerId);
  return cust ? cust.name : "Unknown Client";
}

// RENDER: Alerts & Notifications System
function renderNotifications() {
  const notifContainer = document.getElementById("notif-list-container");
  const badge = document.getElementById("notif-badge");

  const unreadNotifications = mockDb.notifications.filter((n) => !n.read);

  if (badge) {
    badge.innerText = unreadNotifications.length;
    badge.style.display = unreadNotifications.length === 0 ? "none" : "flex";
  }

  if (notifContainer) {
    if (mockDb.notifications.length === 0) {
      notifContainer.innerHTML = `<div class="text-center text-muted py-4" style="padding:1.5rem; font-size:0.8rem;">No new notifications.</div>`;
    } else {
      notifContainer.innerHTML = mockDb.notifications
        .map((n) => {
          const icons = {
            delivery: "package",
            approval: "clipboard-signature",
            system: "alert-circle",
          };
          const bgColors = {
            delivery: "bg-blue-soft text-blue",
            approval: "bg-orange-soft text-orange",
            system: "bg-purple-soft text-purple",
          };
          return `
                    <div class="notif-item ${n.read ? "read" : "unread"}" onclick="markNotificationRead('${n.id}')">
                        <div class="notif-icon-wrap ${bgColors[n.type] || ""}">
                            <i data-lucide="${icons[n.type] || "bell"}" style="width:14px; height:14px;"></i>
                        </div>
                        <div class="notif-info">
                            <span class="notif-title">${n.title}</span>
                            <span class="notif-desc">${n.desc}</span>
                            <span class="notif-time">${n.time}</span>
                        </div>
                    </div>`;
        })
        .join("");
    }
    lucide.createIcons();
  }
}

function markNotificationRead(id) {
  const notif = mockDb.notifications.find((n) => n.id === id);
  if (notif) {
    notif.read = true;
    renderNotifications();
  }
}

function markAllNotificationsRead() {
  mockDb.notifications.forEach((n) => (n.read = true));
  renderNotifications();
}

function addNotification(title, desc, type) {
  mockDb.notifications.unshift({
    id: "N-" + Date.now(),
    title: title,
    desc: desc,
    time: "Just now",
    read: false,
    type: type,
  });
  renderNotifications();

  // Highlight notification bells
  const trigger = document.getElementById("notification-trigger");
  if (trigger) {
    trigger.classList.add("text-orange");
    setTimeout(() => trigger.classList.remove("text-orange"), 2000);
  }
}

function toggleNotifications() {
  const panel = document.getElementById("notifications-panel");
  panel.classList.toggle("hidden");
}

// --- 4. FORM AND MODAL HANDLERS ---
function openCreateOrderModal() {
  document.getElementById("modal-create-order").classList.remove("hidden");
  populateSelectDropdowns();
}

function closeCreateOrderModal() {
  document.getElementById("modal-create-order").classList.add("hidden");
}

function handleCreateOrder(e) {
  e.preventDefault();

  const customerId = document.getElementById("order-customer").value;
  const vehicle = document.getElementById("order-vehicle").value;
  const service = document.getElementById("order-service").value;
  const mechanicId = document.getElementById("order-mechanic").value;
  const priority = document.getElementById("order-priority").value;
  const price = parseFloat(document.getElementById("order-price").value) || 0;
  const notes = document.getElementById("order-notes").value;

  const id = "IK-" + (3000 + mockDb.orders.length + 1);

  const newOrder = {
    id: id,
    customerId: customerId,
    vehicle: vehicle,
    service: service,
    status: "Pending",
    mechanicId: mechanicId,
    priority: priority,
    price: price,
    notes: notes || "Standard diagnostic entry procedures logged.",
    estCompletion: "Scheduling diagnostic run",
    checklist: [
      { text: "Hook diagnostic telematics console", done: false },
      { text: "Review active mechanical codes", done: false },
      { text: "Perform structural check", done: false },
    ],
  };

  mockDb.orders.push(newOrder);

  // Update customer total expenditure stats
  const customer = mockDb.customers.find((c) => c.id === customerId);
  if (customer) {
    customer.spend += price;
  }

  // Add notification alert
  addNotification(
    "Work Order Logged",
    `${id} dispatched to ${mockDb.mechanics.find((m) => m.id === mechanicId).name}`,
    "delivery",
  );

  closeCreateOrderModal();
  renderAllViews();

  if (activeView === "admin-dashboard") {
    initAdminCharts();
  }

  e.target.reset();
}

function openCreateCustomerModal() {
  document.getElementById("modal-create-customer").classList.remove("hidden");
}

function closeCreateCustomerModal() {
  document.getElementById("modal-create-customer").classList.add("hidden");
}

function handleCreateCustomer(e) {
  e.preventDefault();

  const name = document.getElementById("cust-name").value;
  const email = document.getElementById("cust-email").value;
  const phone = document.getElementById("cust-phone").value;
  const vehicle = document.getElementById("cust-vehicle").value;

  const id = "C-" + String(mockDb.customers.length + 1).padStart(2, "0");

  const newCust = {
    id: id,
    name: name,
    email: email,
    phone: phone,
    vehicles: [
      {
        make: vehicle,
        vin:
          "WP0AB" +
          Math.floor(Math.random() * 90000 + 10000) +
          "TS" +
          Math.floor(Math.random() * 9000 + 1000),
      },
    ],
    spend: 0,
    status: "Active",
  };

  mockDb.customers.push(newCust);

  addNotification(
    "New Client Account Registered",
    `${name} added to records.`,
    "approval",
  );

  closeCreateCustomerModal();
  renderAllViews();

  // Auto-focus the newly registered profile in HUD
  selectCustomer(id);

  e.target.reset();
}

// Simulates user authentication in split login screen
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value;

  // Direct link to employee database lookup if matched
  const mechMatch = mockDb.mechanics.find((m) =>
    m.name.toLowerCase().includes(email.split("@")[0].toLowerCase()),
  );

  if (mechMatch) {
    selectedMechanicId = mechMatch.id;
    populateSelectDropdowns();
    switchView("mechanic-dashboard");
    addNotification(
      "Session Authorized",
      `Terminal verified for tech workstation: ${mechMatch.name}`,
      "system",
    );
  } else {
    switchView("admin-dashboard");
    addNotification(
      "Session Authorized",
      "Operations Console session logged in.",
      "system",
    );
  }
}

// Filter tables functions
function filterCustomerTable() {
  const query = document
    .getElementById("customer-table-filter")
    .value.toLowerCase();
  const brand = document.getElementById("customer-car-filter").value;

  const rows = document.querySelectorAll("#customers-list-rows tr");
  let count = 0;

  rows.forEach((row) => {
    const text = row.innerText.toLowerCase();
    const matchesQuery = text.includes(query);
    const matchesBrand = brand === "all" || text.includes(brand.toLowerCase());

    if (matchesQuery && matchesBrand) {
      row.style.display = "";
      count++;
    } else {
      row.style.display = "none";
    }
  });

  document.getElementById("customer-results-count").innerText =
    `Showing ${count} Registered Clients`;
}

function handleWorkspaceSearch() {
  const query = document
    .getElementById("workspace-search-bar")
    .value.toLowerCase();

  // Dynamic jump routes based on smart queries
  if (query.startsWith("ik-") && query.length >= 7) {
    switchView("tracking");
    document.getElementById("tracking-input").value = query.toUpperCase();
    executeTrackingSearch();
  }
}

// --- 5. TECHNICAL DIAGNOSTICS & STOPWATCHES ---

// Stopwatch Billable labor timer for technician view
function toggleLaborTimer() {
  const btn = document.getElementById("btn-timer-toggle");
  const btnReset = document.getElementById("btn-timer-reset");

  if (laborTimerInterval) {
    // Pause timer
    clearInterval(laborTimerInterval);
    laborTimerInterval = null;
    btn.innerText = "Resume Billable Labor";
    btn.classList.remove("btn-primary");
  } else {
    // Start timer
    btn.innerText = "Pause Labor Billing";
    btn.classList.add("btn-primary");
    btnReset.removeAttribute("disabled");

    laborTimerInterval = setInterval(() => {
      laborSeconds++;

      const hours = Math.floor(laborSeconds / 3600);
      const minutes = Math.floor((laborSeconds % 3600) / 60);
      const seconds = laborSeconds % 60;

      document.getElementById("labor-timer").innerText =
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
    }, 1000);
  }
}

function resetLaborTimer() {
  clearInterval(laborTimerInterval);
  laborTimerInterval = null;
  laborSeconds = 0;

  document.getElementById("labor-timer").innerText = "00:00:00";

  const btn = document.getElementById("btn-timer-toggle");
  btn.innerText = "Start Billable Labor";
  btn.classList.remove("btn-primary");

  document.getElementById("btn-timer-reset").setAttribute("disabled", "true");
}

// Monospace Matrix green console OBD simulator
function simulateOBDScan() {
  const consoleBox = document.getElementById("obd-terminal-logs");
  const activeJob = mockDb.orders.find((o) => o.id === getActiveJobId());

  if (!consoleBox) return;

  consoleBox.innerHTML = "[SYSTEM] Initializing CAN-Bus handshake...\n";
  consoleBox.scrollTop = consoleBox.scrollHeight;

  setTimeout(() => {
    consoleBox.innerHTML +=
      "[OBD-III] Protocol: ISO 15765-4 (CAN 11/500Kbps) verified.\n";
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }, 600);

  setTimeout(() => {
    consoleBox.innerHTML += `[VIN] Reading controller parameters... Found: ${mockDb.customers.find((c) => c.id === activeJob?.customerId)?.vehicles[0].vin || "Unknown"}\n`;
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }, 1200);

  setTimeout(() => {
    consoleBox.innerHTML +=
      "[ECU] Requesting Diagnostic Trouble Codes (DTC)...\n";
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }, 1800);

  setTimeout(() => {
    if (activeJob?.id === "IK-3001") {
      consoleBox.innerHTML +=
        "\n[DTC FOUND] Code: P0300 - Random/Multiple Cylinder Misfire Detected\n";
      consoleBox.innerHTML +=
        "[DTC FOUND] Code: P0303 - Cylinder 3 Misfire Registered\n";
      consoleBox.innerHTML +=
        "[DTC FOUND] Code: P0305 - Cylinder 5 Misfire Registered\n";
      consoleBox.innerHTML +=
        "\n[ECU DIAGNOSTICS COMPLETE] - Fault values stored.";
    } else if (activeJob?.id === "IK-3002") {
      consoleBox.innerHTML +=
        "\n[DTC FOUND] Code: P0A7F - Hybrid Battery Pack Degradation Parameter\n";
      consoleBox.innerHTML +=
        "[DTC FOUND] Code: P0C05 - HV Generator Coolant System Pressure Drop\n";
      consoleBox.innerHTML +=
        "\n[ECU DIAGNOSTICS COMPLETE] - Fault values stored.";
    } else {
      consoleBox.innerHTML +=
        "\n[ECU STATUS] No fault codes stored. Emissions sensors optimal.\n";
      consoleBox.innerHTML += "\n[ECU DIAGNOSTICS COMPLETE] - Telemetry clean.";
    }
    consoleBox.scrollTop = consoleBox.scrollHeight;

    // Add log entry to notes body
    if (activeJob) {
      activeJob.notes += `\n\n[OBD Scan Logged - May 26]: Cylinder voltages diagnostic complete. Active logs generated.`;
      renderMechanicView();
    }
  }, 2500);
}

// --- 6. CUSTOMER PORTAL TRACKER QUERIES ---
function executeTrackingSearch() {
  const query = document
    .getElementById("tracking-input")
    .value.trim()
    .toUpperCase();
  const resultBox = document.getElementById("tracking-result-box");

  if (!resultBox) return;

  const order = mockDb.orders.find((o) => o.id === query);

  if (!order) {
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `
            <div class="glass-card text-center py-6">
                <i data-lucide="compass" class="text-orange mb-4" style="width:48px; height:48px; margin:0 auto;"></i>
                <h2>Work Order Registry Not Found</h2>
                <p class="text-muted mt-2">The system could not retrieve tracking data for code: <strong>${query}</strong>. Please check your service receipt ID or contact service staff.</p>
            </div>
        `;
    lucide.createIcons();
    return;
  }

  resultBox.classList.remove("hidden");

  // Status steps index
  const steps = [
    "Pending",
    "Diagnosing",
    "Repair In Progress",
    "Waiting for Parts",
    "Completed",
    "Delivered",
  ];
  const currentStepIdx = steps.indexOf(order.status);

  // Calculate progress line percentage
  let percentage = (currentStepIdx / (steps.length - 1)) * 100;

  const assignedMech = mockDb.mechanics.find((m) => m.id === order.mechanicId);

  resultBox.innerHTML = `
        <div class="glass-card tracking-details-card">
            
            <div class="track-top-meta">
                <div>
                    <span class="price-lbl">SERVICE IDENTIFIER</span>
                    <h2 class="meta-title text-orange-glow">${order.id}</h2>
                </div>
                <div class="estimated-completion">
                    <span class="est-title">Estimated pickup</span>
                    <span class="est-time">${order.estCompletion}</span>
                </div>
            </div>

            <div class="vehicle-banner">
                <div>
                    <h4>${order.vehicle}</h4>
                    <span class="price-lbl">${order.service}</span>
                </div>
                <span class="vin-code">OBD-II LIVE LINK ACTIVE</span>
            </div>

            <!-- Live Horizontal Progress Track -->
            <div class="timeline-track">
                <div class="timeline-progress-bar" style="width: ${percentage}%;"></div>
                ${steps
                  .map((step, idx) => {
                    let stepClass = "";
                    if (idx < currentStepIdx) stepClass = "completed";
                    else if (idx === currentStepIdx) stepClass = "active";

                    return `
                        <div class="timeline-step ${stepClass}">
                            <div class="step-node">${idx + 1}</div>
                            <span class="step-lbl">${step === "Repair In Progress" ? "Repairing" : step === "Waiting for Parts" ? "Parts Queue" : step}</span>
                        </div>
                    `;
                  })
                  .join("")}
            </div>

            <div class="tracking-grid mt-6">
                <div class="repair-notes-card">
                    <div class="notes-header">Tech Log Diagnostics</div>
                    <p class="notes-body">${order.notes}</p>
                </div>
                
                <div class="technician-card-info">
                    <div class="tech-photo">
                        <i data-lucide="wrench" style="width:24px; height:24px;"></i>
                    </div>
                    <div class="tech-details">
                        <span class="tech-badge">ALLOCATED MECHANIC SPECIALIST</span>
                        <span class="tech-name">${assignedMech ? assignedMech.name : "System Diagnostics"}</span>
                        <span class="tech-badge">${assignedMech ? assignedMech.role : "Intake Team"}</span>
                    </div>
                </div>
            </div>

        </div>
    `;
  lucide.createIcons();
}

// --- 7. PUBLIC SERVICES DYNAMIC LOAD ---
const servicesCatalog = [
  {
    title: "Engine Diagnostics & Repair",
    desc: "Precision cylinders compression scoping, dynamic valve tuning, ECU boost calibration, and forced-induction repairs.",
    price: "$120 - $2,400",
    img: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=600",
    category: "powertrain",
  },
  {
    title: "Precision Oil & Fluid Service",
    desc: "Motul high-performance lubricant drains, filter checks, metal wear densities, and critical hydraulic flushes.",
    price: "$95 - $220",
    img: "https://images.unsplash.com/photo-1552656967-7a0991a13906?q=80&w=600",
    category: "powertrain",
  },
  {
    title: "Performance Braking Systems",
    desc: "Carbon composite rotor swaps, Brembo caliper detailing, high-boiling brake line purges, and electronic caliper adjustments.",
    price: "$350 - $1,200",
    img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=600",
    category: "chassis",
  },
  {
    title: "Advanced Electronic Diagnostics",
    desc: "Laser trace electrical wiring scoping, short-circuit diagnostics, aftermarket ECU auxiliary wiring hooks, and sensor maps.",
    price: "$150 - $450",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600",
    category: "diagnostics",
  },
  {
    title: "Dual-Clutch & Manual Transmission",
    desc: "Drivetrain drop assemblies, hydraulic valve block solenoids, torque converter seals, and custom differential setups.",
    price: "$800 - $4,500",
    img: "https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=600",
    category: "powertrain",
  },
  {
    title: "EV Battery & Electrical Diagnostics",
    desc: "High voltage hybrid grid inspections, thermal scan validations, cell group balancing, and charging adapter seals.",
    price: "$250 - $1,500",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=600",
    category: "ev",
  },
  {
    title: "High-Speed Alignment & Balancing",
    desc: "Computerized laser axis adjustments, road-force tire balances, and active air-suspension module calibration.",
    price: "$120 - $280",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=600",
    category: "chassis",
  },
];

// Load services dynamically
const servicesGrid = document.getElementById("services-grid");
if (servicesGrid) {
  servicesGrid.innerHTML = servicesCatalog
    .map(
      (s) => `
        <div class="glass-card service-card" data-cat="${s.category}">
            <div class="service-img-container">
                <img src="${s.img}" alt="${s.title}">
            </div>
            <h3>${s.title}</h3>
            <p class="service-desc">${s.desc}</p>
            <div class="service-footer">
                <div class="service-price-block">
                    <span class="price-lbl">ESTIMATED ESTIMATE</span>
                    <span class="price-val">${s.price}</span>
                </div>
                <button class="btn btn-primary btn-sm" onclick="switchView('tracking')">Book Service</button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Category tabs filters on services page
document.querySelectorAll(".cat-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".cat-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const cat = tab.getAttribute("data-category");
    document.querySelectorAll(".service-card").forEach((card) => {
      if (cat === "all" || card.getAttribute("data-cat") === cat) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// --- 8. LANDING PAGE STATIC COMPONENTS RENDERERS ---

function initBeforeAfterSlider() {
  const slider = document.getElementById("before-after-slider");
  const foregroundImg = document.getElementById("foreground-img");
  const sliderBtn = document.getElementById("slider-button");

  if (slider && foregroundImg && sliderBtn) {
    slider.addEventListener("input", (e) => {
      const sliderVal = e.target.value;
      foregroundImg.style.width = `${sliderVal}%`;
      sliderBtn.style.left = `${sliderVal}%`;
    });
  }
}

let activeTestimonialIdx = 0;
function initTestimonialsSlider() {
  const container = document.getElementById("testimonial-slider");
  if (!container) return;

  // Load slides
  container.innerHTML = mockDb.testimonials
    .map(
      (t) => `
        <div class="testimonial-slide">
            <p class="test-quote">${t.quote}</p>
            <span class="test-author">${t.author}</span>
            <span class="test-vehicle">${t.vehicle}</span>
        </div>
    `,
    )
    .join("");

  const updateSlider = () => {
    const slides = document.querySelectorAll(".testimonial-slide");
    slides.forEach((slide, idx) => {
      slide.style.transform = `translateX(-${activeTestimonialIdx * 100}%)`;
    });
  };

  document.getElementById("prev-test").addEventListener("click", () => {
    activeTestimonialIdx =
      activeTestimonialIdx === 0
        ? mockDb.testimonials.length - 1
        : activeTestimonialIdx - 1;
    updateSlider();
  });

  document.getElementById("next-test").addEventListener("click", () => {
    activeTestimonialIdx =
      activeTestimonialIdx === mockDb.testimonials.length - 1
        ? 0
        : activeTestimonialIdx + 1;
    updateSlider();
  });
}

function toggleMobileNav() {
  const drawer = document.getElementById("mobile-nav-drawer");
  drawer.classList.toggle("hidden");
}

// Export excel mockup
function exportAnalyticsReport() {
  alert(
    "[SYSTEM DECK] Exporting complete database performance report payload (CSV format)...",
  );
}

// --- 9. CHART.JS INTEGRATION MODULES ---

// Mini sparkline on landing page
function initSparklineChart() {
  const ctx = document.getElementById("heroSparkline");
  if (!ctx) return;

  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["1s", "2s", "3s", "4s", "5s", "6s", "7s", "8s"],
      datasets: [
        {
          data: [3100, 3400, 3900, 3200, 4100, 4120, 3800, 4200],
          borderColor: "#f97316",
          borderWidth: 2,
          fill: true,
          backgroundColor: "rgba(249, 115, 22, 0.05)",
          tension: 0.4,
          pointRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: { display: false },
      },
    },
  });
}

// Dynamic charts for Admin dashboard
function initAdminCharts() {
  const ctx = document.getElementById("adminRevenueChart");
  if (!ctx) return;

  // Destroy previous instance
  if (charts.adminRevenue) {
    charts.adminRevenue.destroy();
  }

  // Collect values dynamically
  const labels = ["Jan", "Feb", "Mar", "Apr", "May (Current)"];
  const dataPoints = [
    8900,
    11450,
    16300,
    14200,
    mockDb.orders.reduce((sum, o) => sum + o.price, 0),
  ];

  charts.adminRevenue = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Service Billings ($)",
          data: dataPoints,
          borderColor: "#f97316",
          backgroundColor: "rgba(249, 115, 22, 0.05)",
          borderWidth: 3,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: "#ffffff",
          pointBorderColor: "#f97316",
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { color: "rgba(255, 255, 255, 0.04)" },
          ticks: { color: "#a1a1aa" },
        },
        y: {
          grid: { color: "rgba(255, 255, 255, 0.04)" },
          ticks: { color: "#a1a1aa" },
        },
      },
    },
  });
}

// Deep analytics page charts
function initAnalyticsCharts() {
  // 1. Doughnut Chart for Categories
  const ctxCat = document.getElementById("analyticsCategoryChart");
  if (ctxCat) {
    if (charts.analyticsCategory) charts.analyticsCategory.destroy();

    // Count category shares in active database
    const totals = { powertrain: 0, chassis: 0, diagnostics: 0, ev: 0 };
    mockDb.orders.forEach((o) => {
      const catalogItem = servicesCatalog.find((s) => s.title === o.service);
      if (catalogItem && totals[catalogItem.category] !== undefined) {
        totals[catalogItem.category]++;
      } else {
        totals.diagnostics++;
      }
    });

    charts.analyticsCategory = new Chart(ctxCat, {
      type: "doughnut",
      data: {
        labels: [
          "Powertrain",
          "Chassis & Alignment",
          "Diagnostics",
          "High-Voltage EV",
        ],
        datasets: [
          {
            data: [
              totals.powertrain,
              totals.chassis,
              totals.diagnostics,
              totals.ev,
            ],
            backgroundColor: ["#f97316", "#3b82f6", "#a855f7", "#22c55e"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: "#a1a1aa", boxWidth: 12 },
          },
        },
      },
    });
  }

  // 2. Bar Chart for trends
  const ctxTrend = document.getElementById("analyticsTrendChart");
  if (ctxTrend) {
    if (charts.analyticsTrend) charts.analyticsTrend.destroy();

    charts.analyticsTrend = new Chart(ctxTrend, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        datasets: [
          {
            label: "Repairs Completed",
            data: [4, 6, 9, 7, 5, 2],
            backgroundColor: "rgba(249, 115, 22, 0.85)",
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#a1a1aa" } },
          y: {
            grid: { color: "rgba(255, 255, 255, 0.04)" },
            ticks: { color: "#a1a1aa", stepSize: 2 },
          },
        },
      },
    });
  }

  // 3. Radar Chart for Mechanics Specialties
  const ctxMech = document.getElementById("analyticsMechanicsChart");
  if (ctxMech) {
    if (charts.analyticsMech) charts.analyticsMech.destroy();

    charts.analyticsMech = new Chart(ctxMech, {
      type: "radar",
      data: {
        labels: [
          "Speed",
          "Diagnostic Accuracy",
          "NPS Feedback",
          "HV Safety",
          "Labor Precision",
        ],
        datasets: [
          {
            label: "Alex Mercer",
            data: [95, 98, 99, 45, 92],
            borderColor: "#f97316",
            backgroundColor: "rgba(249, 115, 22, 0.1)",
            borderWidth: 1,
          },
          {
            label: "Marcus Vance",
            data: [88, 92, 94, 98, 90],
            borderColor: "#22c55e",
            backgroundColor: "rgba(34, 197, 148, 0.1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: "#a1a1aa", boxWidth: 10 },
          },
        },
        scales: {
          r: {
            grid: { color: "rgba(255, 255, 255, 0.08)" },
            angleLines: { color: "rgba(255, 255, 255, 0.08)" },
            pointLabels: { color: "#a1a1aa", font: { size: 9 } },
            ticks: { display: false },
          },
        },
      },
    });
  }

  // Render bar distributions for car manufacturers
  const brandContainer = document.getElementById("brand-distribution-bars");
  if (brandContainer) {
    const counts = { Porsche: 0, Tesla: 0, Audi: 0, BMW: 0, Other: 0 };
    mockDb.customers.forEach((c) => {
      c.vehicles.forEach((v) => {
        const brand = v.make.split(" ")[1] || "Other";
        if (counts[brand] !== undefined) {
          counts[brand]++;
        } else {
          counts.Other++;
        }
      });
    });

    const totalVehicles = Object.values(counts).reduce((s, c) => s + c, 0);

    brandContainer.innerHTML = Object.entries(counts)
      .map(([brand, val]) => {
        const pct = totalVehicles > 0 ? (val / totalVehicles) * 100 : 0;
        return `
                <div class="brand-bar-item">
                    <div class="brand-bar-info">
                        <span>${brand}</span>
                        <span class="text-muted font-mono">${val} cars (${Math.round(pct)}%)</span>
                    </div>
                    <div class="brand-bar-track">
                        <div class="brand-bar-fill" style="width: ${pct}%;"></div>
                    </div>
                </div>
            `;
      })
      .join("");
  }
}

// --- 10. CONTACT FORM HANDLER ---
function handleContactSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("contact-name").value;
  const email = document.getElementById("contact-email").value;

  // Show success notification
  addNotification(
    "New Contact Inquiry",
    `${name} (${email}) submitted a service inquiry via the website contact form.`,
    "approval",
  );

  // Show confirmation to user
  const form = document.getElementById("contact-form");
  const formCard = form.closest(".contact-form-card");

  formCard.innerHTML = `
        <div class="text-center" style="padding: 3rem 1rem;">
            <i data-lucide="check-circle" style="width: 64px; height: 64px; color: var(--color-green); margin: 0 auto 1.5rem; display: block;"></i>
            <h3 style="margin-bottom: 0.75rem;">Message Sent Successfully!</h3>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">Thank you, ${name}. Our team will respond to your inquiry within 24 hours.</p>
            <button class="btn btn-primary" onclick="switchView('services')">
                <span>Browse Our Services</span>
                <i data-lucide="arrow-right"></i>
            </button>
        </div>
    `;
  lucide.createIcons();
}
