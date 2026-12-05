(() => {
  const D = window.TRIP_DATA;
  const EX = window.TRIP_EXTRAS || { nodeCoords: {}, loopCoords: {}, rainBackups: {}, videos: [] };
  const STORAGE_KEY = "indo2027_gemini_state_v3";

  const defaultState = {
    dayNotes: {},
    shortlist: [],
    playSaved: [],
    orgDone: {},
    packDone: {},
    customPacking: [],
    customExpenses: []
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("indo2027_gemini_state_v2") || localStorage.getItem("indo2027_gemini_state_v1");
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function gmapEmbedUrl(query, zoom = 14, satellite = false) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=${satellite ? "k" : "m"}&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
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
      </div>
      <div class="topbar-actions">
        <button type="button" class="btn-cmd" id="openCmdBtn">Search Atlas <span class="kbd-chip">⌘K</span></button>
        <button type="button" class="btn-ghost-light" id="printSheetBtn">Print Sheet</button>
        <button type="button" class="btn-ghost-light" id="exportBackupBtn">Backup ↓</button>
        <button type="button" class="btn-sos" id="openSosBtn">Emergency SOS</button>
      </div>
    </div>
    <nav class="nav-strip" aria-label="Primary sections">
      <div class="nav-tabs" id="navTabs">
        <button type="button" class="nav-tab active" data-view="overview">01 Atlas &amp; Google Maps</button>
        <button type="button" class="nav-tab" data-view="play">02 Interactive Play Pages</button>
        <button type="button" class="nav-tab" data-view="itinerary">03 19-Day Itinerary</button>
        <button type="button" class="nav-tab" data-view="stays">04 Stays, Flights &amp; Boats</button>
        <button type="button" class="nav-tab" data-view="explore">05 Kuta Loops &amp; Cinema</button>
        <button type="button" class="nav-tab" data-view="food">06 Food &amp; Street Eats</button>
        <button type="button" class="nav-tab" data-view="budget">07 Budget &amp; Live FX</button>
        <button type="button" class="nav-tab" data-view="prep">08 Prep &amp; Packing</button>
        <button type="button" class="nav-tab" data-view="language">09 Bahasa Studio</button>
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
      <div class="sec-head">
        <div>
          <h2>19-Day Interactive Itinerary</h2>
          <p>25 January – 12 February 2027 (plus 13 Feb Cairns arrival). Toggle wet-season backups or click any day for audio briefing &amp; notes.</p>
        </div>
        <div class="pill-group">
          <button type="button" class="pill-btn" id="rainModeBtn">☂ Show Rain Backups</button>
          <button type="button" class="pill-btn active" data-itin-mode="timeline">Timeline View</button>
          <button type="button" class="pill-btn" data-itin-mode="calendar">Calendar Grid</button>
        </div>
      </div>
      <div class="controls-bar">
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
          <p style="margin:4px 0 0;color:#dce9ed;font-size:0.92rem;">All four confirmed stays, 12 Feb LOP → DPS → Cairns delay simulator, and 14 boat sailings compared.</p>
        </div>
      </div>
      <h3 style="font-family:var(--font-display);margin:8px 0 14px;">Confirmed Accommodation (4 Bases · 18 Nights)</h3>
      <div class="grid-2" id="staysGrid"></div>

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
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;background:var(--surface-alt);padding:12px 16px;border-radius:12px;">
          <label for="simDelayRange" style="font-weight:700;font-size:0.85rem;">8B5257 Delay: <span id="simDelayVal" class="mono">0 min</span></label>
          <input type="range" id="simDelayRange" min="0" max="180" step="15" value="0" style="flex:1;min-width:180px;accent-color:var(--gilit);" />
          <span id="simResultText" class="mono" style="font-size:0.84rem;font-weight:600;">Est. DPS land 17:35 · Bags/Walk ~18:20</span>
        </div>
        <div class="grid-3" id="airportTimelineGrid"></div>
      </div>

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
      <div class="sec-head">
        <div>
          <h2>Kuta Coast Loops &amp; 4K Video Cinema</h2>
          <p>Interactive Lombok driving loop map, Gili Meno day trip, Top-10 pins, and curated 4K destination videos.</p>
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
      <div class="sec-head">
        <div>
          <h2>Local Food, Coffee &amp; Street Eats</h2>
          <p>All 46 curated spots across every base, with real venue photos, budget-tier filters, and your personal shortlist.</p>
        </div>
        <button type="button" class="btn-outline" id="copyShortlistBtn">Copy Shortlist (<span id="shortlistCount">0</span>)</button>
      </div>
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
            <option value="Bakery">Bakery</option>
            <option value="Street">Night Market / Street</option>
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
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:10px 0 0;" id="fxRateNote">Rate: 1 AUD ≈ <span id="rateDisplay">10,350</span> IDR (fetching live...)</p>
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Island Cash Plan (29 Jan)</h3>
          <p style="margin:0 0 8px;font-size:0.86rem;"><strong>Withdraw 29 Jan:</strong> IDR 3,000,000 starting cash before Padang Bai → Gili T on 30 Jan.</p>
          <p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">10-night Gili T + Gili Air allowance: IDR 4M–5M. Separate from Oasis Dune Villas IDR 2,175,000 balance.</p>
        </div>
      </div>
      <div class="table-wrap" style="margin-bottom:20px;">
        <table>
          <thead><tr><th>Item</th><th>Category</th><th>Status</th><th>AUD Est.</th><th>IDR Est.</th><th>Notes</th></tr></thead>
          <tbody id="budgetTableBody"></tbody>
        </table>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px;font-family:var(--font-display);">Add Personal Expense / Quote</h3>
        <form id="customExpenseForm" style="display:flex;gap:10px;flex-wrap:wrap;">
          <input type="text" id="expTitle" class="search-input" placeholder="e.g., BlueWater boat ticket" required style="flex:2;border-radius:10px;" />
          <input type="number" id="expAud" class="search-input" placeholder="AUD $" step="0.01" style="flex:1;min-width:110px;border-radius:10px;" />
          <input type="number" id="expIdr" class="search-input" placeholder="IDR Rp" style="flex:1;min-width:130px;border-radius:10px;" />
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
          <p style="font-size:0.86rem;margin:0 0 8px;"><span class="badge badge-pending">Insurance: Not yet purchased</span> Cover through <strong>13 Feb 2027 Cairns arrival</strong>.</p>
          <ul style="margin:0;padding-left:18px;font-size:0.85rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:5px;">
            <li>Confirm medical care &amp; sea/air evacuation from Gili Islands.</li>
            <li>Confirm boat weather cancellation &amp; missed separate-ticket connections.</li>
            <li>Confirm snorkelling, diving &amp; any adventure activities.</li>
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
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:10px;">
          <h3 style="margin:0;font-family:var(--font-display);">Interactive Packing Checklist</h3>
          <span class="badge badge-neutral" id="packProgressBadge">0 / 13 packed</span>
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
            <button type="button" class="pill-btn" data-pcat="Greetings">Greetings</button>
            <button type="button" class="pill-btn" data-pcat="Money">Money &amp; Bargaining</button>
            <button type="button" class="pill-btn" data-pcat="Food">Food &amp; Drink</button>
            <button type="button" class="pill-btn" data-pcat="Transport">Transport</button>
            <button type="button" class="pill-btn" data-pcat="Reef & Island">Reef &amp; Island</button>
            <button type="button" class="pill-btn" data-pcat="Safety">Health &amp; Safety</button>
          </div>
          <input type="search" id="phraseSearchInput" class="search-input" placeholder="Search English or Indonesian..." />
        </div>
        <div class="grid-2" id="phrasesGrid"></div>
      </div>
      <div id="langQuizArea" style="display:none;"></div>
    </section>
  </main>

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

  <nav class="mobile-dock" id="mobileDock" aria-label="Mobile quick navigation">
    <button type="button" class="dock-btn active" data-dock-view="overview"><span>🗺️</span><span>Atlas</span></button>
    <button type="button" class="dock-btn" data-dock-view="play"><span>✨</span><span>Play</span></button>
    <button type="button" class="dock-btn" data-dock-view="itinerary"><span>📅</span><span>Days</span></button>
    <button type="button" class="dock-btn" data-dock-view="stays"><span>✈️</span><span>Stays</span></button>
    <button type="button" class="dock-btn" data-dock-view="food"><span>🍜</span><span>Food</span></button>
  </nav>
  `;

  // --- Navigation ---
  const views = document.querySelectorAll(".view-panel");
  const navTabs = document.querySelectorAll("#navTabs .nav-tab");
  const dockBtns = document.querySelectorAll("#mobileDock .dock-btn");

  function switchView(viewId) {
    views.forEach(v => v.classList.toggle("active", v.id === `view-${viewId}`));
    navTabs.forEach(t => t.classList.toggle("active", t.dataset.view === viewId));
    dockBtns.forEach(b => b.classList.toggle("active", b.dataset.dockView === viewId));
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewId === "overview" && atlasMap) setTimeout(() => atlasMap.invalidateSize(), 240);
    if (viewId === "explore" && loopMap) setTimeout(() => loopMap.invalidateSize(), 240);
  }

  navTabs.forEach(tab => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  dockBtns.forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.dockView)));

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

  // --- Hero Scene Switcher ---
  const heroScenes = {
    all: { img: "assets/scene-0.jpg", title: "From green Ubud mornings to turquoise Gili & Lombok days.", desc: "Five nights inland in Ubud, five nights on Gili Trawangan, five slower nights on Gili Air, and three nights in Kuta Lombok with East and West coast beach loops." },
    ubud: { img: "assets/scene-1.jpg", title: "Ubud · Artini 2 Cottage (25–30 Jan)", desc: "Five inland nights on Jl. Hanoman. Rice-field walks at dawn, Seniman specialty coffee, ARMA Museum on rainy afternoons, and Casa Luna cooking." },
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
      return `
      <button type="button" class="journey-day-card base-${d.base}" data-ribbon-day="${d.idx}">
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
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);font-size:0.78rem;font-weight:700;">
            <span>${d.tag}</span>
            <span style="color:var(--${d.base});">Open Dossier →</span>
          </div>
        </div>
      </button>
      `;
    }).join("");
    document.querySelectorAll("[data-ribbon-day]").forEach(b => {
      b.addEventListener("click", () => openDayDrawer(Number(b.dataset.ribbonDay)));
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
    ubud: { q: "Artini 2 Cottage Ubud, Bali", z: 15 },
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
    if (typeof L === "undefined" || atlasMap) return;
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
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lng}&current=temperature_2m,precipitation_probability&daily=temperature_2m_max,precipitation_probability_max&forecast_days=7&timezone=Asia%2FMakassar`;
        const res = await fetch(url);
        const data = await res.json();
        const temp = Math.round(data.current?.temperature_2m ?? 29);
        const rain = data.current?.precipitation_probability ?? 40;
        const dailyRain = data.daily?.precipitation_probability_max || [40, 50, 35, 60, 45, 30, 50];
        const bars = dailyRain.map(r => `<div title="${r}% rain" style="flex:1;height:${Math.max(18, r)}%;background:var(--${key});border-radius:3px;opacity:0.8;"></div>`).join("");
        return `
          <div class="weather-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <span class="badge badge-${key}">${c.name}</span>
                <div style="font-size:0.76rem;color:var(--ink-muted);margin-top:4px;">Now · Rain chance ~${rain}%</div>
              </div>
              <div class="mono" style="font-size:1.35rem;font-weight:700;">${temp}°C</div>
            </div>
            <div style="height:34px;display:flex;align-items:flex-end;gap:4px;padding-top:4px;border-top:1px solid var(--border);">${bars}</div>
            <div style="font-size:0.7rem;color:var(--ink-muted);">7-day rain probability bars</div>
          </div>
        `;
      } catch {
        return `
          <div class="weather-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div><span class="badge badge-${key}">${c.name}</span><div style="font-size:0.76rem;color:var(--ink-muted);margin-top:4px;">Jan–Feb typical: 27–31°C</div></div>
              <div class="mono" style="font-size:1.15rem;font-weight:700;">~29°C</div>
            </div>
            <div style="font-size:0.72rem;color:var(--ink-muted);">Wet-season tropical showers possible</div>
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
      <article class="chapter-card">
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
      vibe: "Base: Artini 2 Cottage (Jl. Hanoman). Early morning rice-field walks, world-class Indonesian filter coffee, ARMA Museum on rainy afternoons, and Ayung rafting or Gunung Kawi.",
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
      : (D.topActivities[activePlayDest] || []).map((a, i) => ({ id: `pa-${activePlayDest}-${i}`, name: a.name, note: a.note, query: a.coords, gmaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.coords)}`, amaps: `https://maps.apple.com/?q=${encodeURIComponent(a.coords)}`, cat: `Top #${i + 1} Play` }));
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
          ${stay ? `<a href="${stay.propertyUrl}" target="_blank" rel="noopener" class="quick-action-btn"><span>Open Stay Booking Page</span><span>↗</span></a>` : ""}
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

      <div class="sec-head">
        <div>
          <h3>Curated Recommendations · Play &amp; Experiences</h3>
          <p>Save your top picks to your personal trip plan.</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:26px;">
        ${acts.map((a, idx) => {
          const isSaved = state.playSaved.includes(a.id);
          const actPhotoPool = {
            ubud: ["assets/scene-1.jpg", "assets/photos/e0.webp", "assets/photos/e1.webp", "assets/photos/e4.webp", "assets/photos/e5.webp", "assets/photos/e6.webp"],
            gilit: ["assets/scene-2.jpg", "assets/photos/e10.webp", "assets/photos/e11.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"],
            gilimeno: ["assets/scene-2.jpg", "assets/photos/e20.webp", "assets/photos/e21.webp"],
            giliair: ["assets/scene-3.jpg", "assets/photos/e25.webp", "assets/photos/e26.webp", "assets/photos/e30.webp", "assets/photos/e31.webp"],
            kuta: ["assets/scene-4.jpg", "assets/photos/e35.webp", "assets/photos/e36.webp", "assets/photos/e37.webp"]
          };
          const pool = actPhotoPool[activePlayDest] || ["assets/scene-0.jpg"];
          const cardImg = pool[idx % pool.length];
          const gImgUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(a.name + " " + activePlayDest + " Indonesia")}`;
          return `
            <article class="play-act-card">
              <img src="${cardImg}" alt="${a.name}" class="play-act-img" loading="lazy" />
              <div style="padding:15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <span class="badge ${m.badge}">${a.cat}</span>
                  <h4 style="font-family:var(--font-display);font-size:1.12rem;margin:8px 0 4px;">${a.name}</h4>
                  <p style="font-size:0.86rem;color:var(--ink-muted);margin:0;">${a.note}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:10px;border-top:1px solid var(--border);flex-wrap:wrap;">
                  <div style="display:flex;gap:8px;font-size:0.78rem;">
                    <a href="${a.gmaps}" target="_blank" rel="noopener">Maps ↗</a>
                    <a href="${gImgUrl}" target="_blank" rel="noopener">Photos ↗</a>
                    <a href="${a.amaps}" target="_blank" rel="noopener">Apple ↗</a>
                  </div>
                  <button type="button" class="shortlist-btn ${isSaved ? "saved" : ""}" data-save-play="${a.id}">${isSaved ? "In Plan ★" : "+ Save"}</button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>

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
            <article class="food-card">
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
            <article class="video-card">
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

  // --- Itinerary ---
  let itinMode = "timeline";
  let itinBase = "all";
  let rainMode = false;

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
    const days = itinBase === "all" ? D.days : D.days.filter(d => d.base === itinBase);
    const dayPhotoMap = {
      ubud: ["assets/scene-1.jpg", "assets/photos/e0.webp", "assets/photos/e1.webp", "assets/photos/e4.webp", "assets/photos/e5.webp"],
      gilit: ["assets/scene-2.jpg", "assets/photos/e10.webp", "assets/photos/e11.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"],
      giliair: ["assets/scene-3.jpg", "assets/photos/e25.webp", "assets/photos/e26.webp", "assets/photos/e30.webp", "assets/photos/e31.webp"],
      kuta: ["assets/scene-4.jpg", "assets/photos/e35.webp", "assets/photos/e36.webp", "assets/photos/e37.webp"]
    };

    if (itinMode === "timeline") {
      container.innerHTML = `<div class="timeline-list" style="gap:16px;">${days.map(d => {
        const hasNote = Boolean((state.dayNotes[d.idx] || "").trim());
        const rb = EX.rainBackups[d.idx];
        const pool = dayPhotoMap[d.base] || ["assets/scene-0.jpg"];
        const thumb = pool[d.idx % pool.length];
        return `
          <article class="day-card-rich base-${d.base}" data-day-idx="${d.idx}">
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
                <span class="btn-outline" style="font-size:0.78rem;padding:5px 12px;">Notes &amp; Audio →</span>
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
            return `
              <div class="cal-cell base-${d.base}" data-day-idx="${d.idx}" style="${dim}">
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
              <p style="font-size:0.78rem;color:var(--ink-muted);margin:4px 0 0;">JQ91 arrives 05:45. Ensure travel insurance covers this day.</p>
            </div>
          </div>
        </div>
      `;
    }

    container.querySelectorAll("[data-day-idx]").forEach(el => {
      el.addEventListener("click", () => openDayDrawer(Number(el.dataset.dayIdx)));
    });
  }
  renderItinerary();

  const drawer = document.getElementById("dayDrawer");
  function openDayDrawer(idx) {
    const d = D.days.find(x => x.idx === idx);
    if (!d) return;
    document.getElementById("drawerMeta").textContent = `${d.dow} ${d.label} 2027 · Day ${d.idx + 1}`;
    const rb = EX.rainBackups[d.idx] || "";
    const body = document.getElementById("drawerBody");
    body.innerHTML = `
      <div>
        <span class="badge badge-${d.base}">${d.base.toUpperCase()}</span>
        <span class="badge badge-neutral">${d.tag}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0 6px;">${d.title}</h2>
        <p style="color:var(--ink-muted);margin:0 0 10px;">${d.summary}</p>
        <button type="button" class="btn-outline" id="speakDayBtn">🔊 Listen to Day Briefing</button>
      </div>
      <div class="card">
        <div style="margin-bottom:10px;"><strong>Morning:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.morning}</span></div>
        <div style="margin-bottom:10px;"><strong>Afternoon:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.afternoon}</span></div>
        <div><strong>Evening:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.evening}</span></div>
      </div>
      <div style="padding:12px 14px;background:var(--warn-soft);border-radius:12px;font-size:0.85rem;">
        <strong>Field Tip:</strong> ${d.tip}
      </div>
      ${rb ? `<div class="rain-callout"><strong>☂ Wet-Season Backup:</strong> ${rb}</div>` : ""}
      <div>
        <label for="drawerNoteInput" style="font-weight:700;font-size:0.86rem;display:block;margin-bottom:6px;">Your Personal Notes / Booking Refs (Saved Locally)</label>
        <textarea id="drawerNoteInput" class="notes-box" placeholder="Add pickup times, driver WhatsApp, or plans for this day...">${state.dayNotes[d.idx] || ""}</textarea>
      </div>
    `;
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
      renderItinerary();
    });
    drawer.classList.add("open");
  }

  document.getElementById("closeDrawerBtn").addEventListener("click", () => drawer.classList.remove("open"));
  drawer.addEventListener("click", e => { if (e.target === drawer) drawer.classList.remove("open"); });

  // --- Stays (with photos!), Flights Simulator & Boats ---
  function renderStays() {
    document.getElementById("staysGrid").innerHTML = D.stays.map(s => {
      const toneClass = s.statusTone === "paid" ? "badge-paid" : s.statusTone === "partial" ? "badge-partial" : "badge-paid";
      const pct = s.statusTone === "paid" ? 100 : s.statusTone === "partial" ? 50 : 100;
      const barCol = s.statusTone === "partial" ? "var(--warn)" : "var(--ubud)";
      return `
        <article class="chapter-card">
          <img src="${s.image}" alt="${s.name}" class="chapter-img" loading="lazy" />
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
              <a href="${s.propertyUrl}" target="_blank" rel="noopener" class="btn-primary">Property Page ↗</a>
              <a href="${s.mapUrl}" target="_blank" rel="noopener" class="btn-outline">Google Map ↗</a>
              <button type="button" class="btn-outline" data-stay-play="${s.id}">Open Play Page →</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    document.querySelectorAll("[data-stay-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        activePlayDest = btn.dataset.stayPlay;
        switchView("play");
        renderPlayPage();
      });
    });

    document.getElementById("flightsGrid").innerHTML = D.flights.map(f => `
      <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge badge-paid">${f.status}</span>
            <span class="mono" style="font-weight:700;">${f.code}</span>
          </div>
          <h4 style="font-family:var(--font-display);font-size:1.15rem;margin:8px 0 2px;">${f.route}</h4>
          <div style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:8px;">${f.date} · ${f.airline}</div>
          <div class="mono" style="font-size:0.86rem;background:var(--surface-alt);padding:8px 10px;border-radius:8px;">
            ${f.departTime} → ${f.arriveTime} (${f.duration})
          </div>
          <p style="font-size:0.82rem;margin:8px 0 4px;"><strong>Baggage:</strong> ${f.baggage}</p>
          <p style="font-size:0.8rem;color:var(--ink-muted);margin:0;">${f.note}</p>
        </div>
        <a href="${f.url}" target="_blank" rel="noopener" class="btn-outline" style="align-self:flex-start;">Airline Link ↗</a>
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
    document.getElementById("boatLeg1Pick").textContent = D.boats.leg1.pickNote;
    const rows = [...D.boats.leg1.sailings].sort((a, b) => {
      if (sortBy === "aud") return (a.aud ?? 999) - (b.aud ?? 999);
      return a.dep.localeCompare(b.dep);
    });
    document.getElementById("boatLeg1Table").innerHTML = rows.map(r => {
      const isPick = r.note.includes("Planning target") || r.note.includes("Lowest AUD");
      return `
        <tr class="${isPick ? "pick-row" : ""}">
          <td><a href="${r.url}" target="_blank" rel="noopener"><strong>${r.operator}</strong> ↗</a></td>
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
              <p style="margin:0;font-size:0.88rem;"><strong>Negotiation target:</strong> ${driverBudget.targetRange} · <strong>Allowance:</strong> ${driverBudget.provisionalAllowance}</p>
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

      if (typeof L !== "undefined") {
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
      }
    } else if (exploreTab === "meno") {
      const m = D.giliMeno;
      const menoImgs = ["assets/scene-2.jpg", "assets/photos/e20.webp", "assets/photos/e21.webp", "assets/photos/e15.webp", "assets/photos/e16.webp"];
      el.innerHTML = `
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
        <article class="card">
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
            <article class="video-card">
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

  // --- Food & Street Eats ---
  let foodDest = "all";
  let foodCat = "all";
  let foodTier = "all";
  let foodQuery = "";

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
    if (f.budget.includes("25k") || f.budget.includes("30k") || f.budget.includes("35k") || f.budget.includes("40k")) return "budget";
    return "mid";
  }

  function renderFood() {
    document.getElementById("shortlistCount").textContent = state.shortlist.length;
    const filtered = D.food.filter(item => {
      if (foodDest === "shortlist") { if (!state.shortlist.includes(item.id)) return false; }
      else if (foodDest !== "all" && item.dest !== foodDest) return false;
      if (foodCat !== "all" && item.cat !== foodCat) return false;
      if (foodTier !== "all" && getTier(item) !== foodTier) return false;
      if (foodQuery) {
        const hay = `${item.name} ${item.area} ${item.tryDish} ${item.why}`.toLowerCase();
        if (!hay.includes(foodQuery)) return false;
      }
      return true;
    });

    const grid = document.getElementById("foodGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card">No matching venues. Try clearing filters or search terms.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(f => {
      const saved = state.shortlist.includes(f.id);
      return `
        <article class="food-card">
          <div class="food-thumb-wrap" data-photo="${f.photo}" data-title="${f.name}">
            <img src="${f.photo}" alt="${f.name}" class="food-thumb" loading="lazy" />
          </div>
          <div class="food-body">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <span class="badge badge-${f.dest === "gilimeno" ? "gilit" : f.dest}">${f.dest.toUpperCase()} · ${f.cat}</span>
                <span class="mono" style="font-size:0.74rem;font-weight:700;">${f.budget}</span>
              </div>
              <h4 style="font-family:var(--font-display);font-size:1.1rem;margin:0 0 3px;">${f.name}</h4>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:6px;">${f.area}</div>
              <p style="font-size:0.83rem;margin:0 0 6px;">${f.why}</p>
              <p style="font-size:0.81rem;color:var(--ink-muted);margin:0;"><strong>Try:</strong> ${f.tryDish}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
              <div style="display:flex;gap:8px;font-size:0.78rem;">
                <a href="${f.map}" target="_blank" rel="noopener">Map ↗</a>
                <a href="${f.url}" target="_blank" rel="noopener">Source ↗</a>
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
    const text = items.length ? items.join("\n") : "No food spots shortlisted yet.";
    navigator.clipboard?.writeText(text);
    alert(items.length ? `Copied ${items.length} shortlisted venues to clipboard!` : "Shortlist is empty — click '+ Shortlist' on any venue card first.");
  });

  // --- Budget & FX ---
  let fxRate = D.meta.defaultAudToIdr;
  const calcAud = document.getElementById("calcAud");
  const calcIdr = document.getElementById("calcIdr");
  calcAud.addEventListener("input", () => { calcIdr.value = Math.round((Number(calcAud.value) || 0) * fxRate); });
  calcIdr.addEventListener("input", () => { calcAud.value = ((Number(calcIdr.value) || 0) / fxRate).toFixed(2); });

  fetch("https://open.er-api.com/v6/latest/AUD")
    .then(r => r.json())
    .then(data => {
      if (data?.rates?.IDR) {
        fxRate = Math.round(data.rates.IDR);
        document.getElementById("fxRateNote").innerHTML = `Live rate: 1 AUD ≈ <strong>${fxRate.toLocaleString()}</strong> IDR`;
        calcIdr.value = Math.round((Number(calcAud.value) || 0) * fxRate);
      }
    })
    .catch(() => {
      document.getElementById("fxRateNote").innerHTML = `Reference rate: 1 AUD ≈ <strong>${fxRate.toLocaleString()}</strong> IDR`;
    });

  function renderBudget() {
    let paidAud = 0, dueAud = 0, estAud = 0;
    D.budgetPresets.forEach(b => {
      if (b.status === "Paid" || b.status === "Confirmed") paidAud += b.aud;
      else if (b.status === "To Pay" || b.status.includes("Scheduled")) dueAud += b.aud;
      else estAud += b.aud;
    });
    state.customExpenses.forEach(ex => { estAud += Number(ex.aud || 0); });
    const grandTotal = Math.max(1, paidAud + dueAud + estAud);
    const paidPct = Math.round((paidAud / grandTotal) * 100);
    const duePct = Math.round((dueAud / grandTotal) * 100);

    document.getElementById("budgetSummaryCard").innerHTML = `
      <h3 style="margin:0 0 10px;font-family:var(--font-display);">Budget Snapshot</h3>
      <div style="display:flex;align-items:center;gap:14px;">
        <svg width="74" height="74" viewBox="0 0 36 36" style="flex-shrink:0;">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--surface-alt)" stroke-width="4.2"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--ubud)" stroke-width="4.2" stroke-dasharray="${paidPct} ${100 - paidPct}" stroke-dashoffset="25"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--kuta)" stroke-width="4.2" stroke-dasharray="${duePct} ${100 - duePct}" stroke-dashoffset="${25 - paidPct}"/>
        </svg>
        <div style="font-size:0.82rem;display:flex;flex-direction:column;gap:3px;">
          <div><strong style="color:var(--ubud);">■ Paid:</strong> AUD $${paidAud.toLocaleString()}</div>
          <div><strong style="color:var(--kuta);">■ Due / Scheduled:</strong> AUD $${dueAud.toLocaleString()}</div>
          <div><strong style="color:var(--ink-muted);">■ Est. Boats/Drivers/Cash:</strong> AUD $${estAud.toLocaleString()}</div>
        </div>
      </div>
    `;

    document.getElementById("budgetTableBody").innerHTML = D.budgetPresets.map(b => {
      const cls = b.status === "Paid" || b.status === "Confirmed" ? "badge-paid" : b.status === "To Pay" ? "badge-pending" : "badge-partial";
      return `
        <tr>
          <td><strong>${b.item}</strong></td>
          <td>${b.category}</td>
          <td><span class="badge ${cls}">${b.status}</span></td>
          <td class="mono">${b.aud ? `$${b.aud}` : "—"}</td>
          <td class="mono">${b.idr ? `Rp ${b.idr.toLocaleString()}` : "—"}</td>
          <td style="font-size:0.8rem;color:var(--ink-muted);">${b.note}</td>
        </tr>
      `;
    }).join("");

    const list = document.getElementById("customExpensesList");
    list.innerHTML = state.customExpenses.map((ex, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--surface-alt);border-radius:8px;font-size:0.85rem;">
        <span><strong>${ex.title}</strong> · ${ex.aud ? `AUD $${ex.aud}` : ""} ${ex.idr ? `IDR ${Number(ex.idr).toLocaleString()}` : ""}</span>
        <button type="button" class="btn-outline" data-del-exp="${i}" style="padding:4px 10px;">Remove</button>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-exp]").forEach(btn => {
      btn.addEventListener("click", () => { state.customExpenses.splice(Number(btn.dataset.delExp), 1); saveState(); renderBudget(); });
    });
  }
  renderBudget();

  document.getElementById("customExpenseForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("expTitle").value.trim();
    const aud = document.getElementById("expAud").value;
    const idr = document.getElementById("expIdr").value;
    if (!title) return;
    state.customExpenses.push({ title, aud, idr });
    saveState();
    e.target.reset();
    renderBudget();
  });

  // --- Prep & Packing ---
  function renderPrep() {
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
    document.getElementById("packingList").innerHTML = allPack.map(p => {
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
    }).join("");

    document.querySelectorAll("[data-pack-id]").forEach(cb => {
      cb.addEventListener("change", () => { state.packDone[cb.dataset.packId] = cb.checked; saveState(); renderPrep(); });
    });
  }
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

  function renderPhrases() {
    const items = D.phrases.filter(p => {
      if (phraseCat !== "all" && p.cat !== phraseCat) return false;
      if (phraseQuery && !`${p.id} ${p.en} ${p.say}`.toLowerCase().includes(phraseQuery)) return false;
      return true;
    });
    document.getElementById("phrasesGrid").innerHTML = items.map(p => `
      <div class="phrase-card">
        <div>
          <span class="badge badge-neutral" style="margin-bottom:4px;">${p.cat}</span>
          <div style="font-weight:700;font-size:1.05rem;">${p.id}</div>
          <div style="font-size:0.86rem;color:var(--ink-text);">${p.en}</div>
          <div class="mono" style="font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">Say: ${p.say}</div>
        </div>
        <button type="button" class="speak-btn" data-speak="${p.id.replace(/"/g, "&quot;")}" title="Listen in Indonesian">🔊</button>
      </div>
    `).join("");

    document.querySelectorAll("[data-speak]").forEach(btn => {
      btn.addEventListener("click", () => speakIndonesian(btn.dataset.speak));
    });
  }
  renderPhrases();

  function renderQuiz() {
    const p = D.phrases[quizIdx % D.phrases.length];
    document.getElementById("langQuizArea").innerHTML = `
      <div class="card" style="max-width:620px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span class="badge badge-neutral">Card ${(quizIdx % D.phrases.length) + 1} / ${D.phrases.length}</span>
          <span class="badge badge-paid">Mastered: ${quizScore}</span>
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
    document.getElementById("quizGotItBtn").addEventListener("click", () => { quizScore++; quizIdx++; quizFlipped = false; renderQuiz(); });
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
    if (e.key === "Escape") { cmdModal.classList.remove("open"); sosModal.classList.remove("open"); photoModal.classList.remove("open"); videoModal.classList.remove("open"); }
  });

  // --- Emergency SOS, Photo, Video & Print ---
  const sosModal = document.getElementById("sosModal");
  document.getElementById("sosGrid").innerHTML = D.emergency.map(e => `
    <div style="padding:12px;background:var(--surface-alt);border-radius:10px;">
      <div style="font-weight:700;font-size:0.9rem;">${e.label}</div>
      <div class="mono" style="font-size:1rem;font-weight:700;color:var(--danger);margin:3px 0;"><a href="tel:${e.number.replace(/[^+\d]/g, "")}" style="color:inherit;">${e.number}</a></div>
      <div style="font-size:0.78rem;color:var(--ink-muted);">${e.note}</div>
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
})();
