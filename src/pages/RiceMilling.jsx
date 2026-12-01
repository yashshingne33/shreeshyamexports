import { useEffect, useRef, useState } from "react";
import { COMPANY } from "../data/site.js";
import { Seo } from "../components/ui.jsx";

/* ------------------------------------------------------------------
   Standalone page: no Header / Footer. Route: /rice-milling-machinery/
   Images: drop files named after each stage `id` (e.g. paddy-cleaner.jpg)
   into src/assets/rice-machinery/. Missing images fall back to a
   neutral placeholder, so the page never breaks.
   Optional images: hero, system-line, site-1 … site-8, logo (LEEMA logo).

   Stages marked `photo: true` use real site photographs, so they are shown
   edge-to-edge (cover). All other stages are white-background cut-outs and
   are shown whole (contain) on a soft panel, so every card looks the same.

   PALETTE: taken from the LEEMA catalogue (logo, machine paint, brochure)
     Leema Teal    #00A99D  logo + machine panels  -> decor, bars, dark-bg accents
     Teal Deep     #007F76  AA-safe version of the logo teal -> buttons, tags, text on white
     Forest Deep   #07312E  dark sections
     Forest Darker #052420  footer
     Brochure strip: teal -> green #1F7A3E -> navy #0B2A44
     Lime          #9BD34A  the swoosh under "Rice Production" -> tiny highlights only
     Whites        #FFFFFF / mist #F1F6F5 / #E2EDEB
     Text          #0F2A2A headings, #4A5C5B body
------------------------------------------------------------------- */
const IMAGES = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/rice-machinery/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
  ).map(([p, src]) => [p.split("/").pop().replace(/\.[^.]+$/, ""), src])
);

/* EDIT THESE: client's own contact details */
const CONTACT = {
  email: "info@shrishyamexim.com",
  phone: "+91 70203 20699",
  whatsapp: "917020320699", // country code + number, no "+"
};

/* Product brand (LEEMA) is owned and supplied by the company (COMPANY.name) */
const BRAND = { name: "LEEMA", tagline: "Automatic Rice Mill Machines" };

