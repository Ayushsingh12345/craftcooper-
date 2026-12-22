const db = SUPABASE_URL && SUPABASE_KEY ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const $ = (id) => document.getElementById(id);
const demo = [
  { name: "Kundan necklace", category: "Necklaces", price: 4500 },
  { name: "Pearl jhumkas", category: "Earrings", price: 1200 },
  { name: "Solitaire ring", category: "Rings", price: 2800 },
  { name: "Temple bangles", category: "Bangles", price: 3200 },
];
let products = [];

function make(tag, text, parent) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

function show(category) {
  $("grid").replaceChildren();
  const list = products.filter((p) => category === "All" || p.category === category);
  if (!list.length) $("grid").textContent = "New pieces are coming soon.";
  list.forEach((p) => {
    const card = make("article", "", $("grid"));
    card.className = "item";
    const pic = make(p.image_url ? "img" : "div", "", card);
    if (p.image_url) { pic.src = p.image_url; pic.alt = p.name; }
    else pic.className = "blank";
    make("h3", p.name, card);
    make("p", "₹" + Number(p.price).toLocaleString("en-IN"), card);
    make("button", "Ask about this", card).onclick = () => {
      $("form").message.value = `I am interested in the ${p.name}.`;
      $("enquire").scrollIntoView();
      $("form").name.focus({ preventScroll: true });
    };
  });
  [...$("filters").children].forEach((b) => b.setAttribute("aria-pressed", b.textContent === category));
}

async function load() {
  if (db) {
    const { data, error } = await db.from("products").select("*").order("created_at", { ascending: false });
    if (error) return ($("grid").textContent = "Could not load pieces. Please refresh the page.");
    products = data;
  } else products = demo;
  new Set(["All", ...products.map((p) => p.category)]).forEach((c) => {
    make("button", c, $("filters")).onclick = () => show(c);
  });
  show("All");
}

$("form").onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target;
  if (!db) return ($("status").textContent = "Demo mode: add your Supabase keys in config.js to receive enquiries.");
  const { error } = await db.from("enquiries").insert(Object.fromEntries(new FormData(form)));
  $("status").textContent = error ? "Enquiry not sent. Please try again." : "Enquiry sent. We will call you.";
  if (!error) form.reset();
};

load();
