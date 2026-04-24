import { HiFire } from "react-icons/hi2";
import { LuBike, LuSettings, LuPackage, LuShieldCheck, LuHeadphones, LuStar, LuGem, LuRuler } from "react-icons/lu";
import { MdOutlineDirectionsBike, MdOutlineWaves } from "react-icons/md";
export const CATEGORIES = [
  { id: "popular", name: "Most Popular", icon: HiFire },
  { id: "men", name: "Men's Cruisers", icon: LuBike },
  { id: "women", name: "Women's Cruisers", icon: LuBike },
  { id: "acc", name: "Accessories", icon: LuSettings },
];

export const PRODUCTS = [
  // --- MOST POPULAR (BEST SELLERS) ---
  { 
    id: 1, 
    category: "popular", 
    type: "ufo-ss-aluminum", 
    name: "SIKK SS Aluminum Frame Polished 7 Speed UFO Fat Tire Cruiser", 
    price: 899.00,
    description: "The flagship of the SIKK line. Featuring a high-grade polished aluminum frame and our signature 26x4.0 UFO fat tires. This 7-speed cruiser combines an aggressive look with an incredibly smooth ride on any terrain.",
    images: ["/images/bicycles/bike1.jpg", "/images/bicycles/bike1-alt.jpg"],
    colors: [
      { name: "Polished Aluminum", code: "#E5E4E2" },
      { name: "Stealth Black", code: "#1A1A1A" },
      { name: "Chrome", code: "#ADADAD" }
    ],
    specs: {
      fit: "5'4\" - 6'2\"",
      tires: "UFO 26x4.0 Fat Tires",
      weight: "325 Lbs",
      chain: "KMC Anti-Rust Silver",
      frame: "6061 Polished Alloy",
      drivetrain: "7-Speed Shimano Tourney"
    },
    img: "/images/bicycles/bike1.jpg" 
  },
  {
    id: 3, 
    category: "popular", 
    type: "ufo-7-speed", 
    name: "*NEW COLOR* SIKK SS Aluminum Green Frame 7 Speed UFO Fat Tire Cruiser", 
    price: 929.00,
    description: "Stand out with our limited edition Emerald Green aluminum frame. Equipped with a reliable 7-speed Shimano drivetrain and massive UFO tires, it's designed for those who want performance and a unique aesthetic.",
    images: ["/images/bicycles/bike3.jpg"],
    colors: [
      { name: "Emerald Green", code: "#008037" },
      { name: "Forest Green", code: "#06402B" }
    ],
    specs: {
      fit: "5'2\" - 6'0\"",
      tires: "UFO 26x4.0 All-Terrain",
      weight: "300 Lbs",
      chain: "KMC Rust-Buster",
      frame: "Heat-Treated Aluminum",
      drivetrain: "7-Speed Shimano Index"
    },
    img: "/images/bicycles/bike3.jpg" 
  },
  { 
    id: 101, 
    category: "popular", 
    type: "wide-ride-3-0", 
    name: "SIKK XL Fat Tire Cruiser - Stealth Matte Black Limited Edition", 
    price: 949.00,
    description: "The ultimate heavy-duty cruiser. The XL frame provides extra room for taller riders, while the Stealth Matte Black finish offers a low-profile, tactical look. Features 3.0 wide-ride tires for maximum stability.",
    images: ["/images/bicycles/bike-stealth.jpg"],
    colors: [
      { name: "Matte Black", code: "#0A0A0A" }
    ],
    specs: {
      fit: "5'10\" - 6'6\"",
      tires: "3.0 Wide-Ride Slicks",
      weight: "350 Lbs",
      chain: "Reinforced Steel",
      frame: "SIKK XL Overbuilt Steel",
      drivetrain: "7-Speed Shimano Altus"
    },
    img: "/images/bicycles/bike-stealth.jpg" 
  },
  { 
    id: 102, 
    category: "popular", 
    type: "ufo-7-speed",
    name: "Monster Beach Cruiser - Chrome & Red Hybrid 7-Speed", 
    price: 979.00,
    description: "A head-turning hybrid that blends a classic Chrome finish with aggressive Red accents. The 7-speed versatility makes it perfect for both beach boardwalks and hilly city streets.",
    images: ["/images/bicycles/bike-monster.jpg"],
    colors: [
      { name: "Chrome/Red", code: "#FF0000" },
      { name: "Chrome/Black", code: "#333333" }
    ],
    specs: {
      fit: "5'5\" - 6'2\"",
      tires: "Redwall UFO 26x4.0",
      weight: "300 Lbs",
      chain: "KMC Heavy Duty",
      frame: "Triple-Plated Chrome Steel",
      drivetrain: "7-Speed Shimano RevoShift"
    },
    img: "/images/bicycles/bike-monster.jpg" 
  },

  // --- MEN'S CRUISERS ---
  { 
    id: 2, 
    category: "men", 
    type: "ufo-ss-aluminum",
    name: "SIKK SS Aluminum Frame Flat Black 7 Speed UFO Fat Tire Cruiser", 
    price: 899.00,
    description: "Our most popular men's model. The lightweight aluminum frame is finished in a rugged Flat Black. High-performance Shimano components ensure precise shifting through all 7 gears.",
    images: ["/images/bicycles/bike2.jpg"],
    colors: [
      { name: "Flat Black", code: "#121212" }
    ],
    specs: {
      fit: "5'6\" - 6'3\"",
      tires: "Blackwall UFO 26x4.0",
      weight: "320 Lbs",
      chain: "KMC Z-Series Black",
      frame: "Lightweight 6061 Alloy",
      drivetrain: "7-Speed Shimano Tourney"
    },
    img: "/images/bicycles/bike2.jpg" 
  },
  { 
    id: 5, 
    category: "men", 
    type: "wide-ride-ss", 
    name: "Classic Matte Black Cruiser - Reinforced Steel Frame", 
    price: 549.00,
    description: "Built for durability, this classic cruiser features a reinforced steel frame. A simple single-speed setup for those who value low maintenance and a pure riding experience.",
    images: ["/images/bicycles/bikeflour.jpg"],
    colors: [
      { name: "Matte Black", code: "#1A1A1A" }
    ],
    specs: {
      fit: "5'4\" - 6'0\"",
      tires: "2.125 Classic Cruiser",
      weight: "275 Lbs",
      chain: "Standard Steel",
      frame: "Hi-Ten Reinforced Steel",
      drivetrain: "Single Speed / Coaster Brake"
    },
    img: "/images/bicycles/bikeflour.jpg" 
  },
  { 
    id: 201, 
    category: "men", 
    type: "wide-ride-ss",
    name: "SIKK FatBoy - Raw Aluminum Finish Lowrider Edition", 
    price: 799.00,
    description: "Industrial style meets comfort. The raw aluminum finish shows off the quality of our welds. A low-slung frame design makes this the ultimate cool-weather cruiser.",
    images: ["/images/bicycles/bike-raw.jpg"],
    colors: [
      { name: "Raw Aluminum", code: "#C0C0C0" }
    ],
    specs: {
      fit: "5'2\" - 5'10\"",
      tires: "3.0 Fat Slicks",
      weight: "300 Lbs",
      chain: "KMC Silver Nickle",
      frame: "Lowrider Geometry Alloy",
      drivetrain: "Single Speed Freewheel"
    },
    img: "/images/bicycles/bike-raw.jpg" 
  },
  { 
    id: 202, 
    category: "men", 
    type: "ufo-7-speed",
    name: "Desert Stormer - Sand Tan 7-Speed UFO Tire Cruiser", 
    price: 915.00,
    description: "Inspired by military aesthetics, the Desert Stormer is built to handle sand and dirt with ease. The 26x4.0 tires float over soft surfaces that stop other bikes cold.",
    images: ["/images/bicycles/bike-desert.jpg"],
    colors: [
      { name: "Sand Tan", code: "#C2B280" }
    ],
    specs: {
      fit: "5'6\" - 6'4\"",
      tires: "UFO Sand-Trak 4.0",
      weight: "310 Lbs",
      chain: "Sealed KMC",
      frame: "6061 Oversized Aluminum",
      drivetrain: "7-Speed Shimano RapidFire"
    },
    img: "/images/bicycles/bike-desert.jpg" 
  },

  // --- WOMEN'S CRUISERS ---
  { 
    id: 4, 
    category: "women", 
    type: "ufo-ss-aluminum",
    name: "*NEW* UNISEX SIKK SS Aluminum Frame STORMTROOPER 7 Speed UFO Fat Tire Cruiser", 
    price: 929.00,
    description: "The Stormtrooper edition features a stark White and Black contrast. The unisex step-through frame design offers easy mounting and dismounting without sacrificing strength.",
    images: ["/images/bicycles/bike4.jpg"],
    colors: [
      { name: "White/Black", code: "#FFFFFF" }
    ],
    specs: {
      fit: "5'0\" - 6'0\"",
      tires: "White/Black UFO 4.0",
      weight: "290 Lbs",
      chain: "KMC White Painted",
      frame: "Low-Entry Unisex Alloy",
      drivetrain: "7-Speed Shimano Index"
    },
    img: "/images/bicycles/bike4.jpg" 
  },
  { 
    id: 301, 
    category: "women", 
    type: "wide-ride-ss",
    name: "SIKK Women's Sky Blue - Aluminum Comfort Frame Cruiser", 
    price: 649.00,
    description: "Lightweight and stylish. The Sky Blue comfort frame is paired with an ergonomic saddle and swept-back handlebars for a perfectly upright riding position.",
    images: ["/images/bicycles/bike-blue.jpg"],
    colors: [
      { name: "Sky Blue", code: "#87CEEB" }
    ],
    specs: {
      fit: "4'11\" - 5'9\"",
      tires: "Cream 2.125 Cruiser",
      weight: "250 Lbs",
      chain: "Standard",
      frame: "Ultra-Light Step-Through",
      drivetrain: "Single Speed / Front Brake"
    },
    img: "/images/bicycles/bike-blue.jpg" 
  },
  { 
    id: 302, 
    category: "women", 
    type: "wide-ride-3-0",
    name: "Rose Gold Limited - Fat Tire Cruiser with Comfort Grip", 
    price: 749.00,
    description: "Elegance meets the fat tire world. This Rose Gold edition features premium stitched leather grips and a matching saddle, designed for the rider who demands both style and substance.",
    images: ["/images/bicycles/bike-rose.jpg"],
    colors: [
      { name: "Rose Gold", code: "#B76E79" }
    ],
    specs: {
      fit: "5'2\" - 5'11\"",
      tires: "3.0 Comfort Slicks",
      weight: "280 Lbs",
      chain: "Gold KMC Link",
      frame: "Anodized 6061 Alloy",
      drivetrain: "Single Speed Freewheel"
    },
    img: "/images/bicycles/bike-rose.jpg" 
  },
  { 
    id: 303, 
    category: "women", 
    type: "ufo-7-speed",
    name: "SIKK White Pearl Edition - 7 Speed Fat Tire Step-Through", 
    price: 889.00,
    description: "A premium 7-speed cruiser with a shimmering White Pearl finish. Includes integrated fenders and a heavy-duty kickstand for everyday practicality.",
    images: ["/images/bicycles/bike-pearl.jpg"],
    colors: [
      { name: "Pearl White", code: "#F0F0FF" }
    ],
    specs: {
      fit: "5'1\" - 5'10\"",
      tires: "UFO 4.0 All-White",
      weight: "300 Lbs",
      chain: "Anti-Rust Silver",
      frame: "High-Step Aluminum",
      drivetrain: "7-Speed Shimano SIS"
    },
    img: "/images/bicycles/bike-pearl.jpg" 
  },

  // --- ACCESSORIES (Note: Specs sont vides pour les accessoires ou adaptées) ---
  { 
    id: 401, 
    category: "acc", 
    type: "acc", 
    name: "Heavy Duty SIKK U-Lock - Anti-Theft Security Grade", 
    price: 65.00,
    description: "Protect your investment with our highest-rated U-lock. Features a double-bolting mechanism and a weather-resistant sleeve to prevent scratches on your frame.",
    images: ["/images/bicycles/acc1.jpg"],
    img: "/images/bicycles/acc1.jpg" 
  },
  { 
    id: 402, 
    category: "acc", 
    type: "acc",
    name: "SIKK Comfort XL Saddle - Ergonomic Leather Padding", 
    price: 49.00,
    description: "The most comfortable seat you'll ever own. Extra-wide design with dual-spring suspension and high-density foam padding for long-distance rides.",
    images: ["/images/bicycles/acc-seat.jpg"],
    img: "/images/bicycles/acc-seat.jpg" 
  },
  { 
    id: 403, 
    category: "acc", 
    type: "acc", 
    name: "SIKK LED Headlight - 500 Lumens Waterproof", 
    price: 35.00,
    description: "Light up the night. This 500-lumen LED headlight features three modes (high, low, strobe) and is fully USB rechargeable.",
    images: ["/images/bicycles/acc-light.jpg"],
    img: "/images/bicycles/acc-light.jpg" 
  },

  { 
    id: 404, 
    category: "acc", 
    type: "acc-racks", 
    name: "Fat Tire Rear Rack - Aluminum Heavy Duty Black", 
    price: 85.00,
    description: "Specifically designed for fat tire frames. This heavy-duty aluminum rack can carry up to 50lbs of gear. Perfect for beach bags or groceries.",
    images: ["/images/catalog/racks.jpg"],
    img: "/images/catalog/racks.jpg" 
  },
  { 
    id: 405, 
    category: "acc", 
    type: "acc-cup-holders", 
    name: "SIKK Pro Handlebar Cup Holder - Quick Access Alloy", 
    price: 25.00,
    description: "Keep your beverage within reach. The quick-access alloy clamp fits all SIKK handlebars and features a rubberized grip to keep your bottle secure.",
    images: ["/images/catalog/cup.jpg"],
    img: "/images/catalog/cup.jpg" 
  },
  { 
    id: 406, 
    category: "acc", 
    type: "acc-phone-holders", 
    name: "Universal Rugged Smartphone Mount - Shock Absorbing", 
    price: 29.00,
    description: "Navigate with ease. This shock-absorbing mount fits any smartphone and offers 360-degree rotation for optimal viewing angles.",
    images: ["/images/catalog/phone.jpg"],
    img: "/images/catalog/phone.jpg" 
  },
  { 
    id: 407, 
    category: "acc", 
    type: "acc-forks", 
    name: "Dual Crown Suspension Fork - Matte Black Edition", 
    price: 185.00,
    description: "Upgrade your ride quality. Our Dual Crown suspension fork absorbs massive impacts, giving you total control on rocky trails or bumpy streets.",
    images: ["/images/catalog/forks.jpg"],
    img: "/images/catalog/forks.jpg" 
  },
  { 
    id: 408, 
    category: "acc", 
    type: "acc-tires", 
    name: "SIKK UFO Fat Tire 26x4.0 - All-Terrain Rubber", 
    price: 95.00,
    description: "The tire that started a revolution. A unique low-profile tread design that rolls fast on pavement but offers massive grip on sand and snow.",
    images: ["/images/catalog/tires.jpg"],
    img: "/images/catalog/tires.jpg" 
  },
  { 
    id: 409, 
    category: "acc", 
    type: "acc-tires", 
    name: "Puncture Resistant Inner Tube - 26x4.0 Fat Tire", 
    price: 22.00,
    description: "Don't let a flat ruin your day. Our extra-thick inner tubes are designed to resist punctures from thorns, glass, and street debris.",
    images: ["/images/catalog/tires.jpg"],
    img: "/images/catalog/tires.jpg" 
  },

  // --- APPAREL & GEAR ---
  { 
    id: 501, 
    category: "apparel", 
    type: "apparel-short-sleeve", 
    name: "SIKK Signature Logo Tee - Classic Black", 
    price: 28.00,
    description: "100% premium cotton tee featuring the iconic SIKK logo on the chest. Designed with a modern fit that looks great on or off the bike.",
    images: ["/images/apparel/tee-black.jpg"],
    img: "/images/apparel/tee-black.jpg" 
  },
  { 
    id: 502, 
    category: "apparel", 
    type: "apparel-hoodies", 
    name: "SIKK Performance Riding Hoodie - Charcoal Heather", 
    price: 55.00,
    description: "A mid-weight hoodie with a wind-resistant weave. Features a hidden zippered pocket for your keys and a large front pocket for essentials.",
    images: ["/images/apparel/hoodie-charcoal.jpg"],
    img: "/images/apparel/hoodie-charcoal.jpg" 
  },
  { 
    id: 503, 
    category: "apparel", 
    type: "apparel-hats", 
    name: "UFO Series Trucker Hat - Red/White Mesh", 
    price: 24.00,
    description: "Keep the sun out of your eyes in style. Breathable mesh back with a high-quality embroidered SIKK UFO patch on the front.",
    images: ["/images/apparel/hat-ufo.jpg"],
    img: "/images/apparel/hat-ufo.jpg" 
  },
  { 
    id: 504, 
    category: "apparel", 
    type: "apparel-long-sleeve", 
    name: "SIKK Speed Shop Long Sleeve - White & Black", 
    price: 38.00,
    description: "Perfect for cool evening rides. Features racing-inspired graphics on the sleeves and a tailored athletic cut.",
    images: ["/images/apparel/longsleeve.jpg"],
    img: "/images/apparel/longsleeve.jpg" 
  },
  { 
    id: 505, 
    category: "apparel", 
    type: "apparel", 
    name: "Fat Tire Society Beanie - Stealth Black", 
    price: 19.00,
    description: "Join the society. A warm, soft-knit beanie featuring a subtle woven label. One size fits all.",
    images: ["/images/apparel/beanie-stealth.jpg"],
    img: "/images/apparel/beanie-stealth.jpg" 
  },
  { 
    id: 506, 
    category: "apparel", 
    type: "apparel", 
    name: "SIKK Retro Sun-Visor - Vintage Edition", 
    price: 20.00,
    description: "Old-school cool. This vintage-inspired sun visor is lightweight and fully adjustable, perfect for beach days.",
    images: ["/images/apparel/visor.jpg"],
    img: "/images/apparel/visor.jpg" 
  },

  // --- SHOP & BICYCLE FRAMES ---
  { 
    id: 601, 
    category: "bicycles", 
    type: "shop", 
    name: "Custom Shop Build - UFO Chrome 7-Speed Special", 
    price: 1250.00,
    description: "A fully custom build from our SIKK workshop. Includes premium components, custom cabling, and a professional tune-up before shipping.",
    images: ["/images/catalog/shop.jpg"],
    specs: {
      fit: "Custom",
      tires: "Choice of UFO 4.0",
      weight: "300 Lbs+",
      chain: "Premium Gold KMC",
      frame: "Custom Selected Alloy",
      drivetrain: "Custom Configured"
    },
    img: "/images/catalog/shop.jpg" 
  },
  { 
    id: 602, 
    category: "bicycles", 
    type: "bicycles-frames", 
    name: "SIKK 29\" XL Aluminum Frame - Raw Industrial Finish", 
    price: 399.00,
    description: "The foundation for your next custom project. This 29-inch XL frame is built from 6061 aluminum and left in a raw finish for a custom look.",
    images: ["/images/catalog/frames.jpg"],
    specs: {
      fit: "6'0\" - 6'8\"",
      tires: "Fits up to 4.0",
      weight: "Heavy Duty",
      chain: "N/A (Frame Only)",
      frame: "Raw 6061 Alloy",
      drivetrain: "Multi-Speed Compatible"
    },
    img: "/images/catalog/frames.jpg" 
  },
  
  // --- TYPES DE VELOS SPECIFIQUES ---
  { 
    id: 701, 
    category: "bicycles", 
    type: "ufo-ss-aluminum", 
    name: "SIKK Aluminum UFO SS - Single Speed Edition", 
    price: 749.00,
    description: "The simplicity of a single speed combined with the power of fat tires. Extremely lightweight and responsive, perfect for flat urban environments.",
    images: ["/images/catalog/ufo-ss.jpg"],
    colors: [
      { name: "Satin Silver", code: "#C0C0C0" }
    ],
    specs: {
      fit: "5'4\" - 6'2\"",
      tires: "UFO 26x4.0",
      weight: "320 Lbs",
      chain: "KMC Heavy Duty Silver",
      frame: "SS-Spec 6061 Aluminum",
      drivetrain: "Single Speed Freewheel"
    },
    img: "/images/catalog/ufo-ss.jpg" 
  },
  { 
    id: 702, 
    category: "bicycles", 
    type: "ufo-7-speed", 
    name: "SIKK UFO 7-Speed Cruiser - Classic Frame Edition", 
    price: 849.00,
    description: "Our classic frame geometry updated with the latest 7-speed drivetrain. A versatile cruiser that handles long rides with ease.",
    images: ["/images/catalog/ufo.jpg"],
    specs: {
      fit: "5'5\" - 6'1\"",
      tires: "Classic UFO 4.0",
      weight: "300 Lbs",
      chain: "Shimano Compatible",
      frame: "Classic SIKK Steel",
      drivetrain: "7-Speed Shimano Index"
    },
    img: "/images/catalog/ufo.jpg" 
  },
  { 
    id: 703, 
    category: "bicycles", 
    type: "wide-ride-3-0", 
    name: "SIKK Wide Ride 3.0 - Mid-Fat Tire Cruiser", 
    price: 679.00,
    description: "The perfect middle ground. 3.0 tires offer more comfort than a standard bike but less rolling resistance than a full 4.0 fat tire.",
    images: ["/images/catalog/wide.jpg"],
    specs: {
      fit: "5'3\" - 6'0\"",
      tires: "3.0 Wide-Ride",
      weight: "275 Lbs",
      chain: "Standard KMC",
      frame: "Reinforced 6061 Alloy",
      drivetrain: "Single Speed Freewheel"
    },
    img: "/images/catalog/wide.jpg" 
  },
  { 
    id: 704, 
    category: "bicycles", 
    type: "wide-ride-ss", 
    name: "Wide Ride SS Aluminum - Single Speed Light Frame", 
    price: 599.00,
    description: "Our lightest fat tire model. We've stripped away the gears to create a pure, effortless riding machine that's incredibly easy to handle.",
    images: ["/images/catalog/wide-ss.jpg"],
    specs: {
      fit: "5'2\" - 5'11\"",
      tires: "2.5 Lightweight Hybrid",
      weight: "250 Lbs",
      chain: "KMC Light Series",
      frame: "Superlight 6061 Aluminum",
      drivetrain: "Single Speed Freewheel"
    },
    img: "/images/catalog/wide-ss.jpg" 
  },
];