const STAGES = [
  {
    id: "paddy-cleaner", name: "Paddy Cleaner", model: "TQLZ Series",
    role: "Removes straw, soil, stones and other foreign matter before drying and milling.",
    points: ["Up to 100% cleaning efficiency", "Raises paddy dryer capacity and efficiency", "Improves operating efficiency of the whole mill"],
    head: ["Model", "Output", "Power", "Air volume", "Dimension (mm)"],
    rows: [
      ["TQLZ 80", "4–6 t/h", "0.25 × 2 kW", "3000 m³/h", "2510×1286×1547"],
      ["TQLZ 100", "6–10 t/h", "0.37 × 2 kW", "3000 m³/h", "3010×1486×1547"],
      ["TQLZ 125", "10–14 t/h", "0.37 × 2 kW", "3000 m³/h", "3010×1736×1628"],
      ["TQLZ 150", "12–18 t/h", "0.55 × 2 kW", "3000 m³/h", "3010×1986×1838"],
      ["TQLZ 180", "15–25 t/h", "0.75 × 2 kW", "3000 m³/h", "3010×2286×1838"],
      ["TQLZ 200", "20–35 t/h", "0.75 × 2 kW", "3000 m³/h", "3010×2486×1838"],
      ["TQLZ 250", "25–50 t/h", "1.1 × 2 kW", "3000 m³/h", "3010×3275×1865"],
    ],
  },
  {
    id: "parboiling", name: "Parboiling System", model: "Automatic", photo: true,
    role: "Fully automated soaking and steaming for consistent, uniform parboiled rice.",
    points: [
      "No specialised boiler or extra equipment needed",
      "Soak with boiler, gas or firewood; soaking takes about 15 hours",
      "Pre-steamer removes dust and impurities before high-pressure steaming",
      "Two production cycles within 24 hours; operated by one person",
      "Optional online cooker for continuous cooking",
      "Stainless-steel or partially stainless-steel tanks, to order",
    ],
    facts: [["Daily capacity", "From ~50,000 kg"], ["Batch output", "Min. 3 tonnes"], ["Firewood", "~400 kg per 5-tonne batch"], ["Cycles", "2 per 24 hours"]],
  },
  {
    id: "grain-dryer", name: "Automatic Grain Dryer", model: "3 to 50 tonnes", photo: true,
    role: "Touch-screen controlled drying with automatic temperature and moisture regulation.",
    points: [
      "Full stainless, partial stainless or hot-dip galvanised construction",
      "Other components powder-coated against corrosion",
      "Also dries maize, pepper and other grains",
      "Customised to your requirements",
    ],
    facts: [["Capacity", "3–50 tonnes"], ["Full batch", "~4 hours"], ["Parboiled paddy", "~8–12 hours"], ["Control", "Touch screen"]],
  },
  {
    id: "milling-system", name: "Automatic Rice Milling Machine", model: "GT1200 / GT2000",
    role: "The core unit: huller, destoner, paddy separator and whitener in one compact frame.",
    points: [
      "8-inch or 10-inch belt-elevator system",
      "Stainless-steel piping and robust 4 mm construction",
      "High rice recovery with low power consumption",
      "Fits a footprint as small as 10 × 12 feet",
      "Optional dust collection and automatic bran management",
    ],
    head: ["Model", "Capacity", "Power", "RPM", "Dimensions (mm)"],
    rows: [
      ["GT1200", "1200 kg/h", "24.05 kW, 3-phase", "1350", "2938×3317×3179"],
      ["GT2000", "2000 kg/h", "34 kW, 3-phase", "1350", "3623×3417×3379"],
    ],
    note: ["Double elevator 0.75 kW", "Cleaning destoner 1.1 kW", "Destoner cyclone 2.2 kW", "Huller 4 kW", "Gravity paddy separator 0.75 kW", "Rice whitener 15 kW", "Broken rice shifter 0.25 kW"],
    noteTitle: "Main equipment power",
  },
  {
    id: "whitener", name: "Emery Roll Whitener", model: "MNMS Series",
    role: "Re-polishes lightly polished rice for a finer finish with minimal breakage.",
    points: ["Suitable for parboiled and raw rice", "Iron roll or emery roll, depending on requirement", "Premium-quality appearance"],
    head: ["Model", "Output", "Power", "RPM", "Dimension (mm)"],
    rows: [["MNMS18", "0.65 t/h", "22 kW", "1470", "800×430×1100"], ["MNMS30", "1–1.5 t/h", "30 kW", "1470", "870×500×1240"]],
  },
  {
    id: "mist-polisher", name: "Mist Polisher", model: "MPGC Series",
    role: "Sprays a fine water mist to give a bright, export-quality polished finish.",
    points: ["Automatic water-spraying system", "Removes bran particles left on the surface", "Minimises grain breakage"],
    head: ["Model", "Output", "Power", "RPM", "Dimension (mm)"],
    rows: [
      ["MPGC-108", "0.6–1.2 t/h", "22 kW", "1470", "2180×795×1987"],
      ["MPGC-128", "2.5–3 t/h", "37 kW", "1470", "2250×850×2100"],
      ["MPGC-138", "3–3.5 t/h", "45 kW", "1470", "2500×850×2300"],
    ],
  },
  {
    id: "sifter", name: "Rice Plan Sifter", model: "MMJP Series",
    role: "Separates fine particles and broken grains, and grades rice by grain size.",
    points: ["Consistent grading for higher market value", "Ten sizes from 1.1 to 7.5 t/h"],
    head: ["Model", "Capacity", "Power", "L × W × H (m)"],
    rows: [
      ["MMJP 63 × 3", "1.1 t/h", "1.1 kW", "1.6×1.0×1.3"],
      ["MMJP 100 × 3/4", "3.3 t/h", "1.1 kW", "1.7×1.1×1.5"],
      ["MMJP 100 × 5", "3.3 t/h", "1.1 kW", "1.7×1.2×1.5"],
      ["MMJP 112 × 3/4", "3.5–4.5 t/h", "1.1 kW", "1.7×1.2×1.5"],
      ["MMJP 112 × 5", "3.5–4.5 t/h", "1.1 kW", "1.7×1.2×1.5"],
      ["MMJP 125 × 3/4", "5.5 t/h", "1.1 kW", "1.7×1.4×1.7"],
      ["MMJP 125 × 5", "5.5 t/h", "1.1 kW", "1.7×1.4×1.7"],
      ["MMJP 150 × 3/4", "6.0 t/h", "1.1 kW", "1.7×1.6×1.7"],
      ["MMJP 150 × 5", "6.0 t/h", "1.1 kW", "1.7×1.6×1.7"],
      ["MMJP 180 × 4", "7.5 t/h", "2.2 kW", "1.8×1.9×1.6"],
    ],
  },
  {
    id: "colour-sorter", name: "Colour Sorter", model: "32 to 256 channels",
    role: "Optical sorting that removes discoloured grains, glass and foreign contaminants.",
    points: [
      "Sorts by colour and grades by grain size",
      "Handles white, red, black, purple, parboiled and sticky rice",
      "HD camera lens, Toshiba CCD sensor, long-life LED light",
      "High-frequency solenoid valve and AI image capture",
    ],
    facts: [["Channels", "32 · 40 · 64 · 90 · 128 · 256"], ["Sensor", "Toshiba CCD"], ["Power supply", "Mingwell"], ["Detects", "Glass, foreign matter, colour"]],
  },
  {
    id: "rice-cooler", name: "Rice Cooler", model: "Leema 1000 / 2000",
    role: "Cools processed rice and removes fine particles for better storage conditions.",
    points: ["Improves storage condition of finished rice", "Removes fine dust and impurities"],
    head: ["Model", "Output", "Power", "Air volume", "Dimension (mm)"],
    rows: [["Leema 1000", "1000 kg/h", "1 kW", "3000 m³/h", "914×1200×3048"], ["Leema 2000", "2000 kg/h", "1 kW", "3000 m³/h", "1220×1506×3048"]],
  },
  {
    id: "packing", name: "Automatic Packing Machine", model: "DCS50A / DCS25S",
    role: "Weighs, fills and seals bags automatically to a preset weight.",
    points: ["Operated by a single person", "Highly accurate weighing", "Neat, professional bag sealing"],
    head: ["Model", "Weighing range", "Packing speed", "Dimension (mm)"],
    rows: [["DCS50A", "5–50 kg", "Up to 300 bags/h", "3076×953×2690"], ["DCS25S", "5–50 kg", "Up to 600 bags/h", "3076×953×2690"]],
  },
    {
    id: "parboiled-king", name: "Parboiled King", model: "Parboiling Unit",
    role: "Dedicated parboiling unit for uniform, high-quality parboiled rice.", /* PLACEHOLDER: replace with client details */
    points: [
      "Uniform parboiling for consistent grain quality",
      "Reduces breakage and improves head rice yield",
      "Firm, non-sticky grains after cooking",
      "Simple operation with low labour requirement",
    ],
    facts: [["Process", "Soak · steam · dry"], ["Operation", "Low labour"], ["Tanks", "Stainless steel, to order"], ["Capacity", "To be confirmed"]],
  },
  {
    id: "steam-king", name: "Steam King", model: "Soak · Boil · Dry",
    role: "Steam King by LEEMA handles soaking, boiling and drying in one integrated system.", /* PLACEHOLDER: replace with client details */
    points: [
      "One system for soaking, boiling and drying",
      "Even steam distribution for consistent results",
      "Efficient fuel and energy use",
      "Built for continuous, reliable daily operation",
    ],
    facts: [["Soaking", "Integrated"], ["Boiling", "Steam based"], ["Drying", "Integrated"], ["Capacity", "To be confirmed"]],
  },
];

