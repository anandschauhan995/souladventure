// ===== EDIT THIS FILE to update business details, trips and prices =====
const BUSINESS = {
  whatsapp: "910000000000",   // DEMO number: replace with yours (digits with country code)
  phone: "+91 00000 00000",   // DEMO number: replace with yours
  email: "",      // business email
  address: "Tapovan, Rishikesh, Uttarakhand",
  instagram: "",  // full profile URL
  registration: "" // Uttarakhand Tourism registration no.
};

// price: leave "" to show "Price on request". Verify days/altitude/season for your own routes.
const TRIPS = [
  {type:"trek", name:"Kedarkantha", days:"5–6 days", level:"Easy–Moderate", alt:"12,500 ft", season:"Dec – Apr", tags:["winter","spring"], price:"", text:"The classic winter summit: pine forests, snow camps and a sunrise from the top."},
  {type:"trek", name:"Nag Tibba", days:"2 days", level:"Easy", alt:"10,000 ft", season:"Oct – May", tags:["winter","spring","autumn"], price:"", text:"A weekend summit for first-timers, with wide views of the Garhwal peaks."},
  {type:"trek", name:"Chopta – Tungnath – Chandrashila", days:"3 days", level:"Easy–Moderate", alt:"13,000 ft", season:"Mar – Dec", tags:["winter","spring","autumn"], price:"", text:"Meadows, one of the highest Shiva temples and a big-view summit."},
  {type:"trek", name:"Har Ki Dun", days:"7 days", level:"Moderate", alt:"11,500 ft", season:"Mar – Jun, Sep – Dec", tags:["spring","autumn","winter"], price:"", text:"A gentle valley walk through old mountain villages under Swargarohini."},
  {type:"trek", name:"Kuari Pass", days:"6 days", level:"Moderate", alt:"12,750 ft", season:"Dec – Apr, Sep – Nov", tags:["winter","spring","autumn"], price:"", text:"Oak forests and a long panorama of Nanda Devi country."},
  {type:"trek", name:"Valley of Flowers", days:"6 days", level:"Moderate", alt:"14,100 ft", season:"Jul – Sep", tags:["monsoon"], price:"", text:"Monsoon bloom in a protected national park, often paired with Hemkund Sahib."},
  {type:"backpack", name:"Chopta & Deoria Tal Weekend", days:"2N / 3D", level:"Easy", season:"Year round*", price:"", text:"Overnight from Rishikesh, lake walk, meadow camp and Tungnath."},
  {type:"backpack", name:"Tehri Lake & Kanatal Escape", days:"2N / 3D", level:"Easy", season:"Year round", price:"", text:"Ridge camping, forest trails and water sports on Tehri Lake."},
  {type:"backpack", name:"Auli & Joshimath Circuit", days:"4N / 5D", level:"Easy", season:"Dec – Mar", price:"", text:"Snow slopes, ropeway views and mountain-town stays."}
];

const ACTIVITIES = [
  {name:"Rafting: Brahmpuri", meta:"9 km · Grade I–II", text:"Calm first run, good for families and beginners.", price:""},
  {name:"Rafting: Shivpuri", meta:"16 km · popular choice", text:"The favourite stretch, with well-known rapids and cliff-jump stop.", price:""},
  {name:"Rafting: Marine Drive", meta:"24 km · Grade III–IV", text:"A longer, punchier half day for confident groups.", price:""},
  {name:"Riverside Camping", meta:"Overnight", text:"Tents, bonfire (where permitted), meals and games by the Ganga.", price:""},
  {name:"Bungee, Giant Swing & Zipline", meta:"Partner operators", text:"We book slots and arrange transfers with licensed operators.", price:""},
  {name:"Kunjapuri Sunrise Hike", meta:"Half day", text:"Early drive and walk to the temple for a Himalayan sunrise.", price:""},
  {name:"Waterfall Walks", meta:"2–3 hours", text:"Short guided trails close to Tapovan.", price:""},
  {name:"Char Dham & Pilgrimage Trips", meta:"Custom", text:"Road itineraries with stays, vehicle and registration guidance.", price:""}
];

const FAQS = [
  ["Do I need trekking experience?", "No. Easy and Easy–Moderate treks suit fit beginners. Start walking or jogging 3–4 weeks before your trip."],
  ["When is rafting open?", "Usually mid-September to June. It closes during the monsoon, and dates depend on river levels and government orders."],
  ["What should I pack?", "Broken-in trekking shoes, layers, a warm jacket, rain shell, cap, gloves, sunscreen, water bottle, ID and personal medicines. We send a trip-specific list on booking."],
  ["Can you plan a private or corporate trip?", "Yes. Tell us your dates, group size and budget in the planner and we will build an itinerary."],
  ["What happens in bad weather?", "Safety comes first. Routes may change or trips may be rescheduled. Ask for our written cancellation and refund terms before paying."]
];
