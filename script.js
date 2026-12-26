const $ = s => document.querySelector(s);
const pic = (t, lazy = true) => `<img ${lazy ? 'loading="lazy"' : ""} src="images/${t.img}.webp" alt="" width="1200" height="900">`;

const tile = t => `
  <button class="tile" data-trip="${t.name}" data-tags="${(t.tags || []).join(" ")}">
    ${pic(t)}
    <span class="tile-copy"><strong>${t.name}</strong><em>${t.line}</em><small>${t.days} · ${t.level}</small></span>
  </button>`;

$("#trekGrid").innerHTML = TRIPS.filter(t => t.type === "trek").map(tile).join("");
$("#tripGrid").innerHTML = TRIPS.filter(t => t.type === "backpack").map(tile).join("");
$("#actGrid").innerHTML = ACTIVITIES.map(a =>
  `<figure>${pic(a)}<figcaption><strong>${a.name}</strong><span>${a.text}</span><small>${a.meta}</small></figcaption></figure>`).join("");
$("#faqList").innerHTML = FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
[...TRIPS.map(t => t.name), "Rafting", ...ACTIVITIES.map(a => a.name)].forEach(n => $("#interest").add(new Option(n)));

// Trip story window
const story = $("#story");
function openStory(t) {
  const facts = [t.days, t.level, t.alt && `Up to ${t.alt}`, `Best ${t.season}`, t.price].filter(Boolean);
  $("#storyBody").innerHTML = `
    <div class="story-pic">${pic(t, false)}<h2 id="sName">${t.name}</h2></div>
    <div class="story-text">
      <p class="facts">${facts.map(f => `<span>${f}</span>`).join("")}</p>
      <p class="big">${t.text}</p>
      <h3>What you'll remember</h3><ul>${t.feel.map(f => `<li>${f}</li>`).join("")}</ul>
      <h3>How the days go</h3><ol>${t.plan.map(d => `<li>${d}</li>`).join("")}</ol>
      <p class="fine">A typical outline. Weather, snow and road conditions can change it.</p>
      <a class="btn" href="#talk" data-pick="${t.name}">I want to go</a>
    </div>`;
  story.showModal();
  story.scrollTop = 0;
}
$("#close").onclick = () => story.close();
story.addEventListener("click", e => { if (e.target === story) story.close(); });

document.addEventListener("click", e => {
  const trip = e.target.closest("[data-trip]");
  if (trip) openStory(TRIPS.find(t => t.name === trip.dataset.trip));
  const pick = e.target.closest("[data-pick]");
  if (pick) { $("#interest").value = pick.dataset.pick; story.close(); }
  const f = e.target.closest("[data-f]");
  if (f) {
    document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === f));
    document.querySelectorAll("#trekGrid .tile").forEach(c =>
      c.hidden = f.dataset.f !== "all" && !c.dataset.tags.split(" ").includes(f.dataset.f));
  }
});

const setMenu = open => { $("#nav").classList.toggle("open", open); $("#bar").classList.toggle("menu-open", open); $("#menu").setAttribute("aria-expanded", open); };
$("#menu").onclick = () => setMenu(!$("#nav").classList.contains("open"));
$("#nav").onclick = e => { if (e.target.tagName === "A") setMenu(false); };
const onScroll = () => $("#bar").classList.toggle("solid", scrollY > 80);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

$("#planForm").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = encodeURIComponent(`Hi Soul Adventures! I'm ${d.get("name")}.\nI'm interested in: ${d.get("interest")}\nWhen: ${d.get("date") || "flexible"}`);
  if (BUSINESS.whatsapp) window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, "_blank", "noopener");
  else if (BUSINESS.email) location.href = `mailto:${BUSINESS.email}?subject=Trip%20plan&body=${text}`;
  else { $("#formMsg").textContent = "Online messages are not set up yet. Please visit us in Tapovan."; return; }
  $("#formMsg").textContent = "Your message is ready. Press send in the app that opens.";
};

$("#addr").textContent = BUSINESS.address;
$("#contact").innerHTML = [
  BUSINESS.phone && `<a href="tel:${BUSINESS.phone.replace(/\s/g, "")}">${BUSINESS.phone}</a>`,
  BUSINESS.email && `<a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a>`,
  BUSINESS.instagram && `<a href="${BUSINESS.instagram}" rel="noopener">Instagram</a>`,
  BUSINESS.registration && `Regd. no. ${BUSINESS.registration}`
].filter(Boolean).join("<br>");
$("#year").textContent = new Date().getFullYear();
