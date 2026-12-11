(() => {
  const D = window.TRIP_DATA;
  const EX = window.TRIP_EXTRAS || {};
  if (!D) return;

  // 1. Add Google Calendar (.ics) Export Button to Topbar
  const topActions = document.querySelector(".topbar-actions");
  if (topActions && !document.getElementById("exportIcsBtn")) {
    const icsBtn = document.createElement("button");
    icsBtn.type = "button";
    icsBtn.className = "btn-ghost-light";
    icsBtn.id = "exportIcsBtn";
    icsBtn.textContent = "📅 Calendar .ics";
    icsBtn.title = "Export all 19 days to Google Calendar / Apple Calendar";
    topActions.insertBefore(icsBtn, document.getElementById("exportBackupBtn"));

    icsBtn.addEventListener("click", () => {
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Michael Indonesia 2027//Gemini Travel Atlas//EN",
        "CALSCALE:GREGORIAN"
      ];
      D.days.forEach(d => {
        const dt = d.date.replace(/-/g, "");
        const nextDate = new Date(d.date + "T00:00:00Z");
        nextDate.setUTCDate(nextDate.getUTCDate() + 1);
        const dtEnd = nextDate.toISOString().slice(0, 10).replace(/-/g, "");
        const desc = `${d.summary}\\nMorning: ${d.morning}\\nAfternoon: ${d.afternoon}\\nEvening: ${d.evening}\\nTip: ${d.tip}`.replace(/,/g, "\\,");
        lines.push(
          "BEGIN:VEVENT",
          `UID:indo2027-day${d.idx}@gemini-atlas`,
          `DTSTART;VALUE=DATE:${dt}`,
          `DTEND;VALUE=DATE:${dtEnd}`,
          `SUMMARY:${d.base.toUpperCase()} · ${d.title.replace(/,/g, "\\,")}`,
          `DESCRIPTION:${desc}`,
          "END:VEVENT"
        );
      });
      lines.push("END:VCALENDAR");
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "michael-indonesia-2027.ics";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // 2. Inject Interactive Visual Trip Flow in Overview
  const ribbonWrap = document.querySelector(".journey-ribbon-wrap");
  if (ribbonWrap && !document.getElementById("tripFlowSection")) {
    const flowNodes = [
      { title: "CNS → DPS", sub: "25 Jan · JQ90 19:15", status: "Booked ✓", cls: "ok", view: "stays" },
      { title: "Ubud (5n)", sub: "Pundi Kaya Ubud", status: "Pay 9 Jan", cls: "warn", play: "ubud" },
      { title: "Padang Bai → Gili T", sub: "30 Jan · Fast Boat", status: "To Book", cls: "todo", view: "stays" },
      { title: "Gili Trawangan (5n)", sub: "Manta Dive Resort", status: "Confirmed ✓", cls: "ok", play: "gilit" },
      { title: "Gili Meno Hop", sub: "31 Jan–3 Feb window", status: "Day Trip", cls: "ok", play: "gilimeno" },
      { title: "Gili Air (5n)", sub: "Mowie's Deluxe Studio", status: "Fully Paid ✓", cls: "ok", play: "giliair" },
      { title: "Bangsal / Teluk Nare", sub: "9 Feb · Boat + Driver", status: "To Book", cls: "todo", view: "stays" },
      { title: "Kuta Lombok (3n)", sub: "Oasis Dune Villas", status: "50% Paid", cls: "warn", play: "kuta" },
      { title: "LOP → DPS → CNS", sub: "12 Feb · 8B5257 + JQ91", status: "5h35 Buffer ✓", cls: "ok", view: "stays" }
    ];

    const sec = document.createElement("div");
    sec.id = "tripFlowSection";
    sec.style.marginBottom = "26px";
    sec.innerHTML = `
      <div class="sec-head" style="margin-bottom:10px;">
        <div>
          <h2>Visual Trip Flow · Door-to-Door Status</h2>
          <p>Tap any leg to jump straight to its Play Page, bookings, or transfer desk.</p>
        </div>
      </div>
      <div class="flow-rail">
        ${flowNodes.map((n, idx) => `
          <button type="button" class="flow-node ${n.cls}" data-flow-play="${n.play || ""}" data-flow-view="${n.view || ""}">
            <div>
              <div style="font-weight:700;font-size:0.94rem;">${n.title}</div>
              <div style="font-size:0.77rem;color:var(--ink-muted);margin-top:2px;">${n.sub}</div>
            </div>
            <span class="badge ${n.cls === "ok" ? "badge-paid" : n.cls === "warn" ? "badge-partial" : "badge-pending"}">${n.status}</span>
          </button>
          ${idx < flowNodes.length - 1 ? `<div class="flow-arrow">→</div>` : ""}
        `).join("")}
      </div>
    `;
    ribbonWrap.insertAdjacentElement("afterend", sec);

    sec.querySelectorAll(".flow-node").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.flowPlay) {
          document.querySelector(`[data-view="play"]`)?.click();
          document.querySelector(`[data-play-dest="${btn.dataset.flowPlay}"]`)?.click();
        } else if (btn.dataset.flowView) {
          document.querySelector(`[data-view="${btn.dataset.flowView}"]`)?.click();
        }
      });
    });
  }

  // 3. Add Google Street View & Google Images Pills to Stay Cards
  document.querySelectorAll("#staysGrid .chapter-card").forEach((card, i) => {
    const stay = D.stays[i];
    if (!stay) return;
    const actionsRow = card.querySelector("div:last-child");
    if (!actionsRow) return;
    const sv = document.createElement("a");
    sv.href = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${encodeURIComponent(stay.coords.replace(/\s+/g, ""))}`;
    sv.target = "_blank";
    sv.rel = "noopener";
    sv.className = "g-pill";
    sv.textContent = "Street View ↗";

    const gi = document.createElement("a");
    gi.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(stay.name)}`;
    gi.target = "_blank";
    gi.rel = "noopener";
    gi.className = "g-pill";
    gi.textContent = "Google Images ↗";

    actionsRow.appendChild(sv);
    actionsRow.appendChild(gi);
  });

  // 4. Add Google Translate Live Bar in Bahasa Studio
  const langListArea = document.getElementById("langListArea");
  if (langListArea && !document.getElementById("gTranslateBox")) {
    const box = document.createElement("div");
    box.id = "gTranslateBox";
    box.className = "card";
    box.style.marginBottom = "16px";
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div style="flex:1;min-width:220px;">
          <strong style="font-size:0.9rem;">Custom Phrase → Google Translate (English to Indonesian)</strong>
          <div style="font-size:0.78rem;color:var(--ink-muted);">Type anything you need to say and open it directly in Google Translate.</div>
        </div>
        <div style="display:flex;gap:8px;flex:2;min-width:260px;flex-wrap:wrap;">
          <input type="text" id="gTransInput" class="search-input" placeholder="e.g., Where is the boat harbour?" style="flex:1;border-radius:10px;" />
          <a id="gTransLink" href="https://translate.google.com/?sl=en&tl=id" target="_blank" rel="noopener" class="btn-primary">Translate in Google ↗</a>
        </div>
      </div>
    `;
    langListArea.prepend(box);
    const inp = document.getElementById("gTransInput");
    const lnk = document.getElementById("gTransLink");
    inp.addEventListener("input", () => {
      lnk.href = `https://translate.google.com/?sl=en&tl=id&text=${encodeURIComponent(inp.value.trim())}`;
    });
  }

  // 5. Floating "Ask Gemini Concierge"
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "gemini-fab";
  fab.innerHTML = `<span>✦</span><span>Ask Gemini Concierge</span>`;
  document.body.appendChild(fab);

  const panel = document.createElement("div");
  panel.className = "gemini-panel";
  panel.innerHTML = `
    <div class="gemini-head">
      <div>
        <strong style="font-size:0.92rem;">✦ Gemini Trip Concierge</strong>
        <div style="font-size:0.72rem;color:#9eb5bc;">Knows your flights, stays, boats, loops &amp; food</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-ghost-light" id="geminiKeyBtn" style="padding:4px 9px;font-size:0.7rem;">API Key</button>
        <button type="button" class="btn-ghost-light" id="closeGeminiBtn" style="padding:4px 9px;font-size:0.7rem;">✕</button>
      </div>
    </div>
    <div id="geminiKeyBar" style="display:none;padding:10px 12px;background:var(--surface-alt);border-bottom:1px solid var(--border);font-size:0.78rem;">
      <div style="margin-bottom:6px;">Optional: paste a Google AI Studio key for live Gemini 2.5 Flash replies (stored locally only).</div>
      <div style="display:flex;gap:6px;">
        <input type="password" id="geminiApiInput" class="search-input" placeholder="AIza..." style="flex:1;padding:6px 10px;border-radius:8px;min-width:0;" />
        <button type="button" class="btn-primary" id="saveGeminiKeyBtn" style="padding:6px 12px;font-size:0.76rem;">Save</button>
      </div>
    </div>
    <div class="gemini-log" id="geminiLog">
      <div class="gemini-msg bot">Hi Michael! I know your 25 Jan – 12 Feb 2027 bookings, live music &amp; dance schedules (Ubud &amp; Kuta), walking rings around your stays, Medibank #726000387575 &amp; Gili cash tracker. Ask away!</div>
    </div>
    <div class="gemini-chips">
      <button type="button" class="gemini-chip" data-gq="Where Locals Eat Top 3">🏠 Where Locals Eat</button>
      <button type="button" class="gemini-chip" data-gq="Tonight's Live Music">🎵 Tonight's Live Music</button>
      <button type="button" class="gemini-chip" data-gq="Steps From My Stay">🚶 Steps From My Stay</button>
      <button type="button" class="gemini-chip" data-gq="Rain Plan Now">☔ Rain Plan Now</button>
      <button type="button" class="gemini-chip" data-gq="2027 Holidays & Ramadan">🌙 2027 Holidays</button>
      <button type="button" class="gemini-chip" data-gq="Open Driver Card">🚖 Driver Card</button>
      <button type="button" class="gemini-chip" data-gq="Gili Cash & ATMs">🏧 Gili Cash &amp; ATMs</button>
    </div>
    <form class="gemini-form" id="geminiForm">
      <input type="text" id="geminiInput" class="search-input" placeholder="Ask about your trip..." style="flex:1;min-width:0;border-radius:10px;" required />
      <button type="submit" class="btn-primary" style="padding:8px 14px;">Ask</button>
    </form>
  `;
  document.body.appendChild(panel);

  fab.addEventListener("click", () => panel.classList.toggle("open"));
  document.getElementById("closeGeminiBtn").addEventListener("click", () => panel.classList.remove("open"));
  document.getElementById("geminiKeyBtn").addEventListener("click", () => {
    const bar = document.getElementById("geminiKeyBar");
    bar.style.display = bar.style.display === "none" ? "block" : "none";
  });
  document.getElementById("saveGeminiKeyBtn").addEventListener("click", () => {
    const val = document.getElementById("geminiApiInput").value.trim();
    if (val) localStorage.setItem("indo2027_gemini_api_key", val);
    else localStorage.removeItem("indo2027_gemini_api_key");
    document.getElementById("geminiKeyBar").style.display = "none";
    addMsg("bot", val ? "Gemini API key saved locally. Live AI mode active!" : "API key cleared. Using fast offline trip engine.");
  });

  const log = document.getElementById("geminiLog");
  function addMsg(role, html) {
    const div = document.createElement("div");
    div.className = `gemini-msg ${role}`;
    div.innerHTML = html;
    log.appendChild(div);
    div.querySelectorAll("[data-gc-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nav = window.INDO_APP_NAV;
        if (!nav) return;
        const t = btn.dataset.gcJump;
        if (t.startsWith("day:")) nav.openDay(Number(t.split(":")[1]));
        else if (t.startsWith("play:")) nav.openPlay(t.split(":")[1]);
        else nav.openView(t);
        panel.classList.remove("open");
      });
    });
    log.scrollTop = log.scrollHeight;
  }

  function jumpBtn(target, label) {
    return `<div style="margin-top:8px;"><button type="button" class="gemini-chip" data-gc-jump="${target}" style="background:var(--ink-dark);color:#fff;">${label} →</button></div>`;
  }

  function getLiveState() {
    try { return JSON.parse(localStorage.getItem("indo2027_gemini_state_v3") || "{}"); } catch { return {}; }
  }

  function offlineAnswer(q) {
    const t = q.toLowerCase();
    const st = getLiveState();
    if (t.includes("locals eat") || t.includes("local eat") || t.includes("local warung") || t.includes("where locals") || t.includes("top 3")) {
      const top3 = D.localsEatTop3 || {};
      const sections = ["ubud", "gilit", "giliair", "kuta"].map(k => {
        const b = top3[k];
        if (!b) return "";
        const items = b.spots.map(s => `${s.rank}. <strong>${s.name}</strong> (${s.walk} · ${s.price})`).join(" · ");
        return `• <strong>${b.stay} (${b.dates}):</strong> ${items}`;
      }).filter(Boolean).join("<br/>");
      return `<strong>🏠 Top 3 Where the Locals Eat (All 4 Main Stays):</strong><br/>${sections}${jumpBtn("food", "Open Locals Eat Top 3")}`;
    }
    if (t.includes("no mas") || t.includes("cp lounge") || t.includes("jazz") || t.includes("laughing buddha") || t.includes("dance") || t.includes("kecak") || t.includes("legong") || t.includes("music") || t.includes("night") || t.includes("ashtari") || t.includes("surfer") || t.includes("bazar") || t.includes("tonight")) {
      const isKuta = t.includes("kuta") || t.includes("lombok") || t.includes("ashtari") || t.includes("surfer") || t.includes("bazar");
      const dayIndices = isKuta ? [15, 16, 17] : [1, 2, 3, 4];
      const summary = dayIndices.map(di => {
        const d = D.days[di];
        const ng = EX.nightlyGuide?.[di];
        if (!d || !ng) return "";
        const top = ng.music.slice(0, 2).map(m => `${m.venue} (${m.time})`).join(" · ");
        return `• <strong>${d.dow} ${d.label}:</strong> ${top}`;
      }).filter(Boolean).join("<br/>");
      return `<strong>${isKuta ? "Kuta Lombok Evenings &amp; Live Music (9–11 Feb)" : "Ubud Evenings, Dance &amp; Live Music (26–29 Jan)"}:</strong><br/>${summary}${isKuta ? "<br/><em>Note: Ramadan (~8 Feb) may shift live sets later; The Bus Bar is permanently closed.</em>" : ""}${jumpBtn(isKuta ? "play:kuta" : "play:ubud", isKuta ? "Open Kuta Nightlife & Map" : "Open Ubud Nightlife & Map")}`;
    }
    if (t.includes("near") || t.includes("walk") || t.includes("hanoman") || t.includes("spa") || t.includes("massage") || t.includes("steps") || t.includes("around")) {
      const isKuta = t.includes("kuta") || t.includes("oasis") || t.includes("lombok");
      const hub = EX.nearbyHubs?.[isKuta ? "kuta" : "ubud"];
      if (hub) {
        const ringList = hub.rings.map(r => `• <strong>${r.ring}:</strong> ${r.spots.map(s => s.name).join(", ")}`).join("<br/>");
        return `<strong>Steps From ${hub.anchor}:</strong><br/>${ringList}${jumpBtn(isKuta ? "play:kuta" : "play:ubud", "Open Proximity Rings")}`;
      }
    }
    if (t.includes("driver") || t.includes("card") || t.includes("address")) {
      if (window.INDO_OPEN_DRIVER_CARD) setTimeout(() => window.INDO_OPEN_DRIVER_CARD(), 150);
      return `Opening your fullscreen Indonesian <strong>Show-to-Driver Card</strong> (8 stops including Pundi Kaya Ubud, Padang Bai Jl. Silayukti, Bangsal vs Teluk Nare &amp; Oasis Dune Villas).`;
    }
    if (t.includes("holiday") || t.includes("ramadan") || t.includes("cny") || t.includes("nyepi") || t.includes("galungan")) {
      const hols = (EX.holidays2027 || []).map(h => `• <strong>${h.date}:</strong> ${h.name} — ${h.impact}`).join("<br/>");
      return `<strong>2027 Cultural &amp; Holiday Watch:</strong><br/>${hols}${jumpBtn("overview", "View Holidays on Atlas")}`;
    }
    if (t.includes("dps") || t.includes("esim") || t.includes("telkomsel") || t.includes("arrival") || t.includes("autogate") || t.includes("grab")) {
      return `<strong>DPS Arrival &amp; Connectivity (25 Jan · 21:55):</strong><br/>• <strong>All Indonesia QR:</strong> Free at allindonesia.imigrasi.go.id (22–25 Jan) — enter e-VOA # for DPS Autogates (Regency: Kab. Gianyar).<br/>• <strong>DPS Pickup:</strong> Walk ~400m past touts to GrabCar / Gojek Lounge (~Rp 350k–450k to Ubud).<br/>• <strong>eSIM:</strong> Use Telkomsel-routed eSIM (mandatory for Gilis &amp; South Lombok).${jumpBtn("prep", "Open 2027 Field Intel")}`;
    }
    if (t.includes("insurance") || t.includes("medibank") || t.includes("policy")) {
      return `<strong>Medibank Travel Insurance · Confirmed &amp; Paid ✓</strong><br/>• <strong>Plan:</strong> International Comprehensive Single Trip<br/>• <strong>Policy #:</strong> 726000387575<br/>• <strong>Dates:</strong> 25 Jan – 14 Feb 2027 (+1 extra buffer day)<br/>• <strong>24/7 Support:</strong> 1300 637 323${jumpBtn("prep", "Open Prep & Insurance")}`;
    }
    if (t.includes("rain") || t.includes("10 feb") || t.includes("11 feb")) {
      return `<strong>Wet-Season Backups:</strong><br/>• <strong>10 Feb (East Loop):</strong> ${EX.rainBackups[16]}<br/>• <strong>11 Feb (West Loop):</strong> ${EX.rainBackups[17]}${jumpBtn("day:16", "Open 10 Feb Day Tab")}`;
    }
    if (t.includes("atm") || t.includes("cash") || t.includes("mowie")) {
      const m = D.stays.find(s => s.id === "giliair");
      const spent = (st.giliCashSpent || []).reduce((a, x) => a + Number(x.idr || 0), 0);
      return `<strong>Gili Cash &amp; ATMs near Mowie's:</strong><br/>• <strong>Cash Burn Logged:</strong> Rp ${spent.toLocaleString()} / Rp 4,500,000<br/>${m.atms.map(a => `• ${a.name} (${a.note})`).join("<br/>")}<br/>Tip: Withdraw <strong>IDR 3,000,000</strong> in Ubud on Fri 29 Jan before crossing.${jumpBtn("budget", "Open Cash Burn Tracker")}`;
    }
    if (t.includes("boat") || t.includes("padang") || t.includes("ekajaya") || t.includes("bluewater")) {
      return `<strong>Padang Bai → Gili T (30 Jan):</strong><br/>• <strong>Your Preferred Pick:</strong> ${st.preferredBoat || "BlueWater Express"}<br/>• <strong>Check-in:</strong> 1h early on Jalan Silayukti (~Rp 30k + Rp 20k cash port fees)<br/>• <strong>BlueWater 10:15:</strong> AUD 84.50 / IDR 859k · <strong>Ekajaya 09:00:</strong> AUD 53.06 / IDR 650k.${jumpBtn("stays", "Open Boat Desk & Tracker")}`;
    }
    if (t.includes("12 feb") || t.includes("flight") || t.includes("buffer") || t.includes("lop") || t.includes("jq91")) {
      return `<strong>12 Feb LOP → DPS → Cairns:</strong><br/>• 14:00 target pickup at Oasis Dune Villas<br/>• 16:50 TransNusa <strong>8B5257</strong> → 17:35 DPS (AUD 77 booked)<br/>• <strong>5h 35m buffer</strong> before 23:10 Jetstar <strong>JQ91</strong> (target 20:10 check-in). Separate tickets — collect bags &amp; re-check in.${jumpBtn("day:18", "Open 12 Feb Day Tab")}`;
    }
    if (t.includes("shortlist") || t.includes("saved")) {
      const sl = D.food.filter(f => (st.shortlist || []).includes(f.id));
      return sl.length ? `<strong>Your Food Shortlist (${sl.length}):</strong><br/>${sl.map(f => `• ${f.name} (${f.dest.toUpperCase()})`).join("<br/>")}${jumpBtn("food", "Open Food Shortlist")}` : `Your food shortlist is empty — tap <strong>+ Shortlist</strong> on any venue!${jumpBtn("food", "Browse Food & Markets")}`;
    }
    if (t.includes("warung") || t.includes("food") || t.includes("kuta") || t.includes("oasis") || t.includes("market")) {
      return `<strong>Kuta Lombok Eats near Oasis:</strong><br/>• Breakfast 07:00: <strong>NOHI</strong> (4 min walk)<br/>• 17:00–19:00: <strong>Ramadan Street Food</strong><br/>• Backups: <strong>Warung Flora</strong> (550 m), <strong>Warung Ombak</strong> (600 m), <strong>Warung Rezeki</strong> (30k–40k), <strong>Warung Bu De</strong> (25k–50k).${jumpBtn("food", "Open Food & Markets")}`;
    }
    const dayMatch = D.days.find(d => `${d.label} ${d.title} ${d.summary}`.toLowerCase().includes(t));
    if (dayMatch) {
      return `<strong>${dayMatch.dow} ${dayMatch.label} — ${dayMatch.title}</strong><br/>${dayMatch.summary}<br/><em>Tip:</em> ${dayMatch.tip}${jumpBtn(`day:${dayMatch.idx}`, `Open Day ${dayMatch.idx + 1} Studio`)}`;
    }
    const foodMatch = D.food.find(f => `${f.name} ${f.tryDish}`.toLowerCase().includes(t));
    if (foodMatch) {
      return `<strong>${foodMatch.name}</strong> (${foodMatch.dest.toUpperCase()} · ${foodMatch.budget})<br/>${foodMatch.why} Try: ${foodMatch.tryDish}${jumpBtn("food", "Open Food & Markets")}`;
    }
    return `I checked your 2027 trip data! Try asking about <strong>"2027 Holidays"</strong>, <strong>"Driver Card"</strong>, <strong>"DPS & eSIM"</strong>, <strong>"Gili Cash & ATMs"</strong>, <strong>"Padang Bai boats"</strong>, or your <strong>"shortlist"</strong>.`;
  }

  async function handleQuery(q) {
    addMsg("user", q.replace(/</g, "&lt;"));
    const key = localStorage.getItem("indo2027_gemini_api_key");
    if (!key) {
      addMsg("bot", offlineAnswer(q));
      return;
    }
    try {
      const st = getLiveState();
      const ctx = JSON.stringify({
        meta: D.meta,
        stays: D.stays.map(s => ({ name: s.name, dates: s.dates, status: s.status, price: s.price })),
        flights: D.flights,
        holidays2027: EX.holidays2027,
        preferredBoat: st.preferredBoat,
        shortlistCount: (st.shortlist || []).length,
        kutaLoops: D.kutaLoops.driverBudget,
        localsEatTop3: D.localsEatTop3,
        nightlyGuide: Object.fromEntries(Object.entries(EX.nightlyGuide || {}).map(([k, v]) => [k, { base: v.base, headline: v.headline, music: v.music.map(m => `${m.venue} (${m.genre} · ${m.time})`) }])),
        nearbyHubs: Object.fromEntries(Object.entries(EX.nearbyHubs || {}).map(([k, v]) => [k, { anchor: v.anchor, rings: v.rings.map(r => ({ ring: r.ring, spots: r.spots.map(s => s.name) })) }]))
      });
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are Michael's concise Indonesia 2027 trip concierge. Context: ${ctx}\nQuestion: ${q}` }] }]
        })
      });
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      addMsg("bot", reply ? reply.replace(/\n/g, "<br/>") : offlineAnswer(q));
    } catch {
      addMsg("bot", offlineAnswer(q));
    }
  }

  panel.querySelectorAll(".gemini-chip").forEach(c => {
    c.addEventListener("click", () => handleQuery(c.dataset.gq));
  });
  document.getElementById("geminiForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = document.getElementById("geminiInput");
    const q = inp.value.trim();
    if (!q) return;
    inp.value = "";
    handleQuery(q);
  });
})();