export const FEATURES = [
  {
    id: 1,
    title: "Fast Shipping",
    icon: LuPackage,
  },
  {
    id: 2,
    title: "Upright riding position",
    icon: MdOutlineDirectionsBike,
  },
  {
    id: 3,
    title: "2-Year Warranty",
    icon: LuShieldCheck,
  },
  {
    id: 4,
    title: "Live Customer Support",
    icon: LuHeadphones,
  },
  {
    id: 5,
    title: "5.0 Reviews",
    icon: LuStar,
    rating: 5,
  },
];

export const WHY_SIKK = [
  {
    id: 1,
    title: "The Original Fat Tire Cruiser",
    icon: LuRuler, // Icône de mesure pour la géométrie
    detail: "Longer frame geometry = smoother ride.",
  },
  {
    id: 2,
    title: "Brand You Can Trust",
    icon: LuShieldCheck, // Icône de bouclier de confiance
    detail: "Quality Bikes since 2012.",
  },
  {
    id: 3,
    title: "Beach-Tested Comfort",
    icon: MdOutlineWaves, // Icône de vagues pour l'aspect plage
    detail: "Designed for real riders who live by the coast.",
  },
  {
    id: 4,
    title: "Ships 50% Assembled",
    icon: LuPackage, // Icône de paquet pour l'expédition
    detail: "Unbox, tighten, ride. It’s that simple.",
  },
];

