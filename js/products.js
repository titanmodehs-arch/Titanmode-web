const PRODUCTS = [
  {
    id: "berserk1",
    name: "Berserk (1) Lever Belt",
    cat: "Gym Belts",
    subcat: "Lever Belts",
    price: 8500,
    badge: "Popular",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "10mm — ৳8,500 | 13mm — ৳9,500",
    desc: "Berserk anime genuine leather lever belt. Available in 10mm (৳8,500) and 13mm (৳9,500). Strong lever mechanism for maximum support during heavy lifts.",
    sizeChart: true,
    imgs: [
    "images/belt-berserk1-1.jpg",
    "images/belt-berserk1-2.jpg",
    "images/belt-berserk1-3.jpg",
    "images/belt-berserk1-4.jpg",
    "images/belt-berserk1-5.jpg"
  ]
  },
  {
    id: "berserk2",
    name: "Berserk (2) Lever Belt",
    cat: "Gym Belts",
    subcat: "Lever Belts",
    price: 8500,
    badge: "New",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "10mm — ৳8,500 | 13mm — ৳9,500",
    desc: "Second edition Berserk lever belt. 10mm (৳8,500) and 13mm (৳9,500). Genuine leather for maximum intra-abdominal pressure support.",
    sizeChart: true,
    imgs: [
    "images/belt-berserk2-1.jpg",
    "images/belt-berserk2-2.jpg",
    "images/belt-berserk2-3.jpg",
    "images/belt-berserk2-4.jpg",
    "images/belt-berserk2-5.jpg",
    "images/belt-berserk2-6.jpg",
    "images/belt-berserk2-7.jpg"
  ]
  },
  {
    id: "baki1",
    name: "Baki Hanma Lever Belt (1)",
    cat: "Gym Belts",
    subcat: "Lever Belts",
    price: 8500,
    badge: "Anime",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "10mm — ৳8,500 | 13mm — ৳9,500",
    desc: "Baki Hanma anime genuine leather lever belt. 10mm (৳8,500) and 13mm (৳9,500). Bold anime artwork with elite powerlifting support.",
    sizeChart: true,
    imgs: [
    "images/belt-baki1-1.jpg",
    "images/belt-baki1-2.jpg"
  ]
  },
  {
    id: "baki2",
    name: "Baki Hanma Lever Belt (2)",
    cat: "Gym Belts",
    subcat: "Lever Belts",
    price: 8500,
    badge: "Anime",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "10mm — ৳8,500 | 13mm — ৳9,500",
    desc: "Baki Hanma second edition genuine leather lever belt. 10mm (৳8,500) and 13mm (৳9,500).",
    sizeChart: true,
    imgs: [
    "images/belt-baki2-1.jpg",
    "images/belt-baki2-2.jpg",
    "images/belt-baki2-3.jpg",
    "images/belt-baki2-4.jpg"
  ]
  },
  {
    id: "prong",
    name: "Berserk Prong Lifting Belt",
    cat: "Gym Belts",
    subcat: "Prong Belts",
    price: 3200,
    badge: "Best Value",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "Classic Double-Prong — ৳3,200",
    desc: "Berserk edition prong lifting belt. ৳3,200. Classic double-prong buckle design, great for gym training and moderate lifting.",
    sizeChart: true,
    imgs: [
    "images/belt-prong-1.jpg",
    "images/belt-prong-2.jpg",
    "images/belt-prong-3.jpg",
    "images/belt-prong-4.jpg"
  ]
  },
  {
    id: "strap_berserk",
    name: "Berserk Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 890,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Berserk anime lifting straps. ৳890 per pair. Strong cotton-blend for deadlifts, rows, and pull exercises.",
    sizeChart: false,
    imgs: [
    "images/strap-berserk-1.jpg"
  ]
  },
  {
    id: "strap_jjk",
    name: "JJK Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 950,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Jujutsu Kaisen lifting straps. ৳950 per pair. Bold JJK artwork on durable straps.",
    sizeChart: false,
    imgs: [
    "images/strap-jjk-1.jpg"
  ]
  },
  {
    id: "strap_naruto_black",
    name: "Naruto Black Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 850,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Naruto black edition lifting straps. ৳850 per pair.",
    sizeChart: false,
    imgs: [
    "images/strap-naruto-black-1.jpg"
  ]
  },
  {
    id: "strap_naruto_purple",
    name: "Naruto Purple Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 850,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Naruto purple edition lifting straps. ৳850 per pair.",
    sizeChart: false,
    imgs: [
    "images/strap-naruto-purple-1.jpg",
    "images/strap-naruto-purple-2.jpg"
  ]
  },
  {
    id: "strap_onepiece",
    name: "One Piece Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 790,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "One Piece anime lifting straps. ৳790 per pair.",
    sizeChart: false,
    imgs: [
    "images/strap-onepiece-1.jpg",
    "images/strap-onepiece-2.jpg"
  ]
  },
  {
    id: "strap_white",
    name: "White Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 790,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Clean white basic lifting straps. ৳790 per pair.",
    sizeChart: false,
    imgs: [
    "images/strap-white-1.jpg",
    "images/strap-white-2.jpg"
  ]
  },
  {
    id: "strap_antislip",
    name: "Anti-Slip Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 790,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Anti-slip grip lifting straps. ৳790 per pair. Textured surface for maximum grip.",
    sizeChart: false,
    imgs: [
    "images/strap-antislip-1.jpg"
  ]
  },
  {
    id: "strap_demonslayer",
    name: "Demon Slayer Lifting Straps",
    cat: "Lifting Straps",
    subcat: "",
    price: 790,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Demon Slayer anime lifting straps. ৳790 per pair.",
    sizeChart: false,
    imgs: []
  },
  {
    id: "ww_baki",
    name: "Baki Hanma Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 890,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Baki Hanma printed wrist wraps. ৳890 per pair. Strong elastic support.",
    sizeChart: false,
    imgs: [
    "images/ww-baki-1.jpg"
  ]
  },
  {
    id: "ww_batman",
    name: "Batman Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 990,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Batman printed wrist wraps. ৳990 per pair.",
    sizeChart: false,
    imgs: []
  },
  {
    id: "ww_berserk_full",
    name: "Berserk Fully Printed Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 1090,
    badge: "Premium",
    stock: "in",
    sizes: "",
    sub: "Fully Printed — 1 pair (2 pieces)",
    desc: "Berserk fully printed wrist wraps. ৳1,090 per pair. All-over print on premium wraps.",
    sizeChart: false,
    imgs: [
    "images/ww-berserk-full-1.jpg"
  ]
  },
  {
    id: "ww_berserk",
    name: "Berserk Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 950,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Berserk anime wrist wraps. ৳950 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-berserk-1.jpg"
  ]
  },
  {
    id: "ww_berserk_printed",
    name: "Berserk Printed Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 1050,
    badge: "Premium",
    stock: "in",
    sizes: "",
    sub: "Fully Printed — 1 pair (2 pieces)",
    desc: "Berserk premium all-over printed wrist wraps. ৳1,050 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-berserk-printed-1.jpg"
  ]
  },
  {
    id: "ww_dbz_orange",
    name: "Dragon Ball Z Orange Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 950,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "DBZ orange wrist wraps. ৳950 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-dbz-orange-1.jpg",
    "images/ww-dbz-orange-2.jpg"
  ]
  },
  {
    id: "ww_dbz_black",
    name: "Dragon Ball Z Black Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 950,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "DBZ black wrist wraps. ৳950 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-dbz-black-1.jpg",
    "images/ww-dbz-black-2.jpg"
  ]
  },
  {
    id: "ww_dragon",
    name: "Dragon Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 1090,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Dragon themed wrist wraps. ৳1,090 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-dragon-1.jpg",
    "images/ww-dragon-2.jpg"
  ]
  },
  {
    id: "ww_naruto",
    name: "Naruto Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 950,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Naruto printed wrist wraps. ৳950 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-naruto-1.jpg",
    "images/ww-naruto-2.jpg"
  ]
  },
  {
    id: "ww_onepiece",
    name: "One Piece Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 890,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "One Piece wrist wraps. ৳890 per pair.",
    sizeChart: false,
    imgs: []
  },
  {
    id: "ww_snake",
    name: "Snake Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 890,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Snake printed wrist wraps. ৳890 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-snake-1.jpg",
    "images/ww-snake-2.jpg"
  ]
  },
  {
    id: "ww_zeus",
    name: "Zeus Wrist Wraps",
    cat: "Anime Wrist Wraps",
    subcat: "",
    price: 890,
    badge: "Anime",
    stock: "in",
    sizes: "",
    sub: "Printed — 1 pair (2 pieces)",
    desc: "Zeus themed wrist wraps. ৳890 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-zeus-1.jpg"
  ]
  },
  {
    id: "ww_black",
    name: "Black Basic Wrist Wraps",
    cat: "Basic Wrist Wraps",
    subcat: "",
    price: 490,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Classic black wrist wraps. ৳490 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-black-1.jpg",
    "images/ww-black-2.jpg"
  ]
  },
  {
    id: "ww_blackred",
    name: "Black in Red Wrist Wraps",
    cat: "Basic Wrist Wraps",
    subcat: "",
    price: 490,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Black and red wrist wraps. ৳490 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-blackred-1.jpg"
  ]
  },
  {
    id: "ww_blackwhite",
    name: "Black in White Wrist Wraps",
    cat: "Basic Wrist Wraps",
    subcat: "",
    price: 490,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Black and white wrist wraps. ৳490 per pair.",
    sizeChart: false,
    imgs: [
    "images/ww-blackwhite-1.jpg"
  ]
  },
  {
    id: "gloves_berserk",
    name: "Berserk Black in Red Gloves",
    cat: "Gym Gloves",
    subcat: "",
    price: 950,
    badge: "10% Off M",
    stock: "in",
    sizes: "M,L,XL",
    sub: "2 pieces — Berserk Edition",
    desc: "Berserk gym gloves. ৳950 (10% off on M size). Full palm protection.",
    sizeChart: false,
    imgs: [
    "images/gloves-berserk-1.jpg",
    "images/gloves-berserk-2.jpg"
  ]
  },
  {
    id: "gloves_std",
    name: "Standard Gym Gloves",
    cat: "Gym Gloves",
    subcat: "",
    price: 850,
    badge: "",
    stock: "in",
    sizes: "S,M,L,XL",
    sub: "2 pieces",
    desc: "Standard gym gloves. ৳850. Durable palm protection.",
    sizeChart: false,
    imgs: [
    "images/gloves-std-1.jpg"
  ]
  },
  {
    id: "grip_nobox",
    name: "Grip Pads (Without Box)",
    cat: "Grip Pads",
    subcat: "",
    price: 390,
    badge: "Value",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Grip pads without box. ৳390 per pair. Protects palms and improves grip.",
    sizeChart: false,
    imgs: [
    "images/grip-nobox-1.jpg",
    "images/grip-nobox-2.jpg",
    "images/grip-nobox-3.jpg"
  ]
  },
  {
    id: "grip_box",
    name: "Grip Pads (With Box)",
    cat: "Grip Pads",
    subcat: "",
    price: 590,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair — Gift Box",
    desc: "Grip pads with gift box. ৳590 per pair. Comes in a premium gift box.",
    sizeChart: false,
    imgs: [
    "images/grip-box-1.jpg"
  ]
  },
  {
    id: "knee",
    name: "Berserk Knee Sleeves 7mm",
    cat: "Knee Sleeves",
    subcat: "",
    price: 2350,
    badge: "7mm",
    stock: "in",
    sizes: "M,L,XL",
    sub: "7mm — 1 pair — M, L, XL only",
    desc: "7mm Berserk athletic knee sleeves. ৳2,350 per pair. Available M, L, XL only.",
    sizeChart: true,
    imgs: [
    "images/knee-1.jpg",
    "images/knee-2.jpg",
    "images/knee-3.jpg",
    "images/knee-4.jpg",
    "images/knee-5.jpg"
  ]
  },
  {
    id: "cuff",
    name: "Knee / Wrist Cuff",
    cat: "Knee/Wrist Cuff",
    subcat: "",
    price: 850,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "1 pair (2 pieces)",
    desc: "Compression knee and wrist cuff. ৳850 per pair. Versatile joint support.",
    sizeChart: false,
    imgs: [
    "images/cuff-1.jpg",
    "images/cuff-2.jpg"
  ]
  },
  {
    id: "shaker",
    name: "Protein Shaker Bottle",
    cat: "Shaker Bottles",
    subcat: "",
    price: 550,
    badge: "",
    stock: "in",
    sizes: "",
    sub: "Premium Quality",
    desc: "Premium protein shaker bottle. ৳550 + delivery. Leak-proof, BPA-free.",
    sizeChart: false,
    imgs: [
    "images/shaker-1.jpg",
    "images/shaker-2.jpg",
    "images/shaker-3.jpg",
    "images/shaker-4.jpg"
  ]
  },
  {
    id: "ds_berserk",
    name: "Berserk Drop Shoulder",
    cat: "Active Wear",
    subcat: "Drop Shoulder",
    price: 650,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Drop Shoulder T-Shirt — ৳650",
    desc: "Berserk anime drop shoulder t-shirt. ৳650 + delivery. Relaxed oversized fit. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-ds-berserk-1.jpg"
  ]
  },
  {
    id: "ds_mahoraga",
    name: "Mahoraga Drop Shoulder",
    cat: "Active Wear",
    subcat: "Drop Shoulder",
    price: 650,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Drop Shoulder T-Shirt — ৳650",
    desc: "Mahoraga (JJK) drop shoulder t-shirt. ৳650 + delivery. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-ds-mahoraga-1.jpg"
  ]
  },
  {
    id: "ds_majinbuu",
    name: "Majin Buu Drop Shoulder",
    cat: "Active Wear",
    subcat: "Drop Shoulder",
    price: 650,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Drop Shoulder T-Shirt — ৳650",
    desc: "Majin Buu (DBZ) drop shoulder t-shirt. ৳650 + delivery. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-ds-majinbuu-1.jpg"
  ]
  },
  {
    id: "jogger_berserk",
    name: "Berserk Joggers",
    cat: "Active Wear",
    subcat: "Joggers",
    price: 1150,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Anime Jogger Pants — ৳1,150",
    desc: "Berserk anime jogger pants. ৳1,150 + delivery. Front and back design. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-jogger-berserk-1.jpg",
    "images/aw-jogger-berserk-2.jpg"
  ]
  },
  {
    id: "jogger_jjk",
    name: "JJK Joggers",
    cat: "Active Wear",
    subcat: "Joggers",
    price: 1150,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Anime Jogger Pants — ৳1,150",
    desc: "Jujutsu Kaisen jogger pants. ৳1,150 + delivery. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-jogger-jjk-1.jpg"
  ]
  },
  {
    id: "tank_top",
    name: "Gym Tank Top",
    cat: "Active Wear",
    subcat: "Tank Top",
    price: 750,
    badge: "New",
    stock: "in",
    sizes: "M,L,XL",
    sub: "Gym Tank Top — ৳750",
    desc: "Premium gym tank top. ৳750 + delivery. Front and back design. M, L, XL.",
    sizeChart: true,
    imgs: [
    "images/aw-tank-1.jpg",
    "images/aw-tank-2.jpg"
  ]
  },
];