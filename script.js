const $ = s => document.querySelector(s);
const price = p => p || "Price on request";

const card = (title, meta, text, cost, tags = []) => `
  <article class="card" data-tags="${tags.join(" ")}">
    <h3>${title}</h3><div class="meta">${meta}</div><p>${text}</p>
    <footer><b>${price(cost)}</b><a class="btn small" href="#plan" data-pick="${title}">Enquire</a></footer>
  </article>`;

$("#trekGrid").innerHTML = TRIPS.filter(t => t.type === "trek")
  .map(t => card(t.name, `${t.days} · ${t.level} · ${t.alt} · ${t.season}`, t.text, t.price, t.tags)).join("");
$("#tripGrid").innerHTML = TRIPS.filter(t => t.type === "backpack")
  .map(t => card(t.name, `${t.days} · ${t.level} · ${t.season}`, t.text, t.price)).join("");
$("#actGrid").innerHTML = ACTIVITIES.map(a => card(a.name, a.meta, a.text, a.price)).join("");
$("#faqList").innerHTML = FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
[...TRIPS, ...ACTIVITIES].forEach(t => $("#interest").add(new Option(t.name)));

document.addEventListener("click", e => {
  const pick = e.target.closest("[data-pick]");
  if (pick) $("#interest").value = pick.dataset.pick;
  const f = e.target.closest("[data-f]");
  if (f) {
    document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === f));
    document.querySelectorAll("#trekGrid .card").forEach(c =>
      c.hidden = f.dataset.f !== "all" && !c.dataset.tags.split(" ").includes(f.dataset.f));
  }
});

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = e => { if (e.target.tagName === "A") { $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); } };

$("#planForm").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Hi Soul Adventures!\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nDate: ${d.get("date") || "flexible"}\nTravellers: ${d.get("people")}\nInterest: ${d.get("interest")}\nNotes: ${d.get("notes")}`;
  const text = encodeURIComponent(msg);
  if (BUSINESS.whatsapp) window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, "_blank", "noopener");
  else if (BUSINESS.email) location.href = `mailto:${BUSINESS.email}?subject=Trip enquiry&body=${text}`;
  else { $("#formMsg").textContent = "Online enquiries are not set up yet. Please visit us in Tapovan."; return; }
  $("#formMsg").textContent = "Your message is ready. Press send in the app that opens.";
};

$("#addr").textContent = BUSINESS.address;
const links = [
  BUSINESS.phone && `<a href="tel:${BUSINESS.phone.replace(/\s/g, "")}">${BUSINESS.phone}</a>`,
  BUSINESS.email && `<a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a>`,
  BUSINESS.instagram && `<a href="${BUSINESS.instagram}" rel="noopener">Instagram</a>`,
  BUSINESS.registration && `Regd. no. ${BUSINESS.registration}`
].filter(Boolean);
$("#contact").innerHTML = links.join("<br>");
if (BUSINESS.whatsapp) { $("#wa").href = `https://wa.me/${BUSINESS.whatsapp}`; $("#wa").hidden = false; }
$("#year").textContent = new Date().getFullYear();
