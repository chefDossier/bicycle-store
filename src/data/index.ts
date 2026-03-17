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
  // --- MOST POPULAR ---
  { 
    id: 1, 
    category: "popular", 
    type: "ufo-ss-aluminum", 
    name: "SIKK SS Aluminum Frame Polished 7 Speed UFO Fat Tire Cruiser", 
    img: "/images/bicycles/bike1.jpg" 
  },
  {
    id: 3, 
    category: "popular", 
    type: "ufo-7-speed", 
    name: "*NEW COLOR* SIKK SS Aluminum Green Frame 7 Speed UFO Fat Tire Cruiser", 
    img: "/images/bicycles/bike3.jpg" 
  },
  { 
    id: 101, 
    category: "popular", 
    type: "wide-ride-3-0", 
    name: "SIKK XL Fat Tire Cruiser - Stealth Matte Black Limited Edition", 
    img: "/images/bicycles/bike-stealth.jpg" 
  },
  { 
    id: 102, 
    category: "popular", 
    type: "ufo-7-speed",
    name: "Monster Beach Cruiser - Chrome & Red Hybrid 7-Speed", 
    img: "/images/bicycles/bike-monster.jpg" 
  },

  // --- MEN'S CRUISERS ---
  { 
    id: 2, 
    category: "men", 
    type: "ufo-ss-aluminum",
    name: "SIKK SS Aluminum Frame Flat Black 7 Speed UFO Fat Tire Cruiser", 
    img: "/images/bicycles/bike2.jpg" 
  },
  { 
    id: 5, 
    category: "men", 
    type: "wide-ride-ss", 
    name: "Classic Matte Black Cruiser - Reinforced Steel Frame", 
    img: "/images/bicycles/bikeflour.jpg" 
  },
  { 
    id: 201, 
    category: "men", 
    type: "wide-ride-ss",
    name: "SIKK FatBoy - Raw Aluminum Finish Lowrider Edition", 
    img: "/images/bicycles/bike-raw.jpg" 
  },
  { 
    id: 202, 
    category: "men", 
    type: "ufo-7-speed",
    name: "Desert Stormer - Sand Tan 7-Speed UFO Tire Cruiser", 
    img: "/images/bicycles/bike-desert.jpg" 
  },

  // --- WOMEN'S CRUISERS ---
  { 
    id: 4, 
    category: "women", 
    type: "ufo-ss-aluminum",
    name: "*NEW* UNISEX SIKK SS Aluminum Frame STORMTROOPER 7 Speed UFO Fat Tire Cruiser", 
    img: "/images/bicycles/bike4.jpg" 
  },
  { 
    id: 301, 
    category: "women", 
    type: "wide-ride-ss",
    name: "SIKK Women's Sky Blue - Aluminum Comfort Frame Cruiser", 
    img: "/images/bicycles/bike-blue.jpg" 
  },
  { 
    id: 302, 
    category: "women", 
    type: "wide-ride-3-0",
    name: "Rose Gold Limited - Fat Tire Cruiser with Comfort Grip", 
    img: "/images/bicycles/bike-rose.jpg" 
  },
  { 
    id: 303, 
    category: "women", 
    type: "ufo-7-speed",
    name: "SIKK White Pearl Edition - 7 Speed Fat Tire Step-Through", 
    img: "/images/bicycles/bike-pearl.jpg" 
  },

  // --- ACCESSORIES ---
  { 
    id: 401, 
    category: "acc", 
    type: "ufo-7-speed", // Exemple: On peut les lier à un type existant ou laisser vide si besoin
    name: "Heavy Duty SIKK U-Lock - Anti-Theft Security Grade", 
    img: "/images/bicycles/acc1.jpg" 
  },
  { 
    id: 402, 
    category: "acc", 
    type: "wide-ride-ss",
    name: "SIKK Comfort XL Saddle - Ergonomic Leather Padding", 
    img: "/images/bicycles/acc-seat.jpg" 
  },

  // --- APPAREL & GEAR ---
  { 
    id: 501, 
    category: "apparel", 
    type: "apparel", 
    name: "SIKK Signature Logo Tee - Classic Black", 
    img: "/images/apparel/tee-black.jpg" 
  },
  { 
    id: 502, 
    category: "apparel", 
    type: "apparel", 
    name: "SIKK Performance Riding Hoodie - Charcoal Heather", 
    img: "/images/apparel/hoodie-charcoal.jpg" 
  },
  { 
    id: 503, 
    category: "apparel", 
    type: "apparel", 
    name: "UFO Series Trucker Hat - Red/White Mesh", 
    img: "/images/apparel/hat-ufo.jpg" 
  },
  { 
    id: 504, 
    category: "apparel", 
    type: "apparel", 
    name: "SIKK Speed Shop Long Sleeve - White & Black", 
    img: "/images/apparel/longsleeve.jpg" 
  },
  { 
    id: 505, 
    category: "apparel", 
    type: "apparel", 
    name: "Fat Tire Society Beanie - Stealth Black", 
    img: "/images/apparel/beanie-stealth.jpg" 
  },
  { 
    id: 506, 
    category: "apparel", 
    type: "apparel", 
    name: "SIKK Retro Sun-Visor - Vintage Edition", 
    img: "/images/apparel/visor.jpg" 
  },

  // --- ACCESSORIES (Ajouts pour compléter) ---
  { 
    id: 403, 
    category: "acc", 
    type: "accessories", 
    name: "SIKK LED Headlight - 500 Lumens Waterproof", 
    img: "/images/bicycles/acc-light.jpg" 
  },
  { 
    id: 404, 
    category: "acc", 
    type: "accessories", 
    name: "Fat Tire Rear Rack - Aluminum Heavy Duty", 
    img: "/images/bicycles/acc-rack.jpg" 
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
    colors: ["#000000", "#FF69B4"],
    badge: "New"
  },
  {
    id: "f2",
    name: "SIKK UFO FAT TIRE 7 SPEED COPPER",
    price: 899.99,
    img: "/images/bicycles/bike-monster.jpg",
    colors: ["#B87333", "#000000"],
  },
  {
    id: "f3",
    name: "SIKK SS ALUMINUM GREEN FRAME",
    price: 1099.99,
    img: "/images/bicycles/bike3.jpg",
    colors: ["#00FF00"],
    badge: "Limited"
  },
  {
    id: "f4",
    name: "SIKK SS ALUMINUM STORMTROOPER",
    price: 1099.99,
    img: "/images/bicycles/bike4.jpg",
    colors: ["#FFFFFF", "#000000"],
  }
];

export const COMPARISON_BIKES = [
  {
    id: "c1",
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
    id: "c2",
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
    id: "c3",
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