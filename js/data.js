// Sample catalogue for the Mushq learning demo.
// Product art is generated CSS fabric swatches (palettes below), not photos.
const PRODUCTS = [
  { id: "gulbahar", name: "Gulbahar", category: "unstitched", fabric: "Lawn", season: "Summer", price: 8950, tag: "New in", palette: ["#c96f4a", "#e8c9a8"], desc: "A three-piece summer lawn with block-printed blooms and a fine cotton dupatta." },
  { id: "sitara", name: "Sitara", category: "unstitched", fabric: "Chiffon", season: "Festive", price: 15450, tag: "New in", palette: ["#4a2c3d", "#b98a5a"], desc: "Feather-light chiffon embroidered with sitara sequins, cut for evening wear." },
  { id: "zarmina", name: "Zarmina", category: "unstitched", fabric: "Velvet", season: "Winter", price: 18950, tag: "", palette: ["#2e4034", "#c2a15c"], desc: "Deep green velvet with a gold-zari border, made for winter weddings." },
  { id: "mehrun", name: "Mehrun", category: "unstitched", fabric: "Karandi", season: "Winter", price: 12450, tag: "", palette: ["#6e4a2e", "#e0d5c2"], desc: "Soft karandi in warm earth tones with a tonal embroidered neckline." },
  { id: "shehnai", name: "Shehnai", category: "pret", fabric: "Raw Silk", season: "Festive", price: 22500, tag: "New in", palette: ["#8a2f3b", "#d9a86c"], desc: "A rose raw-silk kurta and trouser, finished with hand-set buttons." },
  { id: "gulnar", name: "Gulnar", category: "pret", fabric: "Organza", season: "Festive", price: 26500, tag: "New in", palette: ["#b0563f", "#f0dcc8"], desc: "Layered organza shirt with petal hem and a slip lining in blush." },
  { id: "aftari", name: "Aftari", category: "pret", fabric: "Crepe", season: "Summer", price: 14500, tag: "", palette: ["#3d5a4e", "#d8cbb3"], desc: "An easy crepe co-ord in moss green, cut for long summer evenings." },
  { id: "roshan", name: "Roshan", category: "pret", fabric: "Shamoz Silk", season: "Winter", price: 19950, tag: "", palette: ["#42352b", "#cbb287"], desc: "Chamoose silk shirt with a woven self-pattern and a straight fall." },
  { id: "noorjahan", name: "Noorjahan", category: "bridal", fabric: "Net", season: "Festive", price: 128500, tag: "Made to order", palette: ["#7a1f2b", "#d4af6a"], desc: "A crimson net lehenga with full zari coverage and a trailing dupatta." },
  { id: "chandni", name: "Chandni", category: "bridal", fabric: "Net", season: "Festive", price: 142000, tag: "Made to order", palette: ["#2f4f4a", "#c9b37e"], desc: "Teal net gown with silver sitara work and sheer embroidered sleeves." },
  { id: "mehr", name: "Mehr", category: "bridal", fabric: "Zarri Silk", season: "Festive", price: 115000, tag: "Made to order", palette: ["#8a5a2e", "#e8d3a8"], desc: "Sunehri zarri silk with hand-embellished gold thread across the bodice." },
  { id: "laila", name: "Laila", category: "bridal", fabric: "Organza", season: "Festive", price: 98000, tag: "Made to order", palette: ["#b98a92", "#e9d3c5"], desc: "A blush organza jacket over a soft under-layer, with a statement necklace." },
  { id: "sahil", name: "Sahil", category: "hemline", fabric: "Linen", season: "Summer", price: 7950, tag: "", palette: ["#4a6e6e", "#d5e0d8"], desc: "Everyday linen shirt in sea green, cut long and easy." },
  { id: "kiran", name: "Kiran", category: "hemline", fabric: "Viscose", season: "Summer", price: 8450, tag: "", palette: ["#c9a24a", "#f0e6cf"], desc: "A viscose day kurta in soft gold with a relaxed straight fit." },
  { id: "falak", name: "Falak", category: "hemline", fabric: "Lawn", season: "Summer", price: 9250, tag: "", palette: ["#4a4a6e", "#dcd8e8"], desc: "Muted indigo lawn with a fine white stripe and pocket detail." },
  { id: "anaya", name: "Anaya", category: "hemline", fabric: "Karandi", season: "Winter", price: 10950, tag: "", palette: ["#5e3a2e", "#d9bfa8"], desc: "Winter karandi two-piece in rust, with a tonal shawl-collar kurta." }
];

const CATEGORY_LABELS = { unstitched: "Unstitched", pret: "Pret", bridal: "Bridal", hemline: "Hemline" };

// Sizes offered per category.
const SIZE_MAP = {
  unstitched: ["Unstitched", "S", "M", "L"],
  pret: ["S", "M", "L"],
  bridal: ["Made to measure"],
  hemline: ["S", "M", "L"]
};