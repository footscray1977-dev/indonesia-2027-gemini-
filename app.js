(() => {
  const D = window.TRIP_DATA;
  const EX = window.TRIP_EXTRAS || { nodeCoords: {}, loopCoords: {}, rainBackups: {}, videos: [] };
  const STORAGE_KEY = "indo2027_gemini_state_v3";

  const defaultState = {
    dayNotes: {},
    dayChecks: {},
    shortlist: [],
    playSaved: [],
    orgDone: { "org-2": true },
    packDone: {},
    customPacking: [],
    customExpenses: [],
    boatBookings: {},
    preferredBoat: "BlueWater Express",
    budgetOverrides: {},
    giliCashSpent: [],
    favPhrases: [],
    quizBest: 0,
    simDay: null,
    darkMode: false,
    textLarge: false
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("indo2027_gemini_state_v2") || localStorage.getItem("indo2027_gemini_state_v1");
      const parsed = raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
      parsed.orgDone = { "org-2": true, ...(parsed.orgDone || {}) };
      return parsed;
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }
  if (state.textLarge) document.documentElement.classList.add("text-large");
  if (state.darkMode) document.documentElement.classList.add("theme-dark");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, label = "Copied") {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label}: ${text}`)).catch(() => showToast(`${label}: ${text}`));
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  function gmapEmbedUrl(query, zoom = 14, satellite = false) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=${satellite ? "k" : "m"}&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
  }

  function waLink(phone, prefillText = "") {
    const digits = String(phone || "").replace(/\D/g, "");
    if (!digits) return "";
    return prefillText
      ? `https://wa.me/${digits}?text=${encodeURIComponent(prefillText)}`
      : `https://wa.me/${digits}`;
  }

  function telLink(phone) {
    return `tel:${String(phone || "").replace(/[^+\d]/g, "")}`;
  }

  function escAttr(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function peekAttrs(badge, title, summary, m1Label = "", m1Val = "", m2Label = "", m2Val = "", cta = "Click to open →") {
    return `data-peek-badge="${escAttr(badge)}" data-peek-title="${escAttr(title)}" data-peek-summary="${escAttr(summary)}" data-peek-m1l="${escAttr(m1Label)}" data-peek-m1v="${escAttr(m1Val)}" data-peek-m2l="${escAttr(m2Label)}" data-peek-m2v="${escAttr(m2Val)}" data-peek-cta="${escAttr(cta)}"`;
  }

  document.getElementById("appRoot").innerHTML = `
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <div class="brand-mark">ID</div>
        <div>
          <div class="brand-title">Michael's Indonesia 2027</div>
          <div class="brand-sub">25 JAN – 12 FEB 2027 · 18 NIGHTS · 4 BASES</div>
        </div>
      </div>
      <div class="mission-clocks">
        <div class="clock-pill" id="clockCairns">CNS <strong>--:--</strong></div>
        <div class="clock-pill" id="clockBali">WITA <strong>--:--</strong></div>
        <div class="clock-pill" id="countdownPill">Departure <strong>--d</strong></div>
        <span class="net-pill ${navigator.onLine ? "online" : "offline"}" id="netStatusPill">${navigator.onLine ? "● Online" : "○ Offline Ready"}</span>
      </div>
      <div class="topbar-actions">
        <button type="button" class="btn-cmd" id="openCmdBtn">Search Atlas <span class="kbd-chip">⌘K</span></button>
        <button type="button" class="btn-ghost-light" id="openDriverCardBtn" title="Show Indonesian address card to driver">🚖 Driver Card</button>
        <button type="button" class="btn-ghost-light ${state.darkMode ? "active" : ""}" id="toggleDarkModeBtn" title="Toggle Night / Dark Mode">${state.darkMode ? "☀️ Day" : "🌙 Night"}</button>
        <button type="button" class="btn-ghost-light ${state.textLarge ? "active" : ""}" id="toggleTextSizeBtn" title="Toggle larger eye-comfort text">${state.textLarge ? "Aa Standard" : "Aa Large"}</button>
        <button type="button" class="btn-ghost-light" id="printSheetBtn">Print Sheet</button>
        <button type="button" class="btn-ghost-light" id="exportBackupBtn">Backup ↓</button>
        <button type="button" class="btn-ghost-light" id="importBackupBtn">Restore ↑</button>
        <input type="file" id="importBackupInput" accept=".json" style="display:none;" />
        <button type="button" class="btn-sos" id="openSosBtn">Emergency SOS</button>
      </div>
    </div>
    <nav class="nav-strip" aria-label="Primary sections">
      <div class="nav-tabs" id="navTabs">
        <button type="button" class="nav-tab active" data-view="overview">01 Atlas &amp; Maps</button>
        <button type="button" class="nav-tab" data-view="play">02 Play Pages</button>
        <button type="button" class="nav-tab" data-view="itinerary">03 19-Day Plan</button>
        <button type="button" class="nav-tab" data-view="stays">04 Stays &amp; Boats</button>
        <button type="button" class="nav-tab" data-view="explore">05 Loops &amp; Video</button>
        <button type="button" class="nav-tab" data-view="food">06 Food &amp; Markets</button>
        <button type="button" class="nav-tab" data-view="budget">07 Budget &amp; FX</button>
        <button type="button" class="nav-tab" data-view="prep">08 Prep &amp; Packing</button>
        <button type="button" class="nav-tab" data-view="language">09 Bahasa</button>
      </div>
    </nav>
  </header>

  <main class="main-wrap">
    <section id="view-overview" class="view-panel active">
      <div class="hero-atlas">
        <img id="heroBgImg" src="assets/scene-0.jpg" alt="Bali and Gili Islands coastal landscape" class="hero-bg" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div>
            <div class="hero-scene-pills" id="heroScenePills">
              <button type="button" class="scene-pill active" data-scene="all">Full Route</button>
              <button type="button" class="scene-pill" data-scene="ubud">01 Ubud (5n)</button>
              <button type="button" class="scene-pill" data-scene="gilit">02 Gili T (5n)</button>
              <button type="button" class="scene-pill" data-scene="giliair">03 Gili Air (5n)</button>
              <button type="button" class="scene-pill" data-scene="kuta">04 Kuta Lombok (3n)</button>
            </div>
            <h1 class="hero-title" id="heroTitle">From green Ubud mornings to turquoise Gili &amp; Lombok days.</h1>
            <p class="hero-desc" id="heroDesc">Five nights inland in Ubud, five nights on Gili Trawangan, five slower nights on Gili Air, and three nights in Kuta Lombok with East and West coast beach loops.</p>
          </div>
          <div class="hero-stats">
            <div class="stat-chip"><span class="lbl">Flights</span><span class="val">JQ90 · 8B5257 · JQ91 ✓</span></div>
            <div class="stat-chip"><span class="lbl">Stays</span><span class="val">4 / 4 Booked ✓</span></div>
            <div class="stat-chip"><span class="lbl">Insurance</span><span class="val">Medibank 25 Jan–14 Feb ✓</span></div>
            <div class="stat-chip"><span class="lbl">Oasis Balance</span><span class="val">IDR 2.175M due</span></div>
            <div class="stat-chip"><span class="lbl">Still to Book</span><span class="val">3 Boats + Drivers</span></div>
          </div>
        </div>
        <div class="hero-right-col">
          <div class="readiness-box" id="readinessBox"></div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="quick-action-btn" data-jump="play"><span>Open Destination Play Pages (Maps + Picks)</span><span>→</span></button>
            <button type="button" class="quick-action-btn" data-jump="itinerary"><span>19-Day Itinerary &amp; Rain Backups</span><span>→</span></button>
            <button type="button" class="quick-action-btn" data-jump="stays"><span>12 Feb LOP → DPS → Cairns Simulator</span><span>→</span></button>
            <button type="button" class="quick-action-btn" data-jump="explore" data-sub="cinema"><span>4K Destination Video Cinema</span><span>▶</span></button>
            <a href="${D.meta.driveFolderUrl}" target="_blank" rel="noopener" class="quick-action-btn"><span>Private Travel Docs (Google Drive)</span><span>↗</span></a>
          </div>
        </div>
      </div>

      <div id="simTripBar" style="margin-bottom:14px;"></div>
      <div id="nextUpBanner" style="margin-bottom:18px;"></div>
      <div id="tonightSpotlight" style="margin-bottom:22px;"></div>
      <div id="holidaysStrip" style="margin-bottom:22px;"></div>

      <div class="journey-ribbon-wrap">
        <div class="ribbon-head">
          <div>
            <strong style="font-size:1.1rem;font-family:var(--font-display);">19-Day Visual Journey · Tap Any Day for Full Dossier &amp; Notes</strong>
            <div style="display:flex;gap:12px;font-size:0.8rem;color:var(--ink-muted);flex-wrap:wrap;margin-top:4px;">
              <span><strong style="color:var(--ubud);">■</strong> Ubud (25–29 Jan)</span>
              <span><strong style="color:var(--gilit);">■</strong> Gili T (30 Jan–3 Feb)</span>
              <span><strong style="color:var(--giliair);">■</strong> Gili Air (4–8 Feb)</span>
              <span><strong style="color:var(--kuta);">■</strong> Kuta Lombok (9–12 Feb)</span>
            </div>
          </div>
          <div class="pill-group" id="overviewDayFilters">
            <button type="button" class="pill-btn active" data-ov-base="all">All 19 Days</button>
            <button type="button" class="pill-btn" data-ov-base="ubud">Ubud</button>
            <button type="button" class="pill-btn" data-ov-base="gilit">Gili T</button>
            <button type="button" class="pill-btn" data-ov-base="giliair">Gili Air</button>
            <button type="button" class="pill-btn" data-ov-base="kuta">Kuta</button>
          </div>
        </div>
        <div class="journey-showcase-grid" id="journeyRibbon"></div>
      </div>

      <div class="sec-head">
        <div>
          <h2>Interactive Google Maps &amp; Archipelago Atlas</h2>
          <p>Switch between live <strong>Google Maps</strong> (Street or Satellite) and the <strong>Multi-Pin Route Atlas</strong>, or play the 19-day flyover.</p>
        </div>
        <div class="pill-group">
          <button type="button" class="pill-btn active" id="atlasModeGoogle">Google Maps Live</button>
          <button type="button" class="pill-btn" id="atlasModeLeaflet">Multi-Pin Route Map</button>
          <button type="button" class="btn-primary" id="playFlyoverBtn">▶ Play 19-Day Flyover</button>
        </div>
      </div>

      <div class="atlas-map-card">
        <div class="map-toolbar">
          <div class="pill-group" id="mapFocusPills">
            <button type="button" class="pill-btn active" data-focus="ubud">Ubud</button>
            <button type="button" class="pill-btn" data-focus="padangbai">Padang Bai</button>
            <button type="button" class="pill-btn" data-focus="gilit">Gili Trawangan</button>
            <button type="button" class="pill-btn" data-focus="gilimeno">Gili Meno</button>
            <button type="button" class="pill-btn" data-focus="giliair">Gili Air</button>
            <button type="button" class="pill-btn" data-focus="kuta">Kuta Lombok</button>
            <button type="button" class="pill-btn" data-focus="all">Full Bali–Lombok</button>
          </div>
          <div class="pill-group">
            <button type="button" class="pill-btn" id="toggleSatelliteBtn">Satellite View</button>
          </div>
        </div>
        <div class="atlas-split">
          <div class="map-stage">
            <iframe id="atlasGoogleIframe" class="gmap-iframe" title="Interactive Google Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            <div id="atlasLeafletMap" style="display:none;width:100%;height:440px;"></div>
          </div>
          <div class="map-inspector" id="mapInspector"></div>
        </div>
      </div>

      <div class="sec-head">
        <div>
          <h2>Live Weather &amp; 7-Day Outlook · 4 Bases</h2>
          <p>Current conditions and 7-day rain-probability sparklines via Open-Meteo.</p>
        </div>
        <button type="button" class="btn-outline" id="refreshWeatherBtn">Refresh Weather ↻</button>
      </div>
      <div class="weather-grid" id="weatherStrip"></div>

      <div class="sec-head">
        <div>
          <h2>Destination Play Pages · 18 Nights</h2>
          <p>Jump straight into any island or town's interactive Play Page with live Google Maps, Top-10 pins, and curated picks.</p>
        </div>
      </div>
      <div class="grid-4" id="overviewChapters"></div>
    </section>

    <section id="view-play" class="view-panel">
      <div class="sec-head">
        <div>
          <h2>Interactive Destination Play Pages</h2>
          <p>Pick a destination for its dedicated interactive Google Map, pin directory, curated recommendations, 4K video, and local warnings.</p>
        </div>
        <span class="badge badge-paid" id="playSavedTotalBadge">0 Saved to My Plan</span>
      </div>
      <div class="play-dest-bar" id="playDestBar">
        <button type="button" class="play-dest-btn active" data-play-dest="ubud">🌿 Ubud (25–30 Jan)</button>
        <button type="button" class="play-dest-btn" data-play-dest="gilit">🐢 Gili Trawangan (30 Jan–4 Feb)</button>
        <button type="button" class="play-dest-btn" data-play-dest="gilimeno">🗿 Gili Meno (Day Trip)</button>
        <button type="button" class="play-dest-btn" data-play-dest="giliair">🌅 Gili Air (4–9 Feb)</button>
        <button type="button" class="play-dest-btn" data-play-dest="kuta">🏄 Kuta Lombok (9–12 Feb)</button>
      </div>
      <div id="playPageContainer"></div>
    </section>

    <section id="view-itinerary" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/scene-1.jpg" alt="Ubud rice fields and island journey" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-ubud" style="margin-bottom:6px;">25 JAN – 12 FEB 2027 · 19 DEDICATED DAY TABS</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">19-Day Studio &amp; Interactive Plan</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">Switch to <strong>Day-by-Day Studio</strong> for a full-page interactive tab per day with live Google Map, checklists &amp; nearby food.</p>
        </div>
      </div>
      <div class="sec-head">
        <div>
          <h3>Choose Your View</h3>
          <p>Toggle wet-season backups or open any day inside the full Day-by-Day Studio.</p>
        </div>
        <div class="pill-group">
          <button type="button" class="pill-btn" id="rainModeBtn">☂ Show Rain Backups</button>
          <button type="button" class="pill-btn active" data-itin-mode="timeline">Timeline View</button>
          <button type="button" class="pill-btn" data-itin-mode="studio">Day-by-Day Studio (19 Tabs)</button>
          <button type="button" class="pill-btn" data-itin-mode="calendar">Calendar Grid</button>
        </div>
      </div>
      <div class="controls-bar" id="itinBaseFilterBar">
        <div class="pill-group" id="itinBaseFilters">
          <button type="button" class="pill-btn active" data-base="all">All 19 Days</button>
          <button type="button" class="pill-btn" data-base="ubud">Ubud (25–29 Jan)</button>
          <button type="button" class="pill-btn" data-base="gilit">Gili T (30 Jan–3 Feb)</button>
          <button type="button" class="pill-btn" data-base="giliair">Gili Air (4–8 Feb)</button>
          <button type="button" class="pill-btn" data-base="kuta">Kuta Lombok (9–12 Feb)</button>
        </div>
      </div>
      <div id="itineraryContainer"></div>
    </section>

    <section id="view-stays" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/scene-2.jpg" alt="Gili Trawangan coastline and boats" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-gilit" style="margin-bottom:6px;">STAYS · FLIGHTS · BOAT CROSSINGS</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Stays, Flights &amp; Boat Desk</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">All four confirmed stays, interactive ATM &amp; Harbour map, 12 Feb delay simulator, and personal Boat/Driver booking tracker.</p>
        </div>
      </div>
      <h3 style="font-family:var(--font-display);margin:8px 0 14px;">Confirmed Accommodation (4 Bases · 18 Nights)</h3>
      <div class="grid-2" id="staysGrid"></div>

      <div class="card" style="margin-top:20px;">
        <div class="sec-head" style="margin-bottom:10px;">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);">Interactive Stays, Bank ATMs &amp; Harbours Map</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--ink-muted);">Click pins to inspect exact walking distances to ATMs and boat departure ports (Street or Satellite).</p>
          </div>
          <div class="pill-group" id="staysMapFocusBar">
            <button type="button" class="pill-btn active" data-sm-focus="all">All Bases</button>
            <button type="button" class="pill-btn" data-sm-focus="ubud">Ubud</button>
            <button type="button" class="pill-btn" data-sm-focus="gilit">Gili T</button>
            <button type="button" class="pill-btn" data-sm-focus="giliair">Gili Air</button>
            <button type="button" class="pill-btn" data-sm-focus="kuta">Kuta</button>
          </div>
        </div>
        <div id="staysAtmMapBox" style="height:340px;border-radius:14px;overflow:hidden;border:1.5px solid var(--border-strong);background:#0b232c;"></div>
      </div>

      <h3 id="flightsAnchor" style="font-family:var(--font-display);margin:32px 0 14px;">Booked Flights &amp; 12 Feb Connection Risk Simulator</h3>
      <div class="grid-3" id="flightsGrid"></div>

      <div class="card" style="margin-top:18px;">
        <div class="sec-head" style="margin-bottom:14px;">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);">12 Feb LOP → DPS → Cairns Delay Simulator</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--ink-muted);">Test how a delay on TransNusa 8B5257 (separate ticket) affects your 20:10 Jetstar JQ91 check-in buffer.</p>
          </div>
          <span class="badge badge-paid" id="simStatusBadge">Safe · 1h 50m before 20:10 check-in</span>
        </div>
        <div style="padding:12px 14px;background:var(--kuta-card);border-radius:12px;border:1px solid var(--border);margin-bottom:14px;font-size:0.85rem;">
          <strong>DPS Separate-Ticket Transfer Flow:</strong> 1. Land Domestic Terminal (8B5257) → 2. Collect Checked Bag at Carousel → 3. Walk ~8–12 min under covered walkway to International Departures → 4. Drop bag &amp; clear Immigration by 20:10 (target).
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;background:var(--surface-alt);padding:12px 16px;border-radius:12px;">
          <label for="simDelayRange" style="font-weight:700;font-size:0.85rem;">8B5257 Delay: <span id="simDelayVal" class="mono">0 min</span></label>
          <input type="range" id="simDelayRange" min="0" max="180" step="15" value="0" style="flex:1;min-width:180px;accent-color:var(--gilit);" />
          <span id="simResultText" class="mono" style="font-size:0.84rem;font-weight:600;">Est. DPS land 17:35 · Bags/Walk ~18:20</span>
        </div>
        <div class="grid-3" id="airportTimelineGrid"></div>
      </div>

      <div id="boatDriverTrackerCard" class="card" style="margin-top:26px;background:var(--gilit-card);"></div>

      <h3 style="font-family:var(--font-display);margin:32px 0 14px;">Boat Crossings (3 Legs · Still to Book)</h3>
      <div class="card" style="margin-bottom:18px;">
        <div class="sec-head" style="margin-bottom:10px;">
          <div>
            <h4 style="margin:0;font-size:1.05rem;">Leg 1 · Sat 30 Jan: Ubud → Padang Bai → Gili Trawangan</h4>
            <p style="margin:4px 0 0;font-size:0.84rem;color:var(--ink-muted);" id="boatLeg1Sub"></p>
          </div>
          <select id="boatSortSelect" class="select-input" aria-label="Sort sailings">
            <option value="dep">Sort by Departure Time</option>
            <option value="aud">Sort by Lowest Price (AUD)</option>
          </select>
        </div>
        <p style="font-size:0.86rem;background:var(--gilit-soft);color:#094b54;padding:10px 14px;border-radius:10px;margin:0 0 14px;" id="boatLeg1Pick"></p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Operator</th><th>Vessel</th><th>Depart</th><th>Arrive</th><th>Duration</th><th>AUD</th><th>IDR</th><th>Notes</th></tr></thead>
            <tbody id="boatLeg1Table"></tbody>
          </table>
        </div>
      </div>
      <div class="grid-2" id="boatLegs23"></div>
    </section>

    <section id="view-explore" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/scene-4.jpg" alt="Lombok coast loops and 4K video cinema" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-kuta" style="margin-bottom:6px;">BEACH LOOPS · GILI MENO · 4K CINEMA</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Kuta Coast Loops &amp; 4K Video Cinema</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">Interactive Lombok driving loop map, Gili Meno day trip, Top-10 pins, and curated 4K destination videos.</p>
        </div>
      </div>
      <div class="controls-bar">
        <div class="pill-group" id="exploreTabPills">
          <button type="button" class="pill-btn active" data-ex-tab="loops">Kuta East &amp; West Loops</button>
          <button type="button" class="pill-btn" data-ex-tab="meno">Gili Meno Day Trip</button>
          <button type="button" class="pill-btn" data-ex-tab="top10">Top-10 Activity Pins</button>
          <button type="button" class="pill-btn" data-ex-tab="cinema">4K Video Cinema ▶</button>
        </div>
      </div>
      <div id="exploreContent"></div>
    </section>

    <section id="view-food" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/photos/e4.webp" alt="Indonesian food, markets and warungs" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-giliair" style="margin-bottom:6px;">WARUNGS · LOCAL MARKETS · SPECIALTY COFFEE</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Local Food, Markets &amp; Street Eats</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">All <span id="foodTotalCountBadge">56</span> curated spots across every base with venue photos, interactive map, local markets, and warung ordering guide.</p>
        </div>
      </div>
      <div class="sec-head" style="margin-bottom:12px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-outline" id="toggleFoodMapBtn">🗺️ Show Interactive Food &amp; Markets Map</button>
          <button type="button" class="btn-outline" id="toggleWarungGuideBtn">🍜 Warung Ordering Cheat-Sheet</button>
          <button type="button" class="btn-outline" id="surpriseFoodBtn">🎲 Surprise Me Tonight</button>
        </div>
        <button type="button" class="btn-primary" id="copyShortlistBtn">Copy Shortlist (<span id="shortlistCount">0</span>)</button>
      </div>
      <div id="foodMapPanel" class="card" style="display:none;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <strong style="font-family:var(--font-display);font-size:1.05rem;">Interactive Google Map · Dining &amp; Markets</strong>
          <div class="pill-group" id="foodMapFocusPills">
            <button type="button" class="pill-btn active" data-fm-q="Seniman Coffee Studio Ubud">Ubud Eats</button>
            <button type="button" class="pill-btn" data-fm-q="Pasar Seni Night Market Gili Trawangan">Gili T Eats</button>
            <button type="button" class="pill-btn" data-fm-q="Mowie's Gili Air">Gili Air Eats</button>
            <button type="button" class="pill-btn" data-fm-q="NOHI Restaurant Kuta Lombok">Kuta Eats</button>
          </div>
        </div>
        <iframe id="foodGoogleIframe" class="gmap-iframe" style="min-height:320px;border-radius:12px;" title="Food & Markets Map" loading="lazy"></iframe>
      </div>
      <div id="warungGuidePanel" class="card" style="display:none;margin-bottom:18px;background:var(--giliair-card);"></div>
      <div id="localsEatShowcase" style="margin-bottom:20px;"></div>
      <div id="foodBaseCuratedBox"></div>
      <div class="controls-bar">
        <div class="pill-group" id="foodDestFilters">
          <button type="button" class="pill-btn active" data-dest="all">All Bases</button>
          <button type="button" class="pill-btn" data-dest="ubud">Ubud</button>
          <button type="button" class="pill-btn" data-dest="gilit">Gili T</button>
          <button type="button" class="pill-btn" data-dest="giliair">Gili Air</button>
          <button type="button" class="pill-btn" data-dest="kuta">Kuta Lombok</button>
          <button type="button" class="pill-btn" data-dest="gilimeno">Gili Meno</button>
          <button type="button" class="pill-btn" data-dest="shortlist">My Shortlist ★</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select id="foodCatSelect" class="select-input" aria-label="Filter by category">
            <option value="all">All Categories</option>
            <option value="Coffee">Coffee</option>
            <option value="Warung">Local Warung</option>
            <option value="Market">Local Market</option>
            <option value="Street">Night Market / Street</option>
            <option value="Bakery">Bakery</option>
            <option value="Special">Special / Change of Pace</option>
          </select>
          <select id="foodTierSelect" class="select-input" aria-label="Filter by price tier">
            <option value="all">All Price Tiers</option>
            <option value="budget">Budget (&lt; Rp 60k)</option>
            <option value="mid">Mid-Range (Rp 60k–160k)</option>
            <option value="splurge">Special / Splurge</option>
          </select>
          <input type="search" id="foodSearchInput" class="search-input" placeholder="Search dish, venue or street..." />
        </div>
      </div>
      <div class="pill-group" id="foodQuickPills" style="margin-bottom:14px;">
        <button type="button" class="pill-btn active" data-fquick="all">All Spots</button>
        <button type="button" class="pill-btn" data-fquick="localstop3">🏠 Locals Eat Top 3</button>
        <button type="button" class="pill-btn" data-fquick="coffee">☕ Breakfast &amp; Coffee</button>
        <button type="button" class="pill-btn" data-fquick="warung">🍛 Warung</button>
        <button type="button" class="pill-btn" data-fquick="market">🏮 Markets &amp; Street</button>
        <button type="button" class="pill-btn" data-fquick="special">✨ Special Night</button>
        <button type="button" class="pill-btn" data-fquick="veg">🌿 Veg-Friendly</button>
        <button type="button" class="pill-btn" data-fquick="walkable">🚶 Walkable</button>
      </div>
      <div class="grid-3" id="foodGrid"></div>
    </section>

    <section id="view-budget" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/scene-3.jpg" alt="Gili Air beachfront sunset" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-giliair" style="margin-bottom:6px;">BUDGET · LIVE AUD ↔ IDR · CASH PLAN</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Budget, Live FX &amp; Cash Desk</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">Visual spend breakdown across Paid, Remaining Due, and Estimated items, plus live AUD ↔ IDR conversion.</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:20px;">
        <div class="card" id="budgetSummaryCard" style="background:var(--ubud-card);border-color:rgba(15,87,60,0.35);"></div>
        <div class="card" style="background:var(--gilit-card);border-color:rgba(0,102,117,0.35);">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Live AUD ↔ IDR Converter</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label for="calcAud" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:4px;">AUD ($)</label>
              <input type="number" id="calcAud" class="search-input" style="width:100%;border-radius:10px;" value="100" />
            </div>
            <div>
              <label for="calcIdr" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:4px;">IDR (Rp)</label>
              <input type="number" id="calcIdr" class="search-input" style="width:100%;border-radius:10px;" value="1035000" />
            </div>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:10px 0 6px;" id="fxRateNote">Rate: 1 AUD ≈ <span id="rateDisplay">10,350</span> IDR (fetching live...)</p>
          <div style="display:flex;gap:5px;flex-wrap:wrap;" id="fxQuickPresets">
            <button type="button" class="pill-btn" data-fx-idr="50000" style="padding:4px 9px;font-size:0.72rem;">Rp 50k</button>
            <button type="button" class="pill-btn" data-fx-idr="100000" style="padding:4px 9px;font-size:0.72rem;">Rp 100k</button>
            <button type="button" class="pill-btn" data-fx-idr="250000" style="padding:4px 9px;font-size:0.72rem;">Rp 250k</button>
            <button type="button" class="pill-btn" data-fx-idr="500000" style="padding:4px 9px;font-size:0.72rem;">Rp 500k</button>
            <button type="button" class="pill-btn" data-fx-idr="1000000" style="padding:4px 9px;font-size:0.72rem;">Rp 1M</button>
            <button type="button" class="pill-btn" data-fx-idr="2175000" style="padding:4px 9px;font-size:0.72rem;">Oasis 2.175M</button>
          </div>
        </div>
        <div class="card" id="giliCashCard">
          <h3 style="margin:0 0 8px;font-family:var(--font-display);">10-Night Island Cash Burn</h3>
          <div id="giliCashBody"></div>
        </div>
      </div>
      <div class="card" style="margin-bottom:20px;">
        <h3 style="margin:0 0 10px;font-family:var(--font-display);">Market &amp; Tipping Cheat-Sheet (Live FX)</h3>
        <div id="fxCheatGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;"></div>
      </div>
      <div class="controls-bar">
        <div class="pill-group" id="budgetCatPills">
          <button type="button" class="pill-btn active" data-bcat="all">All Categories</button>
          <button type="button" class="pill-btn" data-bcat="Stays">Stays</button>
          <button type="button" class="pill-btn" data-bcat="Flights">Flights</button>
          <button type="button" class="pill-btn" data-bcat="Boats">Boats</button>
          <button type="button" class="pill-btn" data-bcat="Drivers">Drivers</button>
          <button type="button" class="pill-btn" data-bcat="Cash">Cash</button>
          <button type="button" class="pill-btn" data-bcat="Entry">Entry</button>
        </div>
        <button type="button" class="btn-outline" id="exportBudgetCsvBtn">Export CSV ↓</button>
      </div>
      <div class="table-wrap" style="margin-bottom:20px;">
        <table>
          <thead><tr><th>Item</th><th>Category</th><th>Status (Tap)</th><th>AUD Est.</th><th>IDR Est.</th><th>Notes</th></tr></thead>
          <tbody id="budgetTableBody"></tbody>
        </table>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px;font-family:var(--font-display);">Add Personal Expense / Quote</h3>
        <form id="customExpenseForm" style="display:flex;gap:10px;flex-wrap:wrap;">
          <input type="text" id="expTitle" class="search-input" placeholder="e.g., BlueWater boat ticket" required style="flex:2;border-radius:10px;" />
          <select id="expCat" class="select-input" style="min-width:120px;border-radius:10px;">
            <option value="Boats">Boats</option>
            <option value="Drivers">Drivers</option>
            <option value="Food">Food</option>
            <option value="Activities">Activities</option>
            <option value="Stays">Stays</option>
            <option value="Other">Other</option>
          </select>
          <select id="expPay" class="select-input" style="min-width:105px;border-radius:10px;">
            <option value="Card">Card</option>
            <option value="Cash">Cash</option>
          </select>
          <input type="number" id="expAud" class="search-input" placeholder="AUD $" step="0.01" style="flex:1;min-width:100px;border-radius:10px;" />
          <input type="number" id="expIdr" class="search-input" placeholder="IDR Rp" style="flex:1;min-width:115px;border-radius:10px;" />
          <button type="submit" class="btn-primary">Add Item</button>
        </form>
        <div id="customExpensesList" style="margin-top:14px;display:flex;flex-direction:column;gap:8px;"></div>
      </div>
    </section>

    <section id="view-prep" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/scene-1.jpg" alt="Ubud lush rice terraces" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-ubud" style="margin-bottom:6px;">VISAS · INSURANCE · PACKING</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Pre-Trip Command Center</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">Action checklist, entry documents, travel insurance, health &amp; wet-season notes, and customisable packing list.</p>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:22px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-family:var(--font-display);">To Organise Checklist</h3>
            <span class="badge badge-neutral" id="orgProgressBadge">0 / 8 done</span>
          </div>
          <div id="organiseList" style="display:flex;flex-direction:column;gap:8px;"></div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 12px;font-family:var(--font-display);">Visa, Entry &amp; Private Documents</h3>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
            <div style="padding:10px 12px;background:var(--ok-soft);border-radius:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>Medibank Travel Insurance · CONFIRMED &amp; PAID ✓</strong>
                <button type="button" class="btn-outline" id="copyPolicyBtn" style="padding:3px 10px;font-size:0.74rem;">Copy #726000387575</button>
              </div>
              International Comprehensive Single Trip · Policy <strong class="mono">#726000387575</strong><br/>
              Covered: <strong>25 Jan – 14 Feb 2027</strong> (includes +1 extra buffer day) · 24/7 Support: <a href="tel:1300637323" class="mono"><strong>1300 637 323</strong></a>
            </div>
            <div style="padding:10px 12px;background:var(--ok-soft);border-radius:10px;"><strong>B1 Tourist e-VOA · ISSUED ✓</strong><br/>30-day stay covering 25 Jan 2027 arrival.</div>
            <div style="padding:10px 12px;background:var(--warn-soft);border-radius:10px;"><strong>All Indonesia Arrival Declaration · 22–25 Jan 2027</strong><br/>Free form opens D-3 at <a href="https://allindonesia.imigrasi.go.id/" target="_blank" rel="noopener">allindonesia.imigrasi.go.id ↗</a>. Save QR offline.</div>
            <div style="padding:10px 12px;background:var(--ok-soft);border-radius:10px;"><strong>Love Bali Tourist Levy · RECEIVED ✓</strong><br/>IDR 150,000 voucher received for 25 Jan arrival.</div>
            <a href="${D.meta.driveFolderUrl}" target="_blank" rel="noopener" class="btn-primary" style="justify-content:center;margin-top:4px;">Open Private Google Drive Documents ↗</a>
          </div>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:22px;">
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Insurance &amp; Health Notes</h3>
          <p style="font-size:0.86rem;margin:0 0 8px;"><span class="badge badge-paid">Medibank Comprehensive · Fully Paid ✓</span> Policy <strong class="mono">#726000387575</strong> · Covered <strong>25 Jan – 14 Feb 2027</strong> (+1 buffer day).</p>
          <ul style="margin:0;padding-left:18px;font-size:0.85rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:5px;">
            <li><strong>Policyholder:</strong> Michael Stewart (QLD) · Email: michaelrstewart@yahoo.com · 24/7 Support: <strong>1300 637 323</strong>.</li>
            <li>Save PDF certificate offline on phone + Google Drive before departure.</li>
            <li>Keep receipt/documentation for any boat weather cancellation or medical claim.</li>
            <li>Book GP / travel clinic 4–6 weeks out (Hep A, Typhoid, Rabies/JE, Malaria advice).</li>
            <li>Wet-season travel: use DEET/picaridin, avoid floodwater, carry ORS sachets.</li>
          </ul>
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Do Not Pack Without Checking</h3>
          <ul style="margin:0;padding-left:18px;font-size:0.85rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:6px;">
            <li><strong>Zero cannabis / CBD / THC / hemp:</strong> An Australian prescription does NOT make it legal in Indonesia.</li>
            <li><strong>Controlled medicines:</strong> Check active ingredients with Indonesian BPOM rules; keep original packaging &amp; doctor letter.</li>
            <li><strong>Power banks / lithium batteries:</strong> Cabin baggage ONLY (check Jetstar rules).</li>
            <li><strong>Customs &amp; biosecurity:</strong> Declare food/plant/animal goods on arrival and on return to Australia.</li>
          </ul>
        </div>
      </div>
      <div id="prepTimelineCard" class="card" style="margin-bottom:22px;"></div>
      <div id="fieldIntelCard" class="card" style="margin-bottom:22px;"></div>
      <div id="contactsDirectoryCard" class="card" style="margin-bottom:22px;background:var(--gilit-card);"></div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:10px;">
          <h3 style="margin:0;font-family:var(--font-display);">Interactive Packing Checklist</h3>
          <span class="badge badge-neutral" id="packProgressBadge">0 / 13 packed</span>
        </div>
        <div class="pill-group" id="packCatFilters" style="margin-bottom:12px;">
          <button type="button" class="pill-btn active" data-pk-cat="all">All Items</button>
          <button type="button" class="pill-btn" data-pk-cat="remaining">Remaining</button>
          <button type="button" class="pill-btn" data-pk-cat="Documents & Money">Docs &amp; Money</button>
          <button type="button" class="pill-btn" data-pk-cat="Island & Sun">Island &amp; Sun</button>
          <button type="button" class="pill-btn" data-pk-cat="Clothing & Rain">Clothing &amp; Rain</button>
          <button type="button" class="pill-btn" data-pk-cat="Health & Carry-on">Health &amp; Carry-on</button>
        </div>
        <form id="customPackForm" style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
          <input type="text" id="customPackInput" class="search-input" placeholder="Add custom packing item (e.g., GoPro mount)..." style="flex:1;border-radius:10px;" />
          <button type="submit" class="btn-primary">+ Add Item</button>
        </form>
        <div class="grid-2" id="packingList"></div>
      </div>
    </section>

    <section id="view-language" class="view-panel">
      <div class="tab-visual-banner">
        <img src="assets/photos/e0.webp" alt="Indonesian coffee and culture" loading="lazy" />
        <div class="banner-shade"></div>
        <div class="banner-text">
          <span class="badge badge-gilit" style="margin-bottom:6px;">AUDIO PHRASEBOOK · QUIZ · GOOGLE TRANSLATE</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:clamp(1.45rem,2.5vw,2rem);">Bahasa Indonesia Audio &amp; Flashcard Studio</h2>
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">Hear Indonesian pronunciation offline via Web Speech synthesis, or switch to Flashcard Quiz mode to practise.</p>
        </div>
      </div>
      <div class="controls-bar">
        <div class="pill-group">
          <button type="button" class="pill-btn active" data-lang-mode="list">Phrasebook</button>
          <button type="button" class="pill-btn" data-lang-mode="quiz">Flashcard Quiz</button>
          <button type="button" class="pill-btn active" data-speed="0.95">Normal</button>
          <button type="button" class="pill-btn" data-speed="0.72">Slow (0.7x)</button>
        </div>
      </div>
      <div id="langListArea">
        <div class="controls-bar">
          <div class="pill-group" id="phraseCatFilters">
            <button type="button" class="pill-btn active" data-pcat="all">All Phrases</button>
            <button type="button" class="pill-btn" data-pcat="favs">Favourites ★</button>
            <button type="button" class="pill-btn" data-pcat="Greetings">Greetings</button>
            <button type="button" class="pill-btn" data-pcat="Money">Money &amp; Bargaining</button>
            <button type="button" class="pill-btn" data-pcat="Food">Food &amp; Drink</button>
            <button type="button" class="pill-btn" data-pcat="Transport">Transport</button>
            <button type="button" class="pill-btn" data-pcat="Reef & Island">Reef &amp; Island</button>
            <button type="button" class="pill-btn" data-pcat="Safety">Health &amp; Safety</button>
          </div>
          <input type="search" id="phraseSearchInput" class="search-input" placeholder="Search English or Indonesian..." />
        </div>
        <div id="numbersCheatBox" class="card" style="margin-bottom:16px;"></div>
        <div class="grid-2" id="phrasesGrid"></div>
      </div>
      <div id="langQuizArea" style="display:none;"></div>
    </section>
  </main>
  <button type="button" id="backToTopBtn" class="back-to-top-btn" aria-label="Back to top">↑ Top</button>

  <div class="drawer-backdrop" id="dayDrawer">
    <div class="drawer-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="badge badge-neutral" id="drawerMeta">Day Dossier</span>
        <button type="button" class="btn-outline" id="closeDrawerBtn">Close ✕</button>
      </div>
      <div id="drawerBody"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="sosModal">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h2 style="margin:0;font-family:var(--font-display);color:var(--danger);">Emergency &amp; Medical Contacts</h2>
        <button type="button" class="btn-outline" id="closeSosBtn">Close ✕</button>
      </div>
      <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 14px;">Local shortcodes may not connect from every eSIM. Ask hotel staff to assist immediately and give your island, property name, and callback number.</p>
      <div class="grid-2" id="sosGrid"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="photoModal">
    <div class="modal-card" style="max-width:740px;padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong id="photoModalTitle">Venue Photo</strong>
        <button type="button" class="btn-outline" id="closePhotoBtn">Close ✕</button>
      </div>
      <img id="photoModalImg" src="" alt="" style="width:100%;max-height:70vh;object-fit:contain;border-radius:12px;" />
    </div>
  </div>

  <div class="modal-backdrop" id="videoModal">
    <div class="modal-card" style="max-width:840px;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong id="videoModalTitle">Destination Video</strong>
        <button type="button" class="btn-outline" id="closeVideoBtn">Close ✕</button>
      </div>
      <div id="videoFrameWrap" style="position:relative;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden;"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="cmdModal">
    <div class="modal-card" style="max-width:620px;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <strong>Search Entire Travel Atlas</strong>
        <button type="button" class="btn-outline" id="closeCmdBtn">Esc</button>
      </div>
      <input type="search" id="cmdInput" class="search-input" placeholder="Search days, beaches, restaurants, boats, ATMs, phrases..." style="width:100%;border-radius:12px;margin-bottom:12px;" />
      <div id="cmdResults" style="display:flex;flex-direction:column;gap:4px;max-height:360px;overflow-y:auto;"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="driverCardModal">
    <div class="modal-card" style="max-width:640px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h2 style="margin:0;font-family:var(--font-display);">🚖 Show-to-Driver / Staff Card</h2>
        <button type="button" class="btn-outline" id="closeDriverCardBtn">Close ✕</button>
      </div>
      <div class="pill-group" id="driverCardTabs" style="margin-bottom:10px;"></div>
      <div id="driverCardBody"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="bigPhraseModal">
    <div class="modal-card" style="max-width:600px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <strong id="bigPhraseCat">Bahasa Flash Card</strong>
        <button type="button" class="btn-outline" id="closeBigPhraseBtn">Close ✕</button>
      </div>
      <div class="big-phrase-stage" id="bigPhraseBody"></div>
    </div>
  </div>

  <div id="toastBanner" class="toast-banner" role="status" aria-live="polite"></div>
  <div id="hoverPeekCard" role="tooltip" aria-hidden="true"></div>

  <div id="mobileMoreSheet" class="mobile-more-sheet" aria-label="More sections and tools">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong style="font-size:0.9rem;">All Sections &amp; Field Tools</strong>
      <button type="button" class="btn-ghost-light" id="closeMoreSheetBtn" style="padding:4px 10px;">✕</button>
    </div>
    <div class="more-sheet-grid">
      <button type="button" class="more-sheet-btn" data-more-view="stays">✈️ Stays, Flights &amp; Boats</button>
      <button type="button" class="more-sheet-btn" data-more-view="explore">🏝️ Kuta Loops &amp; Cinema</button>
      <button type="button" class="more-sheet-btn" data-more-view="budget">💰 Budget &amp; Live FX</button>
      <button type="button" class="more-sheet-btn" data-more-view="prep">🧳 Prep, Visas &amp; Packing</button>
      <button type="button" class="more-sheet-btn" data-more-view="language">🗣️ Bahasa Studio</button>
      <button type="button" class="more-sheet-btn" id="moreDriverBtn">🚖 Show Driver Card</button>
      <button type="button" class="more-sheet-btn" id="moreDarkBtn">🌙 Toggle Night Mode</button>
      <button type="button" class="more-sheet-btn" id="moreSosBtn" style="border-color:rgba(248,113,113,0.45);color:#fca5a5;">🆘 Emergency SOS</button>
    </div>
  </div>

  <nav class="mobile-dock" id="mobileDock" aria-label="Mobile quick navigation">
    <button type="button" class="dock-btn active" data-dock-view="overview"><span>🗺️</span><span>Atlas</span></button>
    <button type="button" class="dock-btn" data-dock-view="play"><span>✨</span><span>Play</span></button>
    <button type="button" class="dock-btn" data-dock-view="itinerary"><span>📅</span><span>Days</span></button>
    <button type="button" class="dock-btn" data-dock-view="food"><span>🍜</span><span>Food</span></button>
    <button type="button" class="dock-btn" id="mobileMoreBtn"><span>☰</span><span>More</span></button>
  </nav>
  `;

  // --- Navigation & Eye-Comfort Controls ---
  const views = document.querySelectorAll(".view-panel");
  const navTabs = document.querySelectorAll("#navTabs .nav-tab");
  const dockBtns = document.querySelectorAll("#mobileDock .dock-btn");

  function toggleDarkMode() {
    state.darkMode = !state.darkMode;
    document.documentElement.classList.toggle("theme-dark", state.darkMode);
    const btn = document.getElementById("toggleDarkModeBtn");
    if (btn) {
      btn.textContent = state.darkMode ? "☀️ Day" : "🌙 Night";
      btn.classList.toggle("active", state.darkMode);
    }
    saveState();
    showToast(state.darkMode ? "Night / OLED Dark Mode enabled" : "Daylight Atlas Mode enabled");
  }
  document.getElementById("toggleDarkModeBtn")?.addEventListener("click", toggleDarkMode);

  function updateNetPill() {
    const p = document.getElementById("netStatusPill");
    if (!p) return;
    p.className = `net-pill ${navigator.onLine ? "online" : "offline"}`;
    p.textContent = navigator.onLine ? "● Online" : "○ Offline Ready";
  }
  window.addEventListener("online", () => { updateNetPill(); showToast("Back online — live maps & FX active"); });
  window.addEventListener("offline", () => { updateNetPill(); showToast("Offline mode — saved notes, stays & Bahasa work"); });

  document.getElementById("toggleTextSizeBtn")?.addEventListener("click", function () {
    state.textLarge = !state.textLarge;
    document.documentElement.classList.toggle("text-large", state.textLarge);
    this.textContent = state.textLarge ? "Aa Standard" : "Aa Large";
    this.classList.toggle("active", state.textLarge);
    saveState();
  });

  // --- Show-to-Driver Modal & Big Phrase Modal ---
  const driverModal = document.getElementById("driverCardModal");
  let activeDriverCardId = (EX.driverCards?.[0]?.id) || "dc-pundikaya";
  function openDriverCard(cardId) {
    const cards = EX.driverCards || [];
    if (!cards.length) return;
    if (cardId) activeDriverCardId = cardId;
    const cur = cards.find(c => c.id === activeDriverCardId) || cards[0];
    document.getElementById("driverCardTabs").innerHTML = cards.map(c => `
      <button type="button" class="pill-btn ${c.id === cur.id ? "active" : ""}" data-dc-id="${c.id}" style="padding:5px 10px;font-size:0.74rem;">${c.title.split("(")[0].split(",")[0].trim()}</button>
    `).join("");
    document.getElementById("driverCardBody").innerHTML = `
      <div class="driver-card-stage">
        <span class="badge badge-${cur.base}">${cur.title}</span>
        <div class="driver-id-text">${cur.idText}</div>
        <div style="font-size:0.95rem;color:#e2ecef;margin-bottom:10px;">${cur.en}</div>
        <div style="font-size:0.82rem;color:#9eb7bf;border-top:1px solid rgba(255,255,255,0.14);padding-top:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <span>📍 ${cur.address}</span>
          ${cur.phone ? `<a href="${telLink(cur.phone)}" style="color:#5eead4;font-weight:700;">📞 ${cur.phone}</a>` : ""}
        </div>
        <div style="font-size:0.78rem;color:#fde68a;margin-top:8px;">💡 ${cur.note}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
          <button type="button" class="btn-primary" id="dcSpeakBtn" style="background:#2dd4bf;color:#041317;">🔊 Speak Indonesian</button>
          <button type="button" class="btn-ghost-light" id="dcCopyBtn">Copy Address</button>
        </div>
      </div>
    `;
    document.querySelectorAll("[data-dc-id]").forEach(b => b.addEventListener("click", () => openDriverCard(b.dataset.dcId)));
    document.getElementById("dcSpeakBtn")?.addEventListener("click", () => speakIndonesian(cur.idText));
    document.getElementById("dcCopyBtn")?.addEventListener("click", () => copyText(cur.address, "Address copied"));
    driverModal.classList.add("open");
  }
  window.INDO_OPEN_DRIVER_CARD = openDriverCard;
  document.getElementById("openDriverCardBtn")?.addEventListener("click", () => openDriverCard());
  document.getElementById("closeDriverCardBtn")?.addEventListener("click", () => driverModal.classList.remove("open"));
  driverModal?.addEventListener("click", e => { if (e.target === driverModal) driverModal.classList.remove("open"); });

  const bigPhraseModal = document.getElementById("bigPhraseModal");
  function openBigPhrase(p) {
    if (!p) return;
    document.getElementById("bigPhraseCat").textContent = `${p.cat} · Show Screen to Staff`;
    document.getElementById("bigPhraseBody").innerHTML = `
      <div style="font-family:var(--font-display);font-size:clamp(1.6rem,4vw,2.35rem);font-weight:700;color:#5eead4;margin-bottom:10px;">${p.id}</div>
      <div style="font-size:1.05rem;color:#fff;margin-bottom:8px;">${p.en}</div>
      <div class="mono" style="font-size:0.88rem;color:#9eb7bf;margin-bottom:16px;">Say: ${p.say}</div>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" id="bpSpeakBtn" style="background:#2dd4bf;color:#041317;">🔊 Listen</button>
        <button type="button" class="btn-ghost-light" id="bpCopyBtn">Copy Indonesian</button>
      </div>
    `;
    document.getElementById("bpSpeakBtn")?.addEventListener("click", () => speakIndonesian(p.id));
    document.getElementById("bpCopyBtn")?.addEventListener("click", () => copyText(p.id, "Phrase copied"));
    bigPhraseModal.classList.add("open");
  }
  document.getElementById("closeBigPhraseBtn")?.addEventListener("click", () => bigPhraseModal.classList.remove("open"));
  bigPhraseModal?.addEventListener("click", e => { if (e.target === bigPhraseModal) bigPhraseModal.classList.remove("open"); });

  // --- Mobile Dock More Sheet ---
  const moreSheet = document.getElementById("mobileMoreSheet");
  document.getElementById("mobileMoreBtn")?.addEventListener("click", () => moreSheet?.classList.toggle("open"));
  document.getElementById("closeMoreSheetBtn")?.addEventListener("click", () => moreSheet?.classList.remove("open"));
  moreSheet?.querySelectorAll("[data-more-view]").forEach(b => b.addEventListener("click", () => { moreSheet.classList.remove("open"); switchView(b.dataset.moreView); }));
  document.getElementById("moreDriverBtn")?.addEventListener("click", () => { moreSheet?.classList.remove("open"); openDriverCard(); });
  document.getElementById("moreDarkBtn")?.addEventListener("click", () => { moreSheet?.classList.remove("open"); toggleDarkMode(); });
  document.getElementById("moreSosBtn")?.addEventListener("click", () => { moreSheet?.classList.remove("open"); sosModal.classList.add("open"); });

  const backTopBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => {
    if (backTopBtn) backTopBtn.classList.toggle("visible", window.scrollY > 420);
  }, { passive: true });
  backTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function switchView(viewId) {
    moreSheet?.classList.remove("open");
    views.forEach(v => v.classList.toggle("active", v.id === `view-${viewId}`));
    navTabs.forEach(t => {
      const on = t.dataset.view === viewId;
      t.classList.toggle("active", on);
      if (on) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    dockBtns.forEach(b => {
      const on = b.dataset.dockView === viewId;
      b.classList.toggle("active", on);
      if (on) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewId === "overview" && atlasMap) setTimeout(() => atlasMap.invalidateSize(), 240);
    if (viewId === "stays" && staysAtmMap) setTimeout(() => staysAtmMap.invalidateSize(), 240);
    if (viewId === "explore" && loopMap) setTimeout(() => loopMap.invalidateSize(), 240);
  }

  navTabs.forEach(tab => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  dockBtns.forEach(btn => {
    if (btn.dataset.dockView) btn.addEventListener("click", () => switchView(btn.dataset.dockView));
  });

  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jump;
      switchView(target);
      if (target === "explore" && btn.dataset.sub) {
        exploreTab = btn.dataset.sub;
        document.querySelectorAll("#exploreTabPills .pill-btn").forEach(p => p.classList.toggle("active", p.dataset.exTab === exploreTab));
        renderExplore();
      }
    });
  });

  // --- Trip Day Simulator / Today Mode & 2027 Holiday Strip ---
  function getActiveTripDayIdx() {
    if (typeof state.simDay === "number" && state.simDay >= 0 && state.simDay < D.days.length) return state.simDay;
    const todayStr = new Date().toISOString().slice(0, 10);
    const found = D.days.find(d => d.date === todayStr);
    return found ? found.idx : null;
  }

  function renderSimTripBar() {
    const el = document.getElementById("simTripBar");
    if (!el) return;
    const activeIdx = getActiveTripDayIdx();
    const d = activeIdx !== null ? D.days[activeIdx] : null;
    const baseToCard = { ubud: "dc-pundikaya", gilit: "dc-mantadive", giliair: "dc-mowies", kuta: "dc-oasis" };
    el.innerHTML = `
      <div class="card" style="background:var(--surface);border:1.5px solid var(--border-strong);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="badge ${d ? `badge-${d.base}` : "badge-neutral"}">${d ? `ACTIVE DAY ${d.idx + 1} · ${d.label.toUpperCase()}` : "TODAY MODE"}</span>
          <div>
            <strong style="font-size:0.94rem;">${d ? `${d.title} (${d.base.toUpperCase()})` : "Simulate any trip day to preview today's plan, driver card & rain backup"}</strong>
            ${d ? `<div style="font-size:0.8rem;color:var(--ink-muted);">${d.morning} · ☂ ${EX.rainBackups[d.idx] || d.tip}</div>` : ""}
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select id="simDaySelect" class="select-input" style="min-width:190px;padding:6px 12px;font-size:0.8rem;" aria-label="Simulate Trip Day">
            <option value="">Auto (Live Date)</option>
            ${D.days.map(x => `<option value="${x.idx}" ${state.simDay === x.idx ? "selected" : ""}>Day ${x.idx + 1} · ${x.label} (${x.base.toUpperCase()})</option>`).join("")}
          </select>
          ${d ? `<button type="button" class="btn-primary" id="simOpenDayBtn" style="padding:6px 12px;font-size:0.78rem;">Open Day ${d.idx + 1} →</button>` : ""}
          ${d ? `<button type="button" class="btn-outline" id="simDriverBtn" style="padding:6px 12px;font-size:0.78rem;">🚖 Driver Card</button>` : ""}
        </div>
      </div>
    `;
    document.getElementById("simDaySelect")?.addEventListener("change", e => {
      state.simDay = e.target.value === "" ? null : Number(e.target.value);
      saveState();
      renderSimTripBar();
      renderTonightSpotlight();
    });
    document.getElementById("simOpenDayBtn")?.addEventListener("click", () => { window.INDO_APP_NAV?.openDay(d.idx); });
    document.getElementById("simDriverBtn")?.addEventListener("click", () => openDriverCard(baseToCard[d.base]));
  }
  renderSimTripBar();

  function renderHolidaysStrip() {
    const el = document.getElementById("holidaysStrip");
    if (!el || !EX.holidays2027) return;
    el.innerHTML = `
      <div class="sec-head" style="margin-bottom:10px;">
        <div>
          <h2 style="font-size:1.3rem;">2027 Cultural &amp; Holiday Watch · Bali, Gilis &amp; Lombok</h2>
          <p>Verified 2027 dates overlapping or flanking your 25 Jan – 12 Feb trip.</p>
        </div>
      </div>
      <div class="holiday-grid">
        ${EX.holidays2027.map(h => `
          <div class="holiday-chip-card">
            <div class="mono" style="font-size:0.74rem;font-weight:700;color:var(--giliair);">${h.date}</div>
            <div style="font-weight:700;font-size:0.92rem;margin:3px 0;">${h.name}</div>
            <div style="font-size:0.79rem;color:var(--ink-muted);line-height:1.45;">${h.impact}</div>
          </div>
        `).join("")}
      </div>
    `;
  }
  renderHolidaysStrip();

  // --- Tonight & Live Music Concierge Spotlight ---
  let spotlightBase = "ubud";
  let spotlightDayIdx = null;
  function renderTonightSpotlight() {
    const el = document.getElementById("tonightSpotlight");
    if (!el || !EX.nightlyGuide) return;
    const simIdx = getActiveTripDayIdx();
    const baseGroups = {
      ubud: D.days.filter(d => d.base === "ubud").map(d => d.idx),
      kuta: D.days.filter(d => d.base === "kuta").map(d => d.idx),
      gili: D.days.filter(d => d.base === "gilit" || d.base === "giliair").map(d => d.idx)
    };
    if (spotlightDayIdx === null) {
      if (simIdx !== null) {
        const sd = D.days[simIdx];
        spotlightBase = (sd.base === "gilit" || sd.base === "giliair") ? "gili" : sd.base;
        spotlightDayIdx = simIdx;
      } else {
        spotlightBase = "ubud";
        spotlightDayIdx = 1;
      }
    }
    const groupDays = baseGroups[spotlightBase] || baseGroups.ubud;
    if (!groupDays.includes(spotlightDayIdx)) spotlightDayIdx = groupDays[0];
    const d = D.days[spotlightDayIdx] || D.days[1];
    const ng = EX.nightlyGuide[d.idx];
    if (!ng) return;

    el.innerHTML = `
      <div class="concierge-spotlight">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <span class="badge" style="background:rgba(45,212,191,0.18);color:#5eead4;border:1px solid rgba(45,212,191,0.35);">✦ EVENING CONCIERGE &amp; LIVE MUSIC</span>
            <h2 style="font-family:var(--font-display);font-size:clamp(1.3rem,2.4vw,1.75rem);margin:8px 0 4px;color:#fff;">${ng.headline}</h2>
            <p style="margin:0;font-size:0.88rem;color:#c2d8de;">${ng.vibe}</p>
          </div>
          <div class="pill-group" id="spotlightBasePills">
            <button type="button" class="scene-pill ${spotlightBase === "ubud" ? "active" : ""}" data-sp-base="ubud">🌿 Ubud Nights (25–29 Jan)</button>
            <button type="button" class="scene-pill ${spotlightBase === "kuta" ? "active" : ""}" data-sp-base="kuta">🏄 Kuta Lombok Nights (9–11 Feb)</button>
            <button type="button" class="scene-pill ${spotlightBase === "gili" ? "active" : ""}" data-sp-base="gili">🏝️ Gili Islands (Secluded)</button>
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
          ${groupDays.map(di => {
            const x = D.days[di];
            return `<button type="button" class="scene-pill ${di === d.idx ? "active" : ""}" data-sp-day="${di}">${x.dow} ${x.label}</button>`;
          }).join("")}
        </div>

        <div style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:12px 14px;font-size:0.86rem;color:#e6f2f5;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span><strong style="color:#5eead4;">Concierge Plan:</strong> ${ng.eveningPlan}</span>
          <button type="button" class="btn-primary" id="spOpenDayBtn" style="background:#2dd4bf;color:#041317;padding:6px 13px;font-size:0.78rem;">Open Day ${d.idx + 1} Studio →</button>
        </div>

        <div class="nightlife-grid">
          ${ng.music.map(m => `
            <article class="nightlife-card" ${peekAttrs(m.genre, m.venue, m.note, "Timing", m.time, "Entry / Cover", m.cover, m.url ? "Tap link inside card ↗" : "Included in evening plan")}>
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                  <span class="badge" style="background:rgba(45,212,191,0.18);color:#5eead4;">${m.genre}</span>
                  <span class="mono" style="font-size:0.74rem;color:#c2d8de;">${m.time}</span>
                </div>
                <strong style="font-family:var(--font-display);font-size:1.05rem;display:block;margin-bottom:4px;">${m.venue}</strong>
                <div style="font-size:0.81rem;color:#d6e6ea;line-height:1.45;">${m.note}</div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(255,255,255,0.14);font-size:0.75rem;">
                <span class="mono" style="color:#fde68a;">${m.cover}</span>
                ${m.url ? `<a href="${m.url}" target="_blank" rel="noopener" style="font-weight:700;">Venue / Schedule ↗</a>` : `<span style="color:#9eb7bf;">Local pick</span>`}
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;

    el.querySelectorAll("[data-sp-base]").forEach(btn => {
      btn.addEventListener("click", () => {
        spotlightBase = btn.dataset.spBase;
        spotlightDayIdx = (baseGroups[spotlightBase] || [1])[0];
        renderTonightSpotlight();
      });
    });
    el.querySelectorAll("[data-sp-day]").forEach(btn => {
      btn.addEventListener("click", () => {
        spotlightDayIdx = Number(btn.dataset.spDay);
        renderTonightSpotlight();
      });
    });
    document.getElementById("spOpenDayBtn")?.addEventListener("click", () => window.INDO_APP_NAV?.openDay(d.idx));
  }
  renderTonightSpotlight();

  // --- At-a-Glance Next-Up Banner ---
  function renderNextUpBanner() {
    const el = document.getElementById("nextUpBanner");
    if (!el) return;
    const now = new Date();
    const dep = new Date(D.meta.departureISO);
    const diffDays = Math.ceil((dep - now) / 86400000);
    const orgRemaining = D.organiseChecklist.filter(o => !state.orgDone[o.id]);
    const nextTask = orgRemaining[0];
    el.innerHTML = `
      <div class="card" style="background:linear-gradient(120deg, var(--ubud-card), var(--gilit-card));border:1.5px solid var(--border-strong);display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <span class="badge badge-ubud" style="font-size:0.78rem;">${diffDays > 0 ? `${diffDays} DAYS TO DEPARTURE` : "TRIP ACTIVE"}</span>
          <div>
            <strong style="font-family:var(--font-display);font-size:1.06rem;">${nextTask ? `Next Action: ${nextTask.title}` : "All 8 Pre-Trip Items Completed ✓"}</strong>
            <div style="font-size:0.84rem;color:var(--ink-muted);">${nextTask ? nextTask.detail : "Open Day 1 in the Day-by-Day Studio to review your Cairns → Ubud arrival."}</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" id="openDay1StudioBtn">Open Day-by-Day Studio →</button>
          <button type="button" class="btn-outline" id="jumpToPrepBtn">Prep Checklist (${8 - orgRemaining.length}/8)</button>
        </div>
      </div>
    `;
    document.getElementById("openDay1StudioBtn")?.addEventListener("click", () => {
      activeStudioDay = 0;
      itinMode = "studio";
      document.querySelectorAll("[data-itin-mode]").forEach(x => x.classList.toggle("active", x.dataset.itinMode === "studio"));
      switchView("itinerary");
      renderItinerary();
    });
    document.getElementById("jumpToPrepBtn")?.addEventListener("click", () => switchView("prep"));
  }
  renderNextUpBanner();

  // --- Hero Scene Switcher ---
  const heroScenes = {
    all: { img: "assets/scene-0.jpg", title: "From green Ubud mornings to turquoise Gili & Lombok days.", desc: "Five nights inland in Ubud, five nights on Gili Trawangan, five slower nights on Gili Air, and three nights in Kuta Lombok with East and West coast beach loops." },
    ubud: { img: "assets/scene-1.jpg", title: "Ubud · Pundi Kaya Ubud (25–30 Jan)", desc: "Five inland nights in a Suite with Private Pool on Jl. Jero Gadung, Petulu. Rice-field walks at dawn, Seniman specialty coffee, ARMA Museum on rainy afternoons, and Casa Luna cooking." },
    gilit: { img: "assets/scene-2.jpg", title: "Gili Trawangan · Manta Dive Resort (30 Jan–4 Feb)", desc: "Five nights on the east strip. Reef dives and Biorock coral snorkels, sunset cycling, Pasar Seni night market, and an optional Gili Meno hop." },
    giliair: { img: "assets/scene-3.jpg", title: "Gili Air · Mowie's Deluxe Studio (4–9 Feb)", desc: "Five slower southwest beachfront nights (Fully Paid). Gili Coffee Roasters, Pituq art workshops, and Chinese New Year weekend." },
    kuta: { img: "assets/scene-4.jpg", title: "Kuta Lombok · Oasis Dune Villas (9–12 Feb)", desc: "Three nights in a 90 m² villa (50% deposit paid). 07:00 NOHI breakfasts, East & West coast beach loops, and Ramadan street-food evenings." }
  };

  document.querySelectorAll("#heroScenePills .scene-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = heroScenes[btn.dataset.scene] || heroScenes.all;
      document.querySelectorAll("#heroScenePills .scene-pill").forEach(x => x.classList.toggle("active", x === btn));
      document.getElementById("heroBgImg").src = s.img;
      document.getElementById("heroTitle").textContent = s.title;
      document.getElementById("heroDesc").textContent = s.desc;
    });
  });

  function renderReadiness() {
    const orgDone = D.organiseChecklist.filter(o => state.orgDone[o.id]).length;
    const total = D.organiseChecklist.length;
    const pct = Math.round(((4 + orgDone) / (4 + total)) * 100);
    const circ = 2 * Math.PI * 22;
    const offset = circ - (pct / 100) * circ;
    document.getElementById("readinessBox").innerHTML = `
      <svg width="56" height="56" viewBox="0 0 56 56" style="flex-shrink:0;">
        <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="5"/>
        <circle cx="28" cy="28" r="22" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round" transform="rotate(-90 28 28)"/>
        <text x="28" y="32" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">${pct}%</text>
      </svg>
      <div>
        <div style="font-size:0.78rem;font-weight:700;color:#5eead4;text-transform:uppercase;letter-spacing:0.05em;">Trip Readiness</div>
        <div style="font-size:0.84rem;color:#e2ecef;">Stays 4/4 · Flights 3/3 · Prep ${orgDone}/${total}</div>
      </div>
    `;
  }
  renderReadiness();

  let overviewDayFilter = "all";
  function renderJourneyRibbon() {
    const ovPhotoMap = {
      ubud: ["assets/scene-1.jpg", "assets/photos/e0.webp", "assets/photos/e1.webp", "assets/photos/e4.webp", "assets/photos/e5.webp"],
      gilit: ["assets/scene-2.jpg", "assets/photos/e10.webp", "assets/photos/e11.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"],
      giliair: ["assets/scene-3.jpg", "assets/photos/e25.webp", "assets/photos/e26.webp", "assets/photos/e30.webp", "assets/photos/e31.webp"],
      kuta: ["assets/scene-4.jpg", "assets/photos/e35.webp", "assets/photos/e36.webp", "assets/photos/e37.webp"]
    };
    const days = overviewDayFilter === "all" ? D.days : D.days.filter(d => d.base === overviewDayFilter);
    document.getElementById("journeyRibbon").innerHTML = days.map(d => {
      const pool = ovPhotoMap[d.base] || ["assets/scene-0.jpg"];
      const img = pool[d.idx % pool.length];
      const checks = EX.dayChecklists?.[d.idx] || [];
      const doneCk = checks.filter((_, ci) => state.dayChecks?.[`${d.idx}-${ci}`]).length;
      const hasNote = Boolean((state.dayNotes[d.idx] || "").trim());
      const ng = EX.nightlyGuide?.[d.idx];
      const rb = EX.rainBackups?.[d.idx] || d.tip;
      return `
      <button type="button" class="journey-day-card base-${d.base}" data-ribbon-day="${d.idx}" ${peekAttrs(`Day ${d.idx + 1} · ${d.base.toUpperCase()}`, `${d.label} — ${d.title}`, `${d.morning} · ${d.afternoon}`, "Evening", ng ? ng.headline : d.evening, "Rain Swap", rb, "Click to open full Day Studio →")}>
        <img src="${img}" alt="${d.title}" class="journey-day-img" loading="lazy" />
        <div class="journey-day-body">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
              <span class="mono" style="font-weight:700;font-size:0.9rem;">${d.label} · ${d.dow}</span>
              <span class="badge badge-${d.base}">${d.base.toUpperCase()}</span>
            </div>
            <div style="font-family:var(--font-display);font-size:1.08rem;font-weight:600;line-height:1.25;margin-bottom:5px;">Day ${d.idx + 1}: ${d.title}</div>
            <div style="font-size:0.84rem;color:var(--ink-muted);line-height:1.45;">${d.summary}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);font-size:0.76rem;font-weight:700;gap:6px;">
            <span>${d.tag}${checks.length ? ` · ✓ ${doneCk}/${checks.length}` : ""}${hasNote ? " 📝" : ""}</span>
            <span style="color:var(--${d.base});">Open Day Tab →</span>
          </div>
        </div>
      </button>
      `;
    }).join("");
    document.querySelectorAll("[data-ribbon-day]").forEach(b => {
      b.addEventListener("click", () => {
        activeStudioDay = Number(b.dataset.ribbonDay);
        itinMode = "studio";
        document.querySelectorAll("[data-itin-mode]").forEach(x => x.classList.toggle("active", x.dataset.itinMode === "studio"));
        switchView("itinerary");
        renderItinerary();
      });
    });
  }
  document.querySelectorAll("#overviewDayFilters .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      overviewDayFilter = b.dataset.ovBase;
      document.querySelectorAll("#overviewDayFilters .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderJourneyRibbon();
    });
  });
  renderJourneyRibbon();

  // --- Clocks ---
  function updateClocks() {
    const now = new Date();
    const fmt = (tz) => new Intl.DateTimeFormat("en-AU", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
    document.querySelector("#clockCairns strong").textContent = fmt("Australia/Brisbane");
    document.querySelector("#clockBali strong").textContent = fmt("Asia/Makassar");
    const dep = new Date(D.meta.departureISO);
    const diffDays = Math.ceil((dep - now) / 86400000);
    const cdEl = document.querySelector("#countdownPill strong");
    if (diffDays > 0) cdEl.textContent = `${diffDays}d to go`;
    else if (diffDays >= -19) cdEl.textContent = `Day ${Math.abs(diffDays) + 1}`;
    else cdEl.textContent = "Completed";
  }
  updateClocks();
  setInterval(updateClocks, 15000);

  // --- Dual Google Maps + Leaflet Atlas ---
  let atlasMap = null;
  let voyagerLayer = null;
  let satelliteLayer = null;
  let isSatellite = false;
  let atlasMode = "google";
  let currentFocus = "ubud";

  const focusQueries = {
    ubud: { q: "Pundi Kaya Ubud, Bali", z: 15 },
    padangbai: { q: "Padang Bai Harbour, Bali", z: 15 },
    gilit: { q: "Manta Dive Gili Trawangan Resort", z: 15 },
    gilimeno: { q: "Gili Meno, Lombok", z: 15 },
    giliair: { q: "Mowie's Gili Air", z: 15 },
    kuta: { q: "Oasis Dune Villas Kuta Lombok", z: 14 },
    all: { q: "Bali and Lombok, Indonesia", z: 9 }
  };

  function updateAtlasGoogleMap() {
    const cfg = focusQueries[currentFocus] || focusQueries.ubud;
    document.getElementById("atlasGoogleIframe").src = gmapEmbedUrl(cfg.q, cfg.z, isSatellite);
  }

  function updateInspector(item) {
    const insp = document.getElementById("mapInspector");
    const badgeCls = item.baseId ? `badge-${item.baseId}` : "badge-neutral";
    insp.innerHTML = `
      <div>
        <span class="badge ${badgeCls}">${item.badge || item.dates || "Waypoint"}</span>
        <h3>${item.title || item.label}</h3>
        <p style="font-size:0.88rem;color:var(--ink-muted);margin:0 0 12px;">${item.summary || item.note || ""}</p>
        ${item.extra ? `<div style="font-size:0.83rem;background:#fff;padding:12px;border-radius:10px;border:1px solid var(--border);">${item.extra}</div>` : ""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${item.gmaps ? `<a href="${item.gmaps}" target="_blank" rel="noopener" class="btn-primary">Open Google Maps ↗</a>` : ""}
        ${item.amaps ? `<a href="${item.amaps}" target="_blank" rel="noopener" class="btn-outline">Apple Maps ↗</a>` : ""}
        ${item.baseId ? `<button type="button" class="btn-outline" data-open-play="${item.baseId}">Open Play Page →</button>` : ""}
      </div>
    `;
    insp.querySelector("[data-open-play]")?.addEventListener("click", (e) => {
      activePlayDest = e.target.dataset.openPlay;
      switchView("play");
      renderPlayPage();
    });
  }

  function makePinIcon(color, text, size = 26) {
    return L.divIcon({
      className: "",
      html: `<div class="custom-pin" style="width:${size}px;height:${size}px;background:${color};">${text}</div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });
  }

  function initLeafletAtlas() {
    const el = document.getElementById("atlasLeafletMap");
    if (!el) return;
    if (typeof L === "undefined" || !navigator.onLine) {
      if (!atlasMap) el.innerHTML = `<div style="padding:32px;text-align:center;color:#e2ecef;"><strong>Offline Mode: Multi-Pin Tile Map Unavailable</strong><p style="font-size:0.86rem;color:#9eb7bf;">All route coordinates, stays, boat times, and Bahasa audio continue to work offline.</p></div>`;
      return;
    }
    if (atlasMap) return;
    atlasMap = L.map(el, { zoomControl: true, scrollWheelZoom: false }).setView([-8.55, 115.8], 9);
    voyagerLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(atlasMap);
    satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19 });

    const routeIds = ["dps", "ubud", "padangbai", "gilit", "gilimeno", "giliair", "bangsal", "kuta", "lop", "dps"];
    L.polyline(routeIds.map(id => EX.nodeCoords[id]).filter(Boolean), { color: "#007b8c", weight: 3, dashArray: "6 6" }).addTo(atlasMap);

    D.routeNodes.filter(n => n.id !== "cns").forEach(n => {
      const coords = EX.nodeCoords[n.id];
      if (!coords) return;
      const color = n.type === "base" ? "#156144" : n.type === "airport" ? "#c94228" : "#007b8c";
      const label = n.type === "base" ? "★" : n.type === "airport" ? "✈" : "⚓";
      const stay = n.baseId ? D.stays.find(s => s.id === n.baseId) : null;
      const m = L.marker(coords, { icon: makePinIcon(color, label, 28) }).addTo(atlasMap);
      m.bindTooltip(n.label, { direction: "top" });
      m.on("click", () => {
        updateInspector({
          title: n.label,
          badge: n.dates,
          baseId: n.baseId,
          summary: n.summary,
          extra: stay ? `<strong>${stay.name}</strong><br/>${stay.status} · ${stay.price}` : "",
          gmaps: stay ? stay.mapUrl : `https://www.google.com/maps/search/?api=1&query=${coords.join(",")}`,
          amaps: `https://maps.apple.com/?q=${coords.join(",")}`
        });
      });
    });
  }

  function syncAtlasInspector(focusId) {
    const node = D.routeNodes.find(n => n.id === focusId) || D.routeNodes.find(n => n.id === "ubud");
    const stay = node?.baseId ? D.stays.find(s => s.id === node.baseId) : null;
    const coords = EX.nodeCoords[node.id] || [-8.5153, 115.2636];
    updateInspector({
      title: focusId === "all" ? "Full Bali → Gilis → Lombok Route" : node.label,
      badge: focusId === "all" ? "25 Jan – 12 Feb 2027" : node.dates,
      baseId: node.baseId,
      summary: focusId === "all" ? "Cairns → Denpasar → Ubud (5n) → Padang Bai → Gili T (5n) → Gili Air (5n) → Kuta Lombok (3n) → LOP → DPS → Cairns." : node.summary,
      extra: stay ? `<strong>${stay.name}</strong><br/>${stay.status} · ${stay.price}` : "",
      gmaps: stay ? stay.mapUrl : `https://www.google.com/maps/search/?api=1&query=${coords.join(",")}`,
      amaps: `https://maps.apple.com/?q=${coords.join(",")}`
    });
  }

  updateAtlasGoogleMap();
  syncAtlasInspector("ubud");

  document.getElementById("atlasModeGoogle").addEventListener("click", function () {
    atlasMode = "google";
    this.classList.add("active");
    document.getElementById("atlasModeLeaflet").classList.remove("active");
    document.getElementById("atlasGoogleIframe").style.display = "block";
    document.getElementById("atlasLeafletMap").style.display = "none";
  });

  document.getElementById("atlasModeLeaflet").addEventListener("click", function () {
    atlasMode = "leaflet";
    this.classList.add("active");
    document.getElementById("atlasModeGoogle").classList.remove("active");
    document.getElementById("atlasGoogleIframe").style.display = "none";
    document.getElementById("atlasLeafletMap").style.display = "block";
    initLeafletAtlas();
    setTimeout(() => atlasMap?.invalidateSize(), 100);
  });

  document.querySelectorAll("#mapFocusPills .pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#mapFocusPills .pill-btn").forEach(x => x.classList.toggle("active", x === btn));
      currentFocus = btn.dataset.focus;
      updateAtlasGoogleMap();
      syncAtlasInspector(currentFocus);
      if (atlasMap && EX.nodeCoords[currentFocus]) {
        atlasMap.flyTo(EX.nodeCoords[currentFocus], currentFocus === "kuta" ? 12 : 14, { duration: 0.9 });
      } else if (atlasMap && currentFocus === "all") {
        atlasMap.flyTo([-8.55, 115.8], 9, { duration: 0.9 });
      }
    });
  });

  document.getElementById("toggleSatelliteBtn").addEventListener("click", function () {
    isSatellite = !isSatellite;
    this.classList.toggle("active", isSatellite);
    updateAtlasGoogleMap();
    if (atlasMap) {
      if (isSatellite) { atlasMap.removeLayer(voyagerLayer); satelliteLayer.addTo(atlasMap); }
      else { atlasMap.removeLayer(satelliteLayer); voyagerLayer.addTo(atlasMap); }
    }
  });

  let flyTimer = null;
  document.getElementById("playFlyoverBtn").addEventListener("click", function () {
    if (flyTimer) {
      clearInterval(flyTimer);
      flyTimer = null;
      this.textContent = "▶ Play 19-Day Flyover";
      return;
    }
    const stops = ["ubud", "padangbai", "gilit", "gilimeno", "giliair", "kuta"];
    let step = 0;
    this.textContent = "■ Stop Flyover";
    const runStep = () => {
      const id = stops[step];
      currentFocus = id;
      document.querySelectorAll("#mapFocusPills .pill-btn").forEach(x => x.classList.toggle("active", x.dataset.focus === id));
      updateAtlasGoogleMap();
      syncAtlasInspector(id);
      if (atlasMap && EX.nodeCoords[id]) atlasMap.flyTo(EX.nodeCoords[id], 13, { duration: 1.0 });
      step++;
      if (step >= stops.length) {
        clearInterval(flyTimer);
        flyTimer = null;
        document.getElementById("playFlyoverBtn").textContent = "▶ Play 19-Day Flyover";
      }
    };
    runStep();
    flyTimer = setInterval(runStep, 3000);
  });

  // --- Weather ---
  async function loadWeather() {
    const strip = document.getElementById("weatherStrip");
    const entries = Object.entries(D.meta.weatherCoords);
    const cards = await Promise.all(entries.map(async ([key, c]) => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lng}&current=temperature_2m,precipitation_probability&daily=temperature_2m_max,precipitation_probability_max,sunrise,sunset,uv_index_max&forecast_days=7&timezone=Asia%2FMakassar`;
        const res = await fetch(url);
        const data = await res.json();
        const temp = Math.round(data.current?.temperature_2m ?? 29);
        const rain = data.current?.precipitation_probability ?? 40;
        const uvMax = Math.round(data.daily?.uv_index_max?.[0] ?? 9);
        const sr = (data.daily?.sunrise?.[0] || "").slice(11, 16) || "06:15";
        const ss = (data.daily?.sunset?.[0] || "").slice(11, 16) || "18:35";
        const dailyRain = data.daily?.precipitation_probability_max || [40, 50, 35, 60, 45, 30, 50];
        const bars = dailyRain.map(r => `<div title="${r}% rain" style="flex:1;height:${Math.max(18, r)}%;background:var(--${key});border-radius:3px;opacity:0.82;"></div>`).join("");
        return `
          <div class="weather-card base-${key}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <span class="badge badge-${key}">${c.name}</span>
                <div style="font-size:0.76rem;color:var(--ink-muted);margin-top:4px;">Now · Rain ~${rain}% · 🌅 ${sr} / 🌇 ${ss}</div>
              </div>
              <div class="mono" style="font-size:1.35rem;font-weight:700;">${temp}°C</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${uvMax >= 8 ? "badge-pending" : "badge-neutral"}" style="font-size:0.68rem;">UV Max ${uvMax}${uvMax >= 8 ? " (Reef-Safe SPF50+)" : ""}</span>
              ${rain >= 60 ? `<span class="badge badge-partial" style="font-size:0.68rem;">☂ Rain Swap Ready</span>` : ""}
            </div>
            <div style="height:34px;display:flex;align-items:flex-end;gap:4px;padding-top:4px;border-top:1px solid var(--border);">${bars}</div>
            <div style="font-size:0.7rem;color:var(--ink-muted);">7-day rain probability bars (WITA)</div>
          </div>
        `;
      } catch {
        return `
          <div class="weather-card base-${key}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div><span class="badge badge-${key}">${c.name}</span><div style="font-size:0.76rem;color:var(--ink-muted);margin-top:4px;">Jan–Feb typical: 27–31°C · 🌅 06:15 / 🌇 18:35</div></div>
              <div class="mono" style="font-size:1.15rem;font-weight:700;">~29°C</div>
            </div>
            <div style="font-size:0.72rem;color:var(--ink-muted);">High UV (8+) &amp; wet-season tropical showers possible</div>
          </div>
        `;
      }
    }));
    strip.innerHTML = cards.join("");
  }
  loadWeather();
  document.getElementById("refreshWeatherBtn").addEventListener("click", loadWeather);

  // --- Overview Chapters (Launch Play Pages!) ---
  function renderOverviewChapters() {
    const grid = document.getElementById("overviewChapters");
    grid.innerHTML = D.stays.map(s => `
      <article class="chapter-card base-${s.id}" ${peekAttrs(`${s.dates} · ${s.nights}n`, s.name, s.highlights, "Status", s.status, "Rate", s.price, "Click to open Play Page →")}>
        <img src="${s.image}" alt="${s.name}" class="chapter-img" loading="lazy" />
        <div class="chapter-body">
          <div>
            <span class="badge badge-${s.id}">${s.dates} · ${s.nights}n</span>
            <h3 style="font-family:var(--font-display);margin:8px 0 4px;font-size:1.14rem;">${s.name}</h3>
            <p style="font-size:0.83rem;color:var(--ink-muted);margin:0;">${s.highlights}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
            <span style="font-size:0.75rem;font-weight:700;">${s.status}</span>
            <button type="button" class="btn-primary" data-launch-play="${s.id}" style="padding:6px 12px;font-size:0.76rem;">Play Page →</button>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-launch-play]").forEach(b => {
      b.addEventListener("click", () => {
        activePlayDest = b.dataset.launchPlay;
        switchView("play");
        renderPlayPage();
      });
    });
  }
  renderOverviewChapters();

  // --- 02 INTERACTIVE PLAY PAGES ---
  let activePlayDest = "ubud";
  let playSat = false;

  const playMeta = {
    ubud: {
      title: "Ubud Playbook · Rice Terraces, Coffee & Craft",
      dates: "25–30 Jan 2027 · 5 Nights",
      img: "assets/scene-1.jpg",
      badge: "badge-ubud",
      vibe: "Base: Pundi Kaya Ubud (Suite with Private Pool · No.93 Jl. Jero Gadung, Petulu). Early morning rice-field walks, world-class Indonesian filter coffee, ARMA Museum on rainy afternoons, and Ayung rafting or Gunung Kawi.",
      tips: ["Confirm after-midnight check-in for 25 Jan JQ90 arrival.", "Withdraw IDR 3,000,000 island cash on Fri 29 Jan before Padang Bai boat.", "Keep ARMA Museum or Casa Luna cooking ready for wet-season showers."]
    },
    gilit: {
      title: "Gili Trawangan Playbook · Reefs, Cycling & Sunsets",
      dates: "30 Jan – 4 Feb 2027 · 5 Nights",
      img: "assets/scene-2.jpg",
      badge: "badge-gilit",
      vibe: "Base: Manta Dive Resort (East Strip). Car-free island living, Biorock coral restoration snorkel, north-coast bicycle loop, west-coast Sunset Point, and Pasar Seni night market.",
      tips: ["Wheel/carry luggage from harbour rather than using horse-drawn cidomos.", "Pack water shoes for low-tide coral entries and bike lights for after sunset.", "Agree total seafood price up front at Pasar Seni night market."]
    },
    gilimeno: {
      title: "Gili Meno Playbook · Statues, Salt Lake & Beach Clubs",
      dates: "Day Trip Window: 31 Jan – 3 Feb",
      img: "assets/scene-2.jpg",
      badge: "badge-gilit",
      vibe: "Calm-day hop from Gili T (public slow hopper 09:30 → 15:50, ~IDR 80k return). Snorkel the 48 Nest underwater sculptures, walk the Salt Lake, and lounge at Le Pirate or Toofeys.",
      tips: ["Take the 09:30 public slow hopper from Gili T and return at 15:50.", "View Nest sculptures from the surface with a guide; never touch coral or statues.", "Bring cash for beach clubs and harbour hoppers."]
    },
    giliair: {
      title: "Gili Air Playbook · Slow Mornings & Village Lanes",
      dates: "4–9 Feb 2027 · 5 Nights (Fully Paid)",
      img: "assets/scene-3.jpg",
      badge: "badge-giliair",
      vibe: "Base: Mowie's Deluxe Studio (Southwest Coast). Unhurried village paths, Gili Coffee Roasters, Pituq creative workshops, Chinese New Year (6 Feb), and sunset drinks on the sand.",
      tips: ["Wear a shirt when walking inland village lanes away from the beach.", "5–6 Feb is Indonesian Chinese New Year; reconfirm any bookings.", "Ramadan expected to begin ~8 Feb — check evening dining & boat hours."]
    },
    kuta: {
      title: "Kuta Lombok Playbook · Coast Loops & Ramadan Eats",
      dates: "9–12 Feb 2027 · 3 Nights (50% Deposit Paid)",
      img: "assets/scene-4.jpg",
      badge: "badge-kuta",
      vibe: "Base: Oasis Dune Villas. 07:00 NOHI breakfasts, full-day private driver loops to Bukit Merese, Tanjung Aan & Selong Belanak, plus 17:00–19:00 Ramadan street-food stalls.",
      tips: ["Confirm remaining IDR 2,175,000 balance due date with Oasis Dune Villas.", "Skip Mawi/Semeti spur roads after heavy rain (muddy/rutted).", "12 Feb target 14:00 pickup to LOP for TransNusa 8B5257 (separate ticket before JQ91)."]
    }
  };

  function renderPlayPage() {
    document.querySelectorAll("#playDestBar .play-dest-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.playDest === activePlayDest);
    });
    document.getElementById("playSavedTotalBadge").textContent = `${state.playSaved.length} Saved to My Plan`;

    const m = playMeta[activePlayDest];
    const stay = D.stays.find(s => s.id === activePlayDest);
    const acts = activePlayDest === "gilimeno"
      ? D.giliMeno.lounges.map(l => ({ id: `pm-${l.name}`, name: l.name, note: `${l.coast} · ${l.spend} · ${l.desc}`, query: `${l.name} Gili Meno`, gmaps: l.map, amaps: l.map, cat: "Beach Lounge" }))
      : (D.topActivities[activePlayDest] || []).map((a, i) => ({ id: `pa-${activePlayDest}-${i}`, name: a.name, note: a.note, whatsapp: a.whatsapp, query: a.coords, gmaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.coords)}`, amaps: `https://maps.apple.com/?q=${encodeURIComponent(a.coords)}`, cat: `Top #${i + 1} Play` }));
    const foods = D.food.filter(f => f.dest === activePlayDest);
    const videos = EX.videos.filter(v => v.base === activePlayDest || (activePlayDest === "gilimeno" && v.youtubeId === "BkzWRDvgzBk"));

    const defaultMapQuery = stay ? stay.name : (activePlayDest === "gilimeno" ? "Gili Meno, Lombok" : activePlayDest);

    const container = document.getElementById("playPageContainer");
    container.innerHTML = `
      <div class="play-hero">
        <img src="${m.img}" alt="${m.title}" class="hero-bg" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div>
            <span class="badge ${m.badge}">${m.dates}</span>
            <h1 class="hero-title" style="font-size:clamp(1.7rem,3vw,2.5rem);">${m.title}</h1>
            <p class="hero-desc">${m.vibe}</p>
            ${(EX.destDays?.[activePlayDest] || []).length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
              ${EX.destDays[activePlayDest].map(di => `<button type="button" class="scene-pill" data-play-jumpday="${di}">Day ${di + 1} (${D.days[di]?.label}) →</button>`).join("")}
            </div>` : ""}
          </div>
          ${stay ? `<div class="hero-stats">
            <div class="stat-chip"><span class="lbl">Your Stay</span><span class="val">${stay.name}</span></div>
            <div class="stat-chip"><span class="lbl">Status</span><span class="val">${stay.status}</span></div>
          </div>` : ""}
        </div>
        <div class="hero-right-col">
          <div>
            <div style="font-size:0.75rem;font-family:var(--font-mono);color:#5eead4;text-transform:uppercase;margin-bottom:8px;">Local Essentials</div>
            <ul style="margin:0;padding-left:18px;font-size:0.84rem;color:#dce9ed;display:flex;flex-direction:column;gap:8px;">
              ${m.tips.map(t => `<li>${t}</li>`).join("")}
            </ul>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${stay?.whatsapp ? `<a href="${waLink(stay.whatsapp, `Hi ${stay.name}, I'm Michael Stewart checking in ${stay.dates}.`)}" target="_blank" rel="noopener" class="btn-wa" style="justify-content:center;padding:9px 14px;">💬 WhatsApp ${stay.name.split("·")[0].trim()} ↗</a>` : ""}
            ${stay && !stay.whatsapp && stay.phone ? `<a href="${telLink(stay.phone)}" class="quick-action-btn"><span>📞 Call ${stay.phone}</span><span>→</span></a>` : ""}
            ${stay ? `<a href="${stay.propertyUrl}" target="_blank" rel="noopener" class="quick-action-btn"><span>Open Stay Booking Page</span><span>↗</span></a>` : ""}
          </div>
        </div>
      </div>

      <div class="sec-head">
        <div>
          <h3>Interactive Google Map &amp; Pin Explorer</h3>
          <p>Tap any spot on the right to load it inside the live Google Map or open directions.</p>
        </div>
        <button type="button" class="pill-btn ${playSat ? "active" : ""}" id="playSatToggle">Satellite View</button>
      </div>

      <div class="play-map-grid">
        <div class="map-stage">
          <iframe id="playGoogleIframe" class="gmap-iframe" src="${gmapEmbedUrl(defaultMapQuery, 15, playSat)}" title="${m.title} Google Map" loading="lazy"></iframe>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <strong style="font-family:var(--font-display);font-size:1.1rem;">Tap Any Place to Focus Map</strong>
          <div class="pin-list-scroll" id="playPinList">
            ${stay ? `<button type="button" class="pin-item-btn active" data-pin-q="${stay.name}" data-pin-g="${stay.mapUrl}">
              <div><span class="badge badge-paid">YOUR STAY</span><div style="font-weight:700;margin-top:3px;">${stay.name}</div><div style="font-size:0.78rem;color:var(--ink-muted);">${stay.address}</div></div>
              <span style="font-size:0.8rem;">📍</span>
            </button>` : ""}
            ${acts.map(a => `<button type="button" class="pin-item-btn" data-pin-q="${a.name} ${activePlayDest}" data-pin-g="${a.gmaps}">
              <div><span class="badge ${m.badge}">${a.cat}</span><div style="font-weight:700;margin-top:3px;">${a.name}</div><div style="font-size:0.78rem;color:var(--ink-muted);">${a.note}</div></div>
              <span style="font-size:0.8rem;">📍</span>
            </button>`).join("")}
            ${(stay?.atms || []).map(atm => `<button type="button" class="pin-item-btn" data-pin-q="${atm.name}" data-pin-g="${atm.gmaps}">
              <div><span class="badge badge-neutral">BANK ATM</span><div style="font-weight:700;margin-top:3px;">${atm.name}</div><div style="font-size:0.78rem;color:var(--ink-muted);">${atm.note}</div></div>
              <span style="font-size:0.8rem;">🏧</span>
            </button>`).join("")}
          </div>
        </div>
      </div>

      ${EX.playCuratedPicks?.[activePlayDest] ? `
        <div class="curated-trio-box" style="border-left-color:var(--${activePlayDest === "gilimeno" ? "gilit" : activePlayDest});">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="font-family:var(--font-display);font-size:1.12rem;">✦ If You Only Pick 3 Things Here</strong>
            <span class="badge badge-neutral">Rain Swap: ${EX.playCuratedPicks[activePlayDest].rainSwap}</span>
          </div>
          <div class="curated-trio-grid">
            ${EX.playCuratedPicks[activePlayDest].trio.map((p, i) => `
              <div class="curated-pick-mini">
                <strong style="font-size:0.9rem;">${i + 1}. ${p.title}</strong>
                <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:3px;">${p.why}</div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${EX.nearbyHubs?.[activePlayDest] ? (() => {
        const hub = EX.nearbyHubs[activePlayDest];
        return `
          <div class="proximity-wrap">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
              <div>
                <span class="badge ${m.badge}">STEPS FROM YOUR DOOR</span>
                <h3 style="font-family:var(--font-display);margin:6px 0 4px;">Top Spots Near ${hub.anchor}</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);max-width:70ch;">${hub.note}</p>
              </div>
            </div>
            ${hub.rings.map(r => `
              <div class="proximity-ring-block">
                <div class="proximity-ring-title">${r.ring}</div>
                <div class="proximity-grid">
                  ${r.spots.map(sp => `
                    <article class="proximity-card" ${peekAttrs(sp.cat, sp.name, sp.why, "Distance", sp.dist, "Hours / Cost", `${sp.hours} · ${sp.cost}`, "Tap link below ↗")}>
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                          <span class="badge ${m.badge}" style="font-size:0.68rem;">${sp.cat}</span>
                          <span class="mono" style="font-size:0.71rem;color:var(--ink-muted);">${sp.dist}</span>
                        </div>
                        <strong style="font-family:var(--font-display);font-size:1rem;display:block;margin-bottom:3px;">${sp.name}</strong>
                        <div style="font-size:0.8rem;color:var(--ink-muted);line-height:1.4;">${sp.why}</div>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border);font-size:0.74rem;">
                        <span class="mono" style="color:var(--ink-muted);">${sp.hours} · ${sp.cost}</span>
                        <a href="${sp.url}" target="_blank" rel="noopener" style="font-weight:700;">Open ↗</a>
                      </div>
                    </article>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        `;
      })() : ""}

      ${(EX.destDays?.[activePlayDest] || []).some(di => EX.nightlyGuide?.[di]) ? `
        <div class="card" style="margin-bottom:24px;">
          <div class="sec-head" style="margin-bottom:10px;">
            <div>
              <span class="badge ${m.badge}" style="margin-bottom:4px;">NIGHT-BY-NIGHT CONCIERGE</span>
              <h3 style="margin:0;font-family:var(--font-display);">Evenings, Live Music &amp; Cultural Shows</h3>
            </div>
          </div>
          <div class="nightlife-grid">
            ${(EX.destDays[activePlayDest] || []).map(di => {
              const d = D.days[di];
              const ng = EX.nightlyGuide?.[di];
              if (!d || !ng) return "";
              const topMusic = ng.music[0];
              return `
                <article class="nightlife-card" ${peekAttrs(`${d.dow} ${d.label}`, ng.headline, ng.eveningPlan, "Featured", topMusic ? `${topMusic.venue} (${topMusic.time})` : "Evening chill", "Cover", topMusic?.cover || "Varies", "Open Day Studio →")}>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                      <span class="badge ${m.badge}">${d.dow} ${d.label}</span>
                      <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${ng.music.length} option${ng.music.length > 1 ? "s" : ""}</span>
                    </div>
                    <strong style="font-family:var(--font-display);font-size:1.02rem;display:block;margin-bottom:4px;">${ng.headline}</strong>
                    <div style="font-size:0.8rem;color:var(--ink-muted);line-height:1.45;">${ng.eveningPlan}</div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);font-size:0.75rem;">
                    <span>${topMusic ? `${topMusic.venue} · ${topMusic.time}` : ""}</span>
                    <button type="button" class="btn-outline" data-play-jumpday="${d.idx}" style="padding:4px 9px;font-size:0.72rem;">Day ${d.idx + 1} →</button>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </div>
      ` : ""}

      <div class="sec-head">
        <div>
          <h3>Curated Recommendations · Play &amp; Experiences</h3>
          <p>Hover any card to preview or tap photo to zoom &amp; save to your personal trip plan.</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:26px;">
        ${acts.map((a, idx) => {
          const isSaved = state.playSaved.includes(a.id);
          const actPhotoPool = {
            ubud: ["assets/scene-1.jpg", "assets/photos/e0.webp", "assets/photos/e1.webp", "assets/photos/e4.webp", "assets/photos/e5.webp", "assets/photos/e6.webp", "assets/photos/f0.webp", "assets/photos/f1.webp", "assets/photos/f3.webp", "assets/photos/f7.webp"],
            gilit: ["assets/scene-2.jpg", "assets/photos/e10.webp", "assets/photos/e11.webp", "assets/photos/e15.webp", "assets/photos/e16.webp", "assets/photos/f15.webp", "assets/photos/f20.webp", "assets/photos/f21.webp", "assets/photos/f24.webp", "assets/photos/f25.webp"],
            gilimeno: ["assets/scene-2.jpg", "assets/photos/e20.webp", "assets/photos/e21.webp", "assets/photos/f42.webp", "assets/photos/f43.webp"],
            giliair: ["assets/scene-3.jpg", "assets/photos/e25.webp", "assets/photos/e26.webp", "assets/photos/e30.webp", "assets/photos/e31.webp", "assets/photos/f30.webp", "assets/photos/f31.webp", "assets/photos/f32.webp", "assets/photos/f35.webp", "assets/photos/parida5.webp"],
            kuta: ["assets/scene-4.jpg", "assets/photos/e35.webp", "assets/photos/e36.webp", "assets/photos/e37.webp", "assets/photos/food-nohi.webp", "assets/photos/food-flora.webp", "assets/photos/food-ombak.webp", "assets/photos/food-rezeki.webp", "assets/photos/food-bude.webp", "assets/photos/f39.webp"]
          };
          const pool = actPhotoPool[activePlayDest] || ["assets/scene-0.jpg"];
          const cardImg = pool[idx % pool.length];
          const gImgUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(a.name + " " + activePlayDest + " Indonesia")}`;
          return `
            <article class="play-act-card base-${activePlayDest === "gilimeno" ? "gilit" : activePlayDest}" ${peekAttrs(a.cat, a.name, a.note, "Base", activePlayDest.toUpperCase(), "Booking", a.whatsapp ? "WhatsApp Available" : "Google / Apple Maps", "Tap photo to zoom or Save →")}>
              <img src="${cardImg}" alt="${a.name}" class="play-act-img" data-play-photo="${cardImg}" data-play-ptitle="${a.name}" loading="lazy" />
              <div style="padding:15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <span class="badge ${m.badge}">${a.cat}</span>
                  <h4 style="font-family:var(--font-display);font-size:1.12rem;margin:8px 0 4px;">${a.name}</h4>
                  <p style="font-size:0.86rem;color:var(--ink-muted);margin:0;">${a.note}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:10px;border-top:1px solid var(--border);flex-wrap:wrap;">
                  <div style="display:flex;gap:8px;align-items:center;font-size:0.78rem;flex-wrap:wrap;">
                    <a href="${a.gmaps}" target="_blank" rel="noopener">Maps ↗</a>
                    <a href="${gImgUrl}" target="_blank" rel="noopener">Photos ↗</a>
                    <a href="${a.amaps}" target="_blank" rel="noopener">Apple ↗</a>
                    ${a.whatsapp ? `<a href="${waLink(a.whatsapp, `Hi, I'm Michael Stewart asking about ${a.name} (${m.dates}).`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 9px;font-size:0.72rem;">💬 WhatsApp ↗</a>` : ""}
                  </div>
                  <button type="button" class="shortlist-btn ${isSaved ? "saved" : ""}" data-save-play="${a.id}">${isSaved ? "In Plan ★" : "+ Save"}</button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      ${D.localsEatTop3?.[activePlayDest] ? (() => {
        const le = D.localsEatTop3[activePlayDest];
        return `
          <div class="locals-eat-showcase base-${activePlayDest}" style="margin-bottom:24px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <span class="badge badge-paid">🏠 WHERE THE LOCALS EAT · TOP 3</span>
                <h3 style="font-family:var(--font-display);margin:6px 0 2px;">Top 3 Local Warungs Near ${le.stay}</h3>
              </div>
              <span class="mono" style="font-size:0.78rem;color:var(--ink-muted);">${le.dates} · Cash preferred</span>
            </div>
            <div class="grid-3">
              ${le.spots.map(sp => `
                <div class="local-spot-row" ${peekAttrs(`Local Top #${sp.rank}`, sp.name, sp.dish, "Distance", sp.dist, "Local Price", sp.price, "Tap Map ↗")}>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                      <span class="badge badge-paid">#${sp.rank} Local Pick</span>
                      <span class="mono" style="font-size:0.74rem;font-weight:700;">${sp.price}</span>
                    </div>
                    <strong style="font-family:var(--font-display);font-size:1.02rem;display:block;margin-bottom:3px;">${sp.name}</strong>
                    <div style="font-size:0.77rem;color:var(--ink-muted);margin-bottom:4px;">📍 ${sp.dist}</div>
                    <div style="font-size:0.81rem;">${sp.dish}</div>
                  </div>
                  <a href="${sp.map}" target="_blank" rel="noopener" class="btn-outline" style="align-self:flex-start;padding:5px 11px;font-size:0.74rem;margin-top:6px;">Google Map ↗</a>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      })() : ""}

      <div class="sec-head">
        <div>
          <h3>Recommended Food, Coffee &amp; Street Eats Here</h3>
          <p>Tap any photo to zoom or open on Google Maps.</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:26px;">
        ${foods.slice(0, 6).map(f => {
          const saved = state.shortlist.includes(f.id);
          return `
            <article class="food-card base-${f.dest === "gilimeno" ? "gilit" : f.dest}" ${peekAttrs(`${f.dest.toUpperCase()} · ${f.cat}`, f.name, `${f.why} Try: ${f.tryDish}`, "Budget", f.budget, "Location", f.area, "Tap photo to zoom or Shortlist →")}>
              <div class="food-thumb-wrap" data-play-photo="${f.photo}" data-play-ptitle="${f.name}">
                <img src="${f.photo}" alt="${f.name}" class="food-thumb" loading="lazy" />
              </div>
              <div class="food-body">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span class="badge ${m.badge}">${f.cat}</span>
                    <span class="mono" style="font-size:0.74rem;font-weight:700;">${f.budget}</span>
                  </div>
                  <h4 style="font-family:var(--font-display);font-size:1.08rem;margin:0 0 3px;">${f.name}</h4>
                  <p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${f.tryDish}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
                  <a href="${f.map}" target="_blank" rel="noopener" style="font-size:0.78rem;">Google Map ↗</a>
                  <button type="button" class="shortlist-btn ${saved ? "saved" : ""}" data-play-food="${f.id}">${saved ? "Saved ★" : "+ Shortlist"}</button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      ${videos.length ? `
        <div class="sec-head"><div><h3>4K Video Preview</h3></div></div>
        <div class="grid-2">
          ${videos.map(v => `
            <article class="video-card base-${v.base}">
              <div class="video-thumb-box" data-play-yt="${v.youtubeId}" data-play-vtitle="${v.title}">
                <img src="https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
                <div class="video-play-btn">▶</div>
              </div>
              <div style="padding:14px;">
                <h4 style="font-family:var(--font-display);margin:0 0 4px;">${v.title}</h4>
                <div style="font-size:0.8rem;color:var(--ink-muted);">${v.channel} · ${v.duration} — ${v.note}</div>
              </div>
            </article>
          `).join("")}
        </div>
      ` : ""}
    `;

    document.getElementById("playSatToggle").addEventListener("click", () => {
      playSat = !playSat;
      renderPlayPage();
    });
    container.querySelectorAll("[data-play-jumpday]").forEach(b => {
      b.addEventListener("click", () => window.INDO_APP_NAV?.openDay(Number(b.dataset.playJumpday)));
    });

    container.querySelectorAll("#playPinList .pin-item-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("#playPinList .pin-item-btn").forEach(x => x.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("playGoogleIframe").src = gmapEmbedUrl(btn.dataset.pinQ, 16, playSat);
      });
    });

    container.querySelectorAll("[data-save-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.savePlay;
        if (state.playSaved.includes(id)) state.playSaved = state.playSaved.filter(x => x !== id);
        else state.playSaved.push(id);
        saveState();
        renderPlayPage();
      });
    });

    container.querySelectorAll("[data-play-food]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.playFood;
        if (state.shortlist.includes(id)) state.shortlist = state.shortlist.filter(x => x !== id);
        else state.shortlist.push(id);
        saveState();
        renderPlayPage();
        renderFood();
      });
    });

    container.querySelectorAll("[data-play-photo]").forEach(w => {
      w.addEventListener("click", () => {
        document.getElementById("photoModalTitle").textContent = w.dataset.playPtitle;
        document.getElementById("photoModalImg").src = w.dataset.playPhoto;
        document.getElementById("photoModal").classList.add("open");
      });
    });

    container.querySelectorAll("[data-play-yt]").forEach(box => {
      box.addEventListener("click", () => {
        document.getElementById("videoModalTitle").textContent = box.dataset.playVtitle;
        document.getElementById("videoFrameWrap").innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${box.dataset.playYt}?autoplay=1" title="${box.dataset.playVtitle}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        document.getElementById("videoModal").classList.add("open");
      });
    });
  }

  document.querySelectorAll("#playDestBar .play-dest-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activePlayDest = btn.dataset.playDest;
      renderPlayPage();
    });
  });
  renderPlayPage();

  // --- Itinerary & Day-by-Day Studio (19 Dedicated Tabs) ---
  let itinMode = "timeline";
  let itinBase = "all";
  let rainMode = false;
  let activeStudioDay = 0;
  let studioSat = false;

  document.getElementById("rainModeBtn").addEventListener("click", function () {
    rainMode = !rainMode;
    this.classList.toggle("active", rainMode);
    renderItinerary();
  });

  document.querySelectorAll("[data-itin-mode]").forEach(b => {
    b.addEventListener("click", () => {
      itinMode = b.dataset.itinMode;
      document.querySelectorAll("[data-itin-mode]").forEach(x => x.classList.toggle("active", x === b));
      renderItinerary();
    });
  });

  document.querySelectorAll("#itinBaseFilters .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      itinBase = b.dataset.base;
      document.querySelectorAll("#itinBaseFilters .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderItinerary();
    });
  });

  function renderItinerary() {
    const container = document.getElementById("itineraryContainer");
    const filterBar = document.getElementById("itinBaseFilterBar");
    if (filterBar) filterBar.style.display = itinMode === "studio" ? "none" : "flex";

    const days = itinBase === "all" ? D.days : D.days.filter(d => d.base === itinBase);
    const dayPhotoMap = {
      ubud: ["assets/scene-1.jpg", "assets/photos/e0.webp", "assets/photos/e1.webp", "assets/photos/e4.webp", "assets/photos/e5.webp"],
      gilit: ["assets/scene-2.jpg", "assets/photos/e10.webp", "assets/photos/e11.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"],
      giliair: ["assets/scene-3.jpg", "assets/photos/e25.webp", "assets/photos/e26.webp", "assets/photos/e30.webp", "assets/photos/e31.webp"],
      kuta: ["assets/scene-4.jpg", "assets/photos/e35.webp", "assets/photos/e36.webp", "assets/photos/e37.webp"]
    };

    if (itinMode === "studio") {
      const d = D.days[activeStudioDay] || D.days[0];
      const pool = dayPhotoMap[d.base] || ["assets/scene-0.jpg"];
      const heroImg = pool[d.idx % pool.length];
      const dq = EX.dayQueries?.[d.idx] || { q: d.base, z: 14, spots: [] };
      const rb = EX.rainBackups[d.idx] || "";
      const checks = EX.dayChecklists?.[d.idx] || [];
      const nearbyFoods = D.food.filter(f => f.dest === d.base).slice(0, 3);

      container.innerHTML = `
        <div class="day-scrubber-bar" id="dayScrubberBar">
          ${D.days.map(x => {
            const cks = EX.dayChecklists?.[x.idx] || [];
            const doneCount = cks.filter((_, ci) => state.dayChecks?.[`${x.idx}-${ci}`]).length;
            const hasN = Boolean((state.dayNotes[x.idx] || "").trim());
            return `
            <button type="button" class="day-scrubber-pill base-${x.base} ${x.idx === activeStudioDay ? "active" : ""}" data-studio-day="${x.idx}">
              <div class="mono" style="font-size:0.74rem;font-weight:700;display:flex;justify-content:space-between;"><span>Day ${x.idx + 1}</span><span>${hasN ? "📝" : ""}</span></div>
              <div style="font-size:0.82rem;font-weight:700;">${x.label}</div>
              <div class="sc-sub" style="font-size:0.68rem;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${x.base.toUpperCase()}${cks.length ? ` · ✓ ${doneCount}/${cks.length}` : ""}</div>
            </button>
          `;
          }).join("")}
        </div>

        <div class="day-studio-shell base-${d.base}">
          <div class="day-studio-hero" id="studioHeroPhotoWrap">
            <img src="${heroImg}" alt="${d.title}" />
            <div class="banner-shade"></div>
            <div class="banner-text">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <div>
                  <span class="badge badge-${d.base}">DAY ${d.idx + 1} OF 19 · ${d.dow.toUpperCase()} ${d.label.toUpperCase()} 2027</span>
                  <span class="badge badge-neutral">${d.tag}</span>
                </div>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn-ghost-light" id="studioPrevBtn" ${d.idx === 0 ? "disabled" : ""}>← Prev Day</button>
                  <button type="button" class="btn-ghost-light" id="studioNextBtn" ${d.idx === D.days.length - 1 ? "disabled" : ""}>Next Day →</button>
                </div>
              </div>
              <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,2.8vw,2.2rem);margin:0 0 6px;">${d.title}</h2>
              <p style="margin:0;color:#dce9ed;font-size:0.95rem;max-width:68ch;">${d.summary}</p>
            </div>
          </div>

          <div class="day-slots-grid" style="margin-bottom:18px;">
            <div class="day-slot"><strong>🌅 Morning</strong><br/>${d.morning}</div>
            <div class="day-slot"><strong>☀️ Afternoon</strong><br/>${d.afternoon}</div>
            <div class="day-slot"><strong>🌙 Evening</strong><br/>${d.evening}</div>
          </div>

          <div class="grid-2" style="margin-bottom:18px;">
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                <strong style="font-family:var(--font-display);font-size:1.08rem;">Live Google Map · Day ${d.idx + 1} Stops</strong>
                <button type="button" class="pill-btn ${studioSat ? "active" : ""}" id="studioSatBtn">Satellite</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                ${(dq.spots || []).map((sp, si) => `
                  <button type="button" class="pill-btn ${si === 0 ? "active" : ""}" data-studio-spot="${sp}">${sp}</button>
                `).join("")}
              </div>
              <iframe id="studioGoogleMap" class="gmap-iframe" style="min-height:300px;border-radius:12px;" src="${gmapEmbedUrl(dq.q, dq.z, studioSat)}" title="Day ${d.idx + 1} Map" loading="lazy"></iframe>
            </div>

            <div class="card" style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong style="font-family:var(--font-display);font-size:1.08rem;">Action Checklist &amp; Notes</strong>
                <button type="button" class="btn-outline" id="studioSpeakBtn">🔊 Audio Briefing</button>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${checks.map((ck, ci) => {
                  const key = `${d.idx}-${ci}`;
                  const done = Boolean(state.dayChecks?.[key]);
                  return `
                    <label class="check-item ${done ? "done" : ""}" style="padding:8px 10px;">
                      <input type="checkbox" data-day-ck="${key}" ${done ? "checked" : ""} />
                      <span class="check-title" style="font-size:0.86rem;">${ck}</span>
                    </label>
                  `;
                }).join("")}
              </div>
              <div style="padding:10px 12px;border-radius:10px;background:var(--warn-soft);font-size:0.84rem;">
                <strong>Field Tip:</strong> ${d.tip}
              </div>
              ${rb ? `<div class="rain-callout" style="margin-top:0;"><strong>☂ Wet-Season Backup:</strong> ${rb}</div>` : ""}
              <div>
                <label for="studioNoteInput" style="font-weight:700;font-size:0.84rem;display:block;margin-bottom:4px;">Personal Notes &amp; Booking Refs (Saved Locally)</label>
                <textarea id="studioNoteInput" class="notes-box" style="min-height:86px;" placeholder="Add pickup times, WhatsApp contacts, or reminders...">${state.dayNotes[d.idx] || ""}</textarea>
              </div>
            </div>
          </div>

          ${EX.nightlyGuide?.[d.idx] ? (() => {
            const ng = EX.nightlyGuide[d.idx];
            return `
              <div class="card" style="margin-bottom:18px;background:var(--surface);">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
                  <div>
                    <span class="badge badge-${d.base}" style="margin-bottom:4px;">CONCIERGE EVENING &amp; LIVE MUSIC</span>
                    <h3 style="margin:0;font-family:var(--font-display);font-size:1.15rem;">${ng.headline}</h3>
                    <p style="margin:4px 0 0;font-size:0.84rem;color:var(--ink-muted);">${ng.eveningPlan}</p>
                  </div>
                </div>
                <div class="nightlife-grid">
                  ${ng.music.map(m => `
                    <article class="nightlife-card" ${peekAttrs(m.genre, m.venue, m.note, "Time", m.time, "Cover", m.cover, m.url ? "Tap link ↗" : "Evening pick")}>
                      <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                          <span class="badge badge-${d.base}">${m.genre}</span>
                          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${m.time}</span>
                        </div>
                        <strong style="font-family:var(--font-display);font-size:1rem;display:block;margin-bottom:3px;">${m.venue}</strong>
                        <div style="font-size:0.8rem;color:var(--ink-muted);line-height:1.4;">${m.note}</div>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border);font-size:0.74rem;">
                        <span class="mono">${m.cover}</span>
                        ${m.url ? `<a href="${m.url}" target="_blank" rel="noopener" style="font-weight:700;">Venue / Schedule ↗</a>` : ""}
                      </div>
                    </article>
                  `).join("")}
                </div>
              </div>
            `;
          })() : ""}

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
              <strong style="font-family:var(--font-display);font-size:1.08rem;">Eats &amp; Coffee for ${d.base.toUpperCase()}</strong>
              <button type="button" class="btn-outline" id="studioJumpFoodBtn">See All ${d.base.toUpperCase()} Food →</button>
            </div>
            ${D.localsEatTop3?.[d.base] ? `
              <div style="background:var(--surface-alt);border:1px solid var(--border-strong);border-left:4px solid var(--ubud);border-radius:10px;padding:10px 12px;margin-bottom:12px;">
                <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">🏠 Top 3 Where Locals Eat Near Your Stay (${D.localsEatTop3[d.base].stay}):</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${D.localsEatTop3[d.base].spots.map(sp => `<a href="${sp.map}" target="_blank" rel="noopener" class="g-pill"><strong>#${sp.rank} ${sp.name}</strong> · ${sp.price} ↗</a>`).join("")}
                </div>
              </div>
            ` : ""}
            <div class="grid-3">
              ${nearbyFoods.map(f => `
                <div style="background:var(--surface-alt);border-radius:12px;padding:12px;display:flex;gap:10px;align-items:center;">
                  <img src="${f.photo}" alt="${f.name}" style="width:62px;height:62px;border-radius:10px;object-fit:cover;flex-shrink:0;cursor:zoom-in;" data-studio-fphoto="${f.photo}" data-studio-ftitle="${f.name}" />
                  <div style="min-width:0;">
                    <div style="font-weight:700;font-size:0.9rem;">${f.name}</div>
                    <div style="font-size:0.78rem;color:var(--ink-muted);">${f.budget} · ${f.area}</div>
                    <a href="${f.map}" target="_blank" rel="noopener" style="font-size:0.76rem;font-weight:600;">Google Map ↗</a>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-studio-day]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeStudioDay = Number(btn.dataset.studioDay);
          renderItinerary();
        });
      });
      document.getElementById("studioPrevBtn")?.addEventListener("click", () => {
        if (activeStudioDay > 0) { activeStudioDay--; renderItinerary(); }
      });
      document.getElementById("studioNextBtn")?.addEventListener("click", () => {
        if (activeStudioDay < D.days.length - 1) { activeStudioDay++; renderItinerary(); }
      });
      document.getElementById("studioHeroPhotoWrap")?.addEventListener("click", e => {
        if (e.target.closest("button")) return;
        document.getElementById("photoModalTitle").textContent = `Day ${d.idx + 1} · ${d.title}`;
        document.getElementById("photoModalImg").src = heroImg;
        document.getElementById("photoModal").classList.add("open");
      });
      document.getElementById("studioSatBtn")?.addEventListener("click", () => {
        studioSat = !studioSat;
        renderItinerary();
      });
      container.querySelectorAll("[data-studio-spot]").forEach(btn => {
        btn.addEventListener("click", () => {
          container.querySelectorAll("[data-studio-spot]").forEach(x => x.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("studioGoogleMap").src = gmapEmbedUrl(btn.dataset.studioSpot, 16, studioSat);
        });
      });
      container.querySelectorAll("[data-day-ck]").forEach(cb => {
        cb.addEventListener("change", () => {
          state.dayChecks = state.dayChecks || {};
          state.dayChecks[cb.dataset.dayCk] = cb.checked;
          saveState();
          renderItinerary();
        });
      });
      document.getElementById("studioNoteInput")?.addEventListener("input", e => {
        state.dayNotes[d.idx] = e.target.value;
        saveState();
      });
      document.getElementById("studioSpeakBtn")?.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        const text = `Day ${d.idx + 1}, ${d.dow} ${d.label}. ${d.title}. Morning: ${d.morning}. Afternoon: ${d.afternoon}. Evening: ${d.evening}. Tip: ${d.tip}`;
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = "en-AU";
        window.speechSynthesis.speak(utt);
      });
      document.getElementById("studioJumpFoodBtn")?.addEventListener("click", () => {
        foodDest = d.base;
        document.querySelectorAll("#foodDestFilters .pill-btn").forEach(x => x.classList.toggle("active", x.dataset.dest === foodDest));
        switchView("food");
        renderFood();
      });
      container.querySelectorAll("[data-studio-fphoto]").forEach(img => {
        img.addEventListener("click", () => {
          document.getElementById("photoModalTitle").textContent = img.dataset.studioFtitle;
          document.getElementById("photoModalImg").src = img.dataset.studioFphoto;
          document.getElementById("photoModal").classList.add("open");
        });
      });
      return;
    }

    if (itinMode === "timeline") {
      container.innerHTML = `<div class="timeline-list" style="gap:16px;">${days.map(d => {
        const hasNote = Boolean((state.dayNotes[d.idx] || "").trim());
        const rb = EX.rainBackups[d.idx];
        const pool = dayPhotoMap[d.base] || ["assets/scene-0.jpg"];
        const thumb = pool[d.idx % pool.length];
        const ng = EX.nightlyGuide?.[d.idx];
        return `
          <article class="day-card-rich base-${d.base}" data-day-idx="${d.idx}" ${peekAttrs(`Day ${d.idx + 1} · ${d.base.toUpperCase()}`, `${d.label} — ${d.title}`, `${d.morning} · ${d.afternoon}`, "Evening", ng ? ng.headline : d.evening, "Tip", d.tip, "Click to open notes or Day Tab →")}>
            <div>
              <img src="${thumb}" alt="${d.title}" class="day-thumb" loading="lazy" />
              <div style="margin-top:10px;">
                <div class="mono" style="font-size:1.15rem;font-weight:700;">${d.label}</div>
                <div style="font-size:0.8rem;color:var(--ink-muted);">${d.dow} · Day ${d.idx + 1}</div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <span class="badge badge-${d.base}">${d.base.toUpperCase()}</span>
                  <span class="badge badge-neutral">${d.tag}</span>
                  ${hasNote ? `<span class="badge badge-paid">Note saved</span>` : ""}
                </div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn-primary" data-open-studio="${d.idx}" style="font-size:0.76rem;padding:5px 12px;">Day Tab →</button>
                  <span class="btn-outline" style="font-size:0.76rem;padding:5px 10px;">Quick Notes</span>
                </div>
              </div>
              <h3 style="font-family:var(--font-display);font-size:1.3rem;margin:8px 0 4px;">${d.title}</h3>
              <p style="margin:0;font-size:0.94rem;color:var(--ink-text);">${d.summary}</p>
              <div class="day-slots-grid">
                <div class="day-slot"><strong>🌅 Morning</strong><br/>${d.morning}</div>
                <div class="day-slot"><strong>☀️ Afternoon</strong><br/>${d.afternoon}</div>
                <div class="day-slot"><strong>🌙 Evening</strong><br/>${d.evening}</div>
              </div>
              <div style="margin-top:10px;padding:8px 12px;border-radius:8px;background:var(--warn-soft);font-size:0.82rem;">
                <strong>Field Tip:</strong> ${d.tip}
              </div>
              ${rainMode && rb ? `<div class="rain-callout"><strong>☂ Wet-Season Backup:</strong> ${rb}</div>` : ""}
            </div>
          </article>
        `;
      }).join("")}</div>`;
    } else {
      const headers = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      container.innerHTML = `
        <div class="calendar-grid">
          ${headers.map(h => `<div class="cal-head">${h}</div>`).join("")}
          ${D.days.map(d => {
            const dim = itinBase !== "all" && d.base !== itinBase ? "opacity:0.35;" : "";
            const ng = EX.nightlyGuide?.[d.idx];
            return `
              <div class="cal-cell base-${d.base}" data-day-idx="${d.idx}" style="${dim}" ${peekAttrs(`${d.label} · ${d.base.toUpperCase()}`, d.title, `${d.morning} · ${d.afternoon}`, "Evening", ng ? ng.headline : d.evening, "Tip", d.tip, "Click for dossier & audio →")}>
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <strong class="mono" style="font-size:0.84rem;">${d.label}</strong>
                    <span class="badge badge-${d.base}" style="font-size:0.66rem;padding:2px 6px;">${d.tag}</span>
                  </div>
                  <div style="font-size:0.88rem;font-weight:700;line-height:1.3;margin-bottom:4px;">${d.title}</div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);">${d.summary}</div>
                </div>
                <span style="font-size:0.74rem;color:var(--gilit);font-weight:600;">Tap for notes &amp; audio ↗</span>
              </div>
            `;
          }).join("")}
          <div class="cal-cell" style="background:var(--surface-alt);">
            <div>
              <strong class="mono" style="font-size:0.84rem;">13 Feb</strong>
              <div style="font-size:0.88rem;font-weight:700;margin-top:6px;">Home in Cairns</div>
              <p style="font-size:0.78rem;color:var(--ink-muted);margin:4px 0 0;">JQ91 arrives 05:45. Covered by Medibank Policy #726000387575 (through 14 Feb).</p>
            </div>
          </div>
        </div>
      `;
    }

    container.querySelectorAll("[data-open-studio]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        activeStudioDay = Number(btn.dataset.openStudio);
        itinMode = "studio";
        document.querySelectorAll("[data-itin-mode]").forEach(x => x.classList.toggle("active", x.dataset.itinMode === "studio"));
        renderItinerary();
      });
    });

    container.querySelectorAll("[data-day-idx]").forEach(el => {
      el.addEventListener("click", () => openDayDrawer(Number(el.dataset.dayIdx)));
    });
  }
  renderItinerary();

  const drawer = document.getElementById("dayDrawer");
  function openDayDrawer(idx) {
    const d = D.days.find(x => x.idx === idx);
    if (!d) return;
    document.getElementById("drawerMeta").textContent = `${d.dow} ${d.label} 2027 · Day ${d.idx + 1} of 19`;
    const rb = EX.rainBackups[d.idx] || "";
    const checks = EX.dayChecklists?.[d.idx] || [];
    const baseImgs = { ubud: "assets/scene-1.jpg", gilit: "assets/scene-2.jpg", giliair: "assets/scene-3.jpg", kuta: "assets/scene-4.jpg" };
    const body = document.getElementById("drawerBody");
    body.innerHTML = `
      <img src="${baseImgs[d.base] || "assets/scene-0.jpg"}" alt="${d.title}" style="width:100%;height:140px;object-fit:cover;border-radius:12px;" />
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div><span class="badge badge-${d.base}">${d.base.toUpperCase()}</span> <span class="badge badge-neutral">${d.tag}</span></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-outline" id="drawerPrevBtn" style="padding:4px 10px;font-size:0.74rem;" ${d.idx === 0 ? "disabled" : ""}>← Prev</button>
            <button type="button" class="btn-outline" id="drawerNextBtn" style="padding:4px 10px;font-size:0.74rem;" ${d.idx === D.days.length - 1 ? "disabled" : ""}>Next →</button>
          </div>
        </div>
        <h2 style="font-family:var(--font-display);margin:8px 0 6px;">${d.title}</h2>
        <p style="color:var(--ink-muted);margin:0 0 10px;">${d.summary}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" id="drawerOpenStudioBtn" style="padding:6px 13px;font-size:0.78rem;">Open Full Day Studio →</button>
          <button type="button" class="btn-outline" id="speakDayBtn" style="padding:6px 13px;font-size:0.78rem;">🔊 Audio Briefing</button>
        </div>
      </div>
      <div class="card">
        <div style="margin-bottom:10px;"><strong>🌅 Morning:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.morning}</span></div>
        <div style="margin-bottom:10px;"><strong>☀️ Afternoon:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.afternoon}</span></div>
        <div><strong>🌙 Evening:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.evening}</span></div>
      </div>
      ${checks.length ? `<div class="card" style="display:flex;flex-direction:column;gap:6px;">
        <strong style="font-size:0.86rem;">Day ${d.idx + 1} Checklist</strong>
        ${checks.map((ck, ci) => {
          const key = `${d.idx}-${ci}`;
          const done = Boolean(state.dayChecks?.[key]);
          return `<label class="check-item ${done ? "done" : ""}" style="padding:7px 10px;"><input type="checkbox" data-dr-ck="${key}" ${done ? "checked" : ""} /><span class="check-title" style="font-size:0.83rem;">${ck}</span></label>`;
        }).join("")}
      </div>` : ""}
      <div style="padding:12px 14px;background:var(--warn-soft);border-radius:12px;font-size:0.85rem;">
        <strong>Field Tip:</strong> ${d.tip}
      </div>
      ${rb ? `<div class="rain-callout"><strong>☂ Wet-Season Backup:</strong> ${rb}</div>` : ""}
      <div>
        <label for="drawerNoteInput" style="font-weight:700;font-size:0.86rem;display:block;margin-bottom:6px;">Your Personal Notes / Booking Refs (Saved Locally)</label>
        <textarea id="drawerNoteInput" class="notes-box" placeholder="Add pickup times, driver WhatsApp, or plans for this day...">${state.dayNotes[d.idx] || ""}</textarea>
      </div>
    `;
    document.getElementById("drawerPrevBtn")?.addEventListener("click", () => { if (d.idx > 0) openDayDrawer(d.idx - 1); });
    document.getElementById("drawerNextBtn")?.addEventListener("click", () => { if (d.idx < D.days.length - 1) openDayDrawer(d.idx + 1); });
    document.getElementById("drawerOpenStudioBtn")?.addEventListener("click", () => { drawer.classList.remove("open"); window.INDO_APP_NAV?.openDay(d.idx); });
    body.querySelectorAll("[data-dr-ck]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.dayChecks = state.dayChecks || {};
        state.dayChecks[cb.dataset.drCk] = cb.checked;
        saveState();
        renderJourneyRibbon();
        renderItinerary();
        openDayDrawer(d.idx);
      });
    });
    document.getElementById("speakDayBtn").addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const text = `Day ${d.idx + 1}, ${d.dow} ${d.label}. ${d.title}. Morning: ${d.morning}. Afternoon: ${d.afternoon}. Evening: ${d.evening}. Tip: ${d.tip}`;
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = "en-AU";
      window.speechSynthesis.speak(utt);
    });
    document.getElementById("drawerNoteInput").addEventListener("input", e => {
      state.dayNotes[d.idx] = e.target.value;
      saveState();
      renderJourneyRibbon();
      renderItinerary();
    });
    drawer.classList.add("open");
  }

  document.getElementById("closeDrawerBtn").addEventListener("click", () => drawer.classList.remove("open"));
  drawer.addEventListener("click", e => { if (e.target === drawer) drawer.classList.remove("open"); });

  // --- Stays (with photos & lightbox), Stays/ATMs Map, Flights Simulator & Boat/Driver Tracker ---
  let staysAtmMap = null;
  function initStaysAtmMap() {
    const box = document.getElementById("staysAtmMapBox");
    if (!box) return;
    if (typeof L === "undefined" || !navigator.onLine) {
      if (!staysAtmMap) box.innerHTML = `<div style="padding:28px;text-align:center;color:#e2ecef;"><strong>Offline Mode: ATM Map Tiles Unavailable</strong><p style="font-size:0.84rem;color:#9eb7bf;">All stay addresses, ATM walking notes, and WhatsApp links remain available above.</p></div>`;
      return;
    }
    if (staysAtmMap) return;
    staysAtmMap = L.map(box, { scrollWheelZoom: false }).setView([-8.58, 115.8], 9);
    const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(staysAtmMap);
    const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" });
    L.control.layers({ "Street Map": osm, "Satellite": sat }).addTo(staysAtmMap);

    D.stays.forEach(s => {
      const coords = EX.nodeCoords[s.id];
      if (coords) {
        L.marker(coords, { icon: makePinIcon("#156144", "★", 28) }).addTo(staysAtmMap)
          .bindPopup(`<strong>${s.name}</strong><br/>${s.dates} · ${s.status}<br/><a href="${s.mapUrl}" target="_blank" rel="noopener">Google Map ↗</a>`);
      }
      // Offset ATM pins slightly around stay so they are clearly clickable without overlapping
      (s.atms || []).forEach((atm, ai) => {
        if (!coords) return;
        const offsetLat = coords[0] + (ai - 1) * 0.0022;
        const offsetLng = coords[1] + ((ai % 2 === 0 ? 1 : -1) * 0.0022);
        L.marker([offsetLat, offsetLng], { icon: makePinIcon("#006675", "🏧", 22) }).addTo(staysAtmMap)
          .bindPopup(`<strong>${atm.name}</strong><br/>${atm.note}<br/><a href="${atm.gmaps}" target="_blank" rel="noopener">Open ATM in Google Maps ↗</a>`);
      });
    });

    ["padangbai", "bangsal"].forEach(portId => {
      const coords = EX.nodeCoords[portId];
      if (coords) {
        L.marker(coords, { icon: makePinIcon("#a85003", "⚓", 26) }).addTo(staysAtmMap)
          .bindPopup(`<strong>${portId === "padangbai" ? "Padang Bai Harbour (30 Jan)" : "Bangsal / Teluk Nare (9 Feb)"}</strong>`);
      }
    });
  }

  document.querySelectorAll("#staysMapFocusBar .pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#staysMapFocusBar .pill-btn").forEach(x => x.classList.toggle("active", x === btn));
      const f = btn.dataset.smFocus;
      if (!staysAtmMap) return;
      if (f === "all") staysAtmMap.flyTo([-8.58, 115.8], 9, { duration: 0.8 });
      else if (EX.nodeCoords[f]) staysAtmMap.flyTo(EX.nodeCoords[f], 15, { duration: 0.8 });
    });
  });

  function renderBoatDriverTracker() {
    const el = document.getElementById("boatDriverTrackerCard");
    if (!el) return;
    const legs = [
      { id: "leg-dpstoubud", title: "25 Jan · DPS Airport → Pundi Kaya Ubud", target: "Prearranged driver (late-night 23:30–00:00 arrival)" },
      { id: "leg-padangbai", title: "30 Jan · Ubud → Padang Bai → Gili T", target: "BlueWater 10:15 or Ekajaya 09:00 + pickup" },
      { id: "leg-giliair", title: "4 Feb · Gili T → Gili Air", target: "Public speedboat (~10:00) or Island Hopper" },
      { id: "leg-kutaloops", title: "9–12 Feb · Gili Air → Bangsal/Teluk Nare → Kuta + 10–11 Loops + LOP", target: "Target IDR 1.2M–1.6M (2 loops) + harbour & LOP transfers" }
    ];
    state.boatBookings = state.boatBookings || {};
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <h3 style="margin:0;font-family:var(--font-display);">Personal Boat &amp; Driver Booking Tracker</h3>
          <p style="margin:3px 0 0;font-size:0.84rem;color:var(--ink-muted);">Track your remaining 4 transport legs, operator names, and booking refs locally.</p>
        </div>
        <span class="badge badge-paid">${legs.filter(l => state.boatBookings[l.id]?.status === "Booked ✓").length} / ${legs.length} Booked</span>
      </div>
      <div class="grid-2">
        ${legs.map(l => {
          const cur = state.boatBookings[l.id] || { status: "To Book", ref: "" };
          return `
            <div style="background:var(--surface);border:1px solid var(--border-strong);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div>
                  <strong style="font-size:0.92rem;">${l.title}</strong>
                  <div style="font-size:0.78rem;color:var(--ink-muted);">${l.target}</div>
                </div>
                <select class="select-input" style="min-width:120px;padding:5px 10px;font-size:0.78rem;" data-bk-status="${l.id}">
                  <option value="To Book" ${cur.status === "To Book" ? "selected" : ""}>To Book</option>
                  <option value="Quoted" ${cur.status === "Quoted" ? "selected" : ""}>Quoted</option>
                  <option value="Booked ✓" ${cur.status === "Booked ✓" ? "selected" : ""}>Booked ✓</option>
                </select>
              </div>
              <input type="text" class="search-input" style="width:100%;border-radius:8px;padding:6px 10px;font-size:0.82rem;" placeholder="Operator, quote or WhatsApp ref..." value="${(cur.ref || "").replace(/"/g, "&quot;")}" data-bk-ref="${l.id}" />
            </div>
          `;
        }).join("")}
      </div>
    `;
    el.querySelectorAll("[data-bk-status]").forEach(sel => {
      sel.addEventListener("change", () => {
        const id = sel.dataset.bkStatus;
        state.boatBookings[id] = { ...(state.boatBookings[id] || {}), status: sel.value };
        saveState();
        renderBoatDriverTracker();
      });
    });
    el.querySelectorAll("[data-bk-ref]").forEach(inp => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.bkRef;
        state.boatBookings[id] = { ...(state.boatBookings[id] || {}), ref: inp.value };
        saveState();
      });
    });
  }

  function renderStays() {
    document.getElementById("staysGrid").innerHTML = D.stays.map(s => {
      const toneClass = s.statusTone === "paid" ? "badge-paid" : s.statusTone === "partial" ? "badge-partial" : "badge-paid";
      const pct = s.statusTone === "paid" ? 100 : s.statusTone === "partial" ? 50 : 100;
      const barCol = s.statusTone === "partial" ? "var(--warn)" : "var(--ubud)";
      return `
        <article class="chapter-card base-${s.id}">
          <img src="${s.image}" alt="${s.name}" class="chapter-img" data-stay-photo="${s.image}" data-stay-ptitle="${s.name}" loading="lazy" />
          <div class="chapter-body" style="gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div>
                <span class="badge badge-${s.id}">${s.dates} · ${s.nights} nights</span>
                <h3 style="font-family:var(--font-display);margin:6px 0 2px;font-size:1.25rem;">${s.name}</h3>
                <div style="font-size:0.82rem;color:var(--ink-muted);">${s.address}</div>
              </div>
              <span class="badge ${toneClass}">${s.status}</span>
            </div>
            <div style="font-size:0.86rem;background:var(--surface-alt);padding:10px 12px;border-radius:10px;">
              <strong>${s.room}</strong><br/>
              <span>${s.price}</span><br/>
              <span style="color:var(--ink-muted);font-size:0.82rem;">${s.paymentNote}</span>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${barCol};"></div></div>
            </div>
            <div>
              <strong style="font-size:0.82rem;">Nearby Bank ATMs:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;font-size:0.81rem;color:var(--ink-muted);">
                ${s.atms.map(a => `<li><strong>${a.name}</strong> — ${a.note} · <a href="${a.gmaps}" target="_blank" rel="noopener">Google</a> / <a href="${a.amaps}" target="_blank" rel="noopener">Apple</a></li>`).join("")}
              </ul>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
              ${s.whatsapp ? `<a href="${waLink(s.whatsapp, `Hi ${s.name}, I'm Michael Stewart, arriving ${s.dates}.`)}" target="_blank" rel="noopener" class="btn-wa">💬 WhatsApp Stay ↗</a>` : ""}
              ${s.manageWhatsapp ? `<a href="${waLink(s.manageWhatsapp, `Hi Mowie's, managing my Deluxe Studio booking (4–9 Feb 2027) for Michael Stewart.`)}" target="_blank" rel="noopener" class="btn-wa" style="background:#0f573c;border-color:#0b422d;">💬 Manage ↗</a>` : ""}
              ${!s.whatsapp && s.phone ? `<a href="${telLink(s.phone)}" class="btn-tel">📞 Call ${s.phone}</a>` : ""}
              <button type="button" class="btn-outline" data-stay-copy="${s.address.replace(/"/g, "&quot;")}">Copy Address</button>
              <button type="button" class="btn-outline" data-stay-dc="${s.id}">🚖 Driver Card</button>
              <a href="${s.propertyUrl}" target="_blank" rel="noopener" class="btn-primary">Property Page ↗</a>
              <a href="${s.mapUrl}" target="_blank" rel="noopener" class="btn-outline">Google Map ↗</a>
              <button type="button" class="btn-outline" data-stay-play="${s.id}">Play Page →</button>
            </div>
            ${s.contactNote ? `<div style="font-size:0.76rem;color:var(--ink-muted);">${s.contactNote}</div>` : ""}
          </div>
        </article>
      `;
    }).join("");

    document.querySelectorAll("[data-stay-copy]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.stayCopy, "Stay address copied")));
    const stayToDc = { ubud: "dc-pundikaya", gilit: "dc-mantadive", giliair: "dc-mowies", kuta: "dc-oasis" };
    document.querySelectorAll("[data-stay-dc]").forEach(b => b.addEventListener("click", () => openDriverCard(stayToDc[b.dataset.stayDc])));

    document.querySelectorAll("[data-stay-photo]").forEach(img => {
      img.addEventListener("click", () => {
        document.getElementById("photoModalTitle").textContent = img.dataset.stayPtitle;
        document.getElementById("photoModalImg").src = img.dataset.stayPhoto;
        document.getElementById("photoModal").classList.add("open");
      });
    });

    document.querySelectorAll("[data-stay-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        activePlayDest = btn.dataset.stayPlay;
        switchView("play");
        renderPlayPage();
      });
    });
    initStaysAtmMap();
    renderBoatDriverTracker();

    document.getElementById("flightsGrid").innerHTML = D.flights.map(f => `
      <article class="card flight-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge badge-paid">${f.status}</span>
            <span class="mono" style="font-weight:700;">${f.code}</span>
          </div>
          <h4 style="font-family:var(--font-display);font-size:1.15rem;margin:8px 0 2px;">${f.route}</h4>
          <div style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:8px;">${f.date} · ${f.airline} · <span class="mono">CNS is +2h vs Bali/Lombok</span></div>
          <div class="mono" style="font-size:0.86rem;background:var(--surface-alt);padding:8px 10px;border-radius:8px;">
            ${f.departTime} → ${f.arriveTime} (${f.duration})
          </div>
          <p style="font-size:0.82rem;margin:8px 0 4px;"><strong>Baggage:</strong> ${f.baggage}</p>
          <p style="font-size:0.8rem;color:var(--ink-muted);margin:0 0 6px;">${f.note}</p>
          ${f.contactNote ? `<div style="font-size:0.76rem;color:var(--gilit);font-weight:600;">${f.contactNote}</div>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${f.statusUrl ? `<a href="${f.statusUrl}" target="_blank" rel="noopener" class="btn-primary" style="padding:6px 12px;font-size:0.76rem;">Live Status ↗</a>` : ""}
          ${f.whatsapp ? `<a href="${waLink(f.whatsapp, `Hi TransNusa, enquiry regarding flight ${f.code} (LOP-DPS on 12 Feb 2027) for Michael Stewart.`)}" target="_blank" rel="noopener" class="btn-wa">💬 WhatsApp ↗</a>` : ""}
          ${f.phoneOverseas ? `<a href="${telLink(f.phoneOverseas)}" class="btn-tel">📞 ${f.phoneOverseas}</a>` : ""}
          ${f.phoneAu ? `<a href="${telLink(f.phoneAu)}" class="btn-tel">📞 AU ${f.phoneAu}</a>` : ""}
          <a href="${f.url}" target="_blank" rel="noopener" class="btn-outline">Airline Link ↗</a>
        </div>
      </article>
    `).join("");

    document.getElementById("airportTimelineGrid").innerHTML = D.airportDayTimeline.map(step => `
      <div style="padding:12px;background:var(--surface-alt);border-radius:10px;">
        <div class="mono" style="font-weight:700;color:var(--kuta);font-size:0.85rem;">${step.time}</div>
        <div style="font-weight:700;font-size:0.9rem;margin:3px 0;">${step.title}</div>
        <div style="font-size:0.8rem;color:var(--ink-muted);">${step.detail}</div>
      </div>
    `).join("");
  }
  renderStays();

  document.getElementById("simDelayRange").addEventListener("input", e => {
    const delay = Number(e.target.value);
    document.getElementById("simDelayVal").textContent = `${delay} min`;
    const baseLandMins = 17 * 60 + 35 + delay;
    const bagWalkMins = baseLandMins + 45;
    const targetCheckIn = 20 * 60 + 10;
    const buf = targetCheckIn - bagWalkMins;
    const fmtM = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    document.getElementById("simResultText").textContent = `Est. DPS land ${fmtM(baseLandMins)} · Bags/Walk ~${fmtM(bagWalkMins)}`;
    const badge = document.getElementById("simStatusBadge");
    if (buf >= 90) {
      badge.className = "badge badge-paid";
      badge.textContent = `Safe · ${Math.floor(buf / 60)}h ${buf % 60}m before 20:10 check-in`;
    } else if (buf >= 0) {
      badge.className = "badge badge-partial";
      badge.textContent = `Tight · Only ${buf}m before 20:10 check-in`;
    } else {
      badge.className = "badge badge-pending";
      badge.textContent = `Critical · ${Math.abs(buf)}m past 20:10 target (check 22:10 bag-drop cutoff!)`;
    }
  });

  function renderBoats(sortBy = "dep") {
    document.getElementById("boatLeg1Sub").textContent = D.boats.leg1.subtitle;
    document.getElementById("boatLeg1Pick").innerHTML = `${D.boats.leg1.pickNote} <span class="badge badge-paid" style="margin-left:8px;">Preferred: ${state.preferredBoat || "BlueWater Express"}</span>`;
    const rows = [...D.boats.leg1.sailings].sort((a, b) => {
      if (sortBy === "aud") return (a.aud ?? 999) - (b.aud ?? 999);
      return a.dep.localeCompare(b.dep);
    });
    document.getElementById("boatLeg1Table").innerHTML = rows.map(r => {
      const isPref = state.preferredBoat === r.operator;
      const isPick = isPref || r.note.includes("Planning target") || r.note.includes("Lowest AUD");
      return `
        <tr class="${isPick ? "pick-row" : ""}">
          <td>
            <a href="${r.url}" target="_blank" rel="noopener"><strong>${r.operator}</strong> ↗</a>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;align-items:center;">
              <button type="button" class="shortlist-btn ${isPref ? "saved" : ""}" data-pref-boat="${r.operator}" style="padding:2px 8px;font-size:0.68rem;">${isPref ? "Selected ★" : "Select"}</button>
              ${r.whatsapp ? `<a href="${waLink(r.whatsapp, `Hi ${r.operator}, checking Padang Bai to Gili Trawangan ${r.dep} sailing on 30 Jan 2027 (1 pax, Ubud pickup).`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:3px 8px;font-size:0.7rem;">💬 WhatsApp ↗</a>` : ""}
            </div>
          </td>
          <td>${r.vessel}</td>
          <td class="mono">${r.dep}</td>
          <td class="mono">${r.arr}</td>
          <td>${r.dur}</td>
          <td class="mono">${r.aud ? `$${r.aud.toFixed(2)}` : "—"}</td>
          <td class="mono">${r.idr ? `Rp ${(r.idr / 1000)}k` : "—"}</td>
          <td style="font-size:0.8rem;color:var(--ink-muted);">${r.note}</td>
        </tr>
      `;
    }).join("");
    document.querySelectorAll("[data-pref-boat]").forEach(b => {
      b.addEventListener("click", () => {
        state.preferredBoat = b.dataset.prefBoat;
        saveState();
        showToast(`Preferred Leg 1 boat: ${state.preferredBoat}`);
        renderBoats(sortBy);
      });
    });

    document.getElementById("boatLegs23").innerHTML = `
      <article class="card">
        <span class="badge badge-pending" style="margin-bottom:8px;">Still to book</span>
        <h4 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.15rem;">${D.boats.leg2.title}</h4>
        <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 12px;">${D.boats.leg2.subtitle}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${D.boats.leg2.options.map(o => `
            <div style="padding:10px;background:var(--surface-alt);border-radius:10px;font-size:0.84rem;">
              <strong><a href="${o.url}" target="_blank" rel="noopener">${o.name} ↗</a></strong> · ${o.times} (${o.duration})<br/>
              <span style="color:var(--ink-muted);font-size:0.8rem;">${o.note}</span>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="card">
        <span class="badge badge-pending" style="margin-bottom:8px;">Still to arrange</span>
        <h4 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.15rem;">${D.boats.leg3.title}</h4>
        <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 12px;">${D.boats.leg3.subtitle}</p>
        <ol style="margin:0;padding-left:18px;font-size:0.85rem;display:flex;flex-direction:column;gap:6px;">
          ${D.boats.leg3.steps.map(s => `<li>${s}</li>`).join("")}
        </ol>
      </article>
    `;
  }
  renderBoats();
  document.getElementById("boatSortSelect").addEventListener("change", e => renderBoats(e.target.value));

  // --- Explore: Kuta Loop Map, Gili Meno, Top-10 & 4K Cinema ---
  let exploreTab = "loops";
  let loopMap = null;
  let kutaWetMode = false;

  document.querySelectorAll("#exploreTabPills .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      exploreTab = b.dataset.exTab;
      document.querySelectorAll("#exploreTabPills .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderExplore();
    });
  });

  function renderExplore() {
    const el = document.getElementById("exploreContent");
    if (exploreTab === "loops") {
      const { east, west, driverBudget } = D.kutaLoops;
      el.innerHTML = `
        <div class="tab-visual-banner">
          <img src="assets/scene-4.jpg" alt="Kuta Lombok coastline" loading="lazy" />
          <div class="banner-shade"></div>
          <div class="banner-text">
            <span class="badge badge-kuta" style="margin-bottom:6px;">10 &amp; 11 FEB · PRIVATE DRIVER LOOPS</span>
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.5rem;">Kuta Lombok East &amp; West Coast Loops</h3>
            <p style="margin:4px 0 0;color:#dce9ed;font-size:0.9rem;">Bukit Merese, Tanjung Aan, Mawun &amp; Selong Belanak with interactive street/satellite map.</p>
          </div>
        </div>
        <div class="card" style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 4px;">Private Driver Budget (10 &amp; 11 Feb)</h3>
              <p style="margin:0 0 8px;font-size:0.88rem;"><strong>Negotiation target:</strong> ${driverBudget.targetRange} · <strong>Allowance:</strong> ${driverBudget.provisionalAllowance}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${driverBudget.benchmarks.map(b => `
                  ${b.whatsapp ? `<a href="${waLink(b.whatsapp, `Hi ${b.name.split("(")[0].trim()}, looking for a private driver in Kuta Lombok on 10–11 Feb 2027 (08:00–15:00) plus airport/harbour transfers.`)}" target="_blank" rel="noopener" class="btn-wa">💬 WhatsApp ${b.name.split("(")[0].trim()} ↗</a>` : ""}
                  ${b.phone ? `<a href="${telLink(b.phone)}" class="btn-tel">📞 ${b.name.split("(")[0].trim()} (${b.phone})</a>` : ""}
                `).join("")}
              </div>
            </div>
            <button type="button" class="pill-btn ${kutaWetMode ? "active" : ""}" id="kutaWetBtn">☂ Wet-Weather Spur Warning</button>
          </div>
          <div id="kutaLoopMapBox" style="height:340px;border-radius:14px;overflow:hidden;border:1.5px solid var(--border-strong);background:#0b232c;"></div>
        </div>
        <div class="grid-2">
          ${[east, west].map((loop, li) => `
            <article class="card" style="background:${li === 0 ? "var(--ubud-card)" : "var(--kuta-card)"};">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
                <span class="badge ${li === 0 ? "badge-ubud" : "badge-kuta"}">${loop.window}</span>
                <a href="${loop.routeUrl}" target="_blank" rel="noopener" class="btn-outline">Open Google Route ↗</a>
              </div>
              <h3 style="font-family:var(--font-display);margin:0 0 6px;">${loop.title}</h3>
              <p style="font-size:0.86rem;background:var(--surface);padding:10px 12px;border-radius:10px;margin:0 0 12px;border:1px solid var(--border);">${loop.breakfast}</p>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${loop.stops.map(st => {
                  const isWetSkip = kutaWetMode && (st.name.includes("Mawi") || st.name.includes("Gerupuk") || st.name.includes("Merese"));
                  return `
                    <div style="border-left:4px solid ${li === 0 ? "var(--ubud)" : "var(--kuta)"};padding:8px 12px;background:rgba(237,244,241,0.75);border-radius:0 10px 10px 0;${isWetSkip ? "background:var(--warn-soft);" : ""}">
                      <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
                        <strong class="mono" style="color:${li === 0 ? "var(--ubud)" : "var(--kuta)"};">${st.time} · ${st.dur}</strong>
                        <a href="${st.map}" target="_blank" rel="noopener">Pin ↗</a>
                      </div>
                      <div style="font-weight:700;font-size:0.98rem;">${st.name} ${isWetSkip ? '<span class="badge badge-pending">Rain Caution</span>' : ""}</div>
                      <div style="font-size:0.85rem;color:var(--ink-muted);">${st.note}</div>
                    </div>
                  `;
                }).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      `;

      document.getElementById("kutaWetBtn").addEventListener("click", () => { kutaWetMode = !kutaWetMode; renderExplore(); });

      if (loopMap) { try { loopMap.remove(); } catch {} loopMap = null; }
      if (typeof L !== "undefined" && navigator.onLine) {
        setTimeout(() => {
          const box = document.getElementById("kutaLoopMapBox");
          if (!box) return;
          loopMap = L.map(box, { scrollWheelZoom: false }).setView([-8.895, 116.25], 12);
          const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(loopMap);
          const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" });
          L.control.layers({ "Street Map": osm, "Satellite": sat }).addTo(loopMap);
          const ePts = east.stops.map(s => EX.loopCoords[s.name]).filter(Boolean);
          const wPts = west.stops.map(s => EX.loopCoords[s.name]).filter(Boolean);
          L.polyline(ePts, { color: "#156144", weight: 4 }).addTo(loopMap);
          L.polyline(wPts, { color: "#c94228", weight: 4 }).addTo(loopMap);
          east.stops.forEach((s, i) => {
            const c = EX.loopCoords[s.name];
            if (c) L.marker(c, { icon: makePinIcon("#156144", `E${i + 1}`, 24) }).addTo(loopMap).bindPopup(`<strong>${s.name}</strong><br/>${s.time}`);
          });
          west.stops.forEach((s, i) => {
            const c = EX.loopCoords[s.name];
            if (c) L.marker(c, { icon: makePinIcon("#c94228", `W${i + 1}`, 24) }).addTo(loopMap).bindPopup(`<strong>${s.name}</strong><br/>${s.time}`);
          });
        }, 50);
      } else {
        const box = document.getElementById("kutaLoopMapBox");
        if (box) box.innerHTML = `<div style="padding:28px;text-align:center;color:#e2ecef;"><strong>Offline Mode: Kuta Loop Map Tiles Unavailable</strong><p style="font-size:0.84rem;color:#9eb7bf;">All East &amp; West loop stops, timings, and Google Route links remain active below.</p></div>`;
      }
    } else if (exploreTab === "meno") {
      const m = D.giliMeno;
      const menoImgs = ["assets/scene-2.jpg", "assets/photos/e20.webp", "assets/photos/e21.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"];
      el.innerHTML = `
        <div class="card" style="background:var(--gilit-card);margin-bottom:16px;">
          <strong>Quick Boat Cost &amp; Schedule Comparator (Gili T ↔ Gili Meno):</strong><br/>
          <span style="font-size:0.86rem;">Public Slow Hopper (~Rp 80k return · 09:30 out / 15:50 back) vs Fast Speedboat (~Rp 170k return · hourly) vs Private Charter (~Rp 350k–500k one-way).</span>
        </div>
        <p style="font-size:0.94rem;color:var(--ink-muted);margin:0 0 16px;">${m.subtitle}</p>
        <div class="grid-3" style="margin-bottom:20px;">
          ${m.lounges.map((l, idx) => `
            <article class="play-act-card" style="background:var(--gilit-card);">
              <img src="${menoImgs[idx % menoImgs.length]}" alt="${l.name}" class="play-act-img" loading="lazy" />
              <div style="padding:15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="badge badge-gilit">#${l.rank} · ${l.tag}</span>
                    <span class="mono" style="font-size:0.78rem;font-weight:700;">${l.spend}</span>
                  </div>
                  <h4 style="font-family:var(--font-display);font-size:1.15rem;margin:8px 0 2px;">${l.name}</h4>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:6px;">${l.coast} · ${l.ratings}</div>
                  <p style="font-size:0.86rem;margin:0;">${l.desc}</p>
                </div>
                <div style="display:flex;gap:8px;">
                  <a href="${l.map}" target="_blank" rel="noopener" class="btn-outline">Map ↗</a>
                  <a href="${l.url}" target="_blank" rel="noopener" class="btn-outline">Website ↗</a>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
        <div class="grid-2">
          <div class="card">
            <h4 style="font-family:var(--font-display);margin:0 0 10px;">Gili T ↔ Gili Meno Boat Options</h4>
            ${m.boats.map(b => `
              <div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.84rem;">
                <strong>${b.type}</strong> · ${b.ret} (${b.oneWay} one-way)<br/>
                <span style="color:var(--ink-muted);font-size:0.8rem;">${b.note}</span>
              </div>
            `).join("")}
          </div>
          <div class="card">
            <h4 style="font-family:var(--font-display);margin:0 0 10px;">Worth Leaving the Harbour For</h4>
            ${m.highlights.map(h => `
              <div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.84rem;">
                <strong>${h.name}</strong> ${h.map ? `· <a href="${h.map}" target="_blank" rel="noopener">Map ↗</a>` : `<a href="${h.url}" target="_blank" rel="noopener">Website ↗</a>`}<br/>
                <span style="color:var(--ink-muted);font-size:0.8rem;">${h.note}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (exploreTab === "top10") {
      const bases = [
        { id: "ubud", name: "Ubud · Top 10" },
        { id: "gilit", name: "Gili Trawangan · Top 10" },
        { id: "giliair", name: "Gili Air · Top 10" },
        { id: "kuta", name: "Kuta Lombok · Top 10" }
      ];
      el.innerHTML = `<div class="grid-2">${bases.map(b => `
        <article class="card base-${b.id}">
          <span class="badge badge-${b.id}" style="margin-bottom:8px;">${b.name}</span>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${D.topActivities[b.id].map((act, i) => `
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.84rem;">
                <div><strong>${i + 1}. ${act.name}</strong><div style="font-size:0.78rem;color:var(--ink-muted);">${act.note}</div></div>
                <div style="white-space:nowrap;font-size:0.78rem;">
                  <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.coords)}" target="_blank" rel="noopener">Google</a> ·
                  <a href="https://maps.apple.com/?q=${encodeURIComponent(act.coords)}" target="_blank" rel="noopener">Apple</a>
                </div>
              </div>
            `).join("")}
          </div>
        </article>
      `).join("")}</div>`;
    } else {
      el.innerHTML = `
        <div class="grid-3">
          ${EX.videos.map(v => `
            <article class="video-card base-${v.base}">
              <div class="video-thumb-box" data-yt="${v.youtubeId}" data-vtitle="${v.title}">
                <img src="https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
                <div class="video-play-btn">▶</div>
              </div>
              <div style="padding:15px;display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-${v.base}">${v.base.toUpperCase()}</span>
                  <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${v.duration}</span>
                </div>
                <h4 style="font-family:var(--font-display);margin:4px 0 0;font-size:1.05rem;">${v.title}</h4>
                <div style="font-size:0.78rem;color:var(--ink-muted);">${v.channel}</div>
                <p style="font-size:0.82rem;margin:2px 0 0;">${v.note}</p>
              </div>
            </article>
          `).join("")}
        </div>
      `;
      el.querySelectorAll("[data-yt]").forEach(box => {
        box.addEventListener("click", () => {
          document.getElementById("videoModalTitle").textContent = box.dataset.vtitle;
          document.getElementById("videoFrameWrap").innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${box.dataset.yt}?autoplay=1" title="${box.dataset.vtitle}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
          document.getElementById("videoModal").classList.add("open");
        });
      });
    }
  }
  renderExplore();

  // --- Food, Markets & Street Eats ---
  let foodDest = "all";
  let foodCat = "all";
  let foodTier = "all";
  let foodQuery = "";

  const foodTotalBadge = document.getElementById("foodTotalCountBadge");
  if (foodTotalBadge) foodTotalBadge.textContent = D.food.length;

  document.getElementById("toggleFoodMapBtn")?.addEventListener("click", function () {
    const p = document.getElementById("foodMapPanel");
    const open = p.style.display === "none";
    p.style.display = open ? "block" : "none";
    this.classList.toggle("active", open);
    if (open && !document.getElementById("foodGoogleIframe").src) {
      document.getElementById("foodGoogleIframe").src = gmapEmbedUrl("Seniman Coffee Studio Ubud", 15, false);
    }
  });

  document.querySelectorAll("#foodMapFocusPills .pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#foodMapFocusPills .pill-btn").forEach(x => x.classList.toggle("active", x === btn));
      document.getElementById("foodGoogleIframe").src = gmapEmbedUrl(btn.dataset.fmQ, 15, false);
    });
  });

  document.getElementById("toggleWarungGuideBtn")?.addEventListener("click", function () {
    const p = document.getElementById("warungGuidePanel");
    const open = p.style.display === "none";
    p.style.display = open ? "block" : "none";
    this.classList.toggle("active", open);
    if (open && !p.innerHTML.trim() && EX.warungCheatSheet) {
      p.innerHTML = `
        <h3 style="margin:0 0 10px;font-family:var(--font-display);">Indonesian Warung &amp; Market Ordering Cheat-Sheet</h3>
        <div class="grid-3">
          ${EX.warungCheatSheet.map(w => `
            <div style="background:var(--surface);padding:10px 12px;border-radius:10px;border:1px solid var(--border);">
              <strong style="font-size:0.94rem;">${w.dish}</strong>
              <div style="font-size:0.82rem;margin-top:2px;">${w.meaning}</div>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px;"><em>Tip:</em> ${w.tip}</div>
            </div>
          `).join("")}
        </div>
      `;
    }
  });

  document.querySelectorAll("#foodDestFilters .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      foodDest = b.dataset.dest;
      document.querySelectorAll("#foodDestFilters .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderFood();
    });
  });
  document.getElementById("foodCatSelect").addEventListener("change", e => { foodCat = e.target.value; renderFood(); });
  document.getElementById("foodTierSelect").addEventListener("change", e => { foodTier = e.target.value; renderFood(); });
  document.getElementById("foodSearchInput").addEventListener("input", e => { foodQuery = e.target.value.toLowerCase(); renderFood(); });

  function getTier(f) {
    if (f.cat === "Special" || f.budget.includes("Splurge") || f.budget.includes("975k") || f.budget.includes("300k")) return "splurge";
    if (f.budget.includes("15k") || f.budget.includes("20k") || f.budget.includes("25k") || f.budget.includes("30k") || f.budget.includes("35k") || f.budget.includes("40k")) return "budget";
    return "mid";
  }

  function getFoodTags(f) {
    const tags = [];
    const txt = `${f.why} ${f.tryDish} ${f.area}`.toLowerCase();
    if (txt.includes("veg") || txt.includes("plant") || txt.includes("tempeh") || txt.includes("gado")) tags.push("Veg-Friendly");
    if (txt.includes("cash") || f.cat === "Market" || f.cat === "Street" || f.cat === "Warung") tags.push("Cash Helpful");
    if (txt.includes("your stay") || txt.includes("from oasis") || txt.includes("hanoman")) tags.push("Walkable");
    return tags;
  }

  let foodQuick = "all";
  document.querySelectorAll("#foodQuickPills .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      foodQuick = b.dataset.fquick;
      document.querySelectorAll("#foodQuickPills .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderFood();
    });
  });

  function getFilteredFood() {
    return D.food.filter(item => {
      if (foodDest === "shortlist") { if (!state.shortlist.includes(item.id)) return false; }
      else if (foodDest !== "all" && item.dest !== foodDest) return false;
      if (foodCat !== "all" && item.cat !== foodCat) return false;
      if (foodTier !== "all" && getTier(item) !== foodTier) return false;
      if (foodQuick === "localstop3" && !item.localTop3) return false;
      if (foodQuick === "coffee" && item.cat !== "Coffee" && item.cat !== "Bakery") return false;
      if (foodQuick === "warung" && item.cat !== "Warung") return false;
      if (foodQuick === "market" && item.cat !== "Market" && item.cat !== "Street") return false;
      if (foodQuick === "special" && item.cat !== "Special") return false;
      if (foodQuick === "veg" && !getFoodTags(item).includes("Veg-Friendly")) return false;
      if (foodQuick === "walkable" && !getFoodTags(item).includes("Walkable")) return false;
      if (foodQuery) {
        const hay = `${item.name} ${item.area} ${item.tryDish} ${item.why}`.toLowerCase();
        if (!hay.includes(foodQuery)) return false;
      }
      return true;
    });
  }

  document.getElementById("surpriseFoodBtn")?.addEventListener("click", () => {
    const pool = getFilteredFood();
    if (!pool.length) { showToast("No spots in current filter to pick from"); return; }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById("photoModalTitle").textContent = `🎲 Tonight's Pick: ${pick.name} (${pick.dest.toUpperCase()} · ${pick.budget})`;
    document.getElementById("photoModalImg").src = pick.photo;
    document.getElementById("photoModal").classList.add("open");
    showToast(`Try ${pick.name}: ${pick.tryDish}`);
  });

  function renderFood() {
    document.getElementById("shortlistCount").textContent = state.shortlist.length;
    const localsBox = document.getElementById("localsEatShowcase");
    if (localsBox && D.localsEatTop3) {
      const baseKeys = ["ubud", "gilit", "giliair", "kuta"].filter(k => foodDest === "all" || foodDest === k);
      if (!baseKeys.length || foodDest === "shortlist" || foodDest === "gilimeno") {
        localsBox.innerHTML = "";
      } else {
        localsBox.innerHTML = `
          <div class="locals-eat-showcase">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <span class="badge badge-paid">🏠 WHERE THE LOCALS EAT · 4 MAIN STAYS</span>
                <h3 style="font-family:var(--font-display);margin:6px 0 2px;font-size:1.25rem;">Top 3 Local Warungs Near Each of Your 4 Stays</h3>
                <p style="margin:0;font-size:0.84rem;color:var(--ink-muted);">Authentic, high-turnover local kitchens within easy reach of Pundi Kaya Ubud, Manta Dive, Mowie's &amp; Oasis Dune Villas.</p>
              </div>
            </div>
            <div class="grid-${baseKeys.length === 1 ? "1" : "2"}">
              ${baseKeys.map(bk => {
                const grp = D.localsEatTop3[bk];
                return `
                  <div class="locals-base-card base-${bk}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                      <span class="badge badge-${bk}">${bk.toUpperCase()} · ${grp.dates}</span>
                      <span style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);">${grp.stay}</span>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                      ${grp.spots.map(sp => `
                        <div class="local-spot-row" style="flex-direction:row;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;">
                          <div style="min-width:0;">
                            <div style="font-weight:700;font-size:0.9rem;"><span class="mono" style="color:var(--${bk});">#${sp.rank}</span> ${sp.name} <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">· ${sp.price}</span></div>
                            <div style="font-size:0.77rem;color:var(--ink-muted);">📍 ${sp.dist} — ${sp.dish}</div>
                          </div>
                          <a href="${sp.map}" target="_blank" rel="noopener" class="btn-outline" style="padding:4px 10px;font-size:0.73rem;flex-shrink:0;">Map ↗</a>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }
    }
    const curatedBox = document.getElementById("foodBaseCuratedBox");
    if (curatedBox) {
      const cp = EX.playCuratedPicks?.[foodDest];
      curatedBox.innerHTML = cp ? `
        <div class="curated-trio-box" style="border-left-color:var(--${foodDest === "gilimeno" ? "gilit" : foodDest});">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="font-family:var(--font-display);font-size:1.05rem;">✦ Top 3 Highlights for ${foodDest.toUpperCase()}</strong>
            <span class="badge badge-neutral">Rain Swap: ${cp.rainSwap}</span>
          </div>
          <div class="curated-trio-grid">
            ${cp.trio.map((p, i) => `<div class="curated-pick-mini"><strong>${i + 1}. ${p.title}</strong><div style="font-size:0.78rem;color:var(--ink-muted);">${p.why}</div></div>`).join("")}
          </div>
        </div>
      ` : "";
    }

    const filtered = getFilteredFood();

    const grid = document.getElementById("foodGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card">No matching venues. Try clearing filters or search terms.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(f => {
      const saved = state.shortlist.includes(f.id);
      const tags = getFoodTags(f);
      const amapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(f.name + " " + f.dest + " Indonesia")}`;
      return `
        <article class="food-card base-${f.dest === "gilimeno" ? "gilit" : f.dest}" ${peekAttrs(`${f.dest.toUpperCase()} · ${f.cat}`, f.name, `${f.why} Try: ${f.tryDish}`, "Budget", f.budget, "Area", f.area, "Tap photo to zoom or Shortlist →")}>
          <div class="food-thumb-wrap" data-photo="${f.photo}" data-title="${f.name}">
            <img src="${f.photo}" alt="${f.name}" class="food-thumb" loading="lazy" />
          </div>
          <div class="food-body">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                <span class="badge badge-${f.dest === "gilimeno" ? "gilit" : f.dest}">${f.dest.toUpperCase()} · ${f.cat}</span>
                ${f.localTop3 ? `<span class="badge badge-paid">🏠 Local Top #${f.localTop3}</span>` : ""}
                <span class="mono" style="font-size:0.74rem;font-weight:700;">${f.budget}</span>
              </div>
              <h4 style="font-family:var(--font-display);font-size:1.1rem;margin:0 0 3px;">${f.name}</h4>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:6px;">${f.area}</div>
              ${tags.length ? `<div class="food-tags-row">${tags.map(t => `<span class="food-tag-chip">${t}</span>`).join("")}</div>` : ""}
              <p style="font-size:0.83rem;margin:0 0 6px;">${f.why}</p>
              <p style="font-size:0.81rem;color:var(--ink-muted);margin:0;"><strong>Try:</strong> ${f.tryDish}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border);flex-wrap:wrap;">
              <div style="display:flex;gap:8px;font-size:0.78rem;">
                <a href="${f.map}" target="_blank" rel="noopener">Google ↗</a>
                <a href="${amapsUrl}" target="_blank" rel="noopener">Apple ↗</a>
                <a href="${f.url}" target="_blank" rel="noopener">Menu ↗</a>
              </div>
              <button type="button" class="shortlist-btn ${saved ? "saved" : ""}" data-toggle-short="${f.id}">${saved ? "Saved ★" : "+ Shortlist"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-toggle-short]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleShort;
        if (state.shortlist.includes(id)) state.shortlist = state.shortlist.filter(x => x !== id);
        else state.shortlist.push(id);
        saveState();
        renderFood();
      });
    });

    grid.querySelectorAll("[data-photo]").forEach(wrap => {
      wrap.addEventListener("click", () => {
        document.getElementById("photoModalTitle").textContent = wrap.dataset.title;
        document.getElementById("photoModalImg").src = wrap.dataset.photo;
        document.getElementById("photoModal").classList.add("open");
      });
    });
  }
  renderFood();

  document.getElementById("copyShortlistBtn").addEventListener("click", () => {
    const items = D.food.filter(f => state.shortlist.includes(f.id)).map(f => `• ${f.name} (${f.dest.toUpperCase()}) — ${f.tryDish}`);
    if (!items.length) { showToast("Shortlist is empty — tap '+ Shortlist' on any venue card"); return; }
    copyText(items.join("\n"), `Copied ${items.length} shortlisted venues`);
  });

  // --- Budget & FX ---
  let fxRate = D.meta.defaultAudToIdr;
  const calcAud = document.getElementById("calcAud");
  const calcIdr = document.getElementById("calcIdr");
  calcAud.addEventListener("input", () => { calcIdr.value = Math.round((Number(calcAud.value) || 0) * fxRate); });
  calcIdr.addEventListener("input", () => { calcAud.value = ((Number(calcIdr.value) || 0) / fxRate).toFixed(2); });

  function renderFxCheatGrid() {
    const grid = document.getElementById("fxCheatGrid");
    if (!grid) return;
    const amounts = [10000, 20000, 50000, 100000, 200000, 500000, 1000000];
    grid.innerHTML = amounts.map(idr => `
      <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:10px 12px;text-align:center;">
        <div class="mono" style="font-weight:700;font-size:0.88rem;">Rp ${(idr / 1000).toLocaleString()}k</div>
        <div class="mono" style="font-size:0.86rem;color:var(--gilit);font-weight:700;">≈ AUD $${(idr / fxRate).toFixed(2)}</div>
      </div>
    `).join("");
  }
  renderFxCheatGrid();

  fetch("https://open.er-api.com/v6/latest/AUD")
    .then(r => r.json())
    .then(data => {
      if (data?.rates?.IDR) {
        fxRate = Math.round(data.rates.IDR);
        document.getElementById("fxRateNote").innerHTML = `Live rate: 1 AUD ≈ <strong>${fxRate.toLocaleString()}</strong> IDR`;
        calcIdr.value = Math.round((Number(calcAud.value) || 0) * fxRate);
        renderFxCheatGrid();
      }
    })
    .catch(() => {
      document.getElementById("fxRateNote").innerHTML = `Reference rate: 1 AUD ≈ <strong>${fxRate.toLocaleString()}</strong> IDR`;
    });

  document.querySelectorAll("#fxQuickPresets [data-fx-idr]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idr = Number(btn.dataset.fxIdr);
      calcIdr.value = idr;
      calcAud.value = (idr / fxRate).toFixed(2);
    });
  });

  let budgetCatFilter = "all";
  document.querySelectorAll("#budgetCatPills .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      budgetCatFilter = b.dataset.bcat;
      document.querySelectorAll("#budgetCatPills .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderBudget();
    });
  });

  function getMergedBudgetItems() {
    return D.budgetPresets.map((b, idx) => {
      const ov = state.budgetOverrides?.[idx] || {};
      return { ...b, idx, status: ov.status || b.status, aud: ov.aud !== undefined ? Number(ov.aud) : b.aud, idr: ov.idr !== undefined ? Number(ov.idr) : b.idr };
    });
  }

  function renderGiliCashTracker() {
    const el = document.getElementById("giliCashBody");
    if (!el) return;
    const budget = 4500000;
    const spentList = state.giliCashSpent || [];
    const spent = spentList.reduce((acc, x) => acc + Number(x.idr || 0), 0);
    const rem = Math.max(0, budget - spent);
    const pct = Math.min(100, Math.round((spent / budget) * 100));
    el.innerHTML = `
      <div style="font-size:0.82rem;margin-bottom:6px;"><strong>Withdraw 29 Jan:</strong> Rp 3,000,000 + Rp 1.5M buffer (Rp 4.5M total)</div>
      <div class="mono" style="font-size:0.86rem;font-weight:700;color:${pct > 85 ? "var(--danger)" : "var(--ubud)"};">Spent: Rp ${spent.toLocaleString()} · Left: Rp ${rem.toLocaleString()}</div>
      <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${pct}%;background:${pct > 85 ? "var(--danger)" : "var(--gilit)"};"></div></div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="pill-btn" data-gcash="50000" style="padding:4px 8px;font-size:0.72rem;">+50k</button>
        <button type="button" class="pill-btn" data-gcash="100000" style="padding:4px 8px;font-size:0.72rem;">+100k</button>
        <button type="button" class="pill-btn" data-gcash="250000" style="padding:4px 8px;font-size:0.72rem;">+250k</button>
        ${spentList.length ? `<button type="button" class="pill-btn" id="undoGiliCashBtn" style="padding:4px 8px;font-size:0.72rem;">Undo</button>` : ""}
      </div>
    `;
    el.querySelectorAll("[data-gcash]").forEach(b => b.addEventListener("click", () => {
      state.giliCashSpent = state.giliCashSpent || [];
      state.giliCashSpent.push({ idr: Number(b.dataset.gcash), at: new Date().toISOString() });
      saveState();
      renderGiliCashTracker();
    }));
    document.getElementById("undoGiliCashBtn")?.addEventListener("click", () => {
      state.giliCashSpent?.pop();
      saveState();
      renderGiliCashTracker();
    });
  }

  function renderBudget() {
    renderGiliCashTracker();
    const items = getMergedBudgetItems();
    let paidAud = 0, dueAud = 0, estAud = 0;
    const catTotals = {};
    items.forEach(b => {
      catTotals[b.category] = (catTotals[b.category] || 0) + (b.aud || 0);
      if (b.status === "Paid" || b.status === "Confirmed" || b.status === "Booked ✓") paidAud += b.aud;
      else if (b.status === "To Pay" || b.status.includes("Scheduled")) dueAud += b.aud;
      else estAud += b.aud;
    });
    state.customExpenses.forEach(ex => {
      const a = Number(ex.aud || 0);
      estAud += a;
      catTotals[ex.cat || "Other"] = (catTotals[ex.cat || "Other"] || 0) + a;
    });
    const grandTotal = Math.max(1, paidAud + dueAud + estAud);
    const paidPct = Math.round((paidAud / grandTotal) * 100);
    const duePct = Math.round((dueAud / grandTotal) * 100);

    const catBarsHtml = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([cat, val]) => `
      <div class="cat-bar-row">
        <div style="display:flex;justify-content:space-between;font-size:0.72rem;"><span>${cat}</span><span class="mono">$${Math.round(val)}</span></div>
        <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${Math.round((val / grandTotal) * 100)}%;"></div></div>
      </div>
    `).join("");

    document.getElementById("budgetSummaryCard").innerHTML = `
      <h3 style="margin:0 0 10px;font-family:var(--font-display);">Budget Snapshot</h3>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px;">
        <svg width="70" height="70" viewBox="0 0 36 36" style="flex-shrink:0;">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--surface-alt)" stroke-width="4.2"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--ubud)" stroke-width="4.2" stroke-dasharray="${paidPct} ${100 - paidPct}" stroke-dashoffset="25"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--kuta)" stroke-width="4.2" stroke-dasharray="${duePct} ${100 - duePct}" stroke-dashoffset="${25 - paidPct}"/>
        </svg>
        <div style="font-size:0.8rem;display:flex;flex-direction:column;gap:2px;">
          <div><strong style="color:var(--ubud);">■ Paid:</strong> AUD $${paidAud.toLocaleString()}</div>
          <div><strong style="color:var(--kuta);">■ Due / Sched:</strong> AUD $${dueAud.toLocaleString()}</div>
          <div><strong style="color:var(--ink-muted);">■ Est. Remaining:</strong> AUD $${estAud.toLocaleString()}</div>
        </div>
      </div>
      ${catBarsHtml}
    `;

    const visibleItems = budgetCatFilter === "all" ? items : items.filter(b => b.category === budgetCatFilter);
    const cycleStatus = ["To Book", "To Pay", "Booked ✓", "Paid"];
    document.getElementById("budgetTableBody").innerHTML = visibleItems.map(b => {
      const cls = b.status === "Paid" || b.status === "Confirmed" || b.status === "Booked ✓" ? "badge-paid" : b.status === "To Pay" ? "badge-pending" : "badge-partial";
      return `
        <tr>
          <td><strong>${b.item}</strong></td>
          <td>${b.category}</td>
          <td><button type="button" class="badge ${cls}" data-b-status="${b.idx}" title="Tap to cycle status">${b.status} ↻</button></td>
          <td class="mono"><input type="number" class="search-input" style="min-width:74px;width:78px;padding:3px 7px;border-radius:7px;font-size:0.8rem;" value="${b.aud || ""}" placeholder="AUD" data-b-aud="${b.idx}" /></td>
          <td class="mono">${b.idr ? `Rp ${b.idr.toLocaleString()}` : "—"}</td>
          <td style="font-size:0.8rem;color:var(--ink-muted);">${b.note}</td>
        </tr>
      `;
    }).join("");

    document.querySelectorAll("[data-b-status]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.bStatus);
        const cur = (state.budgetOverrides?.[idx]?.status) || D.budgetPresets[idx].status;
        const next = cycleStatus[(cycleStatus.indexOf(cur) + 1) % cycleStatus.length];
        state.budgetOverrides = state.budgetOverrides || {};
        state.budgetOverrides[idx] = { ...(state.budgetOverrides[idx] || {}), status: next };
        saveState();
        renderBudget();
      });
    });
    document.querySelectorAll("[data-b-aud]").forEach(inp => {
      inp.addEventListener("change", () => {
        const idx = Number(inp.dataset.bAud);
        const aud = Number(inp.value) || 0;
        state.budgetOverrides = state.budgetOverrides || {};
        state.budgetOverrides[idx] = { ...(state.budgetOverrides[idx] || {}), aud };
        saveState();
        renderBudget();
      });
    });

    const list = document.getElementById("customExpensesList");
    list.innerHTML = state.customExpenses.map((ex, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--surface-alt);border-radius:8px;font-size:0.85rem;gap:8px;flex-wrap:wrap;">
        <span><strong>${ex.title}</strong> <span class="badge badge-neutral">${ex.cat || "Other"} · ${ex.pay || "Card"}</span> · ${ex.aud ? `AUD $${ex.aud}` : ""} ${ex.idr ? `IDR ${Number(ex.idr).toLocaleString()}` : ""}</span>
        <button type="button" class="btn-outline" data-del-exp="${i}" style="padding:4px 10px;">Remove</button>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-exp]").forEach(btn => {
      btn.addEventListener("click", () => { state.customExpenses.splice(Number(btn.dataset.delExp), 1); saveState(); renderBudget(); });
    });
  }
  renderBudget();

  document.getElementById("exportBudgetCsvBtn")?.addEventListener("click", () => {
    const items = getMergedBudgetItems();
    const lines = ["Item,Category,Status,AUD,IDR,Notes"];
    items.forEach(b => lines.push(`"${b.item.replace(/"/g, '""')}","${b.category}","${b.status}",${b.aud || 0},${b.idr || 0},"${(b.note || "").replace(/"/g, '""')}"`));
    state.customExpenses.forEach(ex => lines.push(`"${ex.title.replace(/"/g, '""')}","${ex.cat || "Custom"}","Custom (${ex.pay || "Card"})",${ex.aud || 0},${ex.idr || 0},""`));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "indonesia-2027-budget.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Budget CSV exported");
  });

  document.getElementById("customExpenseForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("expTitle").value.trim();
    const cat = document.getElementById("expCat")?.value || "Other";
    const pay = document.getElementById("expPay")?.value || "Card";
    const aud = document.getElementById("expAud").value;
    const idr = document.getElementById("expIdr").value;
    if (!title) return;
    state.customExpenses.push({ title, cat, pay, aud, idr });
    saveState();
    e.target.reset();
    renderBudget();
    showToast(`Added ${title} to budget`);
  });

  // --- Prep & Packing ---
  function renderContactsDirectory() {
    const el = document.getElementById("contactsDirectoryCard");
    if (!el) return;
    const ins = D.insurance;
    const anz = D.banks?.[0];
    const boatOps = ["BlueWater Express", "Ekajaya Fast Ferry", "SEMYAone", "Gili Gili Fast Boat", "D'Camel Fast Ferry", "Wijaya Tramena"]
      .map(name => D.boats.leg1.sailings.find(s => s.operator === name && s.whatsapp))
      .filter(Boolean);
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="margin:0;font-family:var(--font-display);">Tap-to-Chat WhatsApp &amp; 24/7 Support Directory</h3>
          <p style="margin:3px 0 0;font-size:0.84rem;color:var(--ink-muted);">Verified iPhone/iPad links: tap <strong>💬 WhatsApp</strong> to open a pre-filled chat, or <strong>📞 Call</strong> for Australian providers without WhatsApp.</p>
        </div>
      </div>
      <div class="grid-3">
        <div class="contact-dir-card">
          <div>
            <span class="badge badge-ubud">STAYS (4 BASES)</span>
            <h4 style="margin:6px 0 8px;font-family:var(--font-display);">Accommodations</h4>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${D.stays.map(s => `
                <div style="font-size:0.82rem;padding-bottom:6px;border-bottom:1px solid var(--border);">
                  <strong>${s.name}</strong><br/>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                    ${s.whatsapp ? `<a href="${waLink(s.whatsapp, `Hi ${s.name}, I'm Michael Stewart arriving ${s.dates}.`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 9px;font-size:0.74rem;">💬 WhatsApp ↗</a>` : ""}
                    ${!s.whatsapp && s.phone ? `<a href="${telLink(s.phone)}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 ${s.phone}</a>` : ""}
                    <a href="${s.propertyUrl}" target="_blank" rel="noopener" class="btn-outline" style="padding:4px 9px;font-size:0.74rem;">Booking ↗</a>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="contact-dir-card">
          <div>
            <span class="badge badge-kuta">INSURANCE · BANK · AIRLINES</span>
            <h4 style="margin:6px 0 8px;font-family:var(--font-display);">Medibank, ANZ &amp; Flights</h4>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:0.82rem;">
              <div style="padding-bottom:6px;border-bottom:1px solid var(--border);">
                <strong>Medibank Travel Insurance (#${ins.policyNumber})</strong>
                <div style="font-size:0.75rem;color:var(--ink-muted);">No WhatsApp for Travel Insurance — 24/7 phone:</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  <a href="${telLink(ins.emergencyOverseas)}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 Overseas ${ins.emergencyOverseas}</a>
                  <a href="${telLink(ins.supportPhone)}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 AU ${ins.supportPhone}</a>
                </div>
              </div>
              ${anz ? `<div style="padding-bottom:6px;border-bottom:1px solid var(--border);">
                <strong>${anz.name}</strong>
                <div style="font-size:0.75rem;color:var(--ink-muted);">No WhatsApp — use ANZ App 'Message Us' or 24/7 Lost Card:</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  <a href="${telLink(anz.lostCardOverseas)}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 Overseas ${anz.lostCardOverseas}</a>
                  <a href="${telLink(anz.lostCardAu)}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 AU ${anz.lostCardAu}</a>
                </div>
              </div>` : ""}
              <div style="padding-bottom:6px;border-bottom:1px solid var(--border);">
                <strong>TransNusa (8B5257 · LOP→DPS)</strong>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  <a href="${waLink("+62 21 6310888", "Hi TransNusa, enquiry for flight 8B5257 LOP-DPS on 12 Feb 2027.")}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 9px;font-size:0.74rem;">💬 WhatsApp ↗</a>
                  <a href="${telLink("+62 21 6310888")}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 +62 21 6310888</a>
                </div>
              </div>
              <div>
                <strong>Jetstar (JQ90 / JQ91)</strong> <span style="font-size:0.75rem;color:var(--ink-muted);">(No WhatsApp)</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  <a href="${telLink("+61 3 9645 5999")}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 +61 3 9645 5999</a>
                  <a href="${telLink("131 538")}" class="btn-tel" style="padding:4px 9px;font-size:0.74rem;">📞 AU 131 538</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="contact-dir-card">
          <div>
            <span class="badge badge-gilit">BOATS · DRIVERS · TOURS</span>
            <h4 style="margin:6px 0 8px;font-family:var(--font-display);">WhatsApp Operators</h4>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:0.81rem;">
              <div style="display:flex;flex-wrap:wrap;gap:5px;">
                ${boatOps.map(b => `<a href="${waLink(b.whatsapp, `Hi ${b.operator}, checking 30 Jan 2027 Padang Bai to Gili T sailing.`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 8px;font-size:0.72rem;">💬 ${b.operator.split(" ")[0]} ↗</a>`).join("")}
              </div>
              <div style="padding-top:6px;border-top:1px solid var(--border);">
                <strong>Lombok Drivers:</strong>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  <a href="${waLink("+62 822-3705-8626", "Hi GumilangTour, private driver quote for Kuta Lombok 10-11 Feb 2027.")}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 8px;font-size:0.72rem;">💬 GumilangTour ↗</a>
                  <a href="${telLink("+62 895-1762-8438")}" class="btn-tel" style="padding:4px 8px;font-size:0.72rem;">📞 Feel Lombok</a>
                </div>
              </div>
              <div style="padding-top:6px;border-top:1px solid var(--border);">
                <strong>Tours &amp; Cooking Classes:</strong>
                <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">
                  ${(D.tourContacts || []).map(t => `<a href="${waLink(t.whatsapp, `Hi ${t.name}, booking enquiry for Jan/Feb 2027 (Michael Stewart).`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 8px;font-size:0.72rem;">💬 ${t.name.split("(")[0].trim()} ↗</a>`).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("copyPolicyBtn")?.addEventListener("click", () => copyText("726000387575", "Medibank Policy #"));

  function renderPrepTimelineAndIntel() {
    const tl = document.getElementById("prepTimelineCard");
    if (tl) {
      const milestones = [
        { when: "T-6 Weeks (Mid Dec)", title: "GP / Travel Clinic & Meds", note: "Hep A, Typhoid, Rabies/JE, Malaria advice + BPOM original-box prescriptions." },
        { when: "T-3 Weeks (Early Jan)", title: "Lock Boats, Drivers & eSIM", note: "Book 30 Jan Padang Bai boat, Kuta driver (10–11 Feb), Telkomsel eSIM & confirm Oasis balance." },
        { when: "T-16 Days (9–11 Jan)", title: "Pundi Kaya Ubud Payment & Cancel Cutoff", note: "Pay Pundi Kaya Ubud (AUD 516) on 9 Jan; free cancellation closes 11 Jan 2027." },
        { when: "T-3 Days (22–25 Jan)", title: "All Indonesia QR + Late Arrival Check", note: "Submit free All Indonesia card (Kab. Gianyar + e-VOA #), save QR offline; confirm 23:30–00:00 arrival with Pundi Kaya." },
        { when: "T-Day (25 Jan · 19:15)", title: "Depart CNS (JQ90) → DPS 21:55", note: "Offline Google Maps + Drive PDFs + Grab Lounge/Driver card ready." }
      ];
      tl.innerHTML = `
        <h3 style="margin:0 0 12px;font-family:var(--font-display);">Pre-Trip Countdown Milestones (T-6 Weeks → T-Day)</h3>
        <div class="grid-4">
          ${milestones.map(m => `<div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:12px;padding:12px;">
            <div class="mono" style="font-size:0.74rem;font-weight:700;color:var(--gilit);">${m.when}</div>
            <div style="font-weight:700;font-size:0.9rem;margin:4px 0;">${m.title}</div>
            <div style="font-size:0.78rem;color:var(--ink-muted);">${m.note}</div>
          </div>`).join("")}
        </div>
      `;
    }
    const fi = document.getElementById("fieldIntelCard");
    if (fi && EX.fieldIntel) {
      fi.innerHTML = `
        <h3 style="margin:0 0 4px;font-family:var(--font-display);">2027 Field Intelligence · Bali, Gilis &amp; Lombok</h3>
        <p style="margin:0 0 14px;font-size:0.84rem;color:var(--ink-muted);">Verified on-the-ground rules: DPS Autogates, GrabCar Lounge, Telkomsel eSIM, Padang Bai swell, Gili water &amp; Lombok etiquette.</p>
        <div class="grid-2">
          ${EX.fieldIntel.map(item => `
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:12px;padding:13px 15px;">
              <span class="badge ${item.badge}" style="margin-bottom:6px;">${item.cat}</span>
              <h4 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.02rem;">${item.title}</h4>
              <ul style="margin:0;padding-left:18px;font-size:0.8rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:4px;">
                ${item.points.map(pt => `<li>${pt}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  function renderPrep() {
    renderPrepTimelineAndIntel();
    renderContactsDirectory();
    const orgDoneCount = D.organiseChecklist.filter(o => state.orgDone[o.id]).length;
    document.getElementById("orgProgressBadge").textContent = `${orgDoneCount} / ${D.organiseChecklist.length} done`;
    document.getElementById("organiseList").innerHTML = D.organiseChecklist.map(o => {
      const checked = Boolean(state.orgDone[o.id]);
      return `
        <label class="check-item ${checked ? "done" : ""}">
          <input type="checkbox" data-org-id="${o.id}" ${checked ? "checked" : ""} />
          <div>
            <div class="check-title" style="font-weight:700;font-size:0.88rem;">${o.title} <span class="badge badge-neutral">${o.priority}</span></div>
            <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:2px;">${o.detail}</div>
          </div>
        </label>
      `;
    }).join("");

    document.querySelectorAll("[data-org-id]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.orgDone[cb.dataset.orgId] = cb.checked;
        saveState();
        renderPrep();
        renderReadiness();
      });
    });

    const allPack = [...D.packingList, ...(state.customPacking || [])];
    const packDoneCount = allPack.filter(p => state.packDone[p.id]).length;
    document.getElementById("packProgressBadge").textContent = `${packDoneCount} / ${allPack.length} packed`;
    const activePackCat = window._activePackCat || "all";
    const visiblePack = allPack.filter(p => {
      if (activePackCat === "remaining") return !state.packDone[p.id];
      if (activePackCat !== "all") return p.cat === activePackCat;
      return true;
    });
    document.getElementById("packingList").innerHTML = visiblePack.map(p => {
      const checked = Boolean(state.packDone[p.id]);
      return `
        <label class="check-item ${checked ? "done" : ""}">
          <input type="checkbox" data-pack-id="${p.id}" ${checked ? "checked" : ""} />
          <div>
            <div class="check-title" style="font-size:0.86rem;font-weight:600;">${p.text}</div>
            <div style="font-size:0.74rem;color:var(--ink-muted);">${p.cat}</div>
          </div>
        </label>
      `;
    }).join("") || `<div style="font-size:0.86rem;color:var(--ink-muted);">All items in this category are packed ✓</div>`;

    document.querySelectorAll("[data-pack-id]").forEach(cb => {
      cb.addEventListener("change", () => { state.packDone[cb.dataset.packId] = cb.checked; saveState(); renderPrep(); });
    });
  }
  document.querySelectorAll("#packCatFilters .pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      window._activePackCat = btn.dataset.pkCat;
      document.querySelectorAll("#packCatFilters .pill-btn").forEach(x => x.classList.toggle("active", x === btn));
      renderPrep();
    });
  });
  renderPrep();

  document.getElementById("customPackForm").addEventListener("submit", e => {
    e.preventDefault();
    const text = document.getElementById("customPackInput").value.trim();
    if (!text) return;
    state.customPacking = state.customPacking || [];
    state.customPacking.push({ id: `pk-custom-${Date.now()}`, cat: "Custom Item", text });
    saveState();
    e.target.reset();
    renderPrep();
  });

  // --- Bahasa Studio ---
  let phraseCat = "all";
  let phraseQuery = "";
  let speechRate = 0.95;
  let langMode = "list";
  let quizIdx = 0;
  let quizFlipped = false;
  let quizScore = 0;

  document.querySelectorAll("[data-lang-mode]").forEach(b => {
    b.addEventListener("click", () => {
      langMode = b.dataset.langMode;
      document.querySelectorAll("[data-lang-mode]").forEach(x => x.classList.toggle("active", x === b));
      document.getElementById("langListArea").style.display = langMode === "list" ? "block" : "none";
      document.getElementById("langQuizArea").style.display = langMode === "quiz" ? "block" : "none";
      if (langMode === "quiz") renderQuiz();
    });
  });

  document.querySelectorAll("[data-speed]").forEach(b => {
    b.addEventListener("click", () => {
      speechRate = Number(b.dataset.speed);
      document.querySelectorAll("[data-speed]").forEach(x => x.classList.toggle("active", x === b));
    });
  });

  document.querySelectorAll("#phraseCatFilters .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      phraseCat = b.dataset.pcat;
      document.querySelectorAll("#phraseCatFilters .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderPhrases();
    });
  });

  document.getElementById("phraseSearchInput").addEventListener("input", e => {
    phraseQuery = e.target.value.toLowerCase();
    renderPhrases();
  });

  function speakIndonesian(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "id-ID";
    utt.rate = speechRate;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang.toLowerCase().startsWith("id"));
    if (idVoice) utt.voice = idVoice;
    window.speechSynthesis.speak(utt);
  }

  function renderNumbersCheat() {
    const box = document.getElementById("numbersCheatBox");
    if (!box || !EX.numbersCheatSheet) return;
    box.innerHTML = `
      <strong style="font-family:var(--font-display);font-size:1.02rem;display:block;margin-bottom:8px;">Essential Numbers &amp; Rupiah Bargaining Cheat-Sheet (Tap to Hear)</strong>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${EX.numbersCheatSheet.map(n => `
          <button type="button" class="pill-btn" data-num-say="${n.id}" style="font-size:0.78rem;">
            <strong>${n.en}</strong> · ${n.id} <span class="mono" style="font-size:0.7rem;opacity:0.8;">(${n.say})</span> 🔊
          </button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll("[data-num-say]").forEach(b => b.addEventListener("click", () => speakIndonesian(b.dataset.numSay)));
  }
  renderNumbersCheat();

  function renderPhrases() {
    state.favPhrases = state.favPhrases || [];
    const items = D.phrases.filter(p => {
      if (phraseCat === "favs") { if (!state.favPhrases.includes(p.id)) return false; }
      else if (phraseCat !== "all" && p.cat !== phraseCat) return false;
      if (phraseQuery && !`${p.id} ${p.en} ${p.say}`.toLowerCase().includes(phraseQuery)) return false;
      return true;
    });
    document.getElementById("phrasesGrid").innerHTML = items.map((p, idx) => {
      const isFav = state.favPhrases.includes(p.id);
      const catSlug = p.cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return `
      <div class="phrase-card pcat-${catSlug}">
        <div>
          <span class="badge badge-neutral" style="margin-bottom:4px;">${p.cat}</span>
          <div style="font-weight:700;font-size:1.05rem;">${p.id}</div>
          <div style="font-size:0.86rem;color:var(--ink-text);">${p.en}</div>
          <div class="mono" style="font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">Say: ${p.say}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button type="button" class="shortlist-btn" data-big-phrase="${idx}" title="Show full-screen card">⛶</button>
          <button type="button" class="shortlist-btn ${isFav ? "saved" : ""}" data-fav-phrase="${p.id.replace(/"/g, "&quot;")}" title="Pin favourite phrase">${isFav ? "★" : "☆"}</button>
          <button type="button" class="speak-btn" data-speak="${p.id.replace(/"/g, "&quot;")}" title="Listen in Indonesian">🔊</button>
        </div>
      </div>
    `;
    }).join("") || `<div class="card">No phrases in this filter yet — tap ☆ on any phrase to star it.</div>`;

    document.querySelectorAll("[data-big-phrase]").forEach(btn => {
      btn.addEventListener("click", () => openBigPhrase(items[Number(btn.dataset.bigPhrase)]));
    });
    document.querySelectorAll("[data-speak]").forEach(btn => {
      btn.addEventListener("click", () => speakIndonesian(btn.dataset.speak));
    });
    document.querySelectorAll("[data-fav-phrase]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.favPhrase;
        if (state.favPhrases.includes(id)) state.favPhrases = state.favPhrases.filter(x => x !== id);
        else state.favPhrases.push(id);
        saveState();
        renderPhrases();
      });
    });
  }
  renderPhrases();

  function renderQuiz() {
    const p = D.phrases[quizIdx % D.phrases.length];
    const best = Math.max(state.quizBest || 0, quizScore);
    if (best !== state.quizBest) { state.quizBest = best; saveState(); }
    document.getElementById("langQuizArea").innerHTML = `
      <div class="card" style="max-width:620px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-neutral">Card ${(quizIdx % D.phrases.length) + 1} / ${D.phrases.length}</span>
          <div style="display:flex;gap:6px;">
            <span class="badge badge-paid">Session: ${quizScore}</span>
            <span class="badge badge-partial">Best: ${best}</span>
          </div>
        </div>
        <div class="flashcard-box" id="flashcardBox">
          <span class="badge badge-gilit">${p.cat}</span>
          <div style="font-family:var(--font-display);font-size:1.7rem;">${quizFlipped ? p.id : p.en}</div>
          ${quizFlipped ? `<div class="mono" style="color:#5eead4;font-size:0.9rem;">Say: ${p.say}</div>` : `<div style="font-size:0.85rem;color:#9eb5bc;">Tap card to reveal Indonesian</div>`}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button type="button" class="btn-outline" id="quizSpeakBtn">🔊 Hear Audio</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-outline" id="quizNextBtn">Practice Again →</button>
            <button type="button" class="btn-primary" id="quizGotItBtn">Got It ✓</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("flashcardBox").addEventListener("click", () => { quizFlipped = !quizFlipped; renderQuiz(); });
    document.getElementById("quizSpeakBtn").addEventListener("click", () => speakIndonesian(p.id));
    document.getElementById("quizNextBtn").addEventListener("click", () => { quizIdx++; quizFlipped = false; renderQuiz(); });
    document.getElementById("quizGotItBtn").addEventListener("click", () => { quizScore++; if (quizScore > (state.quizBest || 0)) { state.quizBest = quizScore; saveState(); } quizIdx++; quizFlipped = false; renderQuiz(); });
  }

  // --- Command Palette ---
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdInput");
  function openCmd() {
    cmdModal.classList.add("open");
    cmdInput.value = "";
    renderCmdResults("");
    setTimeout(() => cmdInput.focus(), 40);
  }
  function renderCmdResults(q) {
    const query = q.trim().toLowerCase();
    const results = [];
    D.days.forEach(d => {
      if (!query || `${d.label} ${d.title} ${d.summary}`.toLowerCase().includes(query)) {
        results.push({ type: "Day", title: `${d.label} — ${d.title}`, sub: d.base.toUpperCase(), action: () => { cmdModal.classList.remove("open"); openDayDrawer(d.idx); } });
      }
    });
    D.food.forEach(f => {
      if (!query || `${f.name} ${f.area} ${f.tryDish}`.toLowerCase().includes(query)) {
        results.push({ type: "Food", title: f.name, sub: `${f.dest.toUpperCase()} · ${f.budget}`, action: () => { cmdModal.classList.remove("open"); switchView("food"); document.getElementById("foodSearchInput").value = f.name; foodQuery = f.name.toLowerCase(); renderFood(); } });
      }
    });
    D.stays.forEach(s => {
      if (!query || `${s.name} ${s.location}`.toLowerCase().includes(query)) {
        results.push({ type: "Stay", title: s.name, sub: s.dates, action: () => { cmdModal.classList.remove("open"); activePlayDest = s.id; switchView("play"); renderPlayPage(); } });
      }
    });
    D.phrases.forEach(p => {
      if (query && `${p.id} ${p.en}`.toLowerCase().includes(query)) {
        results.push({ type: "Bahasa", title: `${p.id} — ${p.en}`, sub: p.say, action: () => { cmdModal.classList.remove("open"); switchView("language"); speakIndonesian(p.id); } });
      }
    });

    document.getElementById("cmdResults").innerHTML = results.slice(0, 14).map((r, i) => `
      <button type="button" class="cmd-item" data-cmd-idx="${i}">
        <div><strong>${r.title}</strong><div style="font-size:0.78rem;color:var(--ink-muted);">${r.sub}</div></div>
        <span class="badge badge-neutral">${r.type}</span>
      </button>
    `).join("") || `<div style="padding:12px;color:var(--ink-muted);">No matching items found.</div>`;

    document.querySelectorAll("[data-cmd-idx]").forEach(btn => {
      btn.addEventListener("click", () => results[Number(btn.dataset.cmdIdx)].action());
    });
  }

  document.getElementById("openCmdBtn").addEventListener("click", openCmd);
  document.getElementById("closeCmdBtn").addEventListener("click", () => cmdModal.classList.remove("open"));
  cmdModal.addEventListener("click", e => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });
  cmdInput.addEventListener("input", e => renderCmdResults(e.target.value));
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
    if (e.key === "Escape") {
      cmdModal.classList.remove("open"); sosModal.classList.remove("open"); photoModal.classList.remove("open");
      closeVideo(); driverModal?.classList.remove("open"); bigPhraseModal?.classList.remove("open");
      moreSheet?.classList.remove("open"); drawer.classList.remove("open");
    }
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && itinMode === "studio" && document.getElementById("view-itinerary")?.classList.contains("active")) {
      if (e.key === "ArrowLeft" && activeStudioDay > 0) { activeStudioDay--; renderItinerary(); }
      if (e.key === "ArrowRight" && activeStudioDay < D.days.length - 1) { activeStudioDay++; renderItinerary(); }
    }
  });

  // --- Emergency SOS, Photo, Video & Print ---
  const sosModal = document.getElementById("sosModal");
  document.getElementById("sosGrid").innerHTML = D.emergency.map(e => `
    <div style="padding:12px;background:var(--surface-alt);border-radius:10px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
      <div>
        <div style="font-weight:700;font-size:0.9rem;">${e.label}</div>
        <div class="mono" style="font-size:1rem;font-weight:700;color:var(--danger);margin:3px 0;"><a href="${telLink(e.number)}" style="color:inherit;">${e.number}</a></div>
        <div style="font-size:0.78rem;color:var(--ink-muted);">${e.note}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
        <a href="${telLink(e.number)}" class="btn-tel" style="padding:4px 10px;font-size:0.74rem;">📞 Call</a>
        ${e.whatsapp ? `<a href="${waLink(e.whatsapp, `Urgent assistance needed — Michael Stewart (${e.label}).`)}" target="_blank" rel="noopener" class="btn-wa" style="padding:4px 10px;font-size:0.74rem;">💬 WhatsApp ↗</a>` : ""}
      </div>
    </div>
  `).join("");
  document.getElementById("openSosBtn").addEventListener("click", () => sosModal.classList.add("open"));
  document.getElementById("closeSosBtn").addEventListener("click", () => sosModal.classList.remove("open"));
  sosModal.addEventListener("click", e => { if (e.target === sosModal) sosModal.classList.remove("open"); });

  const photoModal = document.getElementById("photoModal");
  document.getElementById("closePhotoBtn").addEventListener("click", () => photoModal.classList.remove("open"));
  photoModal.addEventListener("click", e => { if (e.target === photoModal) photoModal.classList.remove("open"); });

  const videoModal = document.getElementById("videoModal");
  const closeVideo = () => { videoModal.classList.remove("open"); document.getElementById("videoFrameWrap").innerHTML = ""; };
  document.getElementById("closeVideoBtn").addEventListener("click", closeVideo);
  videoModal.addEventListener("click", e => { if (e.target === videoModal) closeVideo(); });

  document.getElementById("printSheetBtn").addEventListener("click", () => window.print());

  document.getElementById("exportBackupBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), trip: D.meta.title, ...state }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "indonesia-2027-personal-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importBackupBtn")?.addEventListener("click", () => {
    document.getElementById("importBackupInput")?.click();
  });

  document.getElementById("importBackupInput")?.addEventListener("change", e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...defaultState, ...parsed };
        saveState();
        document.documentElement.classList.toggle("text-large", Boolean(state.textLarge));
        document.documentElement.classList.toggle("theme-dark", Boolean(state.darkMode));
        renderReadiness();
        renderSimTripBar();
        renderNextUpBanner();
        renderJourneyRibbon();
        renderItinerary();
        renderStays();
        renderFood();
        renderBudget();
        renderPrep();
        renderPhrases();
        showToast("Backup restored cleanly!");
      } catch {
        showToast("Could not read that backup JSON file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  function initHoverPeek() {
    const card = document.getElementById("hoverPeekCard");
    if (!card || window.matchMedia("(hover: none)").matches) return;
    let activeTarget = null;
    let hideTimer = null;

    function positionCard(target) {
      const rect = target.getBoundingClientRect();
      const cw = Math.min(350, window.innerWidth - 24);
      const ch = card.offsetHeight || 190;
      let left = rect.right + 12;
      if (left + cw > window.innerWidth - 12) left = rect.left - cw - 12;
      if (left < 12) left = Math.max(12, Math.min(rect.left, window.innerWidth - cw - 12));
      let top = rect.top;
      if (top + ch > window.innerHeight - 12) top = Math.max(12, window.innerHeight - ch - 12);
      if (top < 12) top = 12;
      card.style.left = `${Math.round(left)}px`;
      card.style.top = `${Math.round(top)}px`;
    }

    function showPeek(target) {
      clearTimeout(hideTimer);
      activeTarget = target;
      const d = target.dataset;
      const m1 = d.peekM1l ? `<div class="peek-meta-pill"><strong>${escAttr(d.peekM1l)}</strong><span>${escAttr(d.peekM1v)}</span></div>` : "";
      const m2 = d.peekM2l ? `<div class="peek-meta-pill"><strong>${escAttr(d.peekM2l)}</strong><span>${escAttr(d.peekM2v)}</span></div>` : "";
      card.innerHTML = `
        <span class="badge" style="background:rgba(45,212,191,0.18);color:#5eead4;border:1px solid rgba(45,212,191,0.3);margin-bottom:6px;">${escAttr(d.peekBadge || "Preview")}</span>
        <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:600;line-height:1.25;margin-bottom:4px;color:#fff;">${escAttr(d.peekTitle)}</div>
        <div style="font-size:0.8rem;color:#cfe2e6;line-height:1.45;">${escAttr(d.peekSummary)}</div>
        ${(m1 || m2) ? `<div class="peek-meta-grid">${m1}${m2}</div>` : ""}
        <div class="peek-cta-foot"><span>${escAttr(d.peekCta || "Click to open →")}</span><span>✦ Quick Peek</span></div>
      `;
      card.setAttribute("aria-hidden", "false");
      card.classList.add("visible");
      positionCard(target);
    }

    function hidePeek() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        activeTarget = null;
        card.classList.remove("visible");
        card.setAttribute("aria-hidden", "true");
      }, 60);
    }

    document.addEventListener("mouseover", e => {
      const target = e.target.closest?.("[data-peek-title]");
      if (target && target !== activeTarget) showPeek(target);
    });
    document.addEventListener("mouseout", e => {
      if (!activeTarget) return;
      const related = e.relatedTarget?.closest?.("[data-peek-title]");
      if (!related) hidePeek();
    });
    document.addEventListener("focusin", e => {
      const target = e.target.closest?.("[data-peek-title]");
      if (target) showPeek(target);
    });
    document.addEventListener("focusout", () => hidePeek());
    window.addEventListener("scroll", () => { if (activeTarget) hidePeek(); }, { passive: true });
  }
  initHoverPeek();

  window.INDO_APP_NAV = {
    openDay: (idx) => {
      activeStudioDay = idx;
      itinMode = "studio";
      document.querySelectorAll("[data-itin-mode]").forEach(x => x.classList.toggle("active", x.dataset.itinMode === "studio"));
      switchView("itinerary");
      renderItinerary();
    },
    openPlay: (dest) => {
      activePlayDest = dest;
      switchView("play");
      renderPlayPage();
    },
    openNightlife: (focus = "ubud") => {
      spotlightBase = focus === "gilit" || focus === "giliair" ? "gili" : focus;
      spotlightDayIdx = null;
      switchView("overview");
      renderTonightSpotlight();
      setTimeout(() => document.getElementById("tonightSpotlight")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    },
    openView: (v) => switchView(v)
  };
})();