export const FEATURED_BIKES = [
  {
    id: "f1",
    name: "LADIES SIKK WIDE RIDE SS ALUMINUM",
    price: 649.99,
    img: "/images/bicycles/bike1.jpg",
    images: ["/images/bicycles/bike1.jpg"], // Tableau pour la galerie modal
    description: "A lightweight aluminum frame designed specifically for comfort and style. Features the signature SIKK wide-ride geometry for an effortless cruising experience.",
    category: "cruiser",
    type: "ladies",
    colors: [
      { name: "Matte Black", code: "#000000" },
      { name: "Hot Pink", code: "#FF69B4" }
    ],
    badge: "New"
  },
  {
    id: "f2",
    name: "SIKK UFO FAT TIRE 7 SPEED COPPER",
    price: 899.99,
    img: "/images/bicycles/bike-monster.jpg",
    images: ["/images/bicycles/bike-monster.jpg"],
    description: "Conquer any terrain with the UFO Fat Tire. Equipped with a 7-speed drivetrain and premium copper finish, it's the ultimate monster cruiser for sand, snow, or street.",
    category: "fat-tire",
    type: "unisex",
    colors: [
      { name: "Antique Copper", code: "#B87333" },
      { name: "Nightshade", code: "#000000" }
    ],
  },
  {
    id: "f3",
    name: "SIKK SS ALUMINUM GREEN FRAME",
    price: 1099.99,
    img: "/images/bicycles/bike3.jpg",
    images: ["/images/bicycles/bike3.jpg"],
    description: "Engineered for speed and durability. This SS (Super Sport) aluminum frame stands out with its vibrant green finish and precision handling components.",
    category: "sport",
    type: "performance",
    colors: [
      { name: "Neon Green", code: "#00FF00" }
    ],
    badge: "Limited"
  },
  {
    id: "f4",
    name: "SIKK SS ALUMINUM STORMTROOPER",
    price: 1099.99,
    img: "/images/bicycles/bike4.jpg",
    images: ["/images/bicycles/bike4.jpg"],
    description: "The Stormtrooper edition combines a sleek white-on-black aesthetic with a high-performance aluminum build. Clean, bold, and ready for the streets.",
    category: "sport",
    type: "limited-edition",
    colors: [
      { name: "Arctic White", code: "#FFFFFF" },
      { name: "Gloss Black", code: "#000000" }
    ],
  }
];

