/**
 * Vigora Landing Page – Interactive UI, 7-Role Backend Auth & Enquiry Form
 * Exact data & behavior replicated from https://innosecanalytics.com/vigora
 * Security: NO credentials, passwords, or secrets are stored or exposed here.
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
   * 1. EXACT REFERENCE DATA (from innosecanalytics.com/vigora)
   * ------------------------------------------------------------------------ */
  const PROBLEMS = [
    { problem: "Staff re-key data between separate tools", answer: "One patient record shared by every role" },
    { problem: "Billing is slow and error-prone", answer: "One path from visit to charges, claim, invoice and payment" },
    { problem: "Equipment orders stall", answer: "Authorization, stock, driver and proof of delivery in one flow" },
    { problem: "Equipment cannot be found", answer: "Tags show live location, status and history" },
    { problem: "Sensitive areas are unsecured", answer: "Geo-fences alarm on unauthorized entry" },
    { problem: "Patients wander or cannot get help", answer: "Bracelet alerts and staff SOS" },
    { problem: "Visitors move around unchecked", answer: "Registered, tracked visitor passes" },
    { problem: "Alerts reach the wrong person", answer: "Criticality levels, named recipients and escalation" },
    { problem: "Access is too broad and evidence is weak", answer: "Server-enforced roles and audit trails" }
  ];

  const MODULE_GROUPS = [
    {
      id: "patients",
      label: "Patients and visitors",
      icon: "ri-user-heart-line",
      modules: [
        { name: "Registration and coverage", does: "Patient records, insurance card, eligibility, duplicate prevention, record number", status: "Built", note: "eligibility simulated" },
        { name: "Appointments", does: "Book, reschedule, cancel, check in, undo, no-show; no double-booking", status: "Built" },
        { name: "Patient flow board", does: "Who is waiting, in the room or done", status: "Built", note: "live location updates proposed" },
        { name: "Consent management", does: "Consent status; revoking keeps history", status: "Built" },
        { name: "Visitor management", does: "Visitor log in and out", status: "Demo" },
        { name: "Visitor passes", does: "Purpose of visit, tracked pass, one pass per family visiting cycle", status: "Proposed" },
        { name: "Patient safety bracelets", does: "Tamper, exit and heart rate, oxygen and temperature alerts", status: "Proposed" }
      ]
    },
    {
      id: "clinical",
      label: "Clinical care",
      icon: "ri-stethoscope-line",
      modules: [
        { name: "Charting and orders", does: "Vitals, diagnoses, procedures, equipment orders, sign-off", status: "Built" },
        { name: "Nursing, census and eMAR", does: "Residents, medications given, care plans", status: "Built" },
        { name: "Medical records", does: "Timeline of visits, conditions, vitals and procedures", status: "Read-only" },
        { name: "Referrals", does: "Draft to completed; revoked ones kept", status: "Built" },
        { name: "Care gap analysis", does: "Patients overdue for recommended care", status: "Read-only" },
        { name: "Operation theater", does: "Rooms and surgical cases", status: "Demo" },
        { name: "Forensic medicine", does: "Case notes with chain of custody", status: "Demo" }
      ]
    },
    {
      id: "billing",
      label: "Billing and revenue",
      icon: "ri-receipt-line",
      modules: [
        { name: "Billing and payments", does: "Charges, claim, invoice on a demo 80/20 split; decline and retry", status: "Built", note: "payer and payment simulated" },
        { name: "Coverage and eligibility", does: "Manage coverage, check before billing", status: "Simulated" },
        { name: "Utilization management", does: "Pend, approve or deny prior authorizations", status: "Demo" },
        { name: "Operational and revenue reports", does: "Visits, charges, claims, invoices and payments by date", status: "Read-only" },
        { name: "Payer contracts", does: "Procedure codes, allowed amounts, dates", status: "Demo" }
      ]
    },
    {
      id: "equipment",
      label: "Equipment and supplies",
      icon: "ri-stack-line",
      modules: [
        { name: "Inventory and orders", does: "Stock badges, receiving, reservation, driver assignment, signed orders", status: "Built" },
        { name: "Driver deliveries", does: "Assigned stops, status, proof of delivery", status: "Built" },
        { name: "Asset locating", does: "Live location, status and history of pumps, monitors and wheelchairs", status: "Proposed" },
        { name: "Procurement", does: "Purchase requests; receiving adds stock once", status: "Demo" },
        { name: "Sterile services (CSSD)", does: "Instrument sets from dirty to issued", status: "Demo" }
      ]
    },
    {
      id: "safety",
      label: "Safety and security",
      icon: "ri-shield-check-line",
      modules: [
        { name: "Restricted zones", does: "Geo-fences for ICU, theatre, pharmacy and neonatal unit; asset exit alarms", status: "Proposed" },
        { name: "Staff duress and SOS", does: "SOS on ID cards and wearables with exact location", status: "Proposed" },
        { name: "Security patrols", does: "Routes, checkpoints, missed points and deviations", status: "Proposed" },
        { name: "Alarm management", does: "More than 20 alarm types with criticality and escalation", status: "Proposed" },
        { name: "Cameras and locks", does: "Visual verification of alarms and smart lock control", status: "Proposed" },
        { name: "Infection surveillance", does: "Isolation flags and infection cases", status: "Demo" },
        { name: "Incident reporting", does: "Safety events and near misses through to closure", status: "Demo" }
      ]
    },
    {
      id: "operations",
      label: "Operations",
      icon: "ri-building-2-line",
      modules: [
        { name: "Bed management", does: "Available, occupied, cleaning, out of service", status: "Demo" },
        { name: "Room maintenance", does: "Repair work orders", status: "Demo" },
        { name: "Ambulance dispatch", does: "Requests through to completion", status: "Demo" },
        { name: "Workforce coverage", does: "HR attendance and leave sync; temporary tags that expire", status: "Proposed" },
        { name: "Device health", does: "Battery, signal, uptime, errors, remote reboot, firmware updates", status: "Proposed" },
        { name: "Hardware store", does: "Device orders, shipment and installation tracking", status: "Proposed" }
      ]
    },
    {
      id: "quality",
      label: "Quality and compliance",
      icon: "ri-medal-line",
      modules: [
        { name: "Documentation queries (CDI)", does: "Questions to clinicians on unclear charts", status: "Demo" },
        { name: "Accreditation", does: "Standards checklist and evidence", status: "Demo" },
        { name: "Population health", does: "Counts by condition and demographic", status: "Read-only" },
        { name: "Patient satisfaction", does: "Survey scores and average", status: "Demo" }
      ]
    },
    {
      id: "comms",
      label: "Communication and admin",
      icon: "ri-notification-3-line",
      modules: [
        { name: "Staff tasks", does: "To-dos with due dates and status", status: "Built" },
        { name: "Staff messages", does: "Internal plain-text messages with no patient details", status: "Built" },
        { name: "Alert delivery", does: "App push, WhatsApp, SMS and email", status: "Proposed" },
        { name: "Platform administration", does: "Role rights and audit trail", status: "Built" },
        { name: "Branches and sub-admins", does: "Each campus managed from one console", status: "Proposed" },
        { name: "User onboarding", does: "Invitation links, CAPTCHA, phone and email OTP", status: "Proposed" },
        { name: "Support", does: "Ticketing, knowledge base, FAQs", status: "Proposed" }
      ]
    },
    {
      id: "analytics",
      label: "Analytics and AI",
      icon: "ri-line-chart-line",
      modules: [
        { name: "Analytics dashboard", does: "Key figures from report data", status: "Read-only" },
        { name: "Workflow automation", does: "Rules that create tasks without duplicates", status: "Demo" },
        { name: "Process bots", does: "Rule-based bot runs with audit entries; not AI", status: "Simulated" },
        { name: "Anomaly detection", does: "Unusual movement, stays and access, with confidence scores", status: "Proposed" },
        { name: "Risk scoring", does: "Zones and assets scored 0 to 100 with trends", status: "Proposed" },
        { name: "Alarm policy tuning", does: "Recommends rule and escalation changes", status: "Proposed" },
        { name: "Predictive maintenance", does: "Predicts tag and reader failures", status: "Proposed" }
      ]
    }
  ];

  const STATUS_CLASS = {
    Built: "status-built",
    Demo: "status-demo",
    "Read-only": "status-read-only",
    Simulated: "status-simulated",
    Proposed: "status-proposed"
  };

  const JOURNEY_STEPS = [
    {
      step: "01",
      title: "Register and check coverage",
      icon: "ri-user-add-line",
      tag: "Built",
      text: "Registration takes the insurance card, prevents duplicates and issues the record number. Coverage is checked before anything is billed; eligibility answers are simulated in the demo."
    },
    {
      step: "02",
      title: "Book and check in",
      icon: "ri-calendar-check-line",
      tag: "Built",
      text: "Book, reschedule, cancel, check in, undo a check-in or mark a no-show. The system refuses a double booking, and check-in puts the patient on the flow board."
    },
    {
      step: "03",
      title: "Consent and pass",
      icon: "ri-passport-line",
      tag: "Built · passes proposed",
      text: "Consent status is captured at the desk, and revoking it keeps the history. Visitors are logged today; a tracked pass records the purpose of the visit, one pass per family visiting cycle."
    },
    {
      step: "04",
      title: "Chart, order and treat",
      icon: "ri-stethoscope-line",
      tag: "Built",
      text: "Vitals, diagnoses, procedures and equipment orders are charted and signed off. Nursing, census, eMAR and care plans run alongside at the bedside."
    },
    {
      step: "05",
      title: "Equipment and supplies",
      icon: "ri-truck-line",
      tag: "Built",
      text: "The order is authorized, stock reserved, a driver assigned and proof of delivery signed. The same flow covers purchase requests, sterile sets and device installs."
    },
    {
      step: "06",
      title: "Bill, discharge and close",
      icon: "ri-receipt-line",
      tag: "Built · payments simulated",
      text: "Charges become a claim and an invoice, with a demo 80/20 split, a decline and a retry. At discharge the bracelet is unlinked and the record closes."
    }
  ];

  const EQUIPMENT_BRANCH = [
    { icon: "ri-file-list-3-line", text: "Equipment order raised on the patient chart, then authorized" },
    { icon: "ri-archive-line", text: "Stock reserved once, receiving adds it once — never twice" },
    { icon: "ri-route-line", text: "Driver assigned stops, status updates and signed proof of delivery" },
    { icon: "ri-map-pin-line", text: "Asset locating is proposed: live location, status and history" }
  ];

  const ALARMS = [
    {
      id: "zone",
      label: "Patient leaves a permitted area, or bracelet cut",
      icon: "ri-walk-line",
      trigger: "A bracelet crosses the boundary of its permitted area, or the band is cut",
      first: "Ward nurse",
      followUp: "Incident report",
      level: "Critical"
    },
    {
      id: "vitals",
      label: "Vital-sign threshold crossed",
      icon: "ri-heart-pulse-line",
      trigger: "Heart rate, oxygen or temperature leaves the range set for that patient",
      first: "Nurse or clinician",
      followUp: "Task on the patient",
      level: "Critical"
    },
    {
      id: "restricted",
      label: "Unauthorized entry to a restricted zone",
      icon: "ri-forbid-line",
      trigger: "Someone enters ICU, theatre, pharmacy or the neonatal unit without permission",
      first: "Security",
      followUp: "Incident report",
      level: "High"
    },
    {
      id: "sos",
      label: "SOS or staff duress",
      icon: "ri-alarm-warning-line",
      trigger: "An SOS on an ID card or wearable is pressed, or held down",
      first: "Response team",
      followUp: "Incident report",
      level: "Critical"
    },
    {
      id: "asset",
      label: "Asset leaves its zone",
      icon: "ri-route-line",
      trigger: "A tagged pump, monitor or wheelchair exits the area it belongs to",
      first: "Biomedical engineer",
      followUp: "Asset marked missing or moved",
      level: "Standard"
    },
    {
      id: "fault",
      label: "Reader or tag fault",
      icon: "ri-router-line",
      trigger: "A reader stops reporting, or a tag battery drops below the line",
      first: "IT or biomedical",
      followUp: "Maintenance work order",
      level: "Standard"
    }
  ];

  const LEVEL_CLASS = {
    Critical: "level-critical",
    High: "level-high",
    Standard: "level-standard"
  };

  const ROLES = [
    { role: "Front desk", does: "Registration, appointments, visitor passes, bracelets", sees: "Visitors and patients on the flow board", location: true },
    { role: "Clinician", does: "Charting, orders, sign-off, patient alerts", sees: "Own patients and equipment", location: true },
    { role: "Nurse", does: "Bedside care, medications, care plans, beds, alerts", sees: "Ward patients and equipment", location: true },
    { role: "Biller", does: "Charges, claims, invoices, payments, reports", sees: "None", location: false },
    { role: "HME intake", does: "Stock, authorizations, orders, driver assignment", sees: "Equipment", location: true },
    { role: "Driver", does: "Assigned deliveries and proof only; no patient records", sees: "None", location: false },
    { role: "Administrator", does: "Roles, audit, branches, automation", sees: "As needed, logged", location: true },
    { role: "Security officer", does: "Zones, patrols, cameras, locks", sees: "People and assets in security events", location: true },
    { role: "Biomedical engineer", does: "Device health and maintenance", sees: "Equipment and devices", location: true },
    { role: "IT administrator", does: "Readers, firmware, integrations", sees: "Devices only", location: true }
  ];

  const ARCH_LAYERS = [
    {
      level: "Layer 01",
      title: "One sign-in",
      icon: "ri-shield-keyhole-line",
      text: "Every role signs in once. Rights are set to read or write by module, user and branch, and enforced by the server.",
      chips: ["Roles", "Branches", "Audit"]
    },
    {
      level: "Layer 02",
      title: "The application",
      icon: "ri-apps-2-line",
      text: "Nine module groups in one product: patients, clinical care, billing, equipment, safety, operations, quality, communication and analytics.",
      chips: ["55 modules", "Shared record", "One console"]
    },
    {
      level: "Layer 03",
      title: "The event layer",
      icon: "ri-flow-chart",
      text: "Alarms and meaningful changes cross here. Only those events reach the patient or asset record — not the raw position stream.",
      chips: ["Alarms", "Thresholds", "Bed changes"]
    },
    {
      level: "Layer 04",
      title: "Two stores, kept apart",
      icon: "ri-database-2-line",
      text: "The clinical record and the live position data sit in separate stores. Other systems connect over REST, SOAP, OAuth2 and API.",
      chips: ["Clinical record", "Position data"]
    }
  ];

  const INTERFACE_NOTES = [
    { icon: "ri-contrast-drop-2-line", text: "Live position data is kept apart from the clinical record, so raw movement never becomes part of a patient chart." },
    { icon: "ri-filter-3-line", text: "Only meaningful events — an alarm, a bed change — are written to the patient or asset record." },
    { icon: "ri-plug-2-line", text: "Existing systems connect through REST, SOAP, OAuth2 and API, with HL7 and FHIR as the healthcare path." }
  ];

  const COMPLIANCE = [
    { requirement: "HL7 interoperability", inPlace: "FHIR data model", needed: "Testing of each system connection" },
    { requirement: "Access control", inPlace: "Server-enforced roles", needed: "Multi-factor sign-in, location permissions, session limits" },
    { requirement: "Audit", inPlace: "Payment and automation events", needed: "Record and location access logs, configuration changes, export" },
    { requirement: "Data protection", inPlace: "No patient data in logs or messages", needed: "HTTPS, AES-256, automated backups" },
    { requirement: "Retention", inPlace: "Not defined", needed: "Configurable periods for location history" },
    { requirement: "HIPAA administration", inPlace: "Synthetic data only", needed: "Risk analysis, policies, training, vendor agreements" }
  ];

  const LAW_STATEMENTS = [
    { region: "United States", icon: "ri-government-line", title: "HIPAA Security Rule applies now", text: "The existing rule is in force in the United States, with a proposed overhaul targeted for July 2027." },
    { region: "Medical devices", icon: "ri-first-aid-kit-line", title: "Vital-sign alerting may be regulated", text: "Alerts on heart rate, oxygen or temperature may fall under medical-device rules. Get regulatory advice before offering them." },
    { region: "Notice", icon: "ri-megaphone-line", title: "Tracking needs to be explained", text: "Patients, visitors and staff need notice about tracking, and consent where the law requires it." }
  ];

  const PHASES = [
    { phase: "01", title: "Requirements", text: "Agree the written requirement, the sites and the countries involved, then cut the module list down to what is actually needed.", gate: "A signed scope that names the modules, branches and countries." },
    { phase: "02", title: "Hardware and floor plans", text: "Survey the floors, plan readers and tags, draw the zones and restricted areas, and agree device quantities.", gate: "A measured accuracy test on the real floors, plus an approved zone map." },
    { phase: "03", title: "Integrations", text: "Connect the existing HIS, EMR, nurse-call and building systems over HL7, FHIR, REST or SOAP as each one allows.", gate: "Each connection tested in both directions before any go-live." },
    { phase: "04", title: "Accounts, alarms and training", text: "Roles and permissions, user onboarding, alarm thresholds and escalation, then training staff on the wards they work in.", gate: "A drill where every alarm reaches the right person the first time." },
    { phase: "05", title: "Pilot, then rollout", text: "Pilot in one ward or block, measure it, tune the alarm rules, then repeat branch by branch.", gate: "The five pilot measures met and the security review closed." }
  ];

  const PILOT_MEASURES = [
    "Equipment search time",
    "Alarm response time",
    "Restricted-zone incidents",
    "False-alarm rate",
    "Registration time at the desk"
  ];

  /* ------------------------------------------------------------------------
   * 2. DOM HELPERS (safe text escaping to prevent XSS)
   * ------------------------------------------------------------------------ */
  function esc(str) {
    const div = document.createElement("div");
    div.textContent = String(str ?? "");
    return div.innerHTML;
  }

  function $(id) {
    return document.getElementById(id);
  }

  /* ------------------------------------------------------------------------
   * 3. RENDER STATIC & INTERACTIVE VIGORA SECTIONS
   * ------------------------------------------------------------------------ */
  function renderProblems() {
    const el = $("problemsList");
    if (!el) return;
    el.innerHTML = PROBLEMS.map((item, idx) => `
      <div class="problem-row">
        <div class="problem-row-left">
          <span class="problem-num tabular-nums">${String(idx + 1).padStart(2, "0")}</span>
          <span class="problem-text">${esc(item.problem)}</span>
        </div>
        <div class="problem-row-right">
          <i class="ri-arrow-right-line" aria-hidden="true"></i>
          <span class="problem-answer">${esc(item.answer)}</span>
        </div>
      </div>
    `).join("");
  }

  let activeModuleGroupId = MODULE_GROUPS[0].id;
  function renderModules() {
    const tabsEl = $("moduleTabs");
    const panelEl = $("modulePanel");
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = MODULE_GROUPS.map((g) => {
      const isActive = g.id === activeModuleGroupId;
      return `
        <button
          type="button"
          class="module-tab-btn${isActive ? " is-active" : ""}"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
          data-group-id="${esc(g.id)}"
        >
          <i class="${esc(g.icon)}" aria-hidden="true"></i>
          <span class="module-tab-label">${esc(g.label)}</span>
          <span class="module-tab-count tabular-nums">${String(g.modules.length).padStart(2, "0")}</span>
        </button>
      `;
    }).join("");

    const group = MODULE_GROUPS.find((g) => g.id === activeModuleGroupId) || MODULE_GROUPS[0];
    const proposedCount = group.modules.filter((m) => m.status === "Proposed").length;

    panelEl.innerHTML = `
      <div class="module-panel-header">
        <div class="module-panel-title-wrap">
          <span class="module-icon-sq"><i class="${esc(group.icon)}" aria-hidden="true"></i></span>
          <div>
            <p class="module-panel-kicker">Module group</p>
            <h3 class="module-panel-title">${esc(group.label)}</h3>
          </div>
        </div>
        <div class="module-panel-pills">
          <span class="mini-pill mini-pill-neutral">
            <i class="ri-stack-line" aria-hidden="true"></i>
            ${group.modules.length} modules
          </span>
          ${proposedCount > 0 ? `
            <span class="mini-pill mini-pill-orange">
              <span class="mini-pill-dot"></span>
              ${proposedCount} proposed
            </span>
          ` : ""}
        </div>
      </div>
      <div class="module-table-head">
        <span class="col-label col-span-4">Module</span>
        <span class="col-label col-span-6">What it does</span>
        <span class="col-label col-span-2">Status</span>
      </div>
      <div>
        ${group.modules.map((m) => `
          <div class="module-row">
            <div class="module-row-name">
              <span class="module-dot"></span>
              <span class="module-name-text">${esc(m.name)}</span>
            </div>
            <p class="module-row-does">${esc(m.does)}</p>
            <div class="module-row-status">
              <span class="status-badge ${STATUS_CLASS[m.status] || "status-demo"}">${esc(m.status)}</span>
              ${m.note ? `<span class="status-note">${esc(m.note)}</span>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    `;

    tabsEl.querySelectorAll(".module-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModuleGroupId = btn.getAttribute("data-group-id");
        renderModules();
      });
    });
  }

  let activeJourneyIdx = 0;
  function renderJourney() {
    const stepsEl = $("journeySteps");
    const detailEl = $("journeyDetail");
    const lineEl = $("journeyProgressLine");
    const branchEl = $("journeyBranch");
    const branchListEl = $("equipmentBranchList");
    if (!stepsEl || !detailEl || !branchListEl) return;

    const current = JOURNEY_STEPS[activeJourneyIdx];
    const pct = ((activeJourneyIdx + 1) / JOURNEY_STEPS.length) * 100;
    if (lineEl) lineEl.style.width = `${pct}%`;
    if (branchEl) branchEl.classList.toggle("is-highlighted", current.step === "05");

    stepsEl.innerHTML = JOURNEY_STEPS.map((s, idx) => {
      const cls = idx === activeJourneyIdx ? " is-active" : (idx < activeJourneyIdx ? " is-past" : "");
      return `
        <button type="button" class="journey-step-btn${cls}" data-step-idx="${idx}" aria-pressed="${idx === activeJourneyIdx ? "true" : "false"}">
          <span class="journey-circle"><i class="${esc(s.icon)}" aria-hidden="true"></i></span>
          <span class="journey-step-num tabular-nums">${esc(s.step)}</span>
          <span class="journey-step-label">${esc(s.title)}</span>
        </button>
      `;
    }).join("");

    detailEl.innerHTML = `
      <div class="journey-detail-top">
        <div class="journey-detail-title-group">
          <span class="journey-big-num tabular-nums">${esc(current.step)}</span>
          <div>
            <h3 class="journey-detail-title">${esc(current.title)}</h3>
            <p class="journey-detail-stepcount">Step ${activeJourneyIdx + 1} of ${JOURNEY_STEPS.length}</p>
          </div>
        </div>
        <div class="journey-controls">
          <span class="journey-tag">${esc(current.tag)}</span>
          <button type="button" class="circle-nav-btn" id="journeyPrevBtn" aria-label="Previous step" ${activeJourneyIdx === 0 ? "disabled" : ""}>
            <i class="ri-arrow-left-s-line" aria-hidden="true"></i>
          </button>
          <button type="button" class="circle-nav-btn" id="journeyNextBtn" aria-label="Next step" ${activeJourneyIdx === JOURNEY_STEPS.length - 1 ? "disabled" : ""}>
            <i class="ri-arrow-right-s-line" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <p class="journey-detail-text">${esc(current.text)}</p>
    `;

    branchListEl.innerHTML = EQUIPMENT_BRANCH.map((b) => `
      <li><i class="${esc(b.icon)}" aria-hidden="true"></i><span>${esc(b.text)}</span></li>
    `).join("");

    stepsEl.querySelectorAll(".journey-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeJourneyIdx = Number(btn.getAttribute("data-step-idx"));
        renderJourney();
      });
    });

    const prevBtn = $("journeyPrevBtn");
    const nextBtn = $("journeyNextBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (activeJourneyIdx > 0) { activeJourneyIdx--; renderJourney(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => { if (activeJourneyIdx < JOURNEY_STEPS.length - 1) { activeJourneyIdx++; renderJourney(); } });
  }

  let activeAlarmId = ALARMS[0].id;
  function renderAlarms() {
    const listEl = $("alarmList");
    const detailEl = $("alarmDetail");
    if (!listEl || !detailEl) return;

    listEl.innerHTML = ALARMS.map((a) => {
      const isActive = a.id === activeAlarmId;
      return `
        <button type="button" class="alarm-btn${isActive ? " is-active" : ""}" data-alarm-id="${esc(a.id)}" aria-pressed="${isActive ? "true" : "false"}">
          <span class="alarm-icon-sq"><i class="${esc(a.icon)}" aria-hidden="true"></i></span>
          <span class="alarm-label">${esc(a.label)}</span>
          <span class="alarm-level-badge alarm-level-list ${LEVEL_CLASS[a.level] || "level-standard"}">${esc(a.level)}</span>
          <i class="ri-arrow-right-s-line alarm-arrow" aria-hidden="true"></i>
        </button>
      `;
    }).join("");

    const current = ALARMS.find((a) => a.id === activeAlarmId) || ALARMS[0];
    detailEl.innerHTML = `
      <div class="alarm-detail-top">
        <div class="alarm-detail-head">
          <span class="alarm-detail-icon"><i class="${esc(current.icon)}" aria-hidden="true"></i></span>
          <div>
            <p class="alarm-detail-kicker">Selected trigger</p>
            <h3 class="alarm-detail-title">${esc(current.label)}</h3>
          </div>
        </div>
        <span class="alarm-level-badge ${LEVEL_CLASS[current.level] || "level-standard"}">${esc(current.level)}</span>
      </div>
      <div class="alarm-detail-rows">
        <div class="alarm-detail-row">
          <p class="alarm-field-label">What fires it</p>
          <p class="alarm-field-text">${esc(current.trigger)}</p>
        </div>
        <div class="alarm-detail-row alarm-detail-row-flex">
          <span class="alarm-mini-circle alarm-mini-orange"><i class="ri-user-voice-line" aria-hidden="true"></i></span>
          <div>
            <p class="alarm-field-label">First recipient</p>
            <p class="alarm-field-strong">${esc(current.first)}</p>
          </div>
        </div>
        <div class="alarm-detail-row alarm-detail-row-flex">
          <span class="alarm-mini-circle alarm-mini-muted"><i class="ri-clipboard-line" aria-hidden="true"></i></span>
          <div>
            <p class="alarm-field-label">Follow-up</p>
            <p class="alarm-field-strong">${esc(current.followUp)}</p>
          </div>
        </div>
      </div>
      <div class="alarm-privacy-note">
        <i class="ri-shield-check-line" aria-hidden="true"></i>
        <p>Messages sent outside the app carry no patient name or clinical detail. Every alarm is recorded with its trigger, recipient and follow-up, so escalation can be reviewed rather than remembered.</p>
      </div>
    `;

    listEl.querySelectorAll(".alarm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAlarmId = btn.getAttribute("data-alarm-id");
        renderAlarms();
      });
    });
  }

  let locationOnlyFilter = false;
  function renderRoles() {
    const bodyEl = $("rolesTableBody");
    const countEl = $("rolesCountText");
    const toggleBtn = $("locationFilterBtn");
    if (!bodyEl || !countEl) return;

    const filtered = locationOnlyFilter ? ROLES.filter((r) => r.location) : ROLES;
    bodyEl.innerHTML = filtered.map((r) => `
      <div class="role-row">
        <span class="role-col-name">${esc(r.role)}</span>
        <p class="role-col-does">${esc(r.does)}</p>
        <div class="role-col-sees${r.location ? "" : " is-none"}">
          <i class="${r.location ? "ri-map-pin-2-line" : "ri-map-pin-line"}" aria-hidden="true"></i>
          <span>${esc(r.sees)}</span>
        </div>
      </div>
    `).join("");

    countEl.innerHTML = `Showing <strong class="tabular-nums">${filtered.length}</strong> of ${ROLES.length} roles`;
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-on", locationOnlyFilter);
      toggleBtn.setAttribute("aria-pressed", locationOnlyFilter ? "true" : "false");
    }
  }

  function renderArchitecture() {
    const layersEl = $("archLayersList");
    const notesEl = $("interfacesNotesList");
    if (layersEl) {
      layersEl.innerHTML = ARCH_LAYERS.map((l, idx) => `
        <div class="reveal" data-delay="${idx * 80}">
          <div class="arch-layer-card${idx === 3 ? " is-highlight" : ""}">
            <span class="arch-layer-icon"><i class="${esc(l.icon)}" aria-hidden="true"></i></span>
            <div class="arch-layer-body">
              <div class="arch-layer-head">
                <h3 class="arch-layer-title">${esc(l.title)}</h3>
                <span class="arch-level-tag">${esc(l.level)}</span>
              </div>
              <p class="arch-layer-text">${esc(l.text)}</p>
              <div class="chip-row">
                ${l.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      `).join("");
    }
    if (notesEl) {
      notesEl.innerHTML = INTERFACE_NOTES.map((n) => `
        <li><i class="${esc(n.icon)}" aria-hidden="true"></i><span>${esc(n.text)}</span></li>
      `).join("");
    }
  }

  function renderSecurity() {
    const compEl = $("complianceList");
    const lawEl = $("lawCardsGrid");
    if (compEl) {
      compEl.innerHTML = COMPLIANCE.map((c) => `
        <div class="sec-row">
          <span class="sec-col-req">${esc(c.requirement)}</span>
          <div class="sec-col-in"><i class="ri-checkbox-circle-line" aria-hidden="true"></i><span>${esc(c.inPlace)}</span></div>
          <div class="sec-col-need"><i class="ri-error-warning-line" aria-hidden="true"></i><span>${esc(c.needed)}</span></div>
        </div>
      `).join("");
    }
    if (lawEl) {
      lawEl.innerHTML = LAW_STATEMENTS.map((s) => `
        <div class="law-card">
          <div class="law-card-top">
            <span class="store-icon-sm"><i class="${esc(s.icon)}" aria-hidden="true"></i></span>
            <span class="law-region">${esc(s.region)}</span>
          </div>
          <h4>${esc(s.title)}</h4>
          <p>${esc(s.text)}</p>
        </div>
      `).join("");
    }
  }

  function renderDelivery() {
    const phasesEl = $("phasesGrid");
    const measuresEl = $("pilotMeasuresList");
    if (phasesEl) {
      phasesEl.innerHTML = PHASES.map((p, idx) => `
        <div class="reveal" data-delay="${idx * 90}" style="height:100%;">
          <div class="phase-card">
            <div class="phase-top">
              <span class="phase-circle tabular-nums">${esc(p.phase)}</span>
              <span class="phase-kicker">Phase</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.text)}</p>
            <div class="phase-gate">
              <div class="phase-gate-head">
                <i class="ri-door-open-line" aria-hidden="true"></i>
                <span>Gate to pass</span>
              </div>
              <p>${esc(p.gate)}</p>
            </div>
          </div>
        </div>
      `).join("");
    }
    if (measuresEl) {
      measuresEl.innerHTML = PILOT_MEASURES.map((m) => `
        <span class="measure-pill"><i class="ri-checkbox-blank-circle-line" aria-hidden="true"></i>${esc(m)}</span>
      `).join("");
    }
  }

  /* ------------------------------------------------------------------------
   * 4. HEADER SCROLL & SMOOTH SCROLL & REVEAL OBSERVER
   * ------------------------------------------------------------------------ */
  function initHeaderAndScroll() {
    const header = $("siteHeader");
    const updateHeader = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    document.querySelectorAll("[data-scroll-target]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        const targetId = el.getAttribute("data-scroll-target");
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          ev.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    const yearEl = $("footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Prevent placeholder LinkedIn link from jumping page until official URL is configured
    document.querySelectorAll("[data-linkedin-placeholder]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        if (el.getAttribute("href") === "#") ev.preventDefault();
      });
    });
  }

  function initRevealObserver() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) return;

    // Only animate below-the-fold sections; keep hero immediately crisp and visible
    const viewportH = window.innerHeight || document.documentElement.clientHeight || 900;
    const toObserve = [];
    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top > viewportH * 0.95) {
        n.classList.add("will-reveal");
        toObserve.push(n);
      } else {
        n.classList.add("is-visible");
      }
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Math.min(200, Number(entry.target.getAttribute("data-delay") || "0"));
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 40px 0px" });

    toObserve.forEach((n) => observer.observe(n));

    // Safety fallback: never leave any section stuck hidden after scroll
    window.addEventListener("scroll", () => {
      const h = window.innerHeight || 900;
      toObserve.forEach((n) => {
        if (!n.classList.contains("is-visible") && n.getBoundingClientRect().top < h + 80) {
          n.classList.add("is-visible");
          observer.unobserve(n);
        }
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
   * 5. CSRF TOKEN BOOTSTRAP (server-side session security)
   * ------------------------------------------------------------------------ */
  let csrfToken = "";
  let appBaseUrl = "http://45.77.139.216/";

  async function fetchCsrfContext() {
    try {
      const res = await fetch("backend/authentication/csrf.php", {
        method: "GET",
        credentials: "same-origin",
        headers: { Accept: "application/json" }
      });
      if (!res.ok) return false;
      const data = await res.json();
      if (data && data.ok && data.csrf_token) {
        csrfToken = data.csrf_token;
        if (data.app_base_url) appBaseUrl = data.app_base_url;
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
   * 6. AUTH MODAL HELPERS
   * ------------------------------------------------------------------------ */
  function openAuthModal({ title, kicker, iconClass, bodyHtml, footerHtml }) {
    const modal = $("authModal");
    if (!modal) return;
    $("authModalTitle").textContent = title;
    $("authModalKicker").textContent = kicker || "Medplus OAuth2 / PKCE";
    $("authModalIcon").innerHTML = `<i class="${esc(iconClass || "ri-shield-user-line")}" aria-hidden="true"></i>`;
    $("authModalBody").innerHTML = bodyHtml;
    $("authModalFooter").innerHTML = footerHtml || `<button type="button" class="btn-ghost-dark" data-close-modal="true">Close</button>`;
    modal.hidden = false;
    modal.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAuthModal);
    });
  }

  function closeAuthModal() {
    const modal = $("authModal");
    if (modal) modal.hidden = true;
  }

  function initAuthModalEvents() {
    const closeBtn = $("authModalClose");
    const modal = $("authModal");
    if (closeBtn) closeBtn.addEventListener("click", closeAuthModal);
    if (modal) {
      modal.addEventListener("click", (ev) => {
        if (ev.target === modal) closeAuthModal();
      });
    }
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && modal && !modal.hidden) closeAuthModal();
    });
  }

  /* ------------------------------------------------------------------------
   * 7. TOP-RIGHT LOGIN DROPDOWN (COMPLETELY INDEPENDENT COMPONENT)
   *    Uses #headerLoginDropdown / #headerLoginToggle / #headerLoginMenu
   * ------------------------------------------------------------------------ */
  let setHeaderLoginOpenFn = null;
  let setLiveDemoOpenFn = null;

  function initLoginDropdown() {
    const wrap = $("headerLoginDropdown");
    const trigger = $("headerLoginToggle");
    const menu = $("headerLoginMenu");
    if (!wrap || !trigger || !menu) return;

    function setLoginOpen(open) {
      menu.hidden = !open;
      wrap.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    setHeaderLoginOpenFn = setLoginOpen;
    setLoginOpen(false);

    trigger.addEventListener("click", (ev) => {
      ev.stopPropagation();
      setLoginOpen(menu.hidden);
    });

    menu.addEventListener("click", (ev) => {
      ev.stopPropagation();
    });

    document.addEventListener("click", (ev) => {
      if (!trigger.contains(ev.target) && !menu.contains(ev.target)) {
        setLoginOpen(false);
      }
    });

    menu.querySelectorAll(".login-role-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const roleKey = btn.getAttribute("data-role");
        const roleLabel = btn.querySelector(".login-role-name")?.textContent || roleKey;
        setLoginOpen(false);
        await performRoleLogin(roleKey, roleLabel);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 7B. BOTTOM-LEFT LIVE DEMO ACCESS POPUP (COMPLETELY INDEPENDENT COMPONENT)
   *     Uses #liveDemoTrigger / #liveDemoPopup / #liveDemoClose
   *     Demo credentials are configured directly here per user request.
   * ------------------------------------------------------------------------ */
  const DEFAULT_DEMO_SERVICES = [
    {
      id: "medplus",
      label: "Check Medplus in Action",
      icon: "ri-hospital-line",
      tag: "Clinical & Billing",
      description: "Explore patient records, clinical care, billing and equipment workflows in the live build.",
      demoUrl: "http://45.77.139.216/login",
      accounts: [
        { id: "front-desk", role: "Front Desk", badge: "Client Demo", description: "Register patients, check coverage, book and check in appointments", username: "front-desk-proj@example.com", password: "frontdesk12345@" },
        { id: "clinician", role: "Clinician", badge: "Client Demo", description: "Chart the visit, order equipment, sign off", username: "clinician-proj@example.com", password: "clinic123456@" },
        { id: "nurse", role: "Nurse", badge: "Client Demo", description: "Bedside care, medication records, care plans, beds", username: "nurse-proj@example.com", password: "nursesme12345@" },
        { id: "biller", role: "Biller", badge: "Client Demo", description: "Charges, claims, invoices, payments, reports", username: "biller-proj@example.com", password: "billerme123456@" },
        { id: "hme-intake", role: "HME Intake", badge: "Client Demo", description: "Equipment stock, authorizations, orders, driver assignment", username: "hme-intake-proj@example.com", password: "hmeintake1234@" },
        { id: "driver", role: "Driver", badge: "Client Demo", description: "Sees only assigned deliveries; updates status; uploads proof", username: "driver-proj@example.com", password: "chauffer12345@" },
        { id: "admin", role: "Administrator", badge: "Client Demo", description: "Role matrix, audit trail, reports, automation", username: "admin-proj@example.com", password: "administrator12345@" }
      ]
    },
    {
      id: "tracking",
      label: "Check tracking system",
      icon: "ri-radar-line",
      tag: "Live Location & Alerts",
      description: "Inspect real-time floor tracking, zone rules, tag telemetry and safety alert flows.",
      demoUrl: "http://13.233.146.52/",
      accounts: [
        { id: "tracking-demo", role: "Demo Account", badge: "Client Demo", description: "Inspect live floor maps, zone alerts, and tag status telemetry", username: "", password: "" }
      ]
    }
  ];

  async function copyDemoCredential(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch { copied = false; }
      field.remove();
      return copied;
    }
  }

  function initLiveDemoPopup() {
    const trigger = $("liveDemoTrigger");
    const popup = $("liveDemoPopup");
    const closeBtn = $("liveDemoClose");
    const tabsEl = $("demoServiceTabs");
    const bodyEl = $("liveDemoBody");
    if (!trigger || !popup || !tabsEl || !bodyEl) return;

    let services = DEFAULT_DEMO_SERVICES.map((s) => ({
      ...s,
      accounts: s.accounts.map((a) => ({ ...a }))
    }));
    let activeServiceId = services[0].id;
    const revealedPasswords = {};

    function setDemoOpen(open) {
      popup.hidden = !open;
      popup.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    setLiveDemoOpenFn = setDemoOpen;
    setDemoOpen(false);

    function renderServiceTabs() {
      tabsEl.innerHTML = services.map((svc) => {
        const isActive = svc.id === activeServiceId;
        return `
          <button
            type="button"
            class="demo-service-tab${isActive ? " is-active" : ""}"
            role="tab"
            aria-selected="${isActive ? "true" : "false"}"
            data-service-id="${esc(svc.id)}"
          >
            <span class="demo-service-tab__top">
              <i class="${esc(svc.icon)} demo-service-tab__icon" aria-hidden="true"></i>
              <span class="demo-service-tab__dot" aria-hidden="true"></span>
            </span>
            <span class="demo-service-tab__label">${esc(svc.label)}</span>
          </button>
        `;
      }).join("");

      tabsEl.querySelectorAll(".demo-service-tab").forEach((tab) => {
        tab.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const nextId = tab.getAttribute("data-service-id");
          if (nextId && nextId !== activeServiceId) {
            activeServiceId = nextId;
            renderServiceTabs();
            renderServiceBody();
            bodyEl.scrollTop = 0;
          }
        });
      });
    }

    function renderServiceBody() {
      const svc = services.find((s) => s.id === activeServiceId) || services[0];
      const hasAnyUnconfigured = svc.accounts.some((a) => !a.username || !a.password);

      const urlCardHtml = svc.demoUrl ? `
        <div class="demo-link-card">
          <div class="demo-link-card__head">
            <span class="demo-link-card__kicker">Demo Application Link</span>
            <span class="demo-link-card__hint">Opens in new tab</span>
          </div>
          <div class="demo-link-card__row">
            <a
              href="${esc(svc.demoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="demo-link-card__url"
              title="${esc(svc.demoUrl)}"
            >${esc(svc.demoUrl)}</a>
            <a
              href="${esc(svc.demoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="demo-open-btn"
            >
              <span>Open Demo</span>
              <i class="ri-external-link-line" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      ` : "";

      const accountsHtml = svc.accounts.map((acc, idx) => {
        const key = `${svc.id}-${acc.id || idx}`;
        const hasUser = Boolean(acc.username);
        const hasPass = Boolean(acc.password);
        const isShown = Boolean(revealedPasswords[key]);
        const maskedPass = hasPass ? (isShown ? acc.password : "•".repeat(Math.min(Math.max(acc.password.length, 10), 14))) : "Configure in .env";

        return `
          <div class="demo-role-card">
            <div class="demo-role-card__head">
              <span class="demo-role-card__name">${esc(acc.role)}</span>
              <span class="demo-role-card__badge">${esc(acc.badge || "Client Demo")}</span>
            </div>
            ${acc.description ? `<p class="demo-role-card__desc">${esc(acc.description)}</p>` : ""}

            <div class="demo-credential-field">
              <div class="demo-credential-meta">
                <span class="demo-credential-label">Username</span>
                <span class="demo-credential-value${hasUser ? "" : " is-muted"}">${esc(hasUser ? acc.username : "Configure in .env")}</span>
              </div>
              <div class="demo-credential-actions">
                <button
                  type="button"
                  class="demo-copy-btn"
                  data-copy-key="${esc(key)}-user"
                  data-copy-type="username"
                  data-account-index="${idx}"
                  aria-label="Copy ${esc(acc.role)} username"
                  ${hasUser ? "" : "disabled"}
                >
                  <i class="ri-file-copy-line" aria-hidden="true"></i>
                  <span>Copy</span>
                </button>
              </div>
            </div>

            <div class="demo-credential-field">
              <div class="demo-credential-meta">
                <span class="demo-credential-label">Password</span>
                <span class="demo-credential-value${hasPass ? "" : " is-muted"}" id="demo-pass-${esc(key)}">${esc(maskedPass)}</span>
              </div>
              <div class="demo-credential-actions">
                <button
                  type="button"
                  class="demo-password-toggle"
                  data-toggle-key="${esc(key)}"
                  data-account-index="${idx}"
                  aria-label="${isShown ? `Hide ${esc(acc.role)} password` : `Show ${esc(acc.role)} password`}"
                  ${hasPass ? "" : "disabled"}
                >
                  <i class="${isShown ? "ri-eye-off-line" : "ri-eye-line"}" aria-hidden="true"></i>
                </button>
                <button
                  type="button"
                  class="demo-copy-btn"
                  data-copy-key="${esc(key)}-pass"
                  data-copy-type="password"
                  data-account-index="${idx}"
                  aria-label="Copy ${esc(acc.role)} password"
                  ${hasPass ? "" : "disabled"}
                >
                  <i class="ri-file-copy-line" aria-hidden="true"></i>
                  <span>Copy</span>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const configNoteHtml = hasAnyUnconfigured ? `
        <div class="demo-config-note">
          Passwords are kept out of frontend code. Set the account values in server-side <code>.env</code> and open via <code>http://localhost/vigora/index.html</code> to enable password reveal &amp; copy.
        </div>
      ` : "";

      bodyEl.innerHTML = `
        <div class="demo-service-intro">
          <span class="demo-service-tag">${esc(svc.tag)}</span>
          <p class="demo-service-desc">${esc(svc.description)}</p>
        </div>
        ${urlCardHtml}
        <div class="demo-cards-list">${accountsHtml}</div>
        ${configNoteHtml}
      `;

      // Individual password visibility toggle
      bodyEl.querySelectorAll(".demo-password-toggle").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const key = btn.getAttribute("data-toggle-key");
          const idx = Number(btn.getAttribute("data-account-index"));
          const acc = svc.accounts[idx];
          if (!acc || !acc.password) return;

          revealedPasswords[key] = !revealedPasswords[key];
          const valEl = document.getElementById(`demo-pass-${key}`);
          const iconEl = btn.querySelector("i");
          const shown = revealedPasswords[key];

          if (valEl) {
            valEl.textContent = shown ? acc.password : "•".repeat(Math.min(Math.max(acc.password.length, 10), 14));
          }
          if (iconEl) {
            iconEl.className = shown ? "ri-eye-off-line" : "ri-eye-line";
          }
          btn.setAttribute("aria-label", shown ? `Hide ${acc.role} password` : `Show ${acc.role} password`);
        });
      });

      // Individual copy button (copies real value, never bullets)
      bodyEl.querySelectorAll(".demo-copy-btn").forEach((btn) => {
        btn.addEventListener("click", async (ev) => {
          ev.stopPropagation();
          const idx = Number(btn.getAttribute("data-account-index"));
          const type = btn.getAttribute("data-copy-type");
          const acc = svc.accounts[idx];
          if (!acc) return;

          const value = type === "password" ? acc.password : acc.username;
          if (!value) return;

          const ok = await copyDemoCredential(value);
          if (!ok) return;

          btn.classList.add("is-copied");
          btn.innerHTML = `<i class="ri-check-line" aria-hidden="true"></i><span>Copied</span>`;
          window.setTimeout(() => {
            btn.classList.remove("is-copied");
            btn.innerHTML = `<i class="ri-file-copy-line" aria-hidden="true"></i><span>Copy</span>`;
          }, 1500);
        });
      });
    }

    trigger.addEventListener("click", (ev) => {
      ev.stopPropagation();
      setDemoOpen(popup.hidden);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        setDemoOpen(false);
        trigger.focus();
      });
    }

    popup.addEventListener("click", (ev) => {
      ev.stopPropagation();
    });

    renderServiceTabs();
    renderServiceBody();
  }

  function performRoleLogin(roleKey) {
    const medplusService = DEFAULT_DEMO_SERVICES.find((s) => s.id === "medplus");
    const loginUrl = medplusService?.demoUrl || "http://45.77.139.216/login";
    window.open(loginUrl, "_blank", "noopener,noreferrer");
  }

  /* ------------------------------------------------------------------------
   * 8. ENQUIRY FORM VALIDATION, CAPTCHA & REAL BACKEND SUBMISSION
   * ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = $("enquiryForm");
    const alertBox = $("enquiryAlert");
    const captchaImg = $("captchaImg");
    const captchaFallback = $("captchaFallback");
    const refreshBtn = $("captchaRefreshBtn");
    const submitBtn = $("enquirySubmitBtn");
    if (!form || !alertBox || !captchaImg || !submitBtn) return;

    const fieldMap = {
      name: { input: $("enqName"), err: $("errName") },
      phone: { input: $("enqPhone"), err: $("errPhone") },
      email: { input: $("enqEmail"), err: $("errEmail") },
      service: { input: $("enqService"), err: $("errService") },
      remarks: { input: $("enqRemarks"), err: $("errRemarks") },
      captcha: { input: $("enqCaptcha"), err: $("errCaptcha") }
    };

    const isFileProtocol = window.location.protocol === "file:";
    const captchaEndpoint = captchaImg.dataset.endpoint || "backend/enquiry/captcha.php";

    const showCaptchaFallback = (message) => {
      captchaImg.hidden = true;
      if (captchaFallback) captchaFallback.hidden = false;
      if (fieldMap.captcha.err && message) {
        fieldMap.captcha.err.textContent = message;
      }
    };

    const showCaptchaImage = () => {
      captchaImg.hidden = false;
      if (captchaFallback) captchaFallback.hidden = true;
    };

    const refreshCaptcha = () => {
      if (fieldMap.captcha.input) fieldMap.captcha.input.value = "";
      if (isFileProtocol) {
        showCaptchaFallback("PHP CAPTCHA requires XAMPP localhost. Open http://localhost/vigora/index.html");
        return;
      }
      const url = new URL(captchaEndpoint, window.location.href);
      url.searchParams.set("_", String(Date.now()));
      showCaptchaImage();
      captchaImg.src = url.toString();
    };

    captchaImg.addEventListener("load", () => {
      showCaptchaImage();
    });

    captchaImg.addEventListener("error", () => {
      showCaptchaFallback(
        isFileProtocol
          ? "PHP CAPTCHA requires XAMPP localhost. Open http://localhost/vigora/index.html"
          : "Unable to load verification code. Ensure Apache is running in XAMPP and click Refresh."
      );
    });

    if (isFileProtocol) {
      showCaptchaFallback("PHP CAPTCHA requires XAMPP localhost. Open http://localhost/vigora/index.html");
    }

    const clearErrors = () => {
      Object.values(fieldMap).forEach(({ input, err }) => {
        if (input) input.classList.remove("is-invalid");
        if (err) err.textContent = "";
      });
      alertBox.hidden = true;
      alertBox.className = "form-alert";
      alertBox.innerHTML = "";
    };

    const showAlert = (type, message) => {
      alertBox.className = `form-alert ${type === "success" ? "form-alert-success" : "form-alert-error"}`;
      alertBox.innerHTML = `
        <i class="${type === "success" ? "ri-checkbox-circle-line" : "ri-error-warning-line"}" aria-hidden="true" style="margin-top:2px;flex-shrink:0;"></i>
        <span>${esc(message)}</span>
      `;
      alertBox.hidden = false;
    };

    const setFieldError = (key, message) => {
      const f = fieldMap[key];
      if (!f) return;
      if (f.input) f.input.classList.add("is-invalid");
      if (f.err) f.err.textContent = message;
    };

    const validateClient = () => {
      const errors = {};
      const name = fieldMap.name.input.value.trim();
      const phone = fieldMap.phone.input.value.trim();
      const email = fieldMap.email.input.value.trim();
      const service = fieldMap.service.input.value.trim();
      const remarks = fieldMap.remarks.input.value.trim();
      const captcha = fieldMap.captcha.input.value.trim();

      if (!name) errors.name = "Please enter your full name.";
      else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

      const digits = phone.replace(/\D+/g, "");
      if (!phone) errors.phone = "Please enter your phone number.";
      else if (!/^[0-9+\-\s().]{7,25}$/.test(phone) || digits.length < 7 || digits.length > 15) {
        errors.phone = "Please enter a valid phone number (7 to 15 digits).";
      }

      if (!email) errors.email = "Please enter your email address.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errors.email = "Please enter a valid email address.";
      }

      if (!service) errors.service = "Please select a service category.";
      if (remarks.length > 2000) errors.remarks = "Remarks must be 2,000 characters or fewer.";
      if (!captcha) errors.captcha = "Please enter the verification code.";

      return errors;
    };

    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        refreshCaptcha();
        if (fieldMap.captcha.err) fieldMap.captcha.err.textContent = "";
        if (fieldMap.captcha.input) fieldMap.captcha.input.classList.remove("is-invalid");
      });
    }

    // Clear individual field error on input
    Object.keys(fieldMap).forEach((key) => {
      const f = fieldMap[key];
      if (!f.input) return;
      f.input.addEventListener("input", () => {
        f.input.classList.remove("is-invalid");
        if (f.err) f.err.textContent = "";
      });
      f.input.addEventListener("change", () => {
        f.input.classList.remove("is-invalid");
        if (f.err) f.err.textContent = "";
      });
    });

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      clearErrors();

      const clientErrors = validateClient();
      const errorKeys = Object.keys(clientErrors);
      if (errorKeys.length > 0) {
        errorKeys.forEach((k) => setFieldError(k, clientErrors[k]));
        showAlert("error", "Please fill in all required fields with valid details.");
        fieldMap[errorKeys[0]].input.focus();
        return;
      }

      if (!csrfToken) {
        await fetchCsrfContext();
      }
      if (!csrfToken) {
        showAlert("error", "Unable to reach the server security service. Ensure the site is served via XAMPP (http://localhost/vigora/).");
        return;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="ri-loader-4-line spin" aria-hidden="true"></i><span>Submitting...</span>`;

      try {
        const payload = {
          csrf_token: csrfToken,
          name: fieldMap.name.input.value.trim(),
          phone: fieldMap.phone.input.value.trim(),
          email: fieldMap.email.input.value.trim(),
          service: fieldMap.service.input.value.trim(),
          remarks: fieldMap.remarks.input.value.trim(),
          captcha: fieldMap.captcha.input.value.trim(),
          website: $("enqWebsite")?.value || ""
        };

        const res = await fetch("backend/enquiry/submit.php", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-CSRF-Token": csrfToken
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (res.ok && data.ok) {
          form.reset();
          const refText = data.reference_id ? ` Reference ID: ${data.reference_id}.` : "";
          showAlert("success", `${data.message}${refText}`);
          refreshCaptcha();
        } else {
          if (data && data.errors && typeof data.errors === "object") {
            Object.entries(data.errors).forEach(([k, msg]) => setFieldError(k, String(msg)));
          }
          showAlert("error", data?.error || "Your enquiry could not be submitted. Please check your entries and try again.");
          if (data?.refresh_captcha) refreshCaptcha();
        }
      } catch {
        showAlert("error", "Submission failed because the server could not be reached. Please try again later.");
        refreshCaptcha();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 9. BOOTSTRAP
   * ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderProblems();
    renderModules();
    renderJourney();
    renderAlarms();
    renderRoles();
    renderArchitecture();
    renderSecurity();
    renderDelivery();

    const locBtn = $("locationFilterBtn");
    if (locBtn) {
      locBtn.addEventListener("click", () => {
        locationOnlyFilter = !locationOnlyFilter;
        renderRoles();
      });
    }

    initHeaderAndScroll();
    initRevealObserver();
    initAuthModalEvents();
    initLoginDropdown();
    initLiveDemoPopup();
    initEnquiryForm();
    fetchCsrfContext();

    // Global Escape key handler closes whichever component is open and restores focus
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      const demoPopup = $("liveDemoPopup");
      const demoTrigger = $("liveDemoTrigger");
      const loginMenu = $("headerLoginMenu");
      const loginToggle = $("headerLoginToggle");

      if (demoPopup && !demoPopup.hidden && typeof setLiveDemoOpenFn === "function") {
        setLiveDemoOpenFn(false);
        demoTrigger?.focus();
      } else if (loginMenu && !loginMenu.hidden && typeof setHeaderLoginOpenFn === "function") {
        setHeaderLoginOpenFn(false);
        loginToggle?.focus();
      }
    });
  });
})();