const EXTRA = {
  "milling-system": ["milling-cad", "milling-cad-2", "milling-options"],
  parboiling: ["parboiling-2"],
  "grain-dryer": ["grain-dryer-2", "grain-dryer-3"],
  "colour-sorter": ["colour-sorter-2", "colour-sorter-3", "colour-sorter-grains"],
  packing: ["packing-2"],
};
const NOTES = {
  "milling-system": "Additional accessories can be fitted to upgrade performance to your requirements: an optional polishing and cleaning accessory, and an optional dust-collection system with automatic bran and by-product handling.",
  parboiling: "Available with stainless-steel or partially stainless-steel tanks, depending on your requirements.",
  "grain-dryer": "All parts not made of stainless or galvanised steel are powder-coated for long-term corrosion protection.",
};
const CORE = [
  ["HD, high-precision camera lens", "Sharp imaging of every grain"],
  ["Toshiba CCD sensor", "Accurate colour detection"],
  ["Long-life LED light", "High reliability, stable lighting"],
  ["High-frequency solenoid valve", "Fast, precise ejection"],
  ["Mingwell power supply", "Stable power delivery"],
  ["AI image capture", "Smarter accept / reject decisions"],
];
const STATS = [["1200–2000", "kg/h milling capacity"], ["3–50 t", "grain dryer range"], ["2 years", "comprehensive warranty"], ["10 × 12 ft", "minimum installation space"]];
const SYSTEM_CAP = [["8,000 kg", "per day"], ["12,000 kg", "per day"], ["17,000 kg", "per day"]];
const ADVANTAGES = [
  ["Belt-elevator system", "Advanced 8-inch or 10-inch belt elevators."],
  ["Stainless-steel piping", "Modern stainless-steel piping throughout."],
  ["Robust construction", "Strong 4 mm-thick build."],
  ["Two-year warranty", "Comprehensive cover with spare parts readily available."],
  ["Round-the-clock support", "Technical support from experienced technicians."],
  ["High rice recovery", "High recovery efficiency with minimal breakage."],
  ["Compact installation", "Fits a space as small as 10 × 12 feet."],
  ["Low power use", "Lower electricity consumption than comparable machines."],
  ["Minimal labour", "Low labour and maintenance cost."],
  ["Finance options", "Leasing through leading financial institutions."],
];
const TRUST = [
  ["Two-year warranty", "Comprehensive cover, spare parts readily available."],
  ["Round-the-clock support", "Technical help from experienced technicians."],
  ["Training included", "Professional training for your operating team."],
  ["Finance available", "Leasing through leading financial institutions."],
];
const STEPS = [
  ["Share your requirement", "Type of rice, hourly capacity and available space."],
  ["Receive a proposal", "A suitable line configuration with a clear quotation."],
  ["Install and train", "Commissioning, operator training and ongoing support."],
];
const HERO_POINTS = ["2-year warranty", "Round-the-clock support", "Finance options"];
// const NAV = [["#line", "Process"], ["#range", "Machines"], ["#why", "Why LEEMA"], ["#sites", "Installations"]];
const NAV = [["#line", "Process"], ["#range", "Machines"], ["#taiho", "TAIHO"], ["#why", "Why LEEMA"], ["#sites", "Installations"]];
const TAIHO = {
  points: [
    ["AI image capture", "Smarter accept / reject decisions on every grain."],
    ["Touch-screen control", "Clear on-screen operation and settings."],
    ["Stainless-steel ejector chutes", "Multi-channel build for clean separation of rejects."],
    ["Dealer-backed supply", "Enquiries, quotations and after-sales handled locally."],
  ],
};

const SITES = ["rubber-roller-new", "site-1", "site-3", "site-7", "site-8", "site-6", "site-4", "site-2", "site-5", "site-9"];


const WRAP = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A99D]";
/* brochure strip: teal -> green -> navy */
const BAR = "bg-gradient-to-r from-[#00A99D] via-[#1F7A3E] to-[#0B2A44]";
const BTN = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center text-sm font-bold tracking-wide transition-all motion-reduce:transition-none";
const BTN_PRIMARY = `${BTN} bg-[#007F76] text-white shadow-lg shadow-[#007F76]/25 hover:-translate-y-0.5 hover:bg-[#07312E] motion-reduce:hover:translate-y-0 ${FOCUS}`;
const BTN_OUTLINE = `${BTN} border-2 border-[#07312E]/20 text-[#07312E] hover:border-[#007F76] hover:text-[#007F76] ${FOCUS}`;

/* the brochure's faint diagonal stripes on white */
const STRIPES = { backgroundImage: "repeating-linear-gradient(135deg, rgba(7,49,46,.035) 0 2px, transparent 2px 16px)" };
const STRIPES_DARK = { backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 2px, transparent 2px 16px)" };
const WORDMARK = { backgroundImage: "linear-gradient(90deg,#00B3A5,#007F76 30%,#07312E 52%,#007F76 74%,#00B3A5)", backgroundSize: "200% auto" };
const RIBBON = { clipPath: "polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%)" };
const CSS = "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,600;1,700&display=swap');.rm-script{font-family:'Playfair Display',Georgia,'Times New Roman',serif}@keyframes rm-marq{from{transform:translateX(0)}to{transform:translateX(-50%)}}.rm-marq{animation:rm-marq 45s linear infinite}@keyframes rm-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.rm-float{animation:rm-float 5s ease-in-out infinite}@keyframes rm-shine{to{background-position:200% center}}.rm-shine{animation:rm-shine 10s linear infinite}@keyframes rm-draw{from{stroke-dashoffset:300}to{stroke-dashoffset:0}}.rm-draw{stroke-dasharray:300;animation:rm-draw 1.4s .5s ease-out both}@keyframes rm-pulse{0%,100%{box-shadow:0 0 0 0 rgba(155,211,74,.55)}50%{box-shadow:0 0 0 6px rgba(155,211,74,0)}}.rm-pulse{animation:rm-pulse 2.4s ease-in-out infinite}html{scroll-behavior:smooth}@media (prefers-reduced-motion:reduce){.rm-marq,.rm-float,.rm-shine,.rm-pulse{animation:none}.rm-draw{animation:none;stroke-dasharray:none}html{scroll-behavior:auto}}";