export const COMPARISON_BIKES = [
  {
    id: "301",
    model: "UFO SS ALUMINUM FAT TIRE CRUISER",
    speed: "7",
    frame: "Aluminum",
    tireWidth: '4"',
    bestFor: "Neighborhoods",
    size: 'Fits riders 5\'8"– 6\'6"',
    price: "1,099",
    img: "/images/bicycles/bike-blue.jpg",
    theme: "red" 
  },
  {
    id: "302",
    model: "UFO SS ALUMINUM FAT TIRE CRUISER",
    speed: "7",
    frame: "Aluminum",
    tireWidth: '4"',
    bestFor: "Bike Paths",
    size: 'Fits riders 5\'2"– 5\'10"',
    price: "1099",
    img: "/images/bicycles/bike-tour.jpg",
    theme: "white"
  },
  {
    id: "303",
    model: "SIKK MONSTER FAT TIRE - ALL TERRAIN EDITION",
    speed: "7",
    frame: "Reinforced Aluminum",
    tireWidth: '4.5"',
    bestFor: "Sand & Rough Terrain",
    size: 'Fits riders 5\'10"– 6\'8"',
    price: "1,249",
    img: "/images/bicycles/bike-monster.jpg",
    theme: "dark" // Nouveau thème pour varier
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: "James T.",
    date: "26/05/2025",
    text: "I purchased the Stormtrooper White model and it's a masterpiece. Build quality is solid!",
    img: "/images/ciclysts/user1.jpg",
    stars: 5
  },
  {
    id: 2,
    name: "Brandon S.",
    date: "16/06/2025",
    text: "The riding geometry is perfect. Even on long rides, I don't feel any strain.",
    img: "/images/ciclysts/user2.webp",
    stars: 5
  },
  {
    id: 3,
    name: "Alex M.",
    date: "11/02/2025",
    text: "The 7-speed system is incredibly responsive. Great engineering!",
    img: "/images/ciclysts/user3.webp",
    stars: 5
  },
  {
    id: 4,
    name: "Brandon S.",
    date: "10/08/2025",
    text: "I've tried several cruisers, but the aluminum frame on this one makes a huge difference. It's lightweight yet feels extremely durable. Highly recommend the Matte Black finish.",
    img: "/images/ciclysts/user4.webp",
    stars: 5
  },
  {
    id: 5,
    name: "Sarah L.",
    date: "15/08/2025",
    text: "Took my Copper Wheel Cruiser to the beach last weekend. The tires performed amazingly on the sand. It's officially my favorite weekend ride!",
    img: "/images/ciclysts/user5.webp",
    stars: 5
  },
  {
    id: 6,
    name: "Mike D.",
    date: "02/09/2025",
    text: "The 7-speed system is a game changer for hills. I was worried about the weight of fat tires, but this bike is surprisingly nimble.",
    img: "/images/ciclysts/user6.webp",
    stars: 5
  },
  {
    id: 7,
    name: "Jessica K.",
    date: "22/09/2025",
    text: "I went with the Green frame and it looks even better in person than in the photos. The paint job is premium and has a great shine to it.",
    img: "/images/ciclysts/user7.webp",
    stars: 5
  },
  {
    id: 8,
    name: "David R.",
    date: "05/10/2025",
    text: "For a high-end aluminum fat tire bike, the price is very competitive. It feels like a boutique custom build but with the reliability of a major brand.",
    img: "/images/ciclysts/user8.webp",
    stars: 5
  },
  {
    id: 9,
    name: "Chris W.",
    date: "12/11/2025",
    text: "Even with the large tires, the bike is very easy to maneuver. The brakes provide great stopping power, which is essential for a bike this size.",
    img: "/images/ciclysts/user9.webp",
    stars: 5
  },
  {
    id: 10,
    name: "Elena G.",
    date: "28/11/2025",
    text: "Bought the Teal Ladies' model for my wife and she loves it. It's stylish, easy to ride, and the color is incredibly vibrant. We're now a Sikk bike family!",
    img: "/images/ciclysts/user10.avif",
    stars: 5
  },
  {
    id: 11,
    name: "Marcus J.",
    date: "04/01/2026",
    text: "Excellent stopping power and control. Even with the fat tires, it's very easy to maneuver through the city or on the boardwalk.",
    img: "/images/ciclysts/user11.jpg",
    stars: 5
  }
];

