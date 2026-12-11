// Indonesia 2027 — Interactive Travel Atlas Dataset
// All trip details preserved from Michael's verified 2027 plan.

window.TRIP_DATA = {
  meta: {
    title: "Indonesia 2027",
    subtitle: "Bali, Gili Islands & Kuta Lombok",
    dates: "25 Jan – 12 Feb 2027",
    homeArrival: "13 Feb 2027 · 05:45 Cairns",
    nights: 18,
    bases: 4,
    departureISO: "2027-01-25T19:15:00+10:00",
    driveFolderUrl: "https://drive.google.com/drive/folders/1dDb882d--WBy5I_1qFK2uuyF270apvfh",
    defaultAudToIdr: 10350,
    weatherCoords: {
      ubud: { name: "Ubud", lat: -8.5069, lng: 115.2625 },
      gilit: { name: "Gili Trawangan", lat: -8.3506, lng: 116.0411 },
      giliair: { name: "Gili Air", lat: -8.362, lng: 116.083 },
      kuta: { name: "Kuta Lombok", lat: -8.8855, lng: 116.2731 }
    }
  },

  routeNodes: [
    { id: "cns", label: "Cairns (CNS)", dates: "25 Jan / 13 Feb", type: "airport", x: 92, y: 78, summary: "Depart 25 Jan 19:15 (JQ90) · Return 13 Feb 05:45 (JQ91)" },
    { id: "dps", label: "Denpasar (DPS)", dates: "25 Jan & 12 Feb", type: "airport", x: 18, y: 62, summary: "Arrive 25 Jan 21:55 · Return 12 Feb 17:35 → 23:10 (5h35 buffer)" },
    { id: "ubud", label: "Ubud", dates: "25–30 Jan · 5 nights", type: "base", baseId: "ubud", x: 24, y: 42, summary: "Pundi Kaya Ubud · Suite with Private Pool · Rice walks, specialty coffee, ARMA, cooking or rafting" },
    { id: "padangbai", label: "Padang Bai", dates: "30 Jan", type: "port", x: 38, y: 50, summary: "Outward fast-boat departure port (compare 09:00 Ekajaya vs 10:15 BlueWater)" },
    { id: "gilit", label: "Gili Trawangan", dates: "30 Jan–4 Feb · 5 nights", type: "base", baseId: "gilit", x: 52, y: 30, summary: "Manta Dive Resort · Reef dives, Biorock snorkel, sunset cycling, Pasar Seni" },
    { id: "gilimeno", label: "Gili Meno", dates: "Optional day trip", type: "daytrip", x: 60, y: 26, summary: "Nest underwater statues, Le Pirate / Toofeys / Bubbles, Salt Lake" },
    { id: "giliair", label: "Gili Air", dates: "4–9 Feb · 5 nights", type: "base", baseId: "giliair", x: 68, y: 31, summary: "Mowie's Deluxe Studio (Fully Paid) · Village lanes, Pituq, CNY 6 Feb" },
    { id: "bangsal", label: "Bangsal / Teluk Nare", dates: "9 Feb", type: "port", x: 76, y: 42, summary: "Mainland Lombok harbour transfer to private driver south" },
    { id: "kuta", label: "Kuta Lombok", dates: "9–12 Feb · 3 nights", type: "base", baseId: "kuta", x: 77, y: 74, summary: "Oasis Dune Villas (50% deposit paid) · East & West coast beach loops, NOHI" },
    { id: "lop", label: "Lombok Airport (LOP)", dates: "12 Feb", type: "airport", x: 72, y: 60, summary: "TransNusa 8B5257 departs 16:50 → DPS 17:35 (AUD 77 booked)" }
  ],

  stays: [
    {
      id: "ubud",
      name: "Pundi Kaya Ubud",
      location: "Petulu, Ubud, Bali",
      address: "No.93 Jalan Jero Gadung, Petulu, Ubud 80571",
      dates: "25–30 Jan 2027",
      nights: 5,
      checkIn: "2027-01-25",
      checkOut: "2027-01-30",
      room: "Suite with Private Pool (80 m²)",
      price: "AUD 516 total including taxes and breakfast",
      status: "Booked · Free cancel before 11 Jan 2027",
      statusTone: "confirmed",
      paymentNote: "Pay nothing until 9 Jan 2027. Late arrival around 23:30 to midnight on 25 Jan to arrange with the property.",
      highlights: "Suite with Private Pool (80 m²) · Breakfast included · Quiet Petulu lane ~10 min walk to Ubud center",
      image: "assets/scene-1.jpg",
      propertyUrl: "https://www.booking.com/hotel/id/pundi-kaya.html",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Pundi+Kaya+Ubud+Jalan+Jero+Gadung",
      coords: "-8.5005, 115.2665",
      contactNote: "Message via Booking.com app to arrange late arrival (23:30–00:00) on 25 Jan 2027.",
      atms: [
        { name: "Maybank ATM KCP Ubud", note: "4 min walk (300 m) south on Jl. Hanoman · 24h listed", gmaps: "https://www.google.com/maps/search/?api=1&query=Maybank+ATM+KCP+Ubud", amaps: "https://maps.apple.com/?q=Maybank%20ATM%20KCP%20Ubud" },
        { name: "BCA ATM · Jalan Hanoman", note: "Bank-operated alternative on Jl. Hanoman", gmaps: "https://www.google.com/maps/search/?api=1&query=BCA+ATM+Jalan+Hanoman+Ubud", amaps: "https://maps.apple.com/?q=BCA%20ATM%20Jalan%20Hanoman%20Ubud" },
        { name: "CIMB Niaga ATM · Monkey Forest", note: "Backup near Monkey Forest", gmaps: "https://www.google.com/maps/search/?api=1&query=CIMB+Niaga+ATM+Monkey+Forest+Ubud", amaps: "https://maps.apple.com/?q=CIMB%20Niaga%20ATM%20Monkey%20Forest%20Ubud" }
      ]
    },
    {
      id: "gilit",
      name: "Manta Dive Gili Trawangan Resort",
      location: "Gili Trawangan, Lombok Utara",
      address: "Jl. Pantai Trawangan, Gili Trawangan, Lombok Utara 83352",
      dates: "30 Jan – 4 Feb 2027",
      nights: 5,
      checkIn: "2027-01-30",
      checkOut: "2027-02-04",
      room: "Resort room (confirm exact type from full booking)",
      price: "Confirmed in screenshot · Add exact total from full confirmation",
      status: "Confirmed · Free cancellation",
      statusTone: "confirmed",
      paymentNote: "Ask how luggage gets from the harbour to the property (prefer walking/wheeling over cidomo horse carts).",
      highlights: "East-side strip · On-site dive & snorkel centre · 1 min walk to Sama Sama & Kayu Café",
      image: "assets/scene-2.jpg",
      propertyUrl: "https://manta-dive.com/manta-dive-resort-gili-trawangan/",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Manta+Dive+Gili+Trawangan+Resort",
      coords: "-8.3526, 116.0445",
      whatsapp: "+62 812-3788-9378",
      phone: "+62 812-3788-9378",
      email: "bookings@manta-dive.com",
      contactNote: "WhatsApp for check-in, harbour luggage & dive/snorkel bookings.",
      atms: [
        { name: "ATM CIMB Niaga 7Mart Gili T", note: "3 min walk (210 m) south on east-side main strip", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+CIMB+Niaga+7Mart+Gili+Trawangan", amaps: "https://maps.apple.com/?q=ATM%20CIMB%20Niaga%207Mart%20Gili%20Trawangan" },
        { name: "ATM Mandiri Gili Trawangan", note: "Main strip alternative", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+Mandiri+Gili+Trawangan", amaps: "https://maps.apple.com/?q=ATM%20Mandiri%20Gili%20Trawangan" },
        { name: "ATM BCA Coco Mart Express", note: "Backup near Coco Mart", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+BCA+Coco+Mart+Express+Gili+Trawangan", amaps: "https://maps.apple.com/?q=ATM%20BCA%20Coco%20Mart%20Express%20Gili%20Trawangan" }
      ]
    },
    {
      id: "giliair",
      name: "Mowie's Gili Air · Deluxe Studio",
      location: "Gili Air, Lombok Utara",
      address: "Mowie's Gili Air, Southwest Coast, Lombok Utara 83352",
      dates: "4–9 Feb 2027",
      nights: 5,
      checkIn: "2027-02-04",
      checkOut: "2027-02-09",
      room: "Deluxe Studio · 40 m², king bed, AC, seating area & garden views",
      price: "FULLY PAID (confirmed 22 Nov 2026)",
      status: "Confirmed · Fully Paid",
      statusTone: "paid",
      paymentNote: "Beachfront café & sunset dining on site. Chinese New Year falls 6 Feb; Ramadan transition starts ~8 Feb.",
      highlights: "Southwest sunset beachfront · 2 min to Gili Lumbung · Slow island mornings",
      image: "assets/scene-3.jpg",
      propertyUrl: "https://mowiesgiliair.com/bungalow/deluxe-studio",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Mowies+Gili+Air",
      coords: "-8.3621, 116.0772",
      whatsapp: "+62 812-3665-7225",
      manageWhatsapp: "+62 819-9901-1330",
      phone: "+62 812-3665-7225",
      contactNote: "WhatsApp +62 812-3665-7225 (stay & restaurant) or +62 819-9901-1330 (manage booking).",
      atms: [
        { name: "ATM Mandiri MTR HT Ocean5", note: "9 min walk (650 m) near southern harbour · 24h listed", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+Mandiri+MTR+HT+OCEAN5BUNGALOW+Gili+Air", amaps: "https://maps.apple.com/?q=ATM%20Mandiri%20MTR%20HT%20OCEAN5BUNGALOW%20Gili%20Air" },
        { name: "CIMB Niaga ATM · Gili Air Harbour", note: "Harbour area alternative", gmaps: "https://www.google.com/maps/search/?api=1&query=CIMB+Niaga+ATM+Gili+Air+Harbour", amaps: "https://maps.apple.com/?q=CIMB%20Niaga%20ATM%20Gili%20Air%20Harbour" },
        { name: "BNI ATM · Gili Air village", note: "Village area backup", gmaps: "https://www.google.com/maps/search/?api=1&query=BNI+ATM+Gili+Air+village", amaps: "https://maps.apple.com/?q=BNI%20ATM%20Gili%20Air%20village" }
      ]
    },
    {
      id: "kuta",
      name: "Oasis Dune Villas · Villa Single 1 Bedroom",
      location: "Kuta Lombok, Central Lombok",
      address: "Kuta, Pujut, Central Lombok 83573 · Phone: +62 823 2671 2775",
      dates: "9–12 Feb 2027",
      nights: 3,
      checkIn: "2027-02-09",
      checkOut: "2027-02-12",
      room: "Villa Single 1 bedroom · 90 m², double bed",
      price: "Total IDR 4,350,000 · Paid IDR 2,175,000 (50%) · Remaining IDR 2,175,000",
      status: "Booked · 50% Deposit Paid",
      statusTone: "partial",
      paymentNote: "50% deposit paid by card 23 Nov 2026. Confirm balance due date, payment method & driver meeting point.",
      highlights: "4 min walk (300 m) to NOHI breakfast · Base for East & West beach loops · Replaces Sanur",
      image: "assets/scene-4.jpg",
      propertyUrl: "https://www.oasisdunevillas.com/room/villa-single-1-bedroom?info%5Barrival_date%5D=09%2F02%2F2027&info%5Bdeparture_date%5D=12%2F02%2F2027",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Oasis+Dune+Villas+Kuta+Lombok",
      coords: "-8.885528, 116.273083",
      whatsapp: "+62 823-2671-2775",
      phone: "+62 823-2671-2775",
      contactNote: "WhatsApp reception to confirm IDR 2,175,000 balance due date & driver arrival.",
      atms: [
        { name: "ATM Maybank Matcha Spa", note: "5 min walk (400 m) on Jl. Raya Kuta · Closes ~19:30!", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+Maybank+Matcha+Spa+Kuta+Lombok", amaps: "https://maps.apple.com/?q=ATM%20Maybank%20Matcha%20Spa%20Kuta%20Lombok" },
        { name: "ATM Mandiri · Jl Raya Kuta", note: "Farther along Jl. Raya Kuta", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+Mandiri+Jl+Raya+Kuta+Lombok", amaps: "https://maps.apple.com/?q=ATM%20Mandiri%20Jl%20Raya%20Kuta%20Lombok" },
        { name: "ATM Link · Alfamart Pariwisata", note: "BRI-BNI-Mandiri-BTN network", gmaps: "https://www.google.com/maps/search/?api=1&query=ATM+LINK+Alfamart+Pariwisata+Kuta+Lombok", amaps: "https://maps.apple.com/?q=ATM%20LINK%20Alfamart%20Pariwisata%20Kuta%20Lombok" }
      ]
    }
  ],

  flights: [
    {
      id: "jq90",
      code: "JQ90",
      airline: "Jetstar · Airbus A320 · Starter Plus",
      route: "Cairns (CNS) → Bali (DPS)",
      date: "Monday 25 January 2027",
      departTime: "19:15 CNS",
      arriveTime: "21:55 DPS",
      duration: "4h 40m",
      baggage: "7 kg carry-on · 20 kg checked · Meal included",
      status: "Booked",
      note: "Cairns is 2 hours ahead of Bali (WITA UTC+8). Prearrange driver for late-night (23:30–00:00) check-in at Pundi Kaya Ubud.",
      url: "https://www.jetstar.com/au/en/check-in",
      statusUrl: "https://www.flightaware.com/live/flight/JST90",
      phoneAu: "131 538",
      phoneId: "00180 3852 9779",
      phoneOverseas: "+61 3 9645 5999",
      contactUrl: "https://www.jetstar.com/au/en/help/contact-numbers",
      contactNote: "No WhatsApp — 24/7 phone (131 538 AU / +61 3 9645 5999 overseas) or Live Chat."
    },
    {
      id: "8b5257",
      code: "8B5257",
      airline: "TransNusa · Direct Economy",
      route: "Lombok (LOP) → Bali (DPS)",
      date: "Friday 12 February 2027",
      departTime: "16:50 LOP",
      arriveTime: "17:35 DPS",
      duration: "45m",
      baggage: "Check ticket — do NOT assume 20 kg transfers automatically",
      status: "Booked · AUD 77.00",
      note: "Booked via Booking.com (23 Nov 2026). Leaves a 5h 35m scheduled connection gap before JQ91. Separate tickets = no protected connection; collect bags & re-check in.",
      url: "https://www.transnusa.co.id/en/products/baggage",
      statusUrl: "https://www.flightaware.com/live/flight/TNU5257",
      whatsapp: "+62 21 6310888",
      phone: "+62 21 6310888",
      contactUrl: "https://www.transnusa.co.id/en/contact",
      contactNote: "Official Call & WhatsApp +62 21 6310888 (09:00–17:00 WIB Jakarta Time)."
    },
    {
      id: "jq91",
      code: "JQ91",
      airline: "Jetstar · Airbus A320 · Starter Plus",
      route: "Bali (DPS) → Cairns (CNS)",
      date: "Friday 12 February 2027",
      departTime: "23:10 DPS",
      arriveTime: "05:45 CNS (Sat 13 Feb)",
      duration: "4h 35m",
      baggage: "1 carry-on item · 20 kg checked · Meal included",
      status: "Booked",
      note: "Target international check-in at 20:10 (3 hours prior). Covered by Medibank International Comprehensive Policy #726000387575 through 14 Feb 2027 (+1 extra buffer day).",
      url: "https://www.jetstar.com/au/en/help/baggage-transfers",
      statusUrl: "https://www.flightaware.com/live/flight/JST91",
      phoneAu: "131 538",
      phoneId: "00180 3852 9779",
      phoneOverseas: "+61 3 9645 5999",
      contactUrl: "https://www.jetstar.com/au/en/help/contact-numbers",
      contactNote: "No WhatsApp — 24/7 phone (+61 3 9645 5999 overseas / 00180 3852 9779 ID) or Live Chat."
    }
  ],

  insurance: {
    provider: "Medibank Travel Insurance",
    plan: "International Comprehensive Single Trip",
    policyNumber: "726000387575",
    dates: "25 Jan 2027 – 14 Feb 2027",
    status: "Confirmed · Fully Paid",
    traveller: "Michael Stewart (age 49 · QLD)",
    email: "michaelrstewart@yahoo.com",
    supportPhone: "1300 637 323",
    enquiriesAu: "1300 362 544",
    enquiriesOverseas: "+61 2 8907 5020",
    emergencyOverseas: "+61 2 8907 5672",
    contactUrl: "https://www.medibank.com.au/travel-insurance/contact/",
    note: "Includes an extra buffer day on 14 Feb 2027 after 13 Feb Cairns arrival. No WhatsApp for Travel Insurance — use 24/7 phone."
  },

  banks: [
    {
      name: "ANZ Bank Australia",
      lostCardAu: "1800 033 844",
      lostCardOverseas: "+61 3 8699 6955",
      contactUrl: "https://www.anz.com.au/support/online-banking/manage-your-card/lost-stolen-card/",
      note: "No WhatsApp — use 'Message Us' in the ANZ App or 24/7 overseas phone (+61 3 8699 6955, reverse charge via landline operator)."
    }
  ],

  airportDayTimeline: [
    { time: "14:00", title: "Target Oasis Dune Villas pickup", detail: "Driver to confirm. Allow 45–60 min road buffer to Lombok International Airport (LOP)." },
    { time: "14:45–14:50", title: "Arrive Lombok Airport (LOP)", detail: "About 2 hours before TransNusa 8B5257 departure. Confirm baggage allowance on ticket." },
    { time: "16:50 → 17:35", title: "Flight TransNusa 8B5257 (LOP → DPS)", detail: "45-min direct flight (AUD 77 booked). Check flight status before leaving Kuta." },
    { time: "17:35 – 20:10", title: "DPS Baggage & Terminal Transfer", detail: "5h 35m total gap. Collect domestic luggage, walk to international terminal, have dinner." },
    { time: "20:10", title: "Target DPS International Check-in", detail: "3 hours before JQ91. Verify actual bag-drop & gate deadlines on Jetstar ticket." },
    { time: "23:10 → 05:45", title: "Flight Jetstar JQ91 (DPS → CNS)", detail: "Overnight flight home, arriving Cairns Saturday 13 Feb at 05:45." }
  ],

  days: [
    { idx: 0, date: "2027-01-25", label: "25 Jan", dow: "Mon", base: "ubud", tag: "FLIGHT", title: "Arrive & transfer to Ubud", summary: "19:15 Cairns departure (JQ90) → 21:55 Bali arrival. Prearranged driver to Pundi Kaya Ubud.", morning: "Pack carry-on with toiletries & spare shirt; download offline maps.", afternoon: "19:15 depart Cairns International (JQ90).", evening: "21:55 land DPS · Clear immigration (e-VOA + All Indonesia QR) → late check-in (23:30–00:00) at Pundi Kaya Ubud.", tip: "Arrange late arrival (23:30–00:00) with Pundi Kaya Ubud in advance." },
    { idx: 1, date: "2027-01-26", label: "26 Jan", dow: "Tue", base: "ubud", tag: "SETTLE IN", title: "Coffee & a gentle Ubud day", summary: "Sleep in after late arrival. SUKA brunch, ARMA Museum & gardens, flexible afternoon.", morning: "Sleep in · Breakfast by the pool or brunch & flat white at SUKA Ubud.", afternoon: "ARMA Museum & gardens (great rain-day anchor; check workshop schedule).", evening: "Optional CP Lounge acoustic (17:45–20:45) or band (21:00–23:45).", tip: "Confirm exact car access & pickup point on Jalan Jero Gadung, Petulu." },
    { idx: 2, date: "2027-01-27", label: "27 Jan", dow: "Wed", base: "ubud", tag: "EXPLORE", title: "Rice fields & Indonesian flavours", summary: "Early Subak Juwuk Manis / Sweet Orange walk, Seniman Coffee Studio, Hujan Locale dinner.", morning: "Early light walk along Subak Juwuk Manis / Sweet Orange rice-field paths.", afternoon: "Seniman Coffee Studio (filter Indonesian beans) · Slow afternoon or Jalan Gautama wander.", evening: "Special Indonesian dinner at Hujan Locale (ask about keroncong music nights).", tip: "Keep an indoor option ready for afternoon wet-season rain." },
    { idx: 3, date: "2027-01-28", label: "28 Jan", dow: "Thu", base: "ubud", tag: "EXPLORE", title: "Choose your active day", summary: "Pick ONE: Ayung River rafting with Sobek OR a driver outing to Gunung Kawi Tampaksiring.", morning: "Ayung River rafting (arranged pickup) OR private driver to Gunung Kawi rock-cut shrines.", afternoon: "Rest & casual warung lunch (Kedai D'Sawah or central Ubud).", evening: "Optional CP Lounge acoustic/band if energy allows.", tip: "Avoid packing both rafting and Gunung Kawi into one day; paths can be slippery." },
    { idx: 4, date: "2027-01-29", label: "29 Jan", dow: "Fri", base: "ubud", tag: "EXPLORE", title: "Cook, wander & pack for islands", summary: "Casa Luna shared cooking class or Campuhan Ridge Walk. Withdraw island cash.", morning: "Campuhan Ridge Walk (cool morning) OR Casa Luna market tour & cooking class.", afternoon: "Pack for Gili crossing · Confirm Padang Bai boat terminal, luggage rules & 07:15 pickup.", evening: "Withdraw IDR 3,000,000 starting island cash balance (less cash held). Early night.", tip: "Prepare dry bag for electronics & documents before tomorrow's boat." },
    { idx: 5, date: "2027-01-30", label: "30 Jan", dow: "Sat", base: "gilit", tag: "TRANSFER", title: "Ubud → Padang Bai → Gili T", summary: "Morning transfer to Padang Bai port, fast boat to Gili Trawangan. Check in Manta Dive.", morning: "~07:15 pickup → Padang Bai port · Compare 09:00 Ekajaya vs 10:15 BlueWater Express.", afternoon: "Arrive Gili T harbour (~10:30–11:45) · Walk/wheel bags to Manta Dive Resort.", evening: "Settle in · Optional Sama Sama Reggae Bar (1 min walk / 51 m).", tip: "Budget ~IDR 10,000 harbour/environmental levy; avoid horse carts for luggage." },
    { idx: 6, date: "2027-01-31", label: "31 Jan", dow: "Sun", base: "gilit", tag: "ISLAND TIME", title: "Coffee, reef & island light", summary: "Kayu Café breakfast, guided dive or snorkel via Manta Dive, east-side walk & Pasar Seni.", morning: "Kayu Café & bakery · Ask Manta Dive about current reef & turtle snorkel/dive conditions.", afternoon: "Guided reef trip or east-coast drift · Walk east-side promenade.", evening: "Pasar Seni night market dinner (agree total price before ordering seafood) · Optional Sama Sama.", tip: "Low tide means sharp coral entries — pack water shoes." },
    { idx: 7, date: "2027-02-01", label: "1 Feb", dow: "Mon", base: "gilit", tag: "ISLAND TIME", title: "Beyond the main strip", summary: "Slow inland & north-coast cycle loop with photo stops and west-coast sunset.", morning: "Rent bike (~IDR 50k/24h) · Ride inland lanes & north-coast quiet beaches.", afternoon: "Optional Gili Meno day-trip window (31 Jan–3 Feb) or Pearl Beach / west coast.", evening: "Sunset Point / The Exile · Bring bike lights if returning after dark.", tip: "Walk bikes over soft north-beach sand sections." },
    { idx: 8, date: "2027-02-02", label: "2 Feb", dow: "Tue", base: "gilit", tag: "ISLAND TIME", title: "A reef with a purpose", summary: "Gili Eco Trust Biorock coral-restoration eco-snorkel, Coffee & Thyme, open afternoon.", morning: "Gili Eco Trust Biorock eco-snorkel (~1.5h guided conservation tour).", afternoon: "Coffee & Thyme (Trawangan branch) · Free afternoon, nothing needs to be booked.", evening: "Casual inland warung (WARUNGAN or WAJAN) · Optional Sama Sama.", tip: "Never touch coral or chase sea turtles." },
    { idx: 9, date: "2027-02-03", label: "3 Feb", dow: "Wed", base: "gilit", tag: "ISLAND TIME", title: "Cook or keep it open", summary: "Optional Gili Cooking Classes or beach day. Pesona Lounge dinner. Confirm Gili Air boat.", morning: "Beach morning or Gili Cooking Classes (2–3h shared Indonesian session).", afternoon: "Confirm tomorrow's Gili T → Gili Air speedboat/hopper at the harbour office.", evening: "Pesona Lounge (Indian & cocktails) · Early night before transfer.", tip: "Ask before photographing people or religious activities." },
    { idx: 10, date: "2027-02-04", label: "4 Feb", dow: "Thu", base: "giliair", tag: "TRANSFER", title: "Across to Gili Air", summary: "Check out Manta Dive, short boat to Gili Air, check in Mowie's Deluxe Studio (Fully Paid).", morning: "08:30 check out Manta Dive · ~10:00 public speedboat (~15 min) or Island Hopper (~30 min).", afternoon: "Arrive Gili Air harbour → walk to Mowie's southwest coast · Check in Deluxe Studio.", evening: "Mowie's sunset acoustic & dinner, or Gili Lumbung (2 min walk).", tip: "Ask harbour office for current timetable & all-in fare." },
    { idx: 11, date: "2027-02-05", label: "5 Feb", dow: "Fri", base: "giliair", tag: "ISLAND TIME", title: "Coffee & village life", summary: "Gili Coffee Roasters, village lanes walk, Warung Kampung, Mowie's sunset. CNY collective leave.", morning: "Gili Coffee Roasters · Walk inland village lanes (wear shirt away from beach).", afternoon: "Warung Kampung for local Indonesian lunch · Relax by southwest shallows.", evening: "Mowie's sunset or Gili Lumbung (reconfirm holiday-weekend programme).", tip: "5 Feb is Indonesian Chinese New Year collective leave — confirm any bookings." },
    { idx: 12, date: "2027-02-06", label: "6 Feb", dow: "Sat", base: "giliair", tag: "ISLAND TIME", title: "Creative island day · Chinese New Year", summary: "Pituq Café breakfast, painting/creative workshop, plant-based lunch. CNY public holiday.", morning: "Pituq Café coffee & plant-based breakfast · Browse neighbouring creative shops.", afternoon: "Pituq painting or creative workshop · Slow afternoon.", evening: "Mowie's / Gili Lumbung (ask about any CNY specials; none assumed).", tip: "No verified 2027 CNY parade on Gili Air — keep the day unhurried." },
    { idx: 13, date: "2027-02-07", label: "7 Feb", dow: "Sun", base: "giliair", tag: "ISLAND TIME", title: "Choose your water day", summary: "Guided reef/turtle snorkel off northeast coast, or optional full-day Senaru waterfalls (9–10h).", morning: "Ask Mowie's for a guided reef outing (time with higher tide) OR optional Senaru tour.", afternoon: "Open afternoon · Gentle coastal walk.", evening: "Mowie's sunset or KAI, The Spice Table (Villa Tokay) for a special splurge.", tip: "Follow local advice on currents and reef entry points." },
    { idx: 14, date: "2027-02-08", label: "8 Feb", dow: "Mon", base: "giliair", tag: "ISLAND TIME", title: "Slow breakfast & final island light", summary: "Gili Coffee Roasters, optional cooking class. Expected Ramadan start — reconfirm boat & hours.", morning: "Gili Coffee Roasters · Optional Gili Air cooking class or final village wander.", afternoon: "Reconfirm tomorrow's boat to Bangsal/Teluk Nare & private driver to Kuta Lombok.", evening: "Sunset dinner first · Check Ramadan operating hours for dinner & music.", tip: "Ramadan expected to begin ~8 Feb (pending moon sighting). Pack dry bag." },
    { idx: 15, date: "2027-02-09", label: "9 Feb", dow: "Tue", base: "kuta", tag: "TRANSFER", title: "Gili Air → Mainland Lombok → Kuta", summary: "Boat to Bangsal/Teluk Nare, prearranged driver south to Oasis Dune Villas (50% deposit paid).", morning: "Check out Mowie's · Boat to mainland Lombok (confirm Bangsal vs Teluk Nare).", afternoon: "Private driver south to Kuta Lombok · Settle into Oasis Dune Villas (confirm 50% balance).", evening: "17:00–19:00 Ramadan street-food stalls (ask Oasis where operating) · Backup: Flora / Ombak.", tip: "Ensure boat landing point and driver pickup harbour match." },
    { idx: 16, date: "2027-02-10", label: "10 Feb", dow: "Wed", base: "kuta", tag: "EAST LOOP", title: "Kuta East Coast · Beaches & Viewpoint", summary: "07:00 NOHI breakfast · 08:00 pickup: Seger → Bukit Merese → Tanjung Aan → optional Gerupuk.", morning: "07:00 NOHI breakfast · 08:00 pickup · 08:25 Seger Beach → 09:35 Bukit Merese viewpoint.", afternoon: "10:25–12:55 Tanjung Aan (2.5h incl. lunch) → 13:15 optional Gerupuk → 15:00 return.", evening: "17:00–19:00 Ramadan street food or Warung Flora/Ombak · Optional Soirée Wednesday salsa.", tip: "Batu Payung collapsed in 2019 (removed). Cut Gerupuk first if tired/rainy." },
    { idx: 17, date: "2027-02-11", label: "11 Feb", dow: "Thu", base: "kuta", tag: "WEST LOOP", title: "Kuta West Coast · Bays & Surf", summary: "07:00 NOHI breakfast · 08:00 pickup: Are Guling → Mawun → Tampah → Selong Belanak.", morning: "07:00 NOHI breakfast · 08:00 pickup · 08:30 Are Guling → 09:15 Mawun → 10:30 Tampah/Lancing.", afternoon: "Optional Mawi+Semeti (+60–90m if dry) → 11:30–14:00 Selong Belanak (2.5h incl. lunch) → 15:00 return.", evening: "Return to favourite Ramadan food stalls or Warung Bu De · Optional Soirée Kahoot 18:00.", tip: "Skip Mawi/Semeti after heavy rain (muddy spur roads)." },
    { idx: 18, date: "2027-02-12", label: "12 Feb", dow: "Fri", base: "kuta", tag: "FLIGHT", title: "Lombok → Bali → Cairns", summary: "14:00 pickup → LOP 16:50 (8B5257) → DPS 17:35 (5h35 gap) → DPS 23:10 (JQ91).", morning: "07:00 NOHI breakfast · Final pack · Check out Oasis Dune Villas.", afternoon: "14:00 driver to LOP · 16:50 TransNusa 8B5257 → 17:35 DPS · Collect bags & transfer terminal.", evening: "20:10 international check-in · 23:10 Jetstar JQ91 departs DPS (lands Cairns 13 Feb 05:45).", tip: "Separate tickets: monitor 8B5257 status early and keep emergency contingency funds." }
  ],

  boats: {
    leg1: {
      title: "Leg 1 · Sat 30 Jan 2027: Ubud → Padang Bai → Gili Trawangan",
      subtitle: "14 sailings compared (Ferryhopper + operator sites, checked 16 Nov 2026). All times WITA (UTC+8). Still to book.",
      pickNote: "Planning pick: Compare BlueWater Express 10:15 (relaxed ~07:15 Ubud pickup, AUD 84.50 / IDR 859k) vs Ekajaya MATRA 09:00 (earlier 10:30 Gili T arrival, AUD 53.06 / IDR 650k) vs SEMYAone 08:30 (IDR 400k / 450k w/ transport).",
      sailings: [
        { operator: "Wahana Virendra", vessel: "Wahana Virendra", dep: "08:30", arr: "10:00", dur: "1h 30m", aud: 40.82, idr: null, note: "Planning only · SEMYAone 08:30 slot", url: "https://wahanavirendra.co.id/" },
        { operator: "Gili Gili Fast Boat", vessel: "Gili Gili", dep: "08:30", arr: "10:00", dur: "1h 30m", aud: 44.90, idr: null, note: "Planning only", url: "https://www.giligilifastboat.com/", whatsapp: "+62 8180 8588 777" },
        { operator: "SEMYAone", vessel: "Direct Gili T", dep: "08:30", arr: "10:00", dur: "1h 30m", aud: null, idr: 400000, note: "IDR 400k / 450k w/ hotel transport", url: "https://semayaone.com/", whatsapp: "+62 821-4430-4858" },
        { operator: "Ekajaya Fast Ferry", vessel: "Ekajaya · MATRA", dep: "09:00", arr: "10:30", dur: "1h 30m", aud: 53.06, idr: 650000, note: "Planning target · Early arrival", url: "https://ekajayafastferry.com/", whatsapp: "+62 811-3705-336" },
        { operator: "Wijaya Tramena", vessel: "Wijaya Tramena", dep: "09:00", arr: "10:30", dur: "1h 30m", aud: 36.74, idr: null, note: "Lowest AUD morning quote", url: "https://www.wijayaperkasa.com/", whatsapp: "+62 851 2105 6689" },
        { operator: "Gili Gili Fast Boat", vessel: "Gili Gili", dep: "10:00", arr: "11:30", dur: "1h 30m", aud: 44.90, idr: null, note: "Planning only", url: "https://www.giligilifastboat.com/", whatsapp: "+62 8180 8588 777" },
        { operator: "BlueWater Express", vessel: "BlueWater Express", dep: "10:15", arr: "11:45", dur: "1h 30m", aud: 84.50, idr: 859000, note: "Planning target · Relaxed Ubud start (~07:15 pickup)", url: "https://bluewater-express.com/", whatsapp: "+62 811-3812-0199" },
        { operator: "D'Camel Fast Ferry", vessel: "D'Camel", dep: "10:30", arr: "12:00", dur: "1h 30m", aud: 38.79, idr: null, note: "Planning only", url: "https://dcamelfastferry.com/", whatsapp: "+62 813-3951-5837" },
        { operator: "Wijaya Perkasa", vessel: "Wijaya Perkasa", dep: "11:30", arr: "13:00", dur: "1h 30m", aud: 36.74, idr: null, note: "Planning only", url: "https://www.wijayaperkasa.com/", whatsapp: "+62 851 2105 6689" },
        { operator: "Wijaya Tramena", vessel: "Wijaya Tramena", dep: "11:30", arr: "13:00", dur: "1h 30m", aud: 36.74, idr: null, note: "Planning only", url: "https://www.wijayaperkasa.com/", whatsapp: "+62 851 2105 6689" },
        { operator: "Ekajaya Fast Ferry", vessel: "Ekajaya · PATRA", dep: "13:00", arr: "14:45", dur: "1h 45m", aud: 53.06, idr: 650000, note: "Afternoon slot · planning only", url: "https://ekajayafastferry.com/", whatsapp: "+62 811-3705-336" },
        { operator: "Wahana Virendra", vessel: "Wahana Virendra", dep: "13:15", arr: "16:00", dur: "2h 45m", aud: 40.82, idr: null, note: "Longer crossing", url: "https://wahanavirendra.co.id/" },
        { operator: "SEMYAone", vessel: "Direct Gili T", dep: "13:20", arr: "16:00", dur: "2h 40m", aud: null, idr: 400000, note: "IDR 400k / 450k w/ transport", url: "https://semayaone.com/", whatsapp: "+62 821-4430-4858" },
        { operator: "Wijaya Tramena", vessel: "Wijaya Tramena", dep: "13:30", arr: "15:00", dur: "1h 30m", aud: 36.74, idr: null, note: "Planning only", url: "https://www.wijayaperkasa.com/", whatsapp: "+62 851 2105 6689" }
      ]
    },
    leg2: {
      title: "Leg 2 · Thu 4 Feb 2027: Gili Trawangan → Gili Air",
      subtitle: "Short local island transfer. Separate ticket from Bali crossing; arrange at official harbour office on 3 Feb or via Manta Dive.",
      options: [
        { name: "Public Speedboat", times: "Roughly hourly, 09:00–16:00", duration: "~15 min", note: "Planning pick: late-morning boat after breakfast (~10:00). Confirm fare & luggage at harbour.", url: "https://manta-dive-giliair.com/blog/gili-air-transportation-the-ultimate-islanders-how-to-guide" },
        { name: "Public Island Hopper", times: "09:30 · 12:30 · 16:30 (Fri 13:00)", duration: "~30 min via Meno", note: "Aug 2026 harbour-board reference; reconfirm 4 Feb timetable.", url: "https://wildlovelyworld.com/gili-islands-island-hopping-public-slow-boat/" },
        { name: "Private Speedboat Charter", times: "Prearranged time", duration: "~10–15 min", note: "Get written all-in quote and exact boarding point.", url: "https://www.transgili.id/schedule.html" }
      ]
    },
    leg3: {
      title: "Leg 3 · Tue 9 Feb 2027: Gili Air → Mainland Lombok → Kuta",
      subtitle: "Cross from Gili Air to Bangsal or Teluk Nare harbour, then prearranged private car south to Oasis Dune Villas.",
      steps: [
        "Morning: Check out of Mowie's Deluxe Studio.",
        "Boat: Public boat to Bangsal (~20 min, runs when full) OR private speedboat to Bangsal / Teluk Nare.",
        "Critical check: Bangsal and Teluk Nare are different harbours — ensure your driver meets the exact landing point.",
        "Afternoon: Private road transfer south to Oasis Dune Villas, Kuta Lombok (confirm 50% balance due date)."
      ]
    }
  },

  kutaLoops: {
    driverBudget: {
      targetRange: "IDR 1,200,000 – 1,600,000 total (2 core days, ~IDR 600k–800k/day)",
      provisionalAllowance: "IDR 1,800,000 (incl. parking, beach entries & buffer)",
      benchmarks: [
        { name: "GumilangTour (indicative market)", price: "IDR 500k–900k / vehicle (8–10h)", note: "2 days: IDR 1.0M–1.8M. Confirm fuel inclusion.", url: "https://gumilangtour.com/articles/how-much-does-a-private-driver-cost-in-lombok", whatsapp: "+62 822-3705-8626" },
        { name: "Feel Lombok (8h advertised)", price: "IDR 780k basic / 845k fluent English", note: "Petrol excluded · Overtime IDR 50k/hr beyond 8h.", url: "https://feel-lombok.com/transport/", phone: "+62 895-1762-8438" }
      ]
    },
    east: {
      title: "Day 1 · East Coast Loop (Wed 10 Feb)",
      window: "08:00–15:00 (~7 hours)",
      breakfast: "07:00–07:45 Breakfast at NOHI (300 m / 4 min walk from Oasis). Return by 07:50 for 08:00 pickup.",
      routeUrl: "https://www.google.com/maps/dir/?api=1&origin=-8.885528%2C116.273083&destination=-8.885528%2C116.273083&waypoints=Pantai+Seger+Lombok%7CBukit+Merese+Lombok%7CTanjung+Aan+Lombok%7CGerupuk+Lombok&travelmode=driving",
      stops: [
        { time: "08:25–09:10", dur: "45 min", name: "Seger Beach", note: "Quiet beach walk & photos; short dip only if calm. Carry water (warungs may not be open).", map: "https://www.google.com/maps/search/?api=1&query=Seger%20Beach%20Lombok" },
        { time: "09:35–10:15", dur: "40 min", name: "Bukit Merese", note: "Morning coastal headland viewpoint (10–20 min uphill). Skip exposed ridge in storms.", map: "https://www.google.com/maps/search/?api=1&query=Bukit%20Merese%20Lombok" },
        { time: "10:25–12:55", dur: "2.5 hr incl. lunch", name: "Tanjung Aan", note: "Main unrushed beach stay + lunch. Agree food/sunbed prices first. Batu Payung collapsed in 2019 (removed); Tanjung Bongo optional swap.", map: "https://www.google.com/maps/search/?api=1&query=Tanjung%20Aan%20Lombok" },
        { time: "13:15–14:15", dur: "1 hr (optional)", name: "Gerupuk Bay", note: "Fishing-village walk, colourful boats & coffee. Cut first if tired or rain is building.", map: "https://www.google.com/maps/search/?api=1&query=Gerupuk%20Lombok" },
        { time: "14:45–15:00", dur: "Return", name: "Oasis Dune Villas", note: "Shower, rest, Ramadan street-food browsing 17:00–19:00.", map: "https://www.google.com/maps/search/?api=1&query=Oasis+Dune+Villas+Kuta+Lombok" }
      ]
    },
    west: {
      title: "Day 2 · West Coast Loop (Thu 11 Feb)",
      window: "08:00–15:00 core (16:00–16:30 if Mawi + Semeti added)",
      breakfast: "07:00–07:45 Breakfast at NOHI. Agree 08:15 pickup if service runs slowly.",
      routeUrl: "https://www.google.com/maps/dir/?api=1&origin=-8.885528%2C116.273083&destination=-8.885528%2C116.273083&waypoints=Are+Guling+Beach+Lombok%7CMawun+Beach+Lombok%7CTampah+Beach+Lombok%7CSelong+Belanak+Beach+Lombok&travelmode=driving",
      stops: [
        { time: "08:30–09:00", dur: "30 min", name: "Are Guling", note: "Quiet first beach walk & photos. Exposed surf — ask locally before swimming.", map: "https://www.google.com/maps/search/?api=1&query=Are%20Guling%20Lombok" },
        { time: "09:15–10:15", dur: "1 hr", name: "Mawun Beach", note: "Horseshoe bay: walk, fresh coconut & swim if conditions suit (watch shorebreak).", map: "https://www.google.com/maps/search/?api=1&query=Mawun%20Beach%20Lombok" },
        { time: "10:30–11:00", dur: "30 min", name: "Tampah / Lancing", note: "Short coastal photo break (visited before Mawi/Semeti turnoff).", map: "https://www.google.com/maps/search/?api=1&query=Tampah%20Beach%20Lombok" },
        { time: "Optional +60–90m", dur: "Weather-dependent", name: "Mawi & Semeti Detour", note: "Rough spur roads — skip after heavy rain! Mawi for watching surfers; Semeti for photos from safe ground.", map: "https://www.google.com/maps/search/?api=1&query=Semeti%20Beach%20Lombok" },
        { time: "11:30–14:00", dur: "2.5 hr incl. lunch", name: "Selong Belanak", note: "Main beach stay & lunch. Optional beginner surf lesson replaces beach time.", map: "https://www.google.com/maps/search/?api=1&query=Selong%20Belanak%20Beach%20Lombok" },
        { time: "14:00–15:00", dur: "Return", name: "Drive back to Oasis", note: "40–55 min drive back (16:00–16:30 if Mawi/Semeti included).", map: "https://www.google.com/maps/search/?api=1&query=Oasis+Dune+Villas+Kuta+Lombok" }
      ]
    }
  },

  giliMeno: {
    subtitle: "Keep your Manta Dive Gili T base and pick a calm day (31 Jan – 3 Feb). Public slow hopper: 09:30 Gili T → Meno, 15:50 Meno → Gili T (~IDR 80k return pp).",
    lounges: [
      { rank: 1, tag: "Best all-rounder", name: "Le Pirate Beach Club", coast: "West-coast beachfront", spend: "Rp 200k–400k pp", ratings: "Booking 9.1 · TA 4.2 · Google ~4.8", desc: "Playful beach-club vibe, 3 pools (free pool access with food/drink purchase; towels extra), smoothie bowls, tuna, tacos.", map: "https://www.google.com/maps/search/?api=1&query=-8.351981,116.052758", url: "https://lepirate.com/gilimeno/" },
      { rank: 2, tag: "Food + sunset", name: "Toofeys Beach Lounge", coast: "Sunset Point · NW at Meno House", spend: "Rp 150k–350k pp", ratings: "TA 4.5 · Google ~4.8", desc: "Cauliflower starter, yellowfin tuna, lamb rendang, seafood grills, pavlova. Open 07:00–22:00. NW reef turtles nearby.", map: "https://www.google.com/maps/search/?api=1&query=Toofeys+Beach+Lounge+Gili+Meno", url: "https://www.menohousegili.com/dining" },
      { rank: 3, tag: "Relaxed all-rounder", name: "Bubbles Bar & Restaurant", coast: "West coast", spend: "Rp 150k–300k pp", ratings: "TA ~4.6 · Google ~4.8", desc: "Indonesian classics, pizza, strong vegan/veg options, shaded barugas, beanbags & covered rain seating.", map: "https://www.google.com/maps/search/?api=1&query=Bubbles+Bar+Gili+Meno", url: "https://bubblesgilimeno.com/" },
      { rank: 4, tag: "Classic budget sunset", name: "Diana Cafe", coast: "Northwest coast", spend: "Rp 80k–200k pp", ratings: "TA 4.0 · Google ~4.0–4.4", desc: "Unpretentious sand tables: olah-olah, satay, nasi goreng & cold Bintang.", map: "https://www.google.com/maps/search/?api=1&query=Diana+Cafe+Gili+Meno", url: "https://www.tripadvisor.com/Restaurant_Review-g664665-d4740112-Reviews-Diana_Cafe-Gili_Meno_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
      { rank: 5, tag: "North beach + music", name: "Adeng-Adeng Beach Bar", coast: "North / NW beach", spend: "Rp 150k–300k pp", ratings: "Guides ~4.1–4.5", desc: "Quieter north-beach pick for turtle snorkelling & optional live music (confirm if scheduled before planning late return).", map: "https://www.google.com/maps/search/?api=1&query=Adeng-Adeng+Gili+Meno", url: "https://www.tripadvisor.com/Restaurant_Review-g664665-d3188807-Reviews-Adeng_Adeng_Beach_Bar-Gili_Meno_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" }
    ],
    boats: [
      { type: "Public slow island hopper", oneWay: "IDR 40,000 pp", ret: "IDR 80,000 pp", note: "Gili T → Meno 09:30 / 12:30 (Fri 13:00) / 16:30 · Meno → Gili T 08:50 / 11:50 / 15:50. Best value." },
      { type: "Shared fast boat", oneWay: "IDR 85k–115k pp", ret: "IDR 170k–230k pp", note: "More departures if slow-hopper times don't suit." },
      { type: "Private speedboat transfer", oneWay: "IDR 400k / boat (up to 5)", ret: "IDR 800k / boat est.", note: "Custom pickup/sunset return (agree exact return & west-beach access first)." },
      { type: "Private snorkel charter", oneWay: "—", ret: "IDR 1,200,000 / boat (1–4 pax)", note: "Nuansa Gili benchmark: captain, snorkel guide & gear included." }
    ],
    highlights: [
      { name: "Nest Underwater Sculptures", note: "Jason deCaires Taylor's 48 figures (~4 m deep off west coast). View from surface with guide; no touching.", map: "https://www.google.com/maps/search/?api=1&query=Nest+underwater+statues+Gili+Meno" },
      { name: "Salt Lake & Village Paths", note: "45–75 min inland walk through quiet lanes and saltwater lake.", map: "https://www.google.com/maps/search/?api=1&query=Gili+Meno+salt+lake" },
      { name: "BASK (Optional Upgrade)", note: "Polished beachside lunch near Nest sculptures (confirm non-guest access).", map: "https://baskgilimeno.com/" }
    ]
  },

  food: [
    // Ubud
    { id: "f-seniman", dest: "ubud", cat: "Coffee", name: "Seniman Coffee Studio", area: "Jl. Sri Wedari", budget: "Rp 40k–90k", photo: "assets/photos/e0.webp", why: "First pick for Indonesian specialty coffee.", tryDish: "Indonesian beans on filter vs espresso.", map: "https://www.google.com/maps/search/?api=1&query=Seniman%20Coffee%20Studio%20Ubud%20Indonesia", url: "https://www.senimancoffee.com/seniman-ubud/" },
    { id: "f-suka", dest: "ubud", cat: "Coffee", name: "SUKA Ubud", area: "Pengosekan", budget: "Rp 80k–160k", photo: "assets/photos/e1.webp", why: "Australian-style brunch & flat white pick.", tryDish: "Full breakfast before ARMA Museum.", map: "https://www.google.com/maps/search/?api=1&query=SUKA%20Ubud%20Ubud%20Indonesia", url: "https://www.bysuka.com/suka-ubud" },
    { id: "f-hujan", dest: "ubud", cat: "Special", name: "Hujan Locale", area: "Jl. Sri Wedari", budget: "Rp 180k–350k+", photo: "assets/photos/e4.webp", why: "Your one special Indonesian dinner in Ubud.", tryDish: "Regional Indonesian sharing plates; ask about keroncong music nights.", map: "https://www.google.com/maps/search/?api=1&query=Hujan%20Locale%20Ubud%20Indonesia", url: "https://hujanlocale.com/" },
    { id: "f-burus", dest: "ubud", cat: "Warung", name: "Warung Makan Bu Rus", area: "Jl. Suweta No. 9", budget: "Rp 40k–100k", photo: "assets/photos/f0.webp", why: "Garden courtyard behind a traditional Balinese compound.", tryDish: "Nasi goreng with satay, or Balinese mixed plate.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Makan%20Bu%20Rus%20Ubud%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g297701-d7729909-Reviews-Warung_Makan_Bu_Rus-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-mangku", dest: "ubud", cat: "Warung", localTop3: 3, name: "Nasi Ayam Kedewatan Ibu Mangku", area: "Kedewatan", budget: "Rp 25k–45k", photo: "assets/photos/f1.webp", why: "Local Top #3 in Ubud · Iconic since 1963 (4.6★ / 5,468 reviews). Cash only, busy with locals from 07:00.", tryDish: "Nasi ayam (Balinese chicken rice, sate lilit, sambal).", map: "https://www.google.com/maps/search/?api=1&query=Nasi%20Ayam%20Kedewatan%20Ibu%20Mangku%20Ubud%20Indonesia", url: "https://ibumangku.com/" },
    { id: "f-adji", dest: "ubud", cat: "Warung", localTop3: 2, name: "Waroeng Adji", area: "Jl. Raya Ubud (opposite Bank BRI)", budget: "Rp 25k–50k", photo: "assets/photos/f13.webp", why: "Local Top #2 in Ubud · Blink-and-you'll-miss-it local favorite (4.7★, central Ubud). Closed Sun.", tryDish: "Charcoal-grilled Nasi Bakar wrapped in banana leaf with chicken, tempeh or egg.", map: "https://www.google.com/maps/search/?api=1&query=Waroeng+Adji+Jalan+Raya+Ubud", url: "https://www.ubudhood.com/eat-drink/local-food-in-ubud" },
    { id: "f-ibuoka", dest: "ubud", cat: "Warung", name: "Warung Babi Guling Ibu Oka 3", area: "Tegal Sari No. 2", budget: "Rp 60k–120k", photo: "assets/photos/f2.webp", why: "Well-known roast pork specialist for lunch.", tryDish: "Babi guling mixed plate with crackling.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Babi%20Guling%20Ibu%20Oka%203%20Ubud%20Indonesia", url: "https://www.secondz.com.au/restaurant/indonesia/bali/warung-babi-guling-ibu-oka-3/" },
    { id: "f-sayan", dest: "ubud", cat: "Street", name: "Sayan Night Market", area: "Raya Tebongkang", budget: "Rp 25k–70k", photo: "assets/photos/f3.webp", why: "Casual evening food beyond central shopping.", tryDish: "Bakso, satay, or martabak cooked to order.", map: "https://www.google.com/maps/search/?api=1&query=Sayan%20Night%20Market%20Ubud%20Indonesia", url: "https://www.airasia.com/blog/indonesia/bali/night-markets-in-bali/" },
    { id: "f-baguette", dest: "ubud", cat: "Bakery", name: "Daily Baguette · Ubud", area: "Central Ubud", budget: "Rp 30k–90k", photo: "assets/photos/f4.webp", why: "Verified Ubud bakery alternative.", tryDish: "Fresh croissant or pastry + coffee.", map: "https://www.google.com/maps/search/?api=1&query=Daily%20Baguette%20%C2%B7%20Ubud%20Ubud%20Indonesia", url: "https://dailybaguette.co.id/menu" },
    { id: "f-sunsun", dest: "ubud", cat: "Warung", name: "Sun Sun Warung", area: "Jl. Jembawan No. 2", budget: "Rp 53k–80k", photo: "assets/photos/food-sunsun.webp", why: "Family-compound setting; direct menu checked Nov 2026.", tryDish: "Chicken curry (53k), mie goreng (55k), blue-rice nasi campur langit (67k).", map: "https://www.google.com/maps/search/?api=1&query=Sun+Sun+Warung+Jembawan+Ubud", url: "https://sunsunwarung.com/menu/" },
    { id: "f-b3", dest: "ubud", cat: "Bakery", name: "B3 · Baker Butcher Barista", area: "Alaya Suites, Pengosekan", budget: "Mid-range", photo: "assets/photos/f5.webp", why: "Newer artisan pastry & coffee option.", tryDish: "Morning pastries & espresso (confirm weight-based cuts).", map: "https://www.google.com/maps/search/?api=1&query=-8.5161,115.2633", url: "https://alayahotels.com/alaya-suites-ubud/experiences/dining/" },
    { id: "f-yuki", dest: "ubud", cat: "Special", name: "YUKI Ubud", area: "Near Ubud Palace", budget: "Mid–Splurge", photo: "assets/photos/f6.webp", why: "Modern Japanese sharing plates (featured Nov 2026).", tryDish: "Small plates (check portions for solo dining).", map: "https://www.google.com/maps/search/?api=1&query=-8.5067,115.2618", url: "https://www.yuki-bali.com/menu" },
    { id: "f-biah", dest: "ubud", cat: "Warung", name: "Warung Biah Biah", area: "Jl. Goutama No. 13", budget: "Rp 50k–120k", photo: "assets/photos/f7.webp", why: "Compact small-plate Indonesian spot for solo meals.", tryDish: "Small plates, satay, rice dishes (go off-peak).", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Biah%20Biah%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d2506136-Reviews-Warung_Biahbiah-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-dsawah", dest: "ubud", cat: "Warung", name: "Kedai D'Sawah", area: "Jl. Raya Goa Gajah 93", budget: "Rp 60k–120k", photo: "assets/photos/f8.webp", why: "Rice-field setting outside central Ubud.", tryDish: "Indonesian lunch or green curry with driver outing.", map: "https://www.google.com/maps/search/?api=1&query=Kedai%20D%E2%80%99Sawah%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d10677967-Reviews-Kedai_D_Sawah-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-citta", dest: "ubud", cat: "Special", name: "Warung Citta Ovest", area: "Jl. Dewisita", budget: "Rp 80k–170k", photo: "assets/photos/f9.webp", why: "Casual Italian change of pace.", tryDish: "Calamari or pasta.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Citta%20Ovest%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d4558123-Reviews-Warung_Citta_Ovest-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-papege", dest: "ubud", cat: "Warung", name: "Papege's Warung", area: "Jl. Bisma No. 1A", budget: "Rp 35k–80k", photo: "assets/photos/f10.webp", why: "Small lane-side stop for a quiet lunch.", tryDish: "Nasi goreng, mie goreng, or curry.", map: "https://www.google.com/maps/search/?api=1&query=Papege%E2%80%99s%20Warung%20Ubud%20Indonesia", url: "https://www.happycow.net/reviews/papege-s-warung-ubud-368877" },
    { id: "f-adi", dest: "ubud", cat: "Warung", localTop3: 1, name: "Adi Warung", area: "Jl. Goutama No. 14 (central Ubud)", budget: "Rp 45k–85k", photo: "assets/photos/f11.webp", why: "Local Top #1 in Ubud · 4.9★ (2,058 reviews) Balinese family-compound home warung.", tryDish: "Nasi campur or daily Balinese special.", map: "https://www.google.com/maps/search/?api=1&query=Adi%20Warung%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d24552836-Reviews-Adi_Warung-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-krisna", dest: "ubud", cat: "Warung", name: "Warung Krisna · Ubud", area: "Jl. Sandat No. 8", budget: "Rp 50k–125k", photo: "assets/photos/f12.webp", why: "Quiet family-style warung north of central lanes.", tryDish: "Ayam goreng and dadar gulung.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Krisna%20%C2%B7%20Ubud%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d12951793-Reviews-Warung_Krisna-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-tradisi", dest: "ubud", cat: "Warung", name: "Warung Tradisi Ubud", area: "Jl. Goutama No. 20", budget: "Rp 50k–110k", photo: "assets/photos/f13.webp", why: "Tucked-away home warung on Goutama.", tryDish: "Nasi campur or chicken satay.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Tradisi%20Ubud%20Ubud%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g297701-d24871022-Reviews-Warung_Tradisi_Ubud-Ubud_Gianyar_Regency_Bali.html" },
    { id: "f-sugriwa", dest: "ubud", cat: "Warung", name: "Sugriwa's Warung", area: "Jl. Sugriwa No. 7", budget: "Rp 75k–160k", photo: "assets/photos/f14.webp", why: "Evening Indonesian spot with reported live music.", tryDish: "Nasi campur or pork ribs, dadar gulung.", map: "https://www.google.com/maps/search/?api=1&query=Sugriwa%E2%80%99s%20Warung%20Ubud%20Indonesia", url: "https://restaurantguru.com/Sugriwas-Warung-Ubud" },
    { id: "f-usane", dest: "ubud", cat: "Special", name: "Usane Kitchen", area: "Jl. Jero Gadung No. 93A, Petulu (opposite Pundi Kaya)", budget: "Rp 50k–120k", photo: "assets/photos/e1.webp", why: "Steps from Pundi Kaya Ubud (07:00–22:00 daily). Coffee, Indonesian dishes, burgers, pasta & pizza with veg/GF/halal options.", tryDish: "Prawn Aglio Olio, Di Ubud Pizza, or morning coffee.", map: "https://www.google.com/maps/search/?api=1&query=Usane+Kitchen+Ubud+Petulu", url: "https://gofood.co.id/bali/restaurant/usane-kitchen-dcd8aff7-138f-4fa0-9bc6-5462a664a615" },

    // Gili Trawangan
    { id: "f-pasarseni", dest: "gilit", cat: "Street", localTop3: 1, name: "Pasar Malam / Gili T Night Market", area: "Harbour / Pasar Seni (~6 min walk from Manta Dive)", budget: "Rp 35k–80k (seafood extra)", photo: "assets/photos/f15.webp", why: "Local Top #1 on Gili T · Communal, lively evening street-food hub where locals & island staff eat.", tryDish: "Indonesian rice plates, skewers; agree whole-order price before ordering seafood.", map: "https://www.google.com/maps/search/?api=1&query=Pasar%20Malam%20/%20Gili%20T%20Night%20Market%20Gili%20Trawangan%20Indonesia", url: "https://visitgiliislands.com/islands/trawangan/directory/restaurants/night-market-pasar-seni" },
    { id: "f-kayu", dest: "gilit", cat: "Bakery", name: "Kayu Café & Bakery", area: "Jl. Pantai · east coast", budget: "Rp 50k–140k", photo: "assets/photos/e10.webp", why: "Beachfront coffee & fresh-baked breakfast.", tryDish: "Coffee and fresh-baked pastry or breakfast bowl.", map: "https://www.google.com/maps/search/?api=1&query=Kayu%20Caf%C3%A9%20%26%20bakery%20Gili%20Trawangan%20Indonesia", url: "https://kayucafeandboulangerie.com/menu/" },
    { id: "f-coffeethyme", dest: "gilit", cat: "Coffee", name: "Coffee & Thyme · Gili T", area: "East-side main strip", budget: "Rp 60k–140k", photo: "assets/photos/e11.webp", why: "Dependable sit-down breakfast & espresso (Gili T branch open; Air branch closed).", tryDish: "Espresso + full breakfast.", map: "https://www.google.com/maps/search/?api=1&query=Coffee%20%26%20Thyme%20%C2%B7%20Gili%20T%20Gili%20Trawangan%20Indonesia", url: "https://visitgiliislands.com/islands/trawangan/directory/cafes/coffee-thyme-trawangan" },
    { id: "f-pesona", dest: "gilit", cat: "Special", name: "Pesona Lounge", area: "Pesona Beach Resort · east coast", budget: "Rp 120k–250k", photo: "assets/photos/e15.webp", why: "Change of flavours: Indian curries, veg options & cocktails.", tryDish: "Indian curry with rice or naan.", map: "https://www.google.com/maps/search/?api=1&query=Pesona%20Lounge%20Gili%20Trawangan%20Indonesia", url: "https://www.pesonaloungetrawangan.com/menu" },
    { id: "f-tiki", dest: "gilit", cat: "Special", name: "Tiki Grove", area: "Jl. Vila Kelapa · inland", budget: "Rp 150k–300k", photo: "assets/photos/f20.webp", why: "Tacos & tropical cocktails under a thatched roof.", tryDish: "Tacos & informal social dinner.", map: "https://www.google.com/maps/search/?api=1&query=Tiki%20Grove%20Gili%20Trawangan%20Indonesia", url: "https://foodeist.com/index.php/place/tiki-grove/menu" },
    { id: "f-dewi", dest: "gilit", cat: "Warung", localTop3: 2, name: "Warung Dewi", area: "Inland Gili T (~5 min walk/bike from Manta Dive)", budget: "Rp 30k–70k", photo: "assets/photos/f16.webp", why: "Local Top #2 on Gili T · Genuine family-run inland warung away from beachfront prices.", tryDish: "Nasi campur (confirm sides & price).", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Dewi%20Gili%20Trawangan%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g664666-d8558167-Reviews-Warung_Dewi-Gili_Trawangan_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
    { id: "f-sasakt", dest: "gilit", cat: "Warung", name: "Warung Sasak · Gili T", area: "Jl. Pantai", budget: "Rp 40k–100k", photo: "assets/photos/f17.webp", why: "Straightforward Indonesian warung.", tryDish: "Nasi campur or grilled fish.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Sasak%20%C2%B7%20Gili%20T%20Gili%20Trawangan%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g664666-d12698578-Reviews-Warung_Sasak-Gili_Trawangan_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
    { id: "f-warungan", dest: "gilit", cat: "Warung", name: "WARUNGAN", area: "Jl. Gurita area", budget: "Rp 35k–90k", photo: "assets/photos/f21.webp", why: "Relaxed inland alternative praised in 2026 reviews.", tryDish: "Ayam Taliwang (spicy) or cap cay.", map: "https://www.google.com/maps/search/?api=1&query=WARUNGAN%20Gili%20Trawangan%20Indonesia", url: "https://wanderlog.com/place/details/11574712/warungan" },
    { id: "f-lalapan", dest: "gilit", cat: "Warung", name: "Warung Lalapan Made", area: "Jl. Gurita", budget: "Rp 35k–80k", photo: "assets/photos/f22.webp", why: "Simple local inland warung.", tryDish: "Chicken or fish lalapan with sambal.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Lalapan%20Made%20Gili%20Trawangan%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g664666-d26846058-Reviews-Warung_lalapan_made-Gili_Trawangan_Gili_Islands_Pemenang_Lombok_West_Nusa_Tengga.html" },
    { id: "f-ika", dest: "gilit", cat: "Warung", name: "Warung Ika", area: "Jl. Ikan Hiu area", budget: "Rp 35k–90k", photo: "assets/photos/f23.webp", why: "Small unpretentious local stop.", tryDish: "Beef rendang, soto ayam, or satay.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Ika%20Gili%20Trawangan%20Indonesia", url: "https://restaurantguru.com/Warung-Ika-Gili-Indah" },
    { id: "f-ohwarung", dest: "gilit", cat: "Warung", localTop3: 3, name: "Oh Warung Gili", area: "Pasar Seni area (~6 min walk from Manta Dive)", budget: "Rp 35k–80k", photo: "assets/photos/f24.webp", why: "Local Top #3 on Gili T · 4.7★ (600 reviews) casual Indonesian kitchen without BBQ markup.", tryDish: "Daily Indonesian dishes, nasi goreng, tofu & tempeh.", map: "https://www.google.com/maps/search/?api=1&query=Oh%20Warung%20Gili%20Gili%20Trawangan%20Indonesia", url: "https://visitgiliislands.com/islands/trawangan/directory/restaurants/oh-warung-gili" },
    { id: "f-wajan", dest: "gilit", cat: "Warung", name: "WAJAN · Warung Jaman Now", area: "Jl. Ikan Hiu / Pantai", budget: "Rp 50k–110k", photo: "assets/photos/f25.webp", why: "4.7/5 (148 reviews) value shortlist pick.", tryDish: "Chicken curry, satay, or beef rendang.", map: "https://www.google.com/maps/search/?api=1&query=WAJAN%20%C2%B7%20Warung%20Jaman%20Now%20Gili%20Trawangan%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g664666-d13205291-Reviews-Warung_Jaman_Now-Gili_Trawangan_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },

    // Gili Air
    { id: "f-gcr", dest: "giliair", cat: "Coffee", name: "Gili Coffee Roasters", area: "Central Gili Air", budget: "Rp 35k–80k", photo: "assets/photos/e20.webp", why: "Coffee-focused first choice on Gili Air.", tryDish: "Ask what Indonesian beans are roasted/brewed that day.", map: "https://www.google.com/maps/search/?api=1&query=Gili%20Coffee%20Roasters%20Gili%20Air%20Indonesia", url: "https://www.gilicoffeeroasters.com/our-location" },
    { id: "f-pituq", dest: "giliair", cat: "Coffee", name: "Pituq Restaurant & Café", area: "Jl. Pituq / Sunrise Point", budget: "Rp 80k–180k", photo: "assets/photos/e25.webp", why: "Replaces closed Coffee & Thyme Air · Plant-based food + art workshops.", tryDish: "Coffee, breakfast, beefless rendang or soto.", map: "https://www.google.com/maps/search/?api=1&query=Pituq+Restaurant+Cafe+Gili+Air", url: "https://pituq.com/resto-cafe-shop" },
    { id: "f-mowies", dest: "giliair", cat: "Special", name: "Mowie's Sunset Drinks & Dinner", area: "Southwest Coast (Your Stay)", budget: "Rp 120k–250k", photo: "assets/photos/e26.webp", why: "Iconic southwest sunset dining right at your accommodation.", tryDish: "Sunset cocktails & beachfront dinner.", map: "https://www.google.com/maps/search/?api=1&query=Mowies%20Gili%20Air", url: "https://mowiesgiliair.com/restaurant" },
    { id: "f-kampung", dest: "giliair", cat: "Warung", name: "Warung Kampung", area: "Inland off harbour road", budget: "Rp 40k–100k", photo: "assets/photos/f30.webp", why: "Low-key inland meal recommended by Manta Dive.", tryDish: "Indonesian plates or tempeh burger.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Kampung%20Gili%20Air%20Indonesia", url: "https://manta-dive-giliair.com/blog/gili-air-good-food-guide-western-and-local-places-to-eat" },
    { id: "f-parida", dest: "giliair", cat: "Warung", localTop3: 1, name: "Warung Parida", area: "Main village road", budget: "Rp 30k–70k", photo: "assets/photos/parida5.webp", why: "Everyday local-food village lunch.", tryDish: "Nasi campur / mixed rice.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Parida%20Gili%20Air%20Indonesia", url: "https://bluewater-express.com/news/tips/the-ultimate-guide-to-gili-air/" },
    { id: "f-sasakair", dest: "giliair", cat: "Warung", name: "Warung Sasak · East Coast", area: "East coast Gili Air", budget: "Rp 40k–100k", photo: "assets/photos/f28.webp", why: "Simple east-coast warung stop.", tryDish: "Grilled chicken, fish, or nasi campur.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Sasak%20%C2%B7%20east%20coast%20Gili%20Air%20Indonesia", url: "https://gilis.asia/gili-air-restaurant-bar/listing/warung-sasak" },
    { id: "f-sunny", dest: "giliair", cat: "Warung", localTop3: 3, name: "Warung Sunny", area: "Jl. Yoda", budget: "Rp 70k–110k", photo: "assets/photos/food-sunny.webp", why: "Flavour-focused (note: Oct 2026 mixed cleanliness review — check on arrival).", tryDish: "Ayam taliwang, opor ayam, satay.", map: "https://www.google.com/maps/search/?api=1&query=Warung+Sunny+Jl+Yoda+Gili+Air", url: "https://en.tripadvisor.com.hk/Restaurant_Review-g664667-d12442556-Reviews-Warung_Sunny-Gili_Air_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
    { id: "f-shendy", dest: "giliair", cat: "Warung", name: "Shendy's Café", area: "Jl. Nanas RT 05", budget: "Rp 50k–120k", photo: "assets/photos/f31.webp", why: "Quieter-street Indonesian alternative.", tryDish: "Ayam bakar or daily special.", map: "https://www.google.com/maps/search/?api=1&query=Shendy%E2%80%99s%20Caf%C3%A9%20Gili%20Air%20Indonesia", url: "https://www.tripadvisor.com/Restaurant_Review-g664667-d25275162-Reviews-Shendy_s_Cafe_Better_Food_drinks-Gili_Air_Gili_Islands_Pemenang_Lombok_West_Nusa.html" },
    { id: "f-kai", dest: "giliair", cat: "Special", name: "KAI, The Spice Table", area: "Villa Tokay · Gili Air", budget: "Rp 975k++ (5-course) / 1.4M++ (7-course)", photo: "assets/photos/f32.webp", why: "Special-night spice-route degustation in bamboo setting.", tryDish: "5- or 7-course tasting menu (ask solo options).", map: "https://www.google.com/maps/search/?api=1&query=KAI%2C%20The%20Spice%20Table%20Gili%20Air%20Indonesia", url: "https://villatokay.com/kai-the-spice-table/menu/5-7-course-degustation/" },
    { id: "f-zzz", dest: "giliair", cat: "Warung", name: "zZz Warung", area: "Sunset Boulevard", budget: "Rp 35k–90k", photo: "assets/photos/f33.webp", why: "Busy budget option (mixed older cleanliness notes; inspect menu).", tryDish: "Noodles, rice dish, or martabak.", map: "https://www.google.com/maps/search/?api=1&query=zZz%20Warung%20Gili%20Air%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g664667-d19626738-Reviews-ZZz_Warung-Gili_Air_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
    { id: "f-emak", dest: "giliair", cat: "Warung", name: "Warung Emak", area: "Sunset Boulevard", budget: "Rp 35k–80k", photo: "assets/photos/f34.webp", why: "Simple family-style inland stop.", tryDish: "Mie goreng or gado-gado.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Emak%20Gili%20Air%20Indonesia", url: "https://visitgiliislands.com/islands/air/directory/restaurants/cheap-warung-emak" },
    { id: "f-damai", dest: "giliair", cat: "Warung", localTop3: 2, name: "Waroeng Alam Damai", area: "Central Gili Air", budget: "Rp 50k–110k", photo: "assets/photos/f35.webp", why: "Owner-run kitchen (Darma); top local-life lead.", tryDish: "Home-cooked chicken curry.", map: "https://www.google.com/maps/search/?api=1&query=Waroeng%20Alam%20Damai%20Gili%20Air%20Indonesia", url: "https://giliairfest.com/darma.html" },

    // Kuta Lombok
    { id: "f-nohi", dest: "kuta", cat: "Coffee", name: "NOHI Restaurant · Fresh Food & Pastry", area: "300 m / 4 min walk from Oasis", budget: "Rp 92k–106k+ (breakfast + coffee)", photo: "assets/photos/food-nohi.webp", why: "Your 07:00 daily breakfast before 08:00 beach loops.", tryDish: "Pancakes (62k) or NOHI omelette (76k) or shakshuka (86k) + cappuccino (30k) / flat white (35k).", map: "https://www.google.com/maps/search/?api=1&query=NOHI+Restaurant+Kuta+Lombok", url: "https://drive.google.com/file/d/1RT5Dul8Aa4zYbrrBIZs4ijyIp8MdwZMb/view" },
    { id: "f-ramadan", dest: "kuta", cat: "Street", name: "Ramadan Street-Food Evenings (9–11 Feb)", area: "Kuta Beach Rd & Jl. Pariwisata", budget: "Rp 30k–60k mixed dinner", photo: "assets/photos/food-bude.webp", why: "First-choice dinners 17:00–19:00 during expected early Ramadan.", tryDish: "Sate pusut ikan, nasi puyung, tempeh, martabak, es campur.", map: "https://www.google.com/maps/search/?api=1&query=Pantai%20Kuta%20Lombok%20Indonesia", url: "https://www.youtube.com/watch?v=i4wm7Rh96DI" },
    { id: "f-flora", dest: "kuta", cat: "Warung", localTop3: 1, name: "Warung Flora", area: "7 min walk (550 m) from Oasis", budget: "Rp 50k–75k", photo: "assets/photos/food-flora.webp", why: "#1 dinner backup (TA 4.5/5 from 459 reviews). Cash recommended.", tryDish: "Pepes ikan (banana-leaf fish), gado-gado, curry.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Flora%20Kuta%20Lombok", url: "https://restaurantguru.com/Warung-Flora-Kuta-3-2/menu" },
    { id: "f-ombak", dest: "kuta", cat: "Warung", name: "Warung Ombak", area: "8 min walk (600 m) from Oasis", budget: "Rp 40k–75k", photo: "assets/photos/food-ombak.webp", why: "#2 dinner backup with strong repeat-visit reviews.", tryDish: "Gado-gado with tempeh & peanut sauce, mie goreng, veg curry.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Ombak%20Kuta%20Lombok", url: "https://www.instagram.com/warungombaklombok/" },
    { id: "f-rezeki", dest: "kuta", cat: "Warung", localTop3: 2, name: "Warung Rezeki", area: "10 min walk (700 m) from Oasis", budget: "Rp 30k–40k", photo: "assets/photos/food-rezeki.webp", why: "#3 cheapest nasi campur buffet backup (prefer hot trays).", tryDish: "Nasi campur with jackfruit curry & sweet-sour tempeh.", map: "https://www.google.com/maps/search/?api=1&query=-8.880689%2C116.273879", url: "https://www.happycow.net/reviews/warung-rezeki-lombok-338499/1537056" },
    { id: "f-bude", dest: "kuta", cat: "Warung", localTop3: 3, name: "Warung Bu De", area: "Kuta town", budget: "Rp 25k–50k", photo: "assets/photos/food-bude.webp", why: "Extra cheap town option (~4.6/5 from 1,000 Google reviews; closed Mon, open Tue–Thu!).", tryDish: "Nasi campur, soto ayam, nasi kuning, ayam pelecing.", map: "https://www.google.com/maps/search/?api=1&query=Warung+Bu+De+Kuta+Lombok", url: "https://wanderlog.com/place/details/6390460/warung-bu-de" },

    // Gili Meno
    { id: "f-licung", dest: "gilimeno", cat: "Warung", name: "Warung Licung Bamboo", area: "Gili Meno", budget: "Rp 40k–100k", photo: "assets/photos/f42.webp", why: "Optional local lunch during Meno day trip.", tryDish: "Indonesian curry, rice or vegetable dishes.", map: "https://www.google.com/maps/search/?api=1&query=Warung%20Licung%20Bamboo%20Gili%20Meno%20Indonesia", url: "https://www.tripadvisor.com.au/Restaurant_Review-g664665-d20086629-Reviews-Warung_Licung_Bamboo-Gili_Meno_Gili_Islands_Pemenang_Lombok_West_Nusa_Tenggara.html" },
    { id: "f-zaya", dest: "gilimeno", cat: "Warung", name: "ZAYA Warung", area: "Jl. Gili Meno", budget: "Rp 40k–120k", photo: "assets/photos/f43.webp", why: "Small local lunch spot on Meno.", tryDish: "Chicken curry, grilled fish, or gado-gado.", map: "https://www.google.com/maps/search/?api=1&query=ZAYA%20Warung%20Gili%20Meno%20Indonesia", url: "https://restaurantguru.com/ZAYA-warung-Gili-Indah" },
    { id: "f-simpang3", dest: "gilimeno", cat: "Warung", name: "Simpang 3 Warung", area: "Central Gili Meno crossroads", budget: "Rp 40k–110k", photo: "assets/photos/f44.webp", why: "Central-island lunch when walking Meno (closed Tue).", tryDish: "Chicken curry, mie goreng, or grilled tuna.", map: "https://www.google.com/maps/search/?api=1&query=Simpang%203%20Warung%20Gili%20Meno%20Indonesia", url: "https://lombokgowhere.com/lombok/gili-meno/simpang-3-warung-gili-meno" },
    { id: "f-jizzy", dest: "gilimeno", cat: "Warung", name: "Jizzy Warung", area: "Jl. Gili Meno", budget: "Rp 40k–100k", photo: "assets/photos/f45.webp", why: "Backup Indonesian rice/noodle stop on Meno.", tryDish: "Grilled fish or Indonesian classics.", map: "https://www.google.com/maps/search/?api=1&query=Jizzy%20Warung%20Gili%20Meno%20Indonesia", url: "https://visitgiliislands.com/islands/meno/directory/restaurants/jizzy-warung" },

    // Dedicated Local Markets
    { id: "f-ubudmarket", dest: "ubud", cat: "Market", name: "Ubud Morning & Art Market", area: "Jl. Raya Ubud (opposite Palace)", budget: "Rp 20k–80k", photo: "assets/photos/f36.webp", why: "Fresh fruit, Balinese cakes & spices from ~06:00–09:00 before craft stalls open.", tryDish: "Jajan Bali morning sweets, mangosteen, snakefruit (salak) & fresh coconut.", map: "https://www.google.com/maps/search/?api=1&query=Ubud+Art+Market+Bali", url: "https://www.bali.com/ubud-art-market.html" },
    { id: "f-gianyarmarket", dest: "ubud", cat: "Market", name: "Gianyar Evening Night Market", area: "Jl. Ngurah Rai, Gianyar (~20 min E)", budget: "Rp 20k–60k", photo: "assets/photos/f38.webp", why: "Huge local Balinese night-food market — zero tourist markups.", tryDish: "Babi guling, satay lilit, grilled corn & pisanggoreng.", map: "https://www.google.com/maps/search/?api=1&query=Pasar+Malam+Gianyar+Bali", url: "https://www.airasia.com/blog/indonesia/bali/night-markets-in-bali/" },
    { id: "f-kutamarket", dest: "kuta", cat: "Market", name: "Kuta Morning / Town Market", area: "Jl. Raya Kuta (near Masjid)", budget: "Rp 15k–50k", photo: "assets/photos/f39.webp", why: "Authentic early-morning Lombok produce, spices & jajan stalls.", tryDish: "Fresh tropical fruit, nasi kuning breakfast packs & local coffee.", map: "https://www.google.com/maps/search/?api=1&query=Pasar+Kuta+Lombok", url: "https://www.google.com/maps/search/?api=1&query=Pasar+Kuta+Lombok" }
  ],

  localsEatTop3: {
    ubud: {
      stay: "Pundi Kaya Ubud · Petulu",
      dates: "25–30 Jan",
      spots: [
        { rank: 1, name: "Adi Warung", dist: "4 min walk (Jl. Goutama 14)", dish: "Nasi campur & Balinese family specials", price: "Rp 45k–85k", map: "https://www.google.com/maps/search/?api=1&query=Adi+Warung+Ubud+Indonesia" },
        { rank: 2, name: "Waroeng Adji", dist: "10 min walk (Jl. Raya Ubud, opp. Bank BRI)", dish: "Charcoal-grilled Nasi Bakar in banana leaf", price: "Rp 25k–50k", map: "https://www.google.com/maps/search/?api=1&query=Waroeng+Adji+Jalan+Raya+Ubud" },
        { rank: 3, name: "Nasi Ayam Kedewatan Ibu Mangku", dist: "10 min ride (Jl. Raya Kedewatan 18)", dish: "Iconic Balinese chicken rice, sate lilit & sambal", price: "Rp 25k–45k", map: "https://www.google.com/maps/search/?api=1&query=Nasi+Ayam+Kedewatan+Ibu+Mangku+Ubud" }
      ]
    },
    gilit: {
      stay: "Manta Dive Resort · East Strip",
      dates: "30 Jan–4 Feb",
      spots: [
        { rank: 1, name: "Pasar Malam / Gili T Night Market", dist: "6 min walk south (Harbour / Pasar Seni)", dish: "Local rice plates, skewers & fresh-grilled fish", price: "Rp 35k–80k", map: "https://www.google.com/maps/search/?api=1&query=Pasar+Malam+Gili+Trawangan" },
        { rank: 2, name: "Warung Dewi", dist: "5 min walk/bike (Inland Gili T)", dish: "Home-style Nasi Campur & ayam goreng", price: "Rp 30k–70k", map: "https://www.google.com/maps/search/?api=1&query=Warung+Dewi+Gili+Trawangan" },
        { rank: 3, name: "Oh Warung Gili", dist: "6 min walk (Pasar Seni area)", dish: "Daily Indonesian plates, nasi goreng & tofu/tempeh", price: "Rp 35k–80k", map: "https://www.google.com/maps/search/?api=1&query=Oh+Warung+Gili+Gili+Trawangan" }
      ]
    },
    giliair: {
      stay: "Mowie's Deluxe Studio · Southwest Coast",
      dates: "4–9 Feb",
      spots: [
        { rank: 1, name: "Warung Parida", dist: "8 min walk (Main village road)", dish: "Classic Nasi Campur cone with tempeh, tofu & chicken", price: "Rp 25k–50k", map: "https://www.google.com/maps/search/?api=1&query=Warung+Parida+Gili+Air" },
        { rank: 2, name: "Waroeng Alam Damai", dist: "6 min walk (Sunset Blvd / Central)", dish: "Chef Dharma's yellow chicken curry & chicken satay", price: "Rp 40k–90k", map: "https://www.google.com/maps/search/?api=1&query=Waroeng+Alam+Damai+Gili+Air" },
        { rank: 3, name: "Warung Sunny", dist: "5 min walk (Jl. Yoda)", dish: "Ayam Taliwang, beef rendang & grilled fish", price: "Rp 50k–110k", map: "https://www.google.com/maps/search/?api=1&query=Warung+Sunny+Gili+Air" }
      ]
    },
    kuta: {
      stay: "Oasis Dune Villas · Kuta Lombok",
      dates: "9–12 Feb",
      spots: [
        { rank: 1, name: "Warung Flora", dist: "7 min walk / 550 m from Oasis", dish: "Pepes Ikan (banana-leaf steamed fish) & curry", price: "Rp 35k–75k", map: "https://www.google.com/maps/search/?api=1&query=Warung+Flora+Kuta+Lombok" },
        { rank: 2, name: "Warung Rezeki", dist: "10 min walk / 700 m from Oasis", dish: "Local-priced Nasi Campur buffet (hot trays)", price: "Rp 30k–40k", map: "https://www.google.com/maps/search/?api=1&query=-8.880689%2C116.273879" },
        { rank: 3, name: "Warung Bu De", dist: "9 min walk (Kuta town · Tue–Thu open)", dish: "Nasi campur, soto ayam & ayam pelecing", price: "Rp 25k–50k", map: "https://www.google.com/maps/search/?api=1&query=Warung+Bu+De+Kuta+Lombok" }
      ]
    }
  },

  topActivities: {
    ubud: [
      { name: "Sweet Orange rice-field walk", coords: "-8.5062,115.2611", note: "Early light walk through working rice fields north of central Ubud." },
      { name: "Campuhan Ridge Walk", coords: "-8.5038,115.2547", note: "Accessible green ridge escape; bring water & grippy shoes." },
      { name: "ARMA Museum & Gardens", coords: "-8.5218,115.2654", note: "Balinese painting & gardens; great rain-day anchor." },
      { name: "Gunung Kawi Tampaksiring", coords: "-8.4231,115.3125", note: "Rock-cut shrines in river valley (driver needed; many stairs)." },
      { name: "Ayung River rafting (Sobek)", coords: "-8.4835,115.2422", note: "Active jungle river day with arranged pickup.", whatsapp: "+62 819-1177-5396" },
      { name: "Tegallalang Rice Terrace", coords: "-8.4312,115.2792", note: "Busy/touristy option; quieter walks like Sweet Orange preferred." },
      { name: "Tirta Empul Water Temple", coords: "-8.4150,115.3150", note: "Sacred water temple; follow sarong/cover-up rules." },
      { name: "Goa Gajah Elephant Cave", coords: "-8.5247,115.2624", note: "Historic cave & bathing pools." },
      { name: "Ubud Palace", coords: "-8.5069,115.2625", note: "Central Ubud landmark & evening Kecak dance (~IDR 100k)." },
      { name: "Saraswati Temple", coords: "-8.5068,115.2625", note: "Lotus pond temple in central Ubud." }
    ],
    gilit: [
      { name: "Manta Dive reef & turtle trips", coords: "-8.3518,116.0386", note: "Guided dives or snorkels right from your resort.", whatsapp: "+62 812-3788-9378" },
      { name: "North & west sunset cycle loop", coords: "-8.3425,116.0315", note: "Bike ~IDR 50k/24h; bring lights for return after sunset." },
      { name: "Gili Eco Trust Biorock snorkel", coords: "-8.3551,116.0421", note: "1.5h guided coral-restoration snorkel tour.", whatsapp: "+62 813-3960-0553" },
      { name: "Pasar Seni night market", coords: "-8.3531,116.0434", note: "Harbour-side evening food stalls." },
      { name: "Sama Sama live reggae", coords: "-8.3534,116.0428", note: "1 min walk (51 m) from Manta Dive." },
      { name: "Gili T Turtle-Point snorkel", coords: "-8.3497,116.0515", note: "Northeast drift snorkel when tide & current suit." },
      { name: "South-east sunrise swim", coords: "-8.3545,116.0439", note: "Early morning dip on east coast." },
      { name: "Gili Cooking Classes", coords: "-8.3495,116.0432", note: "2–3h shared hands-on Indonesian cooking.", whatsapp: "+62 819-7735-7244" },
      { name: "Sunset Point", coords: "-8.3425,116.0345", note: "West-coast golden hour & The Exile bar." },
      { name: "Harbour & east beachfront walk", coords: "-8.3526,116.0435", note: "Paved east promenade." }
    ],
    giliair: [
      { name: "Mowie's sunset sessions", coords: "-8.3631,116.0774", note: "Southwest sunset drinks & acoustic sessions.", whatsapp: "+62 812-3665-7225" },
      { name: "Blue Marlin Dive / Sunset Reef", coords: "-8.3615,116.0758", note: "Local dive/snorkel operator option." },
      { name: "Central village lanes walk", coords: "-8.3578,116.0821", note: "Wear shirt inland; respect Ramadan rhythm." },
      { name: "Pituq Café creative workshop", coords: "-8.3588,116.0819", note: "Canvas painting & creative afternoon.", whatsapp: "+62 822-6641-4918" },
      { name: "Gili Meno crossing & statues", coords: "-8.3489,116.0588", note: "Optional day hop across the strait." },
      { name: "Gili Air sunrise point", coords: "-8.3550,116.0850", note: "East-coast sunrise toward Rinjani." },
      { name: "East-reef snorkel", coords: "-8.3590,116.0840", note: "Best at higher tide with water shoes." },
      { name: "Gili Air cooking class", coords: "-8.3598,116.0818", note: "Shared rainy-afternoon option.", whatsapp: "+62 859-6416-5582" },
      { name: "Optional Senaru waterfall day", coords: "-8.3602,116.0805", note: "9–10h mainland trip (from IDR 850k pp, min 2 pax)." },
      { name: "Gili Lumbung evening option", coords: "-8.3618,116.0762", note: "2 min walk (150 m) from Mowie's." }
    ],
    kuta: [
      { name: "Bukit Merese headland", coords: "-8.9128,116.3182", note: "East loop morning viewpoint (09:35)." },
      { name: "Tanjung Aan Beach", coords: "-8.9098,116.3228", note: "East loop main 2.5h beach stay + lunch." },
      { name: "Selong Belanak Beach", coords: "-8.8722,116.1618", note: "West loop main 2.5h beach stay + lunch." },
      { name: "Mawun Beach", coords: "-8.9012,116.2315", note: "West loop horseshoe bay (09:15)." },
      { name: "Pantai Seger", coords: "-8.9056,116.2958", note: "East loop first morning stop (08:25)." },
      { name: "Gerupuk Bay", coords: "-8.9145,116.3485", note: "Optional east loop fishing village finish." },
      { name: "Are Guling Beach", coords: "-8.8965,116.2528", note: "West loop first stop (08:30)." },
      { name: "Tampah / Lancing stop", coords: "-8.8945,116.1982", note: "West loop coastal photo break (10:30)." },
      { name: "Pantai Mawi & Semeti", coords: "-8.8825,116.1432", note: "Optional west detour (+60–90m, dry weather only)." },
      { name: "Sade Sasak village", coords: "-8.8380,116.2910", note: "Traditional Sasak village north of Kuta." }
    ]
  },

  budgetPresets: [
    { item: "Jetstar JQ90 / JQ91 (CNS ↔ DPS)", category: "Flights", status: "Paid", aud: 0, idr: 0, note: "Booked & paid (Starter Plus + 20 kg checked)" },
    { item: "TransNusa 8B5257 (LOP → DPS, 12 Feb)", category: "Flights", status: "Paid", aud: 77, idr: 796950, note: "Booked via Booking.com (AUD 77.00)" },
    { item: "Pundi Kaya Ubud · Suite with Private Pool (5 nights)", category: "Stays", status: "Pay 9 Jan", aud: 516, idr: 5340600, note: "Booking.com AUD 516 incl. taxes & breakfast (free cancel <11 Jan)" },
    { item: "Manta Dive Gili T (5 nights)", category: "Stays", status: "Confirmed", aud: 0, idr: 0, note: "Confirmed in screenshot (add exact total)" },
    { item: "Mowie's Gili Air Deluxe Studio (5 nights)", category: "Stays", status: "Paid", aud: 0, idr: 0, note: "FULLY PAID (confirmed 22 Nov 2026)" },
    { item: "Oasis Dune Villas · 50% Deposit Paid", category: "Stays", status: "Paid", aud: 210, idr: 2175000, note: "IDR 2,175,000 paid 23 Nov 2026" },
    { item: "Oasis Dune Villas · Remaining 50% Balance", category: "Stays", status: "To Pay", aud: 210, idr: 2175000, note: "IDR 2,175,000 remaining (confirm due date)" },
    { item: "Fast Boat: Padang Bai → Gili T (30 Jan)", category: "Boats", status: "To Book", aud: 55, idr: 650000, note: "Ekajaya IDR 650k / BlueWater IDR 859k / Wijaya ~AUD 37" },
    { item: "Local Boats: Gili T → Air → Lombok (4 & 9 Feb)", category: "Boats", status: "To Book", aud: 25, idr: 250000, note: "Public speedboats/hoppers + harbour fees" },
    { item: "Kuta Lombok 2-Day Private Driver (10–11 Feb)", category: "Drivers", status: "To Book", aud: 155, idr: 1600000, note: "Target IDR 1.2M–1.6M (allowance IDR 1.8M)" },
    { item: "Airport Transfers (DPS→Ubud, Lombok→Kuta→LOP)", category: "Drivers", status: "To Book", aud: 95, idr: 980000, note: "Prearranged private cars" },
    { item: "10-Night Island Cash Allowance (Gili T & Air)", category: "Cash", status: "Withdraw 29 Jan", aud: 435, idr: 4500000, note: "IDR 3M starting cash on 29 Jan + top-up (IDR 4–5M total)" },
    { item: "Love Bali Tourist Levy", category: "Entry", status: "Paid", aud: 15, idr: 150000, note: "IDR 150,000 voucher received" }
  ],

  organiseChecklist: [
    { id: "org-1", priority: "High", title: "Confirm Oasis Dune Villas 50% balance due date & terms", detail: "IDR 2,175,000 remaining of IDR 4,350,000 total. Phone +62 823 2671 2775. Also cancel any old Sanur/Blue Marlin bookings separately." },
    { id: "org-2", priority: "Done ✓", title: "Medibank Travel Insurance · Confirmed & Paid (25 Jan – 14 Feb 2027)", detail: "International Comprehensive Single Trip · Policy #726000387575 (includes +1 extra buffer day through 14 Feb). Support: 1300 637 323." },
    { id: "org-3", priority: "High", title: "Book 3 Boat Crossings & Connecting Pickups", detail: "30 Jan Ubud→Padang Bai→Gili T · 4 Feb Gili T→Air · 9 Feb Gili Air→Bangsal/Teluk Nare→Kuta." },
    { id: "org-4", priority: "Medium", title: "Book Lombok Private Driver (10–11 Feb Loops + 9 & 12 Feb Transfers)", detail: "Target IDR 1.2M–1.6M for 2 core beach days (08:00–15:00). Confirm Kuta→LOP 14:00 pickup on 12 Feb." },
    { id: "org-5", priority: "Medium", title: "Confirm TransNusa 8B5257 Baggage & Pundi Kaya Late Check-in", detail: "Verify domestic checked baggage matches 20 kg Jetstar JQ91. Arrange 23:30–00:00 late arrival on 25 Jan with Pundi Kaya Ubud." },
    { id: "org-6", priority: "Date: 22–25 Jan", title: "Complete Free 'All Indonesia' Arrival Declaration", detail: "Opens 3 days before arrival (22–25 Jan 2027) at allindonesia.imigrasi.go.id. Save QR offline." },
    { id: "org-7", priority: "Pre-trip", title: "GP / Travel Clinic Appointment (4–6 weeks before)", detail: "Review routine vaccines, Hep A, Typhoid, Rabies/JE, malaria advice for Lombok/Gilis." },
    { id: "org-8", priority: "Pre-trip", title: "Test Google Drive Document Backup on 2nd Device", detail: "Verify offline copies + printed backups of Passport, B1 e-VOA, Love Bali voucher, and flight/hotel confirmations." }
  ],

  packingList: [
    { id: "pk-1", cat: "Documents & Money", text: "Passport + printed backup + offline flight/hotel/e-VOA/Love Bali/All Indonesia QRs" },
    { id: "pk-2", cat: "Documents & Money", text: "Medibank Policy #726000387575 card/PDF & 24h support (1300 637 323)" },
    { id: "pk-3", cat: "Documents & Money", text: "Two payment cards kept separately + small IDR cash reserve" },
    { id: "pk-4", cat: "Tech & Power", text: "Unlocked phone, eSIM/SIM plan, offline Google/Apple Maps downloaded" },
    { id: "pk-5", cat: "Tech & Power", text: "Type C/F travel adaptor + charging cables" },
    { id: "pk-6", cat: "Tech & Power", text: "Power bank in CABIN baggage (check Jetstar battery rules)" },
    { id: "pk-7", cat: "Island & Sun", text: "Reef-safe sunscreen, picaridin/DEET repellent (daytime too), hat, sunglasses" },
    { id: "pk-8", cat: "Island & Sun", text: "Water shoes (low-tide coral entries), swim kit, dry bag / waterproof pouch for boats" },
    { id: "pk-9", cat: "Clothing & Rain", text: "Light rain jacket, compact umbrella, quick-drying clothes" },
    { id: "pk-10", cat: "Clothing & Rain", text: "Comfortable grippy walking shoes + sandals + modest temple cover-up (knees/shoulders)" },
    { id: "pk-11", cat: "Health & Carry-on", text: "Legal medicines in original packaging + prescription & doctor letter (check BPOM rules!)" },
    { id: "pk-12", cat: "Health & Carry-on", text: "Oral rehydration sachets, basic dressings, hand sanitiser, spare glasses/earplugs" },
    { id: "pk-13", cat: "Health & Carry-on", text: "First-night toiletries & spare shirt in carry-on (for late 25 Jan Ubud arrival)" }
  ],

  emergency: [
    { label: "Medibank 24/7 Overseas Emergency", number: "+61 2 8907 5672", note: "Policy #726000387575 · Reverse charge via operator · AU: 1300 637 323" },
    { label: "ANZ 24/7 Lost / Stolen Card (Overseas)", number: "+61 3 8699 6955", note: "Also in-app 'Message Us' in ANZ App · AU: 1800 033 844" },
    { label: "Indonesia Police", number: "110 or 112", note: "Ask hotel staff to call if local SIM blocks shortcodes" },
    { label: "Medical / Ambulance", number: "119 / 118", note: "Fire: 113" },
    { label: "Australian 24h Consular Emergency", number: "+61 2 6261 3305", note: "Consular assistance (not an ambulance)" },
    { label: "Australian Consulate-General Bali", number: "+62 361 2000 100", note: "Denpasar, Bali" },
    { label: "Ubud · Toya Medika Clinic", number: "+62 361 978078", whatsapp: "+62 895-3865-57910", note: "Jl. Raya Pengosekan No. 36 · Mobile/WhatsApp +62 895-3865-57910" },
    { label: "Gili T · Gili Emergency", number: "+62 823 1211 2112", whatsapp: "+62 823-1211-2112", note: "Gili Trawangan branch · 24/7 Call & WhatsApp" },
    { label: "Gili Air · Gili Emergency", number: "+62 821 6211 2112", whatsapp: "+62 821-6211-2112", note: "Gili Air branch · 24/7 Call & WhatsApp" },
    { label: "Kuta Lombok · Kuta Emergency (24/7)", number: "+62 811 3800 0087", whatsapp: "+62 811-3800-0087", note: "Jl. Raya Kuta Mong II, Pujut · 24/7 Call & WhatsApp" }
  ],

  tourContacts: [
    { name: "Casa Luna Cooking School (Ubud)", whatsapp: "+62 813-3823-9921", phone: "+62 361 977 409", note: "Day 5 optional shared Balinese cooking class & market tour" },
    { name: "Bali Sobek Rafting (Ayung River)", whatsapp: "+62 819-1177-5396", note: "Day 4 optional Ayung River rafting with Ubud pickup" },
    { name: "Gili Eco Trust (Biorock Snorkel)", whatsapp: "+62 813-3960-0553", note: "Day 9 Biorock coral-restoration eco-snorkel (info@giliecotrust.com)" },
    { name: "Gili Cooking Classes (Gili T)", whatsapp: "+62 819-7735-7244", note: "Day 10 optional shared cooking class on Gili Trawangan" },
    { name: "Gili Cooking Classes (Gili Air)", whatsapp: "+62 859-6416-5582", note: "Day 15 optional cooking class near Gili Air harbour" },
    { name: "Pituq Café & Workshops (Gili Air)", whatsapp: "+62 822-6641-4918", note: "Day 13 creative workshop & plant-based café" }
  ],

  phrases: [
    // Greetings
    { cat: "Greetings", id: "Selamat pagi", en: "Good morning", say: "suh-LAH-maht PAH-ghee" },
    { cat: "Greetings", id: "Selamat siang", en: "Good afternoon", say: "suh-LAH-maht see-AHNG" },
    { cat: "Greetings", id: "Selamat malam", en: "Good evening", say: "suh-LAH-maht MAH-lahm" },
    { cat: "Greetings", id: "Terima kasih banyak", en: "Thank you very much", say: "tuh-REE-mah KAH-see BAH-nyahk" },
    { cat: "Greetings", id: "Permisi", en: "Excuse me (passing)", say: "per-MEE-see" },
    { cat: "Greetings", id: "Maaf", en: "Sorry", say: "mah-AHF" },
    { cat: "Greetings", id: "Tolong", en: "Please / please help", say: "TOH-long" },
    { cat: "Greetings", id: "Sampai jumpa", en: "See you later", say: "SAM-pai JOOM-pah" },

    // Numbers & Money
    { cat: "Money", id: "Berapa harganya?", en: "How much does it cost?", say: "buh-RAH-pah HAR-gah-nyah" },
    { cat: "Money", id: "Seratus ribu rupiah", en: "One hundred thousand rupiah", say: "suh-RAH-toos REE-boo roo-pee-AH" },
    { cat: "Money", id: "Mahal / Murah", en: "Expensive / Cheap", say: "MAH-hahl / MOO-rah" },
    { cat: "Money", id: "Bisa kurang?", en: "Can you reduce the price?", say: "BEE-sah KOO-rahng" },
    { cat: "Money", id: "Harga pas", en: "Fair / fixed price", say: "HAR-gah pahs" },
    { cat: "Money", id: "Bisa bayar dengan kartu?", en: "Can I pay by card?", say: "BEE-sah BAH-yar deng-AHN KAR-too" },
    { cat: "Money", id: "Saya hanya lihat-lihat, terima kasih", en: "I'm just looking, thank you", say: "SAH-yah HAH-nyah lee-HAT lee-HAT" },

    // Food & Drink
    { cat: "Food", id: "Tidak mau pedas", en: "Not spicy, please", say: "TEE-dahk ma-oo PEH-dahs" },
    { cat: "Food", id: "Air putih", en: "Plain water", say: "ire POO-tee" },
    { cat: "Food", id: "Es teh / kopi", en: "Iced tea / coffee", say: "es tay / KOH-pee" },
    { cat: "Food", id: "Saya vegetarian", en: "I am vegetarian", say: "SAH-yah veh-geh-tah-ree-AHN" },
    { cat: "Food", id: "Tanpa daging / Tanpa babi", en: "Without meat / Without pork", say: "TAN-pah DAH-ging / BAH-bee" },
    { cat: "Food", id: "Enak sekali!", en: "Really delicious!", say: "EH-nahk suh-KAH-lee" },
    { cat: "Food", id: "Minta bon", en: "The bill, please", say: "MIN-tah bon" },
    { cat: "Food", id: "Bisa bungkus untuk dibawa pulang?", en: "Can I get it to take away?", say: "BEE-sah BOONG-koos..." },

    // Transport & Directions
    { cat: "Transport", id: "Di mana pelabuhan?", en: "Where is the harbour?", say: "dee MAH-nah pe-lah-BOO-hahn" },
    { cat: "Transport", id: "Kapal cepat jam berapa?", en: "What time is the fast boat?", say: "kah-PAHL CHEH-pat jahm buh-RAH-pah" },
    { cat: "Transport", id: "Kiri / Kanan / Lurus", en: "Left / Right / Straight ahead", say: "KEE-ree / KAH-nahn / LOO-roos" },
    { cat: "Transport", id: "Berhenti di sini", en: "Stop here", say: "ber-HEN-tee dee SEE-nee" },
    { cat: "Transport", id: "Perlahan", en: "Slowly", say: "per-LAH-hahn" },
    { cat: "Transport", id: "Tolong antar saya ke bandara", en: "Please take me to the airport", say: "TOH-long ahn-TAR SAH-yah ke ban-DAH-rah" },

    // Ocean & Reef
    { cat: "Reef & Island", id: "Penyu", en: "Sea turtle", say: "PEH-nyoo" },
    { cat: "Reef & Island", id: "Jangan sentuh karang", en: "Don't touch coral", say: "JAH-ngan SEN-too KAH-rahng" },
    { cat: "Reef & Island", id: "Ombak besar", en: "Big waves (boats)", say: "OM-bahk BEH-sar" },
    { cat: "Reef & Island", id: "Tabir surya aman terumbu", en: "Reef-safe sunscreen", say: "TAH-beer SOOR-yah AH-mahn tuh-ROOM-boo" },

    // Health & Safety
    { cat: "Safety", id: "Tolong bantu saya, ya", en: "Please help me", say: "TOH-long BAHN-too SAH-yah, yah" },
    { cat: "Safety", id: "Saya tidak enak badan", en: "I am feeling unwell", say: "SAH-yah TEE-dahk eh-NAHK BAH-dahn" },
    { cat: "Safety", id: "Tolong antar saya ke klinik terdekat", en: "Please take me to the nearest clinic", say: "TOH-long ahn-TAR SAH-yah ke KLEE-neek ter-de-KAHT" },
    { cat: "Safety", id: "Di mana apotek terdekat?", en: "Where is the nearest pharmacy?", say: "dee MAH-nah ah-poh-TEHK ter-de-KAHT" },
    { cat: "Safety", id: "Tolong panggil ambulans!", en: "Please call an ambulance!", say: "TOH-long PAHNG-geel ahm-boo-LAHNS" },
    { cat: "Safety", id: "Paspor saya hilang", en: "My passport is missing", say: "PAHS-por SAH-yah HEE-lang" },
    { cat: "Greetings", id: "Selamat berbuka puasa", en: "Happy breaking of the fast (Ramadan)", say: "suh-LAH-maht ber-BOO-kah poo-AH-sah" },
    { cat: "Food", id: "Air minum kemasan", en: "Sealed bottled water", say: "ire MEE-noom kuh-MAH-sahn" },
    { cat: "Food", id: "Tolong jangan pakai es", en: "No ice, please", say: "TOH-long JAH-ngan PAH-kai ess" },
    { cat: "Food", id: "Saya alergi kacang / makanan laut", en: "I am allergic to nuts / seafood", say: "SAH-yah ah-LER-ghee KAH-chahng / mah-KAH-nahn LAH-oot" },
    { cat: "Transport", id: "Apakah kapal berangkat hari ini?", en: "Is the boat departing today?", say: "ah-PAH-kah kah-PAHL ber-AHNG-kaht HAH-ree EE-nee" },
    { cat: "Money", id: "Berapa biaya parkir?", en: "How much is the parking fee?", say: "buh-RAH-pah bee-AH-yah PAR-keer" }
  ]
};