function Grain({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2c4 3 6 7 6 11s-2 7-6 9c-4-2-6-5-6-9s2-8 6-11z" fill="currentColor" />
      <path d="M12 6v14" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
    </svg>
  );
}

function Check({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity=".18" />
      <path d="M5.5 10.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsApp({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
    </svg>
  );
}

function Phone({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

/* Brochure-style section label: solid teal tag with white caps */
function Tag({ children, light = false, className = "" }) {
  return (
    <span className={`inline-block px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${light ? "bg-[#00A99D] text-[#052420]" : "bg-[#007F76] text-white"} ${className}`}>{children}</span>
  );
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`transition-all duration-700 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>{children}</div>;
}

function Heading(props) { return <Reveal><HeadingInner {...props} /></Reveal>; }

function HeadingInner({ eyebrow, title, sub, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Tag light={light}>{eyebrow}</Tag>
      <h2 className={`mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight [text-wrap:balance] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#0F2A2A]"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-[#4A5C5B]"}`}>{sub}</p>}
    </div>
  );
}

/* Always render inside a `relative` box with a fixed size / aspect ratio.
   The image is absolutely positioned, so its own pixel size can never stretch the box. */
function Img({ id, name, cover = false, className = "" }) {
  const src = IMAGES[id];
  if (src) return <img src={src} alt={name} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full ${cover ? "object-cover" : "object-contain"} ${className}`} />;
  return <div role="img" aria-label={name} className={`absolute inset-0 flex items-center justify-center bg-[#F1F6F5] p-4 text-center text-sm font-semibold text-[#07312E]/35 ${className}`}>{name}</div>;
}

/* Brand logo mark: uses src/assets/rice-machinery/logo.* if present */
function LogoMark({ size = "h-10 w-10", onDark = false }) {
  return IMAGES.logo ? (
    <span className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ${onDark ? "" : "ring-1 ring-[#07312E]/10"}`}><img src={IMAGES.logo} alt="" className="h-full w-full object-contain" /></span>
  ) : (
    <span className={`flex ${size} shrink-0 items-center justify-center rounded-full bg-[#00A99D] text-white`}><Grain className="h-3/5 w-3/5" /></span>
  );
}

export default function RiceMilling() {
  const [active, setActive] = useState("milling-system");
  const [shot, setShot] = useState(0);
  const [menu, setMenu] = useState(false);
  const panelRef = useRef(null);
  const barRef = useRef(null);
  const stage = STAGES.find((s) => s.id === active);
  const shots = [stage.id, ...(EXTRA[stage.id] || [])].filter((k) => IMAGES[k]);
  const tel = `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`;
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${BRAND.name} rice milling machinery enquiry`)}`;
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello ${COMPANY.name}, I would like a quotation for ${BRAND.name}: ${stage.name}`)}`;
  const waGeneral = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello ${COMPANY.name}, I am interested in ${BRAND.name} rice mill machines.`)}`;
  const waTaiho = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello ${COMPANY.name}, I would like a quotation for a TAIHO colour sorter.`)}`;

  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const choose = (id, scroll = false) => {
    setActive(id); setShot(0);
    if (scroll) panelRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };
  const idx = STAGES.findIndex((s) => s.id === active);
  const cur = shots[shot] || stage.id;

  return (
    <div className="overflow-x-hidden bg-white pb-16 text-[#0F2A2A] antialiased md:pb-0">
      <Seo title={`${BRAND.name} ${BRAND.tagline} | ${COMPANY.name}`} description={`${BRAND.name} automatic rice mill machines by ${COMPANY.name}: whiteners, polishers, colour sorters, dryers, parboiling and packing systems.`} />

      <style>{CSS}</style>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#07312E]/10 bg-white/95 backdrop-blur">
        <div className={`${WRAP} flex items-center justify-between gap-4 py-3`}>
          <a href="#top" className={`flex min-w-0 items-center gap-3 ${FOCUS}`} aria-label={`${BRAND.name} by ${COMPANY.name}`}>
            <LogoMark />
            <span className="min-w-0 leading-none">
              <span className="block text-xl font-black tracking-[0.18em] text-[#007F76]">{BRAND.name}</span>
              <span className="mt-1 block truncate text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#4A5C5B] sm:text-[0.65rem]">{BRAND.tagline}</span>
            </span>
            <span className="ml-2 hidden border-l border-[#07312E]/15 pl-4 leading-tight xl:block">
              <span className="block text-[0.65rem] uppercase tracking-widest text-[#4A5C5B]">A product of</span>
              <span className="block text-sm font-bold text-[#07312E]">{COMPANY.name}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#07312E]/80 lg:flex" aria-label="Page sections">
            {NAV.map(([h, l]) => <a key={h} href={h} className={`transition-colors hover:text-[#007F76] ${FOCUS}`}>{l}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#enquire" className={`hidden rounded-full bg-[#007F76] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#07312E] sm:inline-block ${FOCUS}`}>Request a quote</a>
            <button type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="rm-menu" aria-label={menu ? "Close menu" : "Open menu"} className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#07312E]/20 text-[#07312E] lg:hidden ${FOCUS}`}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
            </button>
          </div>
        </div>
        {menu && (
          <nav id="rm-menu" className="border-t border-[#07312E]/10 bg-white lg:hidden" aria-label="Mobile sections">
            <div className={`${WRAP} grid gap-1 py-3`}>
              {NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setMenu(false)} className={`rounded-lg px-3 py-3 font-semibold text-[#07312E] hover:bg-[#F1F6F5] ${FOCUS}`}>{l}</a>)}
              <a href="#enquire" onClick={() => setMenu(false)} className={`mt-2 rounded-full bg-[#007F76] px-3 py-3 text-center font-bold text-white ${FOCUS}`}>Request a quote</a>
            </div>
          </nav>
        )}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#07312E]/5" aria-hidden="true">
          <div ref={barRef} className={`h-full origin-left ${BAR}`} style={{ transform: "scaleX(0)" }} />
        </div>
      </header>

      {/* Hero: sized to the screen height so everything up to the checklist is visible at once */}
      <section id="top" className="relative isolate overflow-hidden bg-white" style={STRIPES} aria-labelledby="rm-title">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#E2EDEB]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#00A99D] sm:h-96 sm:w-96" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full bg-[#00A99D]/10" aria-hidden="true" />

        <div className={`${WRAP} grid items-center gap-10 py-10 sm:py-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-8 lg:py-[clamp(1.25rem,3.5vh,3.5rem)]`}>
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#007F76]/25 bg-white/90 px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-[#007F76] shadow-sm sm:text-xs">
              <Grain className="h-3.5 w-3.5" />A product of {COMPANY.name}
            </p>

            {/* eyebrow */}
            <p className="mt-[clamp(0.75rem,2.2vh,1.5rem)] flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.24em] text-[#4A5C5B] sm:text-xs">
              <span className="rm-pulse h-2.5 w-2.5 shrink-0 rounded-full bg-[#9BD34A]" aria-hidden="true" />
              <span>Bringing you the latest technology</span>
              <span className="hidden h-px w-14 bg-gradient-to-r from-[#007F76]/60 to-transparent sm:block" aria-hidden="true" />
            </p>

            {/* wordmark + ribbon */}
            <h1 id="rm-title" className="mt-[clamp(0.4rem,1.2vh,1rem)]">
              <span className="rm-shine block bg-clip-text text-[clamp(4rem,min(12vh,11vw),8rem)] font-black leading-[0.95] tracking-[0.05em] text-transparent drop-shadow-[0_6px_18px_rgba(0,127,118,0.18)]" style={WORDMARK}>{BRAND.name}</span>
              <span className="mt-[clamp(0.4rem,1.4vh,1rem)] inline-block max-w-full bg-gradient-to-r from-[#007F76] to-[#0B5A45] py-1.5 pl-4 pr-9 text-[clamp(0.65rem,min(1.9vh,3.2vw),1rem)] font-extrabold uppercase leading-snug tracking-[0.1em] text-white sm:tracking-[0.16em]" style={RIBBON}>Automatic Rice Milling Machine</span>
            </h1>

            {/* tagline */}
            <div className="mt-[clamp(0.75rem,2.4vh,1.75rem)]">
              <p className="text-[clamp(1.1rem,min(3.2vh,5vw),1.9rem)] font-semibold leading-tight tracking-tight text-[#0F2A2A]">The Latest Revolution in</p>
              <p className="rm-script relative mt-1 inline-block bg-gradient-to-r from-[#007F76] via-[#00A99D] to-[#007F76] bg-clip-text pb-2 text-[clamp(2.5rem,min(8.4vh,12vw),4.9rem)] font-bold italic leading-[1.05] text-transparent">
                Rice Production
                <svg viewBox="0 0 260 14" className="absolute bottom-0 left-0 h-[0.7rem] w-full" preserveAspectRatio="none" aria-hidden="true"><path className="rm-draw" pathLength="300" d="M2 10C60 2 150 1 258 8" fill="none" stroke="#9BD34A" strokeWidth="4" strokeLinecap="round" /></svg>
              </p>
            </div>

            <p className="mt-[clamp(0.6rem,1.8vh,1.4rem)] max-w-lg text-[clamp(0.9rem,1.9vh,1.1rem)] leading-relaxed text-[#4A5C5B]">
              Advanced technology, technical expertise and professional training to produce superior-quality rice: from paddy cleaning and parboiling to milling, sorting and packing.
            </p>

            <div className="mt-[clamp(0.9rem,2.4vh,1.75rem)] flex flex-col gap-3 sm:flex-row">
              <a href={mailto} className={BTN_PRIMARY}>Request a quotation</a>
              <a href="#range" className={BTN_OUTLINE}>Explore the machines</a>
            </div>

            <ul className="mt-[clamp(0.8rem,2vh,1.5rem)] flex flex-wrap gap-2">
              {HERO_POINTS.map((t) => (
                <li key={t} className="flex items-center gap-1.5 rounded-full border border-[#07312E]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#07312E] shadow-sm"><Check className="h-4 w-4 text-[#007F76]" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#00A99D]/25 via-transparent to-[#9BD34A]/25 blur-xl" aria-hidden="true" />
              <div className={`relative rounded-3xl p-[3px] shadow-2xl shadow-[#07312E]/25 ${BAR}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-white to-[#F1F6F5] lg:aspect-auto lg:h-[clamp(18rem,54vh,33rem)]">
                  <Img id="hero" name={`${BRAND.name} automatic rice milling machine`} className="p-4 sm:p-6" />
                </div>
              </div>
              <div className="rm-float absolute -bottom-4 -left-2 flex items-center gap-3 rounded-2xl bg-[#07312E] px-4 py-3 text-white shadow-xl sm:-left-5">
                <Grain className="h-7 w-7 text-[#00A99D]" />
                <span><span className="block text-lg font-black leading-none">2 Years</span><span className="block text-xs font-semibold text-white/70">comprehensive warranty</span></span>
              </div>
              <div className="absolute -right-2 -top-4 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-[#07312E]/10 sm:-right-4">
                <span className="block text-lg font-black leading-none text-[#007F76]">10 × 12 ft</span><span className="block text-xs font-semibold text-[#4A5C5B]">minimum space</span>
              </div>
            </div>
          </div>
        </div>
        <div className={`h-1.5 ${BAR}`} aria-hidden="true" />
      </section>

      {/* Stats */}
      <section className="relative isolate overflow-hidden bg-[#07312E] text-white" style={STRIPES_DARK} aria-label="Key figures">
        <dl className={`${WRAP} grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4`}>
          {STATS.map(([n, l], i) => (
            <div key={l} className={`px-2 sm:px-6 ${i > 0 ? "lg:border-l lg:border-white/15" : ""} ${i % 2 ? "border-l border-white/15 lg:border-l" : ""}`}>
              <dt className="text-2xl font-black text-[#4FD8CB] sm:text-3xl">{n}</dt>
              <dd className="mt-1 text-sm text-white/70">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden bg-[#00A99D] py-3 text-[#052420]" aria-hidden="true">
        <div className="rm-marq flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center">
              {STAGES.map((s) => (<span key={s.id + k} className="flex items-center gap-4 px-4 text-sm font-extrabold uppercase tracking-wider sm:text-base">{s.name}<Grain className="h-3.5 w-3.5 text-white" /></span>))}
            </div>
          ))}
        </div>
      </div>

      {/* Brand band */}
      <section className="bg-white py-14 sm:py-20" aria-labelledby="brand-title">
        <div className={WRAP}>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Tag>The brand behind the machines</Tag>
                <h2 id="brand-title" className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight [text-wrap:balance] sm:text-4xl lg:text-5xl">
                  <span className="inline-block rounded-lg bg-[#07312E] px-3 py-0.5 tracking-[0.08em] text-[#4FD8CB]">{BRAND.name}</span> by {COMPANY.name}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4A5C5B] sm:text-lg">{BRAND.name} is the rice milling machinery brand of {COMPANY.name}: complete lines, supplied, installed and supported by one accountable team.</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {TRUST.map(([t, d]) => (
                  <li key={t} className="flex gap-3 rounded-2xl border border-[#D5E3E0] bg-[#F1F6F5] p-5 transition-all hover:-translate-y-0.5 hover:border-[#00A99D] hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#007F76]" />
                    <span><span className="block font-bold">{t}</span><span className="mt-1 block text-sm leading-relaxed text-[#4A5C5B]">{d}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process line: every card has the same image box, the same text block, the same height */}
      <section id="line" className="relative scroll-mt-20 bg-[#F1F6F5] py-14 sm:py-24" style={STRIPES} aria-labelledby="line-title">
        <div className={WRAP}>
          <div id="line-title"><Heading eyebrow="The production line" title="Twelve machines, one continuous process" sub="Follow the grain from raw paddy to a sealed, graded bag. Select any stage to see the machine and its data." /></div>
          <ol className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {STAGES.map((s, i) => (
              <li key={s.id} className="flex">
                <button type="button" onClick={() => choose(s.id, true)} aria-label={`${s.name}, stage ${i + 1}`} className={`group flex w-full flex-col overflow-hidden rounded-2xl border-2 bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#00A99D] hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS} ${active === s.id ? "border-[#00A99D] shadow-lg" : "border-transparent"}`}>
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-white to-[#F1F6F5]">
                    <Img id={s.id} name={s.name} cover={s.photo} className={s.photo ? "transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" : "p-3 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"} />
                    <span className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-md bg-[#007F76] text-sm font-black text-white shadow-md">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="flex flex-1 flex-col justify-between gap-3 border-t border-[#D5E3E0] p-4">
                    <span className="block min-h-[2.5rem] text-sm font-bold leading-snug sm:text-[0.95rem]">{s.name}</span>
                    <span className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F1F6F5] px-2.5 py-1 text-[0.7rem] font-semibold text-[#4A5C5B]">{s.model}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#07312E] text-xs text-white transition-colors group-hover:bg-[#00A99D] group-hover:text-[#052420]" aria-hidden="true">→</span>
                    </span>
                  </span>
                  <span className={`block h-1 origin-left scale-x-0 ${BAR} transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none ${active === s.id ? "scale-x-100" : ""}`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Complete system */}
      <section className="relative isolate overflow-hidden bg-white py-14 sm:py-24" aria-labelledby="sys-title">
        <div className="pointer-events-none absolute -left-28 -top-28 -z-10 h-72 w-72 rounded-full bg-[#00A99D]/90" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#E2EDEB]/70" aria-hidden="true" />
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="pt-16 lg:col-span-5 lg:pt-0">
            <div id="sys-title"><Heading eyebrow="Complete milling system" title="Start small, or modernise an ageing mill" /></div>
            <p className="mt-5 text-base leading-relaxed text-[#4A5C5B]">The {BRAND.name} GT-1200 suits a small or medium-scale rice business and anyone upgrading an existing operation. Install the full system and produce rice at these daily capacities:</p>
            <dl className="mt-7 grid grid-cols-3 gap-3">
              {SYSTEM_CAP.map(([n, l]) => (
                <div key={n} className="rounded-2xl bg-[#07312E] p-3 text-center sm:p-4">
                  <dt className="text-base font-black text-[#4FD8CB] sm:text-xl">{n}</dt>
                  <dd className="mt-0.5 text-xs text-white/70">{l}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-[#4A5C5B]">Minimal labour, low electricity consumption and low maintenance cost make this range an ideal base for a new business or for replacing outdated technology.</p>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D5E3E0] bg-white p-4 shadow-xl shadow-[#07312E]/10 sm:p-6"><div className="relative aspect-[2.3/1]"><Img id="system-line" name="Complete rice milling system layout" /></div></div>
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section id="range" className="scroll-mt-20 bg-[#E2EDEB] py-14 sm:py-24" aria-labelledby="range-title">
        <div className={WRAP}>
          <div id="range-title"><Heading eyebrow="Machines & specifications" title="Technical data for every stage" /></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
            <div role="tablist" aria-label="Machines" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:flex-col lg:self-start lg:overflow-y-auto lg:overflow-x-hidden lg:p-1">
              {STAGES.map((s, i) => (
                <button key={s.id} role="tab" id={`tab-${s.id}`} aria-selected={active === s.id} aria-controls="rm-panel" onClick={() => choose(s.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors motion-reduce:transition-none lg:w-full ${FOCUS} ${active === s.id ? "border-[#07312E] bg-[#07312E] text-white" : "border-transparent bg-white hover:border-[#00A99D]"}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-black ${active === s.id ? "bg-[#00A99D] text-[#052420]" : "bg-[#07312E]/10"}`}>{i + 1}</span>
                  <span><span className="block whitespace-nowrap text-sm font-bold lg:whitespace-normal">{s.name}</span><span className={`block whitespace-nowrap text-xs ${active === s.id ? "text-white/65" : "text-[#4A5C5B]"}`}>{s.model}</span></span>
                </button>
              ))}
            </div>

            <div ref={panelRef} id="rm-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`} className="min-w-0 scroll-mt-24 overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#07312E]/10">
              <div className={`h-1.5 ${BAR}`} aria-hidden="true" />
              <div className="grid md:grid-cols-5">
                <div className="border-b border-[#D5E3E0] p-4 md:col-span-2 md:border-b-0 md:border-r">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-b from-white to-[#F1F6F5] md:aspect-square">
                    <Img id={cur} name={stage.name} cover={stage.photo} className={stage.photo ? "" : "p-3"} />
                    <span className="absolute left-0 top-0 bg-[#007F76] px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.18em] text-white">{BRAND.name}</span>
                  </div>
                  {shots.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="More views">
                      {shots.map((k, i) => (
                        <button key={k} onClick={() => setShot(i)} aria-label={`View ${i + 1}`} aria-pressed={shot === i} className={`relative h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white ${FOCUS} ${shot === i ? "border-[#00A99D]" : "border-[#D5E3E0]"}`}><Img id={k} name="" cover={stage.photo} className={stage.photo ? "" : "p-1"} /></button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-6 sm:p-8 md:col-span-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007F76]">Stage {idx + 1} of {STAGES.length} · {stage.model}</p>
                  <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{stage.name}</h3>
                  <p className="mt-3 leading-relaxed text-[#4A5C5B]">{stage.role}</p>
                  <ul className="mt-5 space-y-2.5">
                    {stage.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-snug"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#007F76]" /><span>{p}</span></li>
                    ))}
                  </ul>
                  {NOTES[stage.id] && <p className="mt-5 rounded-lg border-l-4 border-[#9BD34A] bg-[#F1F6F5] p-3.5 text-sm leading-relaxed text-[#4A5C5B]">{NOTES[stage.id]}</p>}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={wa} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-[#07312E] text-white hover:bg-[#007F76] ${FOCUS}`}>Ask about this machine</a>
                    {STAGES[idx + 1] && <button onClick={() => choose(STAGES[idx + 1].id)} className={BTN_OUTLINE}>Next: {STAGES[idx + 1].name} →</button>}
                  </div>
                </div>
              </div>

              {stage.id === "colour-sorter" && (
                <div className="border-t border-[#D5E3E0] bg-[#F1F6F5] p-6 sm:p-8">
                  <p className="text-lg font-extrabold">Six core parts</p>
                  <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {CORE.map(([t, d], i) => (
                      <li key={t} className="flex gap-3 rounded-xl bg-white p-4 shadow-sm">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00A99D] text-sm font-black text-[#052420]">{i + 1}</span>
                        <span><span className="block text-sm font-bold">{t}</span><span className="block text-xs text-[#4A5C5B]">{d}</span></span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {stage.facts && (
                <dl className="grid gap-px border-t border-[#D5E3E0] bg-[#D5E3E0] sm:grid-cols-2">
                  {stage.facts.map(([k, v]) => (
                    <div key={k} className="bg-white px-6 py-4 sm:px-8"><dt className="text-xs font-semibold uppercase tracking-wider text-[#4A5C5B]">{k}</dt><dd className="mt-1 font-bold">{v}</dd></div>
                  ))}
                </dl>
              )}

              {stage.rows && (
                <div className="overflow-x-auto border-t border-[#D5E3E0]">
                  <table className="w-full min-w-[34rem] text-left text-sm">
                    <caption className="sr-only">{stage.name} specifications</caption>
                    <thead className="bg-[#07312E] text-white"><tr>{stage.head.map((h) => <th key={h} scope="col" className="whitespace-nowrap px-4 py-3.5 text-xs font-bold uppercase tracking-wider sm:px-6">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-[#D5E3E0]">
                      {stage.rows.map((r) => (
                        <tr key={r[0]} className="transition-colors even:bg-[#F1F6F5] hover:bg-[#E3F5F3] motion-reduce:transition-none">{r.map((c, i) => <td key={i} className={`whitespace-nowrap px-4 py-3 sm:px-6 ${i === 0 ? "font-bold text-[#007F76]" : "text-[#4A5C5B]"}`}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {stage.note && (
                <div className="border-t border-[#D5E3E0] bg-[#F1F6F5] px-6 py-5 sm:px-8">
                  <p className="text-sm font-bold uppercase tracking-wider">{stage.noteTitle}</p>
                  <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-sm text-[#4A5C5B] sm:grid-cols-2">
                    {stage.note.map((n) => <li key={n} className="border-b border-[#D5E3E0] pb-1.5">{n}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TAIHO authorized dealer */}
      <section id="taiho" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-14 sm:py-24" style={STRIPES} aria-labelledby="taiho-title">
        <div className="pointer-events-none absolute -bottom-28 -right-28 -z-10 h-72 w-72 rounded-full bg-[#00A99D]/10" aria-hidden="true" />
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-5">
            <div id="taiho-title">
              <Heading eyebrow="Authorized dealer" title="TAIHO colour sorters" sub={`${COMPANY.name} is the authorized dealer for TAIHO (泰禾), China's No. 1 colour sorter brand.`} />
            </div>
            <Reveal>
              <ul className="mt-7 space-y-3">
                {TAIHO.points.map(([t, d]) => (
                  <li key={t} className="flex gap-3 rounded-2xl border border-[#D5E3E0] bg-[#F1F6F5] p-4 transition-all hover:-translate-y-0.5 hover:border-[#00A99D] hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#007F76]" />
                    <span><span className="block font-bold">{t}</span><span className="mt-0.5 block text-sm leading-relaxed text-[#4A5C5B]">{d}</span></span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={waTaiho} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}><WhatsApp className="h-5 w-5" />Ask about TAIHO</a>
                <a href="#enquire" className={BTN_OUTLINE}>Request a quote</a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className={`rounded-3xl p-[3px] shadow-2xl shadow-[#07312E]/25 ${BAR}`}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.35rem] bg-[#E2EDEB]">
                  <Img id="taiho-sorter" name="TAIHO colour sorter" cover />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E2EDEB] shadow-md">
                  <Img id="taiho-sorter-2" name="TAIHO colour sorter, side view" cover />
                </div>
                <div className="relative isolate flex aspect-[4/3] flex-col justify-center overflow-hidden rounded-2xl bg-[#07312E] p-3 text-white sm:p-6" style={STRIPES_DARK}>
                  <span className="pointer-events-none absolute -right-8 -top-8 -z-10 h-28 w-28 rounded-full bg-[#00A99D]/90" aria-hidden="true" />
                  <p className="text-2xl font-black text-[#4FD8CB] sm:text-5xl">No. 01</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-white/75 sm:text-sm">colour sorter brand in China</p>
                  <p className="mt-2 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-white/60 sm:text-xs">TAIHO 泰禾 · Authorized dealer</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="relative isolate scroll-mt-20 overflow-hidden bg-[#07312E] py-16 text-white sm:py-24" style={STRIPES_DARK} aria-labelledby="why-title">
        <div className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-[#00A99D]/90" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-[#00A99D]/10" aria-hidden="true" />
        <div className={WRAP}>
          <div id="why-title"><Heading light eyebrow={`Why ${BRAND.name}`} title="Built to run lean and keep running" /></div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ADVANTAGES.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-all hover:-translate-y-1 hover:border-[#00A99D] hover:bg-white/[0.08] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="text-3xl font-black text-[#4FD8CB]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-base font-bold leading-snug">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className={`h-1.5 ${BAR}`} aria-hidden="true" />

      {/* Installations */}
      <section id="sites" className="scroll-mt-20 bg-white py-14 sm:py-24" aria-labelledby="sites-title">
        <div className={WRAP}>
          <div id="sites-title"><Heading eyebrow="In the field" title="Installations at work" sub={`${BRAND.name} milling lines, dryers, silos and packing units running at customer sites.`} /></div>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {SITES.map((k, i) => (
              <li key={k} className={`group relative overflow-hidden rounded-2xl bg-[#E2EDEB] shadow-sm ${i === 0 ? "col-span-2 aspect-[2/1]" : "aspect-[4/3]"}`}>
                <Img id={k} name={`${BRAND.name} rice milling installation at a customer site`} cover className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                <span className={`pointer-events-none absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 ${BAR} transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none`} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#F1F6F5] py-14 sm:py-24" style={STRIPES} aria-labelledby="steps-title">
        <div className={WRAP}>
          <div id="steps-title"><Heading center eyebrow="Getting started" title="From enquiry to a running mill" /></div>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="relative overflow-hidden rounded-2xl border border-[#D5E3E0] bg-white p-6 shadow-sm sm:p-8">
                <span className="pointer-events-none absolute -right-2 -top-4 text-8xl font-black text-[#00A99D]/10" aria-hidden="true">{i + 1}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#007F76] text-lg font-black text-white">{i + 1}</span>
                <h3 className="mt-5 text-lg font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5C5B]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="scroll-mt-20 bg-white px-5 py-14 sm:px-8 sm:py-24" aria-labelledby="cta-title">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#007F76] via-[#0B5A45] to-[#0B2A44] px-6 py-12 text-white shadow-2xl shadow-[#07312E]/30 sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute inset-0 -z-10" style={STRIPES_DARK} aria-hidden="true" />
          <span className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-white/10" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-[#9BD34A]/15" aria-hidden="true" />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#B8E27A]">{BRAND.name} · {COMPANY.name}</p>
              <h2 id="cta-title" className="mt-3 text-3xl font-black leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">Tell us your capacity and we will propose the line</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">Share the type of rice, hourly capacity and available space. {COMPANY.name} will reply with a suitable configuration and quotation.</p>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-3">
                <a href={mailto} className={`${BTN} bg-white text-[#07312E] hover:bg-[#9BD34A] ${FOCUS}`}>Email us</a>
                <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`${BTN} border-2 border-white/60 text-white hover:bg-white hover:text-[#07312E] ${FOCUS}`}><WhatsApp className="h-5 w-5" />WhatsApp</a>
                <a href={tel} className={`${BTN} border-2 border-white/30 text-white hover:border-white ${FOCUS}`}><Phone className="h-4 w-4" />{CONTACT.phone}</a>
              </div>
              <p className="mt-4 break-all text-center text-sm font-semibold text-white/80">{CONTACT.email}</p>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-center text-xs text-[#4A5C5B]">Specifications are indicative and may vary by configuration. Final data is confirmed in your quotation.</p>
      </section>

      {/* Footer */}
      <footer className="bg-[#052420] text-white">
        <div className={`h-1.5 ${BAR}`} aria-hidden="true" />
        <div className={`${WRAP} flex flex-col items-center justify-between gap-5 py-9 text-center sm:flex-row sm:text-left`}>
          <div className="flex items-center gap-3">
            <LogoMark size="h-12 w-12" onDark />
            <div className="leading-tight">
              <p className="text-lg font-black tracking-[0.2em] text-[#4FD8CB]">{BRAND.name}</p>
              <p className="text-xs text-white/60">{BRAND.tagline} · a product of <span className="font-semibold text-white">{COMPANY.name}</span></p>
            </div>
          </div>
          <div className="text-sm text-white/60">
            <p>{CONTACT.phone} · {CONTACT.email}</p>
            <p className="mt-1 text-xs">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-[#07312E] text-xs font-bold uppercase tracking-wide text-white md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <a href={tel} className={`flex items-center justify-center gap-2 py-3.5 ${FOCUS}`}><Phone className="h-4 w-4 text-[#4FD8CB]" />Call</a>
        <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 border-x border-white/10 py-3.5 ${FOCUS}`}><WhatsApp className="h-4 w-4 text-[#25D366]" />Chat</a>
        <a href="#enquire" className={`flex items-center justify-center bg-[#00A99D] py-3.5 text-[#052420] ${FOCUS}`}>Get quote</a>
      </div>

      {/* Desktop floating WhatsApp */}
      <a href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${COMPANY.name} on WhatsApp`} className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 motion-reduce:transition-none md:flex ${FOCUS}`}>
        <WhatsApp className="h-7 w-7" />
      </a>
    </div>
  );
}