export const ACCESSORIES = [
  {
    id: "a1",
    name: "Cargo Racks",
    img: "/images/accessories/acc-cargo.webp",
  },
  {
    id: "a2",
    name: "Cup Holders",
    img: "/images/accessories/acc-cup.webp",
  },
  {
    id: "a3",
    name: "Suspension Forks",
    img: "/images/accessories/acc-forks.webp",
  },
  {
    id: "a4",
    name: "Phone Holders",
    img: "/images/accessories/acc-phone.webp",
  },
  // --- NOUVELLES DONNÉES (Collection 1 à 28) ---
  {
    id: "a5",
    name: "Collection_1",
    img: "/images/accessories/collection_1.webp",
  },
  {
    id: "a6",
    name: "Collection_2",
    img: "/images/accessories/collection_2.webp",
  },
  {
    id: "a7",
    name: "Collection_3",
    img: "/images/accessories/collection_3.webp",
  },
  {
    id: "a8",
    name: "Collection_4",
    img: "/images/accessories/collection_4.webp",
  },
  {
    id: "a9",
    name: "Collection_5",
    img: "/images/accessories/collection_5.webp",
  },
  {
    id: "a10",
    name: "Collection_6",
    img: "/images/accessories/collection_6.webp",
  },
  {
    id: "a11",
    name: "Collection_7",
    img: "/images/accessories/collection_7.webp",
  },
  {
    id: "a12",
    name: "Collection_8",
    img: "/images/accessories/collection_8.webp",
  },
  {
    id: "a13",
    name: "Collection_9",
    img: "/images/accessories/collection_9.webp",
  },
  {
    id: "a14",
    name: "Collection_10",
    img: "/images/accessories/collection_10.webp",
  },
  {
    id: "a15",
    name: "Collection_11",
    img: "/images/accessories/collection_11.webp",
  },
  {
    id: "a16",
    name: "Collection_12",
    img: "/images/accessories/collection_12.webp",
  },
  {
    id: "a17",
    name: "Collection_13",
    img: "/images/accessories/collection_13.webp",
  },
  {
    id: "a18",
    name: "Collection_14",
    img: "/images/accessories/collection_14.webp",
  },
  {
    id: "a19",
    name: "Collection_15",
    img: "/images/accessories/collection_15.webp",
  },
  {
    id: "a20",
    name: "Collection_16",
    img: "/images/accessories/collection_16.webp",
  },
  {
    id: "a21",
    name: "Collection_17",
    img: "/images/accessories/collection_17.webp",
  },
  {
    id: "a22",
    name: "Collection_18",
    img: "/images/accessories/collection_18.webp",
  },
  {
    id: "a23",
    name: "Collection_19",
    img: "/images/accessories/collection_19.webp",
  },
  {
    id: "a24",
    name: "Collection_20",
    img: "/images/accessories/collection_20.webp",
  },
  {
    id: "a25",
    name: "Collection_21",
    img: "/images/accessories/collection_21.webp",
  },
  {
    id: "a26",
    name: "Collection_22",
    img: "/images/accessories/collection_22.webp",
  },
  {
    id: "a27",
    name: "Collection_23",
    img: "/images/accessories/collection_23.webp",
  },
  {
    id: "a28",
    name: "Collection_24",
    img: "/images/accessories/collection_24.webp",
  },
  {
    id: "a29",
    name: "Collection_25",
    img: "/images/accessories/collection_25.webp",
  },
  {
    id: "a30",
    name: "Collection_26",
    img: "/images/accessories/collection_26.webp",
  },
  {
    id: "a31",
    name: "Collection_27",
    img: "/images/accessories/collection_27.webp",
  },
  {
    id: "a32",
    name: "Collection_28",
    img: "/images/accessories/collection_28.webp",
  },
];