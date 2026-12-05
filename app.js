(() => {
  const D = window.TRIP_DATA;
  const STORAGE_KEY = "indo2027_gemini_state_v1";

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
        <button type="button" class="btn-ghost-light" id="exportBackupBtn">Export Backup ↓</button>
        <button type="button" class="btn-sos" id="openSosBtn">Emergency SOS</button>
      </div>
    </div>
    <nav class="nav-strip" aria-label="Primary sections">
      <div class="nav-tabs" id="navTabs">
        <button type="button" class="nav-tab active" data-view="overview">01 Atlas &amp; Overview</button>
        <button type="button" class="nav-tab" data-view="itinerary">02 19-Day Itinerary</button>
        <button type="button" class="nav-tab" data-view="stays">03 Stays, Flights &amp; Boats</button>
        <button type="button" class="nav-tab" data-view="explore">04 Explore, Loops &amp; Meno</button>
        <button type="button" class="nav-tab" data-view="food">05 Food &amp; Street Eats</button>
        <button type="button" class="nav-tab" data-view="budget">06 Budget &amp; IDR</button>
        <button type="button" class="nav-tab" data-view="prep">07 Prep, Visa &amp; Packing</button>
        <button type="button" class="nav-tab" data-view="language">08 Bahasa Audio</button>
      </div>
    </nav>
  </header>

  <main class="main-wrap">
    <section id="view-overview" class="view-panel active">
      <div class="hero-atlas">
        <img src="assets/scene-0.jpg" alt="Bali and Gili Islands coastal landscape" class="hero-bg" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div>
            <div class="hero-kicker">Cairns ↔ Bali &amp; Lombok · Interactive Travel Atlas</div>
            <h1 class="hero-title">From green Ubud mornings to turquoise Gili &amp; Lombok days.</h1>
            <p class="hero-desc">Five nights inland in Ubud, five nights on Gili Trawangan, five slower nights on Gili Air, and three nights in Kuta Lombok with East and West coast beach loops.</p>
          </div>
          <div class="hero-stats">
            <div class="stat-chip"><span class="lbl">Flights</span><span class="val">JQ90 · 8B5257 · JQ91 ✓</span></div>
            <div class="stat-chip"><span class="lbl">Stays</span><span class="val">4 / 4 Booked ✓</span></div>
            <div class="stat-chip"><span class="lbl">Oasis Balance</span><span class="val">IDR 2.175M due</span></div>
            <div class="stat-chip"><span class="lbl">Still to Book</span><span class="val">3 Boats + Drivers</span></div>
          </div>
        </div>
        <div class="hero-quick-col">
          <p class="quick-box-title">Quick Jump</p>
          <button type="button" class="quick-action-btn" data-jump="itinerary"><span>Open 19-Day Itinerary &amp; Weather</span><span>→</span></button>
          <button type="button" class="quick-action-btn" data-jump="stays" data-sub="12feb"><span>12 Feb LOP → DPS → Cairns Connection</span><span>→</span></button>
          <button type="button" class="quick-action-btn" data-jump="explore" data-sub="loops"><span>Kuta Lombok East &amp; West Loops</span><span>→</span></button>
          <button type="button" class="quick-action-btn" data-jump="food" data-dest="kuta"><span>Ramadan Street Food &amp; NOHI Menu</span><span>→</span></button>
          <a href="${D.meta.driveFolderUrl}" target="_blank" rel="noopener" class="quick-action-btn"><span>Private Travel Docs (Google Drive)</span><span>↗</span></a>
        </div>
      </div>

      <div class="sec-head">
        <div>
          <h2>Interactive Archipelago Route Map</h2>
          <p>Click any airport, harbour, or island base to inspect timings, bookings, and transfers.</p>
        </div>
      </div>
      <div class="atlas-map-card">
        <div class="svg-map-wrap">
          <svg viewBox="0 0 100 92" preserveAspectRatio="xMidYMid meet" aria-label="Interactive Bali, Gili and Lombok route map">
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#5eead4" />
                <stop offset="50%" stop-color="#38bdf8" />
                <stop offset="100%" stop-color="#fb923c" />
              </linearGradient>
            </defs>
            <path d="M8,46 Q18,32 32,36 Q42,42 40,56 Q28,66 14,64 Z" fill="rgba(45, 212, 191, 0.14)" stroke="rgba(94, 234, 212, 0.35)" stroke-width="0.4" />
            <text x="19" y="54" fill="rgba(255,255,255,0.35)" font-size="3.2" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BALI</text>
            <path d="M70,35 Q84,32 90,48 Q88,76 75,80 Q65,72 68,50 Z" fill="rgba(251, 146, 60, 0.14)" stroke="rgba(251, 146, 60, 0.35)" stroke-width="0.4" />
            <text x="76" y="56" fill="rgba(255,255,255,0.35)" font-size="3.2" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">LOMBOK</text>
            <path d="M92,78 Q55,84 18,62" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="0.55" stroke-dasharray="1.5 1.5" />
            <path d="M18,62 Q20,50 24,42 L38,50 Q45,38 52,30 L60,26 L68,31 L76,42 L77,74 L72,60 Q45,62 18,62" fill="none" stroke="url(#routeGrad)" stroke-width="0.85" />
            <g id="mapNodesLayer"></g>
          </svg>
        </div>
        <div class="map-inspector" id="mapInspector"></div>
      </div>

      <div class="sec-head">
        <div>
          <h2>Live Weather · 4 Bases</h2>
          <p>Live 16-day forecast when trip dates are within range, or Jan–Feb wet-season climate outlook via Open-Meteo.</p>
        </div>
        <button type="button" class="btn-outline" id="refreshWeatherBtn">Refresh Weather ↻</button>
      </div>
      <div class="weather-grid" id="weatherStrip"></div>

      <div class="sec-head">
        <div>
          <h2>Your Four Bases · 18 Nights</h2>
          <p>Click any chapter to jump straight to its stay details, itinerary days, or food picks.</p>
        </div>
      </div>
      <div class="grid-4" id="overviewChapters"></div>
    </section>

    <section id="view-itinerary" class="view-panel">
      <div class="sec-head">
        <div>
          <h2>19-Day Interactive Itinerary</h2>
          <p>25 January – 12 February 2027 (plus 13 Feb Cairns arrival). Click any day for full schedule, transport notes &amp; personal journal.</p>
        </div>
        <div class="pill-group">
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
      <div class="sec-head">
        <div>
          <h2>Stays, Flights &amp; Boat Desk</h2>
          <p>All four confirmed stays with nearby ATMs, booked Jetstar + TransNusa flights, and boat crossing comparisons.</p>
        </div>
      </div>
      <h3 style="font-family:var(--font-display);margin:8px 0 14px;">Confirmed Accommodation (4 Bases · 18 Nights)</h3>
      <div class="grid-2" id="staysGrid"></div>
      <h3 id="flightsAnchor" style="font-family:var(--font-display);margin:32px 0 14px;">Booked Flights &amp; 12 Feb Connection Simulator</h3>
      <div class="grid-3" id="flightsGrid"></div>
      <div class="card" style="margin-top:18px;">
        <div class="sec-head" style="margin-bottom:12px;">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);">Friday 12 February · Airport Day Timeline</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--ink-muted);">Separate tickets (TransNusa 8B5257 → Jetstar JQ91) with a 5h 35m DPS buffer. Collect bags and re-check in.</p>
          </div>
          <span class="badge badge-partial">Kuta → LOP driver still to arrange</span>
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
          <h2>Explore, Kuta Coast Loops &amp; Gili Meno</h2>
          <p>Stop-by-stop Lombok driver loops, Gili Meno day-trip lounge guide, and Top-10 activity pins for every base.</p>
        </div>
      </div>
      <div class="controls-bar">
        <div class="pill-group" id="exploreTabPills">
          <button type="button" class="pill-btn active" data-ex-tab="loops">Kuta East &amp; West Loops</button>
          <button type="button" class="pill-btn" data-ex-tab="meno">Gili Meno Day Trip</button>
          <button type="button" class="pill-btn" data-ex-tab="top10">Top-10 Activity Pins</button>
        </div>
      </div>
      <div id="exploreContent"></div>
    </section>

    <section id="view-food" class="view-panel">
      <div class="sec-head">
        <div>
          <h2>Local Food, Coffee &amp; Street Eats</h2>
          <p>Curated spots across all four bases plus Gili Meno, with real venue photos, IDR allowances, and your personal shortlist.</p>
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
          <input type="search" id="foodSearchInput" class="search-input" placeholder="Search dish, venue or street..." />
        </div>
      </div>
      <div class="grid-3" id="foodGrid"></div>
    </section>

    <section id="view-budget" class="view-panel">
      <div class="sec-head">
        <div>
          <h2>Budget, Cash &amp; IDR ↔ AUD Calculator</h2>
          <p>Pre-loaded with your booked stays, Oasis 50% balance, TransNusa flight, boat &amp; driver allowances, and island cash plan.</p>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Quick Currency Converter</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label for="calcAud" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:4px;">AUD ($)</label>
              <input type="number" id="calcAud" class="search-input" style="width:100%;border-radius:10px;" value="100" />
            </div>
            <div>
              <label for="calcIdr" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:4px;">IDR (Rp)</label>
              <input type="number" id="calcIdr" class="search-input" style="width:100%;border-radius:10px;" value="1035000" />
            </div>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:10px 0 0;">Reference rate: 1 AUD ≈ <span id="rateDisplay">10,350</span> IDR.</p>
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);">Island Cash Strategy (29 Jan)</h3>
          <p style="margin:0 0 8px;font-size:0.88rem;"><strong>Suggested starting balance:</strong> IDR 3,000,000 before Padang Bai → Gili T on 30 Jan (less cash held).</p>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-muted);">10-night Gili T + Gili Air allowance: IDR 4M–5M. Separate from Oasis Dune Villas IDR 2,175,000 balance.</p>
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
      <div class="sec-head">
        <div>
          <h2>Pre-Trip Command Center</h2>
          <p>Action checklist, entry documents, travel insurance, health &amp; wet-season notes, and interactive packing list.</p>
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
        <div class="grid-2" id="packingList"></div>
      </div>
    </section>

    <section id="view-language" class="view-panel">
      <div class="sec-head">
        <div>
          <h2>Bahasa Indonesia Audio Phrasebook</h2>
          <p>Tap the speaker icon on any phrase to hear Indonesian pronunciation offline via Web Speech synthesis.</p>
        </div>
        <div class="pill-group">
          <button type="button" class="pill-btn active" data-speed="0.95">Normal Speed</button>
          <button type="button" class="pill-btn" data-speed="0.72">Slow Practice (0.7x)</button>
        </div>
      </div>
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
  `;

  const defaultState = {
    dayNotes: {},
    shortlist: [],
    orgDone: {},
    packDone: {},
    customExpenses: []
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // --- Navigation ---
  const views = document.querySelectorAll(".view-panel");
  const navTabs = document.querySelectorAll("#navTabs .nav-tab");

  function switchView(viewId) {
    views.forEach(v => v.classList.toggle("active", v.id === `view-${viewId}`));
    navTabs.forEach(t => t.classList.toggle("active", t.dataset.view === viewId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navTabs.forEach(tab => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jump;
      switchView(target);
      if (target === "food" && btn.dataset.dest) {
        foodDest = btn.dataset.dest;
        document.querySelectorAll("#foodDestFilters .pill-btn").forEach(p => p.classList.toggle("active", p.dataset.dest === foodDest));
        renderFood();
      }
      if (target === "explore" && btn.dataset.sub) {
        exploreTab = btn.dataset.sub;
        document.querySelectorAll("#exploreTabPills .pill-btn").forEach(p => p.classList.toggle("active", p.dataset.exTab === exploreTab));
        renderExplore();
      }
    });
  });

  // --- Live Clocks & Countdown ---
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

  // --- Interactive SVG Route Map ---
  let activeNodeId = "ubud";
  function renderMap() {
    const layer = document.getElementById("mapNodesLayer");
    layer.innerHTML = "";
    D.routeNodes.forEach(n => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", `map-node ${n.id === activeNodeId ? "active" : ""}`);
      const color = n.type === "base" ? "#2dd4bf" : n.type === "airport" ? "#fb923c" : "#facc15";
      g.innerHTML = `
        <circle class="node-ring" cx="${n.x}" cy="${n.y}" r="3.6" fill="none" stroke="${color}" stroke-width="0.4" opacity="${n.id === activeNodeId ? 1 : 0}" />
        <circle class="node-dot" cx="${n.x}" cy="${n.y}" r="2.1" fill="${color}" stroke="#09171c" stroke-width="0.5" />
        <text x="${n.x}" y="${n.y - 3.6}" text-anchor="middle" fill="#f8fafc" font-size="2.6" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${n.label}</text>
      `;
      g.addEventListener("click", () => {
        activeNodeId = n.id;
        renderMap();
      });
      layer.appendChild(g);
    });

    const node = D.routeNodes.find(x => x.id === activeNodeId) || D.routeNodes[0];
    const insp = document.getElementById("mapInspector");
    const stay = node.baseId ? D.stays.find(s => s.id === node.baseId) : null;
    insp.innerHTML = `
      <div>
        <span class="badge ${node.baseId ? `badge-${node.baseId}` : "badge-neutral"}">${node.dates}</span>
        <h3>${node.label}</h3>
        <p style="font-size:0.9rem;color:var(--ink-muted);margin:0 0 12px;">${node.summary}</p>
        ${stay ? `<div style="font-size:0.84rem;background:#fff;padding:12px;border-radius:10px;border:1px solid var(--border);">
          <strong>${stay.name}</strong><br/>
          <span style="color:var(--ink-muted);">${stay.status} · ${stay.price}</span>
        </div>` : ""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${stay ? `<button type="button" class="btn-primary" onclick="document.querySelector('[data-view=stays]').click()">View Stay Details</button>` : ""}
        <button type="button" class="btn-outline" onclick="document.querySelector('[data-view=itinerary]').click()">Open Itinerary</button>
      </div>
    `;
  }
  renderMap();

  // --- Live Weather (Open-Meteo) ---
  async function loadWeather() {
    const strip = document.getElementById("weatherStrip");
    strip.innerHTML = Object.values(D.meta.weatherCoords).map(c => `
      <div class="weather-card">
        <div><strong style="font-size:0.92rem;">${c.name}</strong><div style="font-size:0.78rem;color:var(--ink-muted);">Loading...</div></div>
        <span style="font-family:var(--font-mono);font-weight:700;">--°C</span>
      </div>
    `).join("");

    const entries = Object.entries(D.meta.weatherCoords);
    const cards = await Promise.all(entries.map(async ([key, c]) => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lng}&current=temperature_2m,precipitation_probability,weather_code&timezone=Asia%2FMakassar`;
        const res = await fetch(url);
        const data = await res.json();
        const temp = Math.round(data.current?.temperature_2m ?? 29);
        const rain = data.current?.precipitation_probability ?? 40;
        return `
          <div class="weather-card">
            <div>
              <span class="badge badge-${key}">${c.name}</span>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px;">Current · Rain chance ~${rain}%</div>
            </div>
            <div style="font-family:var(--font-mono);font-size:1.25rem;font-weight:700;">${temp}°C</div>
          </div>
        `;
      } catch {
        return `
          <div class="weather-card">
            <div>
              <span class="badge badge-${key}">${c.name}</span>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:4px;">Jan–Feb typical: 27–31°C · showers</div>
            </div>
            <div style="font-family:var(--font-mono);font-size:1.1rem;font-weight:700;">~29°C</div>
          </div>
        `;
      }
    }));
    strip.innerHTML = cards.join("");
  }
  loadWeather();
  document.getElementById("refreshWeatherBtn").addEventListener("click", loadWeather);

  // --- Overview Chapters ---
  function renderOverviewChapters() {
    const grid = document.getElementById("overviewChapters");
    grid.innerHTML = D.stays.map(s => `
      <article class="chapter-card">
        <img src="${s.image}" alt="${s.name}" class="chapter-img" loading="lazy" />
        <div class="chapter-body">
          <div>
            <span class="badge badge-${s.id}">${s.dates} · ${s.nights} nights</span>
            <h3 style="font-family:var(--font-display);margin:8px 0 4px;font-size:1.15rem;">${s.name}</h3>
            <p style="font-size:0.83rem;color:var(--ink-muted);margin:0;">${s.highlights}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
            <span style="font-size:0.76rem;font-weight:700;color:var(--ink-text);">${s.status}</span>
            <button type="button" class="btn-outline" data-open-base="${s.id}">Explore →</button>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-open-base]").forEach(b => {
      b.addEventListener("click", () => {
        itinBase = b.dataset.openBase;
        document.querySelectorAll("#itinBaseFilters .pill-btn").forEach(p => p.classList.toggle("active", p.dataset.base === itinBase));
        switchView("itinerary");
        renderItinerary();
      });
    });
  }
  renderOverviewChapters();

  // --- Itinerary & Day Dossier Drawer ---
  let itinMode = "timeline";
  let itinBase = "all";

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

    if (itinMode === "timeline") {
      container.innerHTML = `<div class="timeline-list">${days.map(d => {
        const hasNote = Boolean((state.dayNotes[d.idx] || "").trim());
        return `
          <div class="day-row" data-day-idx="${d.idx}">
            <div class="day-date-box">
              <span class="d-num">${d.label}</span>
              <span class="d-dow">${d.dow} · Day ${d.idx + 1}</span>
            </div>
            <div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
                <span class="badge badge-${d.base}">${d.base.toUpperCase()}</span>
                <span class="badge badge-neutral">${d.tag}</span>
                ${hasNote ? `<span class="badge badge-paid">Note saved</span>` : ""}
              </div>
              <strong style="font-size:1rem;">${d.title}</strong>
              <p style="margin:3px 0 0;font-size:0.85rem;color:var(--ink-muted);">${d.summary}</p>
            </div>
            <span class="btn-outline">Open Dossier →</span>
          </div>
        `;
      }).join("")}</div>`;
    } else {
      const headers = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      // 25 Jan 2027 is Monday, so 0 offset!
      container.innerHTML = `
        <div class="calendar-grid">
          ${headers.map(h => `<div class="cal-head">${h}</div>`).join("")}
          ${D.days.map(d => {
            const dim = itinBase !== "all" && d.base !== itinBase ? "opacity:0.35;" : "";
            return `
              <div class="cal-cell" data-day-idx="${d.idx}" style="${dim}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <strong style="font-family:var(--font-mono);font-size:0.82rem;">${d.label}</strong>
                    <span class="badge badge-${d.base}" style="font-size:0.65rem;padding:2px 6px;">${d.tag}</span>
                  </div>
                  <div style="font-size:0.84rem;font-weight:700;line-height:1.25;margin-bottom:4px;">${d.title}</div>
                  <div style="font-size:0.75rem;color:var(--ink-muted);">${d.summary.slice(0, 76)}…</div>
                </div>
                <span style="font-size:0.72rem;color:var(--gilit);font-weight:600;">Tap for notes ↗</span>
              </div>
            `;
          }).join("")}
          <div class="cal-cell" style="background:var(--surface-alt);">
            <div>
              <strong style="font-family:var(--font-mono);font-size:0.82rem;">13 Feb</strong>
              <div style="font-size:0.84rem;font-weight:700;margin-top:6px;">Home in Cairns</div>
              <p style="font-size:0.75rem;color:var(--ink-muted);margin:4px 0 0;">JQ91 arrives 05:45. Ensure travel insurance covers this day.</p>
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
    const body = document.getElementById("drawerBody");
    body.innerHTML = `
      <div>
        <span class="badge badge-${d.base}">${d.base.toUpperCase()}</span>
        <span class="badge badge-neutral">${d.tag}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0 6px;">${d.title}</h2>
        <p style="color:var(--ink-muted);margin:0;">${d.summary}</p>
      </div>
      <div class="card">
        <div style="margin-bottom:10px;"><strong>Morning:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.morning}</span></div>
        <div style="margin-bottom:10px;"><strong>Afternoon:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.afternoon}</span></div>
        <div><strong>Evening:</strong><br/><span style="font-size:0.88rem;color:var(--ink-muted);">${d.evening}</span></div>
      </div>
      <div style="padding:12px 14px;background:var(--warn-soft);border-radius:12px;font-size:0.85rem;">
        <strong>Field Tip:</strong> ${d.tip}
      </div>
      <div>
        <label for="drawerNoteInput" style="font-weight:700;font-size:0.86rem;display:block;margin-bottom:6px;">Your Personal Notes / Booking Refs (Saved Locally)</label>
        <textarea id="drawerNoteInput" class="notes-box" placeholder="Add pickup times, driver WhatsApp, or plans for this day...">${state.dayNotes[d.idx] || ""}</textarea>
      </div>
    `;
    document.getElementById("drawerNoteInput").addEventListener("input", e => {
      state.dayNotes[d.idx] = e.target.value;
      saveState();
      renderItinerary();
    });
    drawer.classList.add("open");
  }

  document.getElementById("closeDrawerBtn").addEventListener("click", () => drawer.classList.remove("open"));
  drawer.addEventListener("click", e => { if (e.target === drawer) drawer.classList.remove("open"); });

  // --- Stays, Flights & Boats ---
  function renderStays() {
    document.getElementById("staysGrid").innerHTML = D.stays.map(s => {
      const toneClass = s.statusTone === "paid" ? "badge-paid" : s.statusTone === "partial" ? "badge-partial" : "badge-paid";
      return `
        <article class="card" style="display:flex;flex-direction:column;gap:12px;">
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
          </div>
          <div>
            <strong style="font-size:0.82rem;">Nearby Bank ATMs:</strong>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:0.81rem;color:var(--ink-muted);">
              ${s.atms.map(a => `<li><strong>${a.name}</strong> — ${a.note} · <a href="${a.gmaps}" target="_blank" rel="noopener">Google</a> / <a href="${a.amaps}" target="_blank" rel="noopener">Apple</a></li>`).join("")}
            </ul>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
            <a href="${s.propertyUrl}" target="_blank" rel="noopener" class="btn-primary">Property Page ↗</a>
            <a href="${s.mapUrl}" target="_blank" rel="noopener" class="btn-outline">Open Pin (${s.coords}) ↗</a>
          </div>
        </article>
      `;
    }).join("");

    document.getElementById("flightsGrid").innerHTML = D.flights.map(f => `
      <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge badge-paid">${f.status}</span>
            <span style="font-family:var(--font-mono);font-weight:700;">${f.code}</span>
          </div>
          <h4 style="font-family:var(--font-display);font-size:1.15rem;margin:8px 0 2px;">${f.route}</h4>
          <div style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:8px;">${f.date} · ${f.airline}</div>
          <div style="font-family:var(--font-mono);font-size:0.86rem;background:var(--surface-alt);padding:8px 10px;border-radius:8px;">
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
        <div style="font-family:var(--font-mono);font-weight:700;color:var(--kuta);font-size:0.85rem;">${step.time}</div>
        <div style="font-weight:700;font-size:0.9rem;margin:3px 0;">${step.title}</div>
        <div style="font-size:0.8rem;color:var(--ink-muted);">${step.detail}</div>
      </div>
    `).join("");
  }
  renderStays();

  function renderBoats(sortBy = "dep") {
    document.getElementById("boatLeg1Sub").textContent = D.boats.leg1.subtitle;
    document.getElementById("boatLeg1Pick").textContent = D.boats.leg1.pickNote;
    const rows = [...D.boats.leg1.sailings].sort((a, b) => {
      if (sortBy === "aud") return (a.aud ?? 999) - (b.aud ?? 999);
      return a.dep.localeCompare(b.dep);
    });
    document.getElementById("boatLeg1Table").innerHTML = rows.map(r => `
      <tr>
        <td><a href="${r.url}" target="_blank" rel="noopener"><strong>${r.operator}</strong> ↗</a></td>
        <td>${r.vessel}</td>
        <td style="font-family:var(--font-mono);">${r.dep}</td>
        <td style="font-family:var(--font-mono);">${r.arr}</td>
        <td>${r.dur}</td>
        <td style="font-family:var(--font-mono);">${r.aud ? `$${r.aud.toFixed(2)}` : "—"}</td>
        <td style="font-family:var(--font-mono);">${r.idr ? `Rp ${(r.idr/1000)}k` : "—"}</td>
        <td style="font-size:0.8rem;color:var(--ink-muted);">${r.note}</td>
      </tr>
    `).join("");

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

  // --- Explore, Loops & Gili Meno ---
  let exploreTab = "loops";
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
        <div class="card" style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 4px;">Private Driver Budget (10 &amp; 11 Feb)</h3>
              <p style="margin:0;font-size:0.88rem;"><strong>Negotiation target:</strong> ${driverBudget.targetRange} · <strong>Provisional allowance:</strong> ${driverBudget.provisionalAllowance}</p>
            </div>
            <div style="font-size:0.8rem;color:var(--ink-muted);">
              ${driverBudget.benchmarks.map(b => `<div><a href="${b.url}" target="_blank" rel="noopener">${b.name} ↗</a>: ${b.price} (${b.note})</div>`).join("")}
            </div>
          </div>
        </div>
        <div class="grid-2">
          ${[east, west].map(loop => `
            <article class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
                <span class="badge badge-kuta">${loop.window}</span>
                <a href="${loop.routeUrl}" target="_blank" rel="noopener" class="btn-outline">Open Full Route Map ↗</a>
              </div>
              <h3 style="font-family:var(--font-display);margin:0 0 6px;">${loop.title}</h3>
              <p style="font-size:0.83rem;background:var(--surface-alt);padding:9px 12px;border-radius:10px;margin:0 0 12px;">${loop.breakfast}</p>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${loop.stops.map(st => `
                  <div style="border-left:3px solid var(--kuta);padding-left:12px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.8rem;">
                      <strong style="font-family:var(--font-mono);color:var(--kuta);">${st.time} · ${st.dur}</strong>
                      <a href="${st.map}" target="_blank" rel="noopener">Pin ↗</a>
                    </div>
                    <div style="font-weight:700;font-size:0.95rem;">${st.name}</div>
                    <div style="font-size:0.82rem;color:var(--ink-muted);">${st.note}</div>
                  </div>
                `).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      `;
    } else if (exploreTab === "meno") {
      const m = D.giliMeno;
      el.innerHTML = `
        <p style="font-size:0.9rem;color:var(--ink-muted);margin:0 0 16px;">${m.subtitle}</p>
        <div class="grid-3" style="margin-bottom:20px;">
          ${m.lounges.map(l => `
            <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-gilit">#${l.rank} · ${l.tag}</span>
                  <span style="font-family:var(--font-mono);font-size:0.78rem;font-weight:700;">${l.spend}</span>
                </div>
                <h4 style="font-family:var(--font-display);font-size:1.15rem;margin:8px 0 2px;">${l.name}</h4>
                <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:6px;">${l.coast} · ${l.ratings}</div>
                <p style="font-size:0.84rem;margin:0;">${l.desc}</p>
              </div>
              <div style="display:flex;gap:8px;">
                <a href="${l.map}" target="_blank" rel="noopener" class="btn-outline">Map ↗</a>
                <a href="${l.url}" target="_blank" rel="noopener" class="btn-outline">Website ↗</a>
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
    } else {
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
    }
  }
  renderExplore();

  // --- Food & Street Eats ---
  let foodDest = "all";
  let foodCat = "all";
  let foodQuery = "";

  document.querySelectorAll("#foodDestFilters .pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      foodDest = b.dataset.dest;
      document.querySelectorAll("#foodDestFilters .pill-btn").forEach(x => x.classList.toggle("active", x === b));
      renderFood();
    });
  });
  document.getElementById("foodCatSelect").addEventListener("change", e => { foodCat = e.target.value; renderFood(); });
  document.getElementById("foodSearchInput").addEventListener("input", e => { foodQuery = e.target.value.toLowerCase(); renderFood(); });

  function renderFood() {
    document.getElementById("shortlistCount").textContent = state.shortlist.length;
    const filtered = D.food.filter(item => {
      if (foodDest === "shortlist") { if (!state.shortlist.includes(item.id)) return false; }
      else if (foodDest !== "all" && item.dest !== foodDest) return false;
      if (foodCat !== "all" && item.cat !== foodCat) return false;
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
                <span style="font-family:var(--font-mono);font-size:0.75rem;font-weight:700;">${f.budget}</span>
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

  // --- Budget & Currency ---
  const rate = D.meta.defaultAudToIdr;
  const calcAud = document.getElementById("calcAud");
  const calcIdr = document.getElementById("calcIdr");
  calcAud.addEventListener("input", () => { calcIdr.value = Math.round((Number(calcAud.value) || 0) * rate); });
  calcIdr.addEventListener("input", () => { calcAud.value = ((Number(calcIdr.value) || 0) / rate).toFixed(2); });

  function renderBudget() {
    document.getElementById("budgetTableBody").innerHTML = D.budgetPresets.map(b => {
      const cls = b.status === "Paid" || b.status === "Confirmed" ? "badge-paid" : b.status === "To Pay" ? "badge-pending" : "badge-partial";
      return `
        <tr>
          <td><strong>${b.item}</strong></td>
          <td>${b.category}</td>
          <td><span class="badge ${cls}">${b.status}</span></td>
          <td style="font-family:var(--font-mono);">${b.aud ? `$${b.aud}` : "—"}</td>
          <td style="font-family:var(--font-mono);">${b.idr ? `Rp ${b.idr.toLocaleString()}` : "—"}</td>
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
      btn.addEventListener("click", () => {
        state.customExpenses.splice(Number(btn.dataset.delExp), 1);
        saveState();
        renderBudget();
      });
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
      });
    });

    const packDoneCount = D.packingList.filter(p => state.packDone[p.id]).length;
    document.getElementById("packProgressBadge").textContent = `${packDoneCount} / ${D.packingList.length} packed`;
    document.getElementById("packingList").innerHTML = D.packingList.map(p => {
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
      cb.addEventListener("change", () => {
        state.packDone[cb.dataset.packId] = cb.checked;
        saveState();
        renderPrep();
      });
    });
  }
  renderPrep();

  // --- Bahasa Audio Phrasebook ---
  let phraseCat = "all";
  let phraseQuery = "";
  let speechRate = 0.95;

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
    if (!("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported in this browser.");
      return;
    }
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
    document.getElementById("phrasesGrid").innerHTML = items.map((p, i) => `
      <div class="phrase-card">
        <div>
          <span class="badge badge-neutral" style="margin-bottom:4px;">${p.cat}</span>
          <div style="font-weight:700;font-size:1.05rem;">${p.id}</div>
          <div style="font-size:0.86rem;color:var(--ink-text);">${p.en}</div>
          <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">Say: ${p.say}</div>
        </div>
        <button type="button" class="speak-btn" data-speak="${p.id.replace(/"/g, "&quot;")}" title="Listen in Indonesian" aria-label="Speak ${p.id}">🔊</button>
      </div>
    `).join("");

    document.querySelectorAll("[data-speak]").forEach(btn => {
      btn.addEventListener("click", () => speakIndonesian(btn.dataset.speak));
    });
  }
  renderPhrases();

  // --- Emergency SOS & Lightbox ---
  const sosModal = document.getElementById("sosModal");
  document.getElementById("sosGrid").innerHTML = D.emergency.map(e => `
    <div style="padding:12px;background:var(--surface-alt);border-radius:10px;">
      <div style="font-weight:700;font-size:0.9rem;">${e.label}</div>
      <div style="font-family:var(--font-mono);font-size:1rem;font-weight:700;color:var(--danger);margin:3px 0;">${e.number}</div>
      <div style="font-size:0.78rem;color:var(--ink-muted);">${e.note}</div>
    </div>
  `).join("");
  document.getElementById("openSosBtn").addEventListener("click", () => sosModal.classList.add("open"));
  document.getElementById("closeSosBtn").addEventListener("click", () => sosModal.classList.remove("open"));
  sosModal.addEventListener("click", e => { if (e.target === sosModal) sosModal.classList.remove("open"); });

  const photoModal = document.getElementById("photoModal");
  document.getElementById("closePhotoBtn").addEventListener("click", () => photoModal.classList.remove("open"));
  photoModal.addEventListener("click", e => { if (e.target === photoModal) photoModal.classList.remove("open"); });

  // --- Export Personal Backup ---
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
