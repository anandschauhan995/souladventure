const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const EVERY = MON.map((_, i) => i + 1);
const ITEMS = [
  ...TRIPS.map(t => ({ ...t, len: t.plan.length })),
  { type:"day", name:"River rafting", img:"rafting", days:"Half day", level:"Three stretches", season:"Mid-Sep – Jun", months:[1,2,3,4,5,6,9,10,11,12], line:"Cold spray and loud rapids on the Ganga.", len:1, go:"#river" },
  ...ACTIVITIES.map(a => ({ type:"day", months:EVERY, days:a.meta, line:a.text, len:/Overnight/.test(a.meta) ? 2 : a.name.includes("Char Dham") ? 10 : 1, ...a }))
];
const state = { type:"all", month:0, len:99 };

function draw() {
  const list = ITEMS.filter(t => (state.type === "all" || t.type === state.type)
    && (!state.month || t.months.includes(state.month)) && t.len <= state.len);
  $("#cards").innerHTML = list.map(t => `
    <button class="card" data-trip="${t.name}">
      <span class="pic"><img loading="lazy" src="images/${t.img}.webp" alt="" width="1000" height="750"></span>
      <span class="body"><strong>${t.name}</strong><span>${t.line}</span>
        <small><b>${t.days}</b>${t.level ? `<b>${t.level}</b>` : ""}${t.price ? `<b>${t.price}</b>` : ""}</small></span>
    </button>`).join("");
  const filtered = state.month || state.len < 99;
  $("#count").innerHTML = (list.length ? `${list.length} trip${list.length > 1 ? "s" : ""}` : "Nothing fits those choices")
    + (state.month ? ` good in ${MON[state.month - 1]}` : "") + (filtered ? ` <button id="reset">Clear</button>` : "");
  $$("[data-type]").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === state.type));
}

MON.forEach((m, i) => $("#month").add(new Option(m, i + 1)));
$("#finder").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  Object.assign(state, { type:d.get("type"), month:+d.get("month"), len:+d.get("len") });
  draw();
  $("#trips").scrollIntoView();
};

const now = new Date().getMonth();
$("#cal").innerHTML = `<div class="line months"><span></span>${MON.map((m, i) => `<i class="${i === now ? "now" : ""}">${m[0]}</i>`).join("")}</div>`
  + TRIPS.filter(t => t.type === "trek" || t.months.length < 12).map(t => `<button class="line" data-trip="${t.name}"><span>${t.name}</span>${EVERY.map(m =>
    `<i class="${t.months.includes(m) ? "on" : ""}"></i>`).join("")}<em class="sr">Best ${t.season}</em></button>`).join("");

const story = $("#story");
function openStory(t) {
  if (t.go) { $(t.go).scrollIntoView(); return; }
  const facts = [["Length", t.days], ["Level", t.level], ["Highest point", t.alt], ["Best time", t.season], ["Price", t.price]].filter(f => f[1]);
  $("#storyBody").innerHTML = `
    <img src="images/${t.img}.webp" alt="" width="1000" height="750">
    <div class="in"><h2 id="sName">${t.name}</h2><p>${t.text}</p>
      <dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      ${t.feel ? `<h3>Highlights</h3><ul>${t.feel.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
      ${t.plan ? `<h3>Day by day</h3><ol>${t.plan.map(d => `<li>${d}</li>`).join("")}</ol><p class="fine">A typical outline. Weather and roads can change it.</p>` : ""}
      <a class="btn" href="#talk" data-pick="${t.name}">Ask about this trip</a></div>`;
  story.showModal();
  story.scrollTop = 0;
}
$("#close").onclick = () => story.close();

document.addEventListener("click", e => {
  const at = s => e.target.closest(s);
  if (e.target === story) story.close();
  if (at("[data-trip]")) openStory(ITEMS.find(t => t.name === at("[data-trip]").dataset.trip));
  if (at("[data-type]")) { state.type = at("[data-type]").dataset.type; draw(); }
  if (at("#reset")) { Object.assign(state, { type:"all", month:0, len:99 }); $("#finder").reset(); draw(); }
  if (at("[data-pick]")) { $("#interest").value = at("[data-pick]").dataset.pick; story.close(); }
});

const menu = open => { $("#nav").classList.toggle("open", open); $("#menu").setAttribute("aria-expanded", open); };
$("#menu").onclick = () => menu(!$("#nav").classList.contains("open"));
$("#nav").onclick = e => { if (e.target.tagName === "A") menu(false); };

ITEMS.forEach(t => $("#interest").add(new Option(t.name)));
$("#faqList").innerHTML = FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
$("#planForm").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = encodeURIComponent(`Hi Soul Adventures! I'm ${d.get("name")}. I'd like to know about: ${d.get("interest")}`);
  if (BUSINESS.whatsapp) window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, "_blank", "noopener");
  else if (BUSINESS.email) location.href = `mailto:${BUSINESS.email}?subject=Trip&body=${text}`;
  else { $("#formMsg").textContent = "Online messages are not set up yet. Please visit us in Tapovan."; return; }
  $("#formMsg").textContent = "Your message is ready. Press send in the app that opens.";
};

const tel = BUSINESS.phone && `tel:${BUSINESS.phone.replace(/\s/g, "")}`;
if (tel) $$("[data-call]").forEach(a => a.href = tel);
if (BUSINESS.whatsapp) $$("[data-wa]").forEach(a => a.href = `https://wa.me/${BUSINESS.whatsapp}`);
$("#addr").textContent = BUSINESS.address;
$("#contact").innerHTML = [tel && `<a href="${tel}">${BUSINESS.phone}</a>`,
  BUSINESS.email && `<a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a>`,
  BUSINESS.instagram && `<a href="${BUSINESS.instagram}" rel="noopener">Instagram</a>`,
  BUSINESS.registration && `Regd. no. ${BUSINESS.registration}`].filter(Boolean).join("<br>");
$("#year").textContent = new Date().getFullYear();
draw();
