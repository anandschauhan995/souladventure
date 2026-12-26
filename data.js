// ===== EDIT THIS FILE to update business details, trips and prices =====
const BUSINESS = {
  whatsapp: "910000000000",   // DEMO number: replace with yours (digits with country code)
  phone: "+91 00000 00000",   // DEMO number: replace with yours
  email: "",      // business email
  address: "Tapovan, Rishikesh, Uttarakhand",
  instagram: "",  // full profile URL
  registration: "" // Uttarakhand Tourism registration no.
};

// price: e.g. "₹8,500 per person". Leave "" and no price is shown.
// img: file in /images. Replace the file with your own photo (same name) at any time.
// months: best months, 1 = January. These drive the trip finder and the calendar.
// plan: a typical outline. Check every line against the way you run the trip.
const TRIPS = [
  {type:"trek", name:"Kedarkantha", months:[1, 2, 3, 4, 12], img:"kedarkantha", days:"6 days", level:"Easy–Moderate", alt:"12,500 ft", season:"Dec – Apr", price:"",
    line:"Sleep in the snow. Stand on a summit by sunrise.",
    text:"You walk under pines bent with snow, camp beside a frozen lake, and leave your tent in the dark on summit morning. Then the sky turns pink and the whole Garhwal range is in front of you.",
    feel:["Frozen Juda ka Talab","Snow camps under the pines","Sunrise from the summit"],
    plan:["Drive from Rishikesh to Sankri","Sankri to Juda ka Talab","Juda ka Talab to base camp","Summit at sunrise, descend to Hargaon","Hargaon to Sankri","Drive back to Rishikesh"]},
  {type:"trek", name:"Valley of Flowers", months:[7, 8, 9], img:"flowers", days:"6 days", level:"Moderate", alt:"14,100 ft", season:"Jul – Sep", price:"",
    line:"A whole valley that blooms for one short season.",
    text:"Mist lifts off the river and there is colour everywhere you look. This is a protected national park that shows its best face in the monsoon, when most other trails are resting.",
    feel:["Meadows full of alpine flowers","Hemkund Sahib's high lake","Waterfalls along the trail"],
    plan:["Drive from Rishikesh to Joshimath area","Drive to Pulna, trek to Ghangaria","Day in the Valley of Flowers","Hemkund Sahib and back to Ghangaria","Trek down, drive to Joshimath area","Drive back to Rishikesh"]},
  {type:"trek", name:"Chopta – Chandrashila", months:[3, 4, 5, 6, 7, 8, 9, 10, 11, 12], img:"chopta", days:"3 days", level:"Easy–Moderate", alt:"13,000 ft", season:"Mar – Dec", price:"",
    line:"Meadows, temple bells and a summit in one weekend.",
    text:"A stone path climbs through rhododendron and open meadow to Tungnath, one of the highest Shiva temples anywhere. Another push takes you to Chandrashila, with peaks on every side.",
    feel:["Tungnath temple","Rhododendrons in spring","360° summit view"],
    plan:["Drive from Rishikesh to Chopta","Tungnath and Chandrashila, back to Chopta","Slow morning, drive to Rishikesh"]},
  {type:"trek", name:"Har Ki Dun", months:[3, 4, 5, 6, 9, 10, 11, 12], img:"harkidun", days:"7 days", level:"Moderate", alt:"11,500 ft", season:"Mar – Jun, Sep – Dec", price:"",
    line:"Old wooden villages and a valley made for slow walking.",
    text:"Follow the river past carved timber homes, terraced fields and friendly faces. The valley opens wider each day until Swargarohini stands at the end of it.",
    feel:["Centuries-old mountain villages","Riverside camps","Swargarohini at sunset"],
    plan:["Drive from Rishikesh to Sankri","Drive to Taluka, trek along the river","Trek to upper valley camp","Explore Har Ki Dun","Return to the village camp","Trek out to Sankri","Drive back to Rishikesh"]},
  {type:"trek", name:"Kuari Pass", months:[1, 2, 3, 4, 9, 10, 11, 12], img:"kuari", days:"6 days", level:"Moderate", alt:"12,750 ft", season:"Sep – Nov, Dec – Apr", price:"",
    line:"One long balcony facing the giants.",
    text:"Oak forest gives way to open ridges, and from there the big mountains never leave your side. On a clear day you can pick out Nanda Devi from the trail.",
    feel:["Nanda Devi views","Quiet oak forests","Wide meadow camps"],
    plan:["Drive from Rishikesh to Joshimath area","Drive to trailhead, trek to forest camp","Trek to the high meadow camp","Kuari Pass and back to camp","Trek down to the road","Drive back to Rishikesh"]},
  {type:"trek", name:"Nag Tibba", months:[1, 2, 3, 4, 5, 10, 11, 12], img:"nagtibba", days:"2 days", level:"Easy", alt:"10,000 ft", season:"Oct – May", price:"",
    line:"Your first Himalayan summit, by Sunday.",
    text:"Never trekked before? Start here. A shaded trail, one night under the stars, an early climb, and you are home with a story.",
    feel:["Ideal first trek","A night under the stars","Ridge-top sunrise"],
    plan:["Drive to Pantwari, trek to camp","Summit early, descend and drive back"]},
  {type:"backpack", name:"Chopta & Deoria Tal", months:[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], img:"deoria", days:"2N / 3D", level:"Easy", season:"Year round, snow permitting", price:"",
    line:"A lake that holds the mountains upside down.",
    text:"A short forest walk to a mirror-still lake, a meadow camp, and a morning on the Tungnath path.",
    feel:["Lakeside sunrise","Meadow camp","Tungnath walk"],
    plan:["Drive from Rishikesh, walk to Deoria Tal","Lake sunrise, on to Chopta","Morning walk, drive back"]},
  {type:"backpack", name:"Tehri & Kanatal", months:[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], img:"tehri", days:"2N / 3D", level:"Easy", season:"Year round", price:"",
    line:"Pine ridges above, turquoise water below.",
    text:"Wake up on a ridge among the pines, then trade your boots for a boat on Tehri Lake.",
    feel:["Boating on Tehri Lake","Ridge camping","Forest trails"],
    plan:["Drive from Rishikesh to Kanatal","Day at Tehri Lake","Forest walk, drive back"]},
  {type:"backpack", name:"Auli in the snow", months:[1, 2, 3, 12], img:"auli", days:"4N / 5D", level:"Easy", season:"Dec – Mar", price:"",
    line:"White slopes, big peaks, hot chai.",
    text:"Snow days on open slopes with Nanda Devi watching over, and warm evenings in a mountain town.",
    feel:["Snow play and ski slopes","Nanda Devi views","Mountain-town evenings"],
    plan:["Drive from Rishikesh to Joshimath area","Up to Auli, first snow","Full day on the slopes","Slow morning, local walk","Drive back to Rishikesh"]}
];

const ACTIVITIES = [
  {name:"Riverside camping", img:"camp", meta:"Overnight", text:"Tents by the Ganga, a warm dinner, and the river all night."},
  {name:"Kunjapuri sunrise", img:"sunrise", meta:"Half day", text:"An early drive, a short climb, and first light on the peaks."},
  {name:"Waterfall walks", img:"waterfall", meta:"2–3 hours", text:"Shady trails near Tapovan that end in cold, clear pools."},
  {name:"Bungee & zipline", img:"bungee", meta:"With partner operators", text:"One step, a long shout, and a story for life."},
  {name:"Char Dham journeys", img:"dham", meta:"Made for you", text:"Unhurried pilgrim road trips, with stays and vehicle arranged."}
];

const FAQS = [
  ["I've never trekked. Can I come?", "Yes. Start with Nag Tibba, Chopta or Kedarkantha. Walk or jog for 3–4 weeks before you travel."],
  ["When is rafting open?", "Usually mid-September to June. It closes in the monsoon, and dates depend on river levels and government orders."],
  ["What should I pack?", "Broken-in trekking shoes, layers, a warm jacket, rain shell, cap, gloves, sunscreen, water bottle, ID and personal medicines."],
  ["Can I bring my family or team?", "Yes. We plan private trips for families, friends, colleges and companies."],
  ["What if the weather turns?", "Safety comes first. Routes may change or trips may be rescheduled. Ask for our written cancellation terms before you pay."]
];
