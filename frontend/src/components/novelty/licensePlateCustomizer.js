import { drawDetailedUsStateBackground, getAuthenticStateDecalBoxes, onStateArtReady } from "./usStatePlateArt";
export { onStateArtReady };
import { MODERN_EXTRA_BACKGROUNDS, drawModernExtraBackground } from "./modernPlateBackgrounds";

// Novelty License Plate Customizer — Authentic stamped 12"x6" aluminum plate geometry
// (zero chunky chrome picture frame). Renders crisp resolution-independent plates for every
// format (Standard 12x6, Wide 14x8, Square 8x8, Compact 10x5, Euro Strip 20.5x4.5) with
// real US DMV 7"x4.75" slot spacing, embossed perimeter bead, material/finish sheen,
// custom colors, borders, 3D stamped typography, grommets, and domed bolt caps.

export const LICENSE_PLATE_IMAGE = "/novelty-templates/license-plate.png";
export const LICENSE_PLATE_PRINT_AREA = [0.055, 0.065, 0.89, 0.87];

export const US_STATES_PLATES = [
  { code: "NH", name: "New Hampshire", slogan: "LIVE FREE OR DIE", topText: "LIVE FREE OR DIE", bottomText: "New Hampshire", sampleMain: "50H04", bgTop: "#eef4f8", bgBottom: "#d8eaf5", accent: "#275d38", text: "#0d8c57", topColor: "#275d38", bottomColor: "#2b6447", bar: "#275d38", landmark: "Moose Conservation Plate", authenticPlate: true, defaultMonth: "2", defaultYear: "2026", defaultYearBg: "#dfc053", defaultMainX: 0.135, defaultMainY: -0.04, defaultMainSize: 0.96, topScaleMult: 1.08, bottomScaleMult: 1.35, noBorder: true },
  { code: "MA", name: "Massachusetts", slogan: "The Spirit of America", topText: "Massachusetts", bottomText: "The Spirit of America", sampleMain: "99N K92", bgTop: "#f1f3f6", bgBottom: "#e5e8ed", accent: "#b8141a", text: "#b8141a", topColor: "#0057b8", bottomColor: "#0057b8", bar: "#0057b8", landmark: "The Spirit of America", authenticPlate: true, defaultMonth: "FEB", defaultYear: "26", defaultYearBg: "#d9ad07", topScaleMult: 1.62, bottomScaleMult: 1.36, noBorder: true },
  { code: "CA", name: "California", slogan: "Golden State", topText: "California", bottomText: "", sampleMain: "6MBV006", bgTop: "#eff1f4", bgBottom: "#e4e7ec", accent: "#c61d14", text: "#0d2864", topColor: "#c61d14", bottomColor: "#0d2864", bar: "#0d2864", landmark: "Classic Red Script Plate", authenticPlate: true, defaultMonth: "MAR", defaultYear: "2026", defaultYearBg: "#14b8a6", defaultMainY: 0.08, topScaleMult: 2.0, noBorder: true },
  { code: "NY", name: "New York", slogan: "EMPIRE STATE", topText: "NEW YORK", bottomText: "EMPIRE STATE", sampleMain: "EST-", bgTop: "#ffffff", bgBottom: "#f8fafc", accent: "#c92a2a", text: "#284b86", topColor: "#284b86", bottomColor: "#284b86", bar: "#284b86", landmark: "Classic Liberty Plate", authenticPlate: true, splitMainDate: true, defaultYear: "1788", topScaleMult: 1.55, bottomScaleMult: 1.25, noBorder: true },
  { code: "FL", name: "Florida", slogan: "SUNSHINE STATE", topText: "FLORIDA", bottomText: "SUNSHINE STATE", sampleMain: "EST", bgTop: "#ffffff", bgBottom: "#f8fafc", accent: "#f97316", text: "#244c2e", topColor: "#244c2e", bottomColor: "#244c2e", bar: "#244c2e", landmark: "Classic Citrus Sunshine", authenticPlate: true, splitMainDate: true, defaultYear: "1845", topScaleMult: 1.38, bottomScaleMult: 1.28, noBorder: true },
  { code: "TX", name: "Texas", slogan: "THE LONE STAR STATE", topText: "TEXAS", bottomText: "THE LONE STAR STATE", sampleMain: "EST", bgTop: "#ffffff", bgBottom: "#f8fafc", accent: "#c92a2a", text: "#284b86", topColor: "#284b86", bottomColor: "#284b86", bar: "#284b86", landmark: "Classic Flag & Lone Star", authenticPlate: true, splitMainDate: true, defaultYear: "1845", topScaleMult: 1.65, bottomScaleMult: 1.15, noBorder: true },
  { code: "CO", name: "Colorado", slogan: "COLORADO", topText: "", bottomText: "COLORADO", sampleMain: "985·HQN", bgTop: "#144a2f", bgBottom: "#f5f7f9", accent: "#144a2f", text: "#0d3d28", topColor: "#ffffff", bottomColor: "#144a2f", bar: "#144a2f", landmark: "Classic Green Rocky Mountains", authenticPlate: true, defaultMonth: "11", defaultYear: "26", defaultYearBg: "#eab308", bottomScaleMult: 1.55, noBorder: true },
  { code: "AZ", name: "Arizona", slogan: "GRAND CANYON STATE", topText: "ARIZONA", bottomText: "GRAND CANYON STATE", sampleMain: "966·CFG", bgTop: "#6ba9b5", bgBottom: "#e8eae6", accent: "#48142f", text: "#204c52", topColor: "#2a6f7f", bottomColor: "#235a5a", bar: "#48142f", landmark: "Grand Canyon Sunset & Saguaro", authenticPlate: true, defaultMonth: "FLT", defaultYear: "2026", defaultYearBg: "#09090b", topScaleMult: 1.38, bottomScaleMult: 1.12, noBorder: true },
  { code: "HI", name: "Hawaii", slogan: "ALOHA STATE", topText: "HAWAII", bottomText: "ALOHA STATE", sampleMain: "KBH 659", bgTop: "#eef1f4", bgBottom: "#e4e8ed", accent: "#f43f8e", text: "#050507", topColor: "#09090b", bottomColor: "#09090b", bar: "#09090b", landmark: "Classic Aloha Rainbow", authenticPlate: true, defaultMonth: "JAN", defaultYear: "2026", defaultYearBg: "#09090b", topScaleMult: 1.42, bottomScaleMult: 1.4, noBorder: true },
  { code: "NC", name: "North Carolina", slogan: "NORTH CAROLINA", topText: "First in Flight", bottomText: "NORTH CAROLINA", sampleMain: "RYZ-2429", bgTop: "#f7f9fb", bgBottom: "#eef2f5", accent: "#3b97dc", text: "#1242a8", topColor: "#c91f28", bottomColor: "#a61c24", bar: "#1242a8", landmark: "First in Flight Wright Flyer", authenticPlate: true, defaultYear: "26", defaultYearBg: "#14a8a2", topScaleMult: 1.48, bottomScaleMult: 1.5, noBorder: true },
  { code: "CT", name: "Connecticut", slogan: "Constitution State", topText: "Connecticut", bottomText: "Constitution State", sampleMain: "879·UYP", bgTop: "#4aa3dc", bgBottom: "#f3f5f1", accent: "#182d6b", text: "#162a68", topColor: "#182d6b", bottomColor: "#182d6b", bar: "#182d6b", landmark: "Classic Constitution State", authenticPlate: true, defaultYear: "", defaultYearBg: "#182d6b", topScaleMult: 1.55, bottomScaleMult: 1.42, noBorder: true },
  { code: "AL", name: "Alabama", slogan: "GOD BLESS AMERICA", topText: "ALABAMA", bottomText: "GOD BLESS AMERICA", sampleMain: "BB80872", bgTop: "#dfe3e8", bgBottom: "#d5dae0", accent: "#be313b", text: "#1b3fa0", topColor: "#1e429f", bottomColor: "#1a398a", bar: "#1e429f", landmark: "God Bless America Flag Plate", authenticPlate: true, defaultMonth: "FEB", defaultYear: "26", defaultYearBg: "#c92a2a", topScaleMult: 1.52, bottomScaleMult: 1.28, noBorder: true },
  { code: "AK", name: "Alaska", slogan: "The Last Frontier", topText: "ALASKA", bottomText: "The Last Frontier", sampleMain: "DHL 809", bgTop: "#ecc048", bgBottom: "#d49b24", accent: "#0b1d4a", text: "#0b1d52", topColor: "#0c1e4a", bottomColor: "#0c1e4a", bar: "#0b1d4a", landmark: "Classic Gold Flag Plate", authenticPlate: true, defaultMonth: "OCT", defaultYear: "26", defaultYearBg: "#e6eff5", topScaleMult: 1.75, bottomScaleMult: 1.42, noBorder: true },
  { code: "AR", name: "Arkansas", slogan: "The Natural State", topText: "Arkansas", bottomText: "The Natural State", sampleMain: "355 OCT", bgTop: "#7ab7d7", bgBottom: "#d8dee3", accent: "#8b1322", text: "#09090b", topColor: "#8b1322", bottomColor: "#8b1322", bar: "#8b1322", landmark: "Natural State Diamond Plate", authenticPlate: true, defaultMonth: "6", defaultYear: "26", defaultYearBg: "#dc2626", topScaleMult: 2.15, bottomScaleMult: 1.42, noBorder: true },
  { code: "DE", name: "Delaware", slogan: "DELAWARE", topText: "THE FIRST STATE", bottomText: "DELAWARE", sampleMain: "EST", bgTop: "#052c5c", bgBottom: "#032147", accent: "#f8ee98", text: "#f8ee98", topColor: "#f8ee98", bottomColor: "#f8ee98", bar: "#f8ee98", landmark: "Classic Colonial Navy & Gold", authenticPlate: true, splitMainDate: true, defaultYear: "1787", topScaleMult: 1.32, bottomScaleMult: 1.72, noBorder: true },
  { code: "DC", name: "Washington, D.C.", slogan: "TAXATION WITHOUT REPRESENTATION", topText: "WASHINGTON, DC", bottomText: "TAXATION WITHOUT REPRESENTATION", sampleMain: "DA 9836", bgTop: "#eef0f2", bgBottom: "#e5e8ec", accent: "#cc2229", text: "#1648a8", topColor: "#1648a8", bottomColor: "#1648a8", bar: "#cc2229", landmark: "DC Flag & Taxation Slogan", authenticPlate: true, defaultMonth: "", defaultYear: "", defaultYearBg: "#f8fafc", topScaleMult: 1.48, bottomScaleMult: 1.42, noBorder: true },
  { code: "GA", name: "Georgia", slogan: "PEACH STATE", topText: "GEORGIA", bottomText: "PEACH STATE", sampleMain: "EST", bgTop: "#ffffff", bgBottom: "#f8fafc", accent: "#be2d31", text: "#be2d31", topColor: "#be2d31", bottomColor: "#be2d31", bar: "#be2d31", landmark: "Classic Georgia Peach Plate", authenticPlate: true, splitMainDate: true, defaultYear: "1788", topScaleMult: 1.5, bottomScaleMult: 1.38, noBorder: true },
  { code: "ID", name: "Idaho", slogan: "FAMOUS POTATOES", topText: "Scenic IDAHO", bottomText: "FAMOUS POTATOES", sampleMain: "15 496", bgTop: "#a8101c", bgBottom: "#091746", accent: "#5582d0", text: "#081442", topColor: "#f8fafc", bottomColor: "#ffffff", bar: "#091746", landmark: "Scenic Idaho Famous Potatoes", authenticPlate: true, defaultMonth: "8", defaultYear: "26", defaultYearBg: "#f1f5f9", topScaleMult: 1.65, bottomScaleMult: 1.25, noBorder: true },
  { code: "IL", name: "Illinois", slogan: "LAND OF LINCOLN", topText: "ILLINOIS", bottomText: "LAND OF LINCOLN", sampleMain: "AN 51743", bgTop: "#1ca5f2", bgBottom: "#eef2f6", accent: "#1ca5f2", text: "#5c0b09", topColor: "#111827", bottomColor: "#111827", bar: "#1ca5f2", landmark: "Land of Lincoln & Chicago", authenticPlate: true, defaultYear: "08-26", defaultYearBg: "#facc15", topScaleMult: 1.55, bottomScaleMult: 1.38, noBorder: true },
  { code: "IN", name: "Indiana", slogan: "COVERED BRIDGE", topText: "INDIANA", bottomText: "", sampleMain: "425TAQ", bgTop: "#92cbde", bgBottom: "#f5f8fa", accent: "#dc2626", text: "#1b3564", topColor: "#1d355e", bottomColor: "#1d355e", bar: "#1d355e", landmark: "Classic Red Covered Bridge", authenticPlate: true, defaultMonth: "10-28", defaultYear: "26", defaultYearBg: "", topScaleMult: 1.72, noBorder: true },
  { code: "IA", name: "Iowa", slogan: "HAWKEYE STREET", topText: "IOWA", bottomText: "HAWKEYE STREET", sampleMain: "666 XLG", bgTop: "#0d94db", bgBottom: "#e8eef3", accent: "#0b2278", text: "#091d75", topColor: "#0b2278", bottomColor: "#0b2278", bar: "#0b2278", landmark: "Skyline & Twin Silos", authenticPlate: true, defaultYear: "26", defaultYearBg: "#0b2278", topScaleMult: 1.78, bottomScaleMult: 1.38, noBorder: true },
  { code: "KS", name: "Kansas", slogan: "SUNFLOWER STATE", topText: "KANSAS", bottomText: "", sampleMain: "TDA 505", bgTop: "#0284c7", bgBottom: "#f59e0b", accent: "#0b0d12", text: "#07080a", topColor: "#0b0d12", bottomColor: "#0b0d12", bar: "#0284c7", landmark: "Kansas Capitol & Golden Wheat", authenticPlate: true, defaultCounty: "JO", defaultMonth: "MAR", defaultYear: "03", defaultYearBg: "#facc15", topScaleMult: 1.85, noBorder: true },
  { code: "KY", name: "Kentucky", slogan: "Bluegrass State", topText: "Kentucky", bottomText: "Bluegrass State", sampleMain: "DSP 454", bgTop: "#d9dce0", bgBottom: "#cfd3d8", accent: "#0546a0", text: "#0340a8", topColor: "#0546a0", bottomColor: "#0546a0", bar: "#0546a0", landmark: "Twin Spires & Bluegrass Mare", authenticPlate: true, defaultCounty: "MARSHALL", defaultMonth: "11", defaultYear: "98", defaultYearBg: "#0a429e", topScaleMult: 1.72, bottomScaleMult: 1.52, noBorder: true },
  { code: "LA", name: "Louisiana", slogan: "Sportsman's Paradise", topText: "Louisiana", bottomText: "Sportsman's Paradise", sampleMain: "NNR 611", bgTop: "#dce6f0", bgBottom: "#f5c7c2", accent: "#c92228", text: "#14181f", topColor: "#c92228", bottomColor: "#c92228", bar: "#14181f", landmark: "Brown Pelican & Sunset", authenticPlate: true, defaultMonth: "APR", defaultYear: "12", defaultYearBg: "#eef1f5", topScaleMult: 2.05, bottomScaleMult: 1.24, noBorder: true },
  { code: "ME", name: "Maine", slogan: "Vacationland", topText: "", bottomText: "", sampleMain: "LEE·243", bgTop: "#f1f3f5", bgBottom: "#3e7853", accent: "#dc2626", text: "#090a0d", topColor: "#090a0d", bottomColor: "#090a0d", bar: "#090a0d", landmark: "Chickadee & Vacationland", authenticPlate: true, defaultMonth: "OCT", defaultYear: "04", defaultYearBg: "#dc2626", defaultMainX: 0.072, noBorder: true },
  { code: "MD", name: "Maryland", slogan: "Maryland Proud", topText: "", bottomText: "", sampleMain: "6DM9699", bgTop: "#eef1f5", bgBottom: "#dc2626", accent: "#b91c1c", text: "#0b090e", topColor: "#b91c1c", bottomColor: "#0b090e", bar: "#b91c1c", landmark: "Waving Maryland Flag", authenticPlate: true, noBorder: true },
  { code: "MI", name: "Michigan", slogan: "THE MACKINAC BRIDGE", topText: "", bottomText: "", sampleMain: "ANM 923", bgTop: "#f8fafc", bgBottom: "#f59e0b", accent: "#0055a5", text: "#0a0c10", topColor: "#0a0c10", bottomColor: "#0a0c10", bar: "#0055a5", landmark: "Pure Michigan & Mackinac Bridge", authenticPlate: true, noBorder: true },
  { code: "MN", name: "Minnesota", slogan: "10,000 lakes", topText: "", bottomText: "", sampleMain: "8AFROG", bgTop: "#93d2f5", bgBottom: "#fcf3e6", accent: "#0d358e", text: "#0d358e", topColor: "#0d358e", bottomColor: "#0d358e", bar: "#0d358e", landmark: "Explore Minnesota · 10,000 Lakes", authenticPlate: true, noBorder: true },
  { code: "MS", name: "Mississippi", slogan: "THE MAGNOLIA STATES", topText: "", bottomText: "", sampleMain: "HJK 151", bgTop: "#facc15", bgBottom: "#1b8a5a", accent: "#084c3e", text: "#084c3e", topColor: "#084c3e", bottomColor: "#084c3e", bar: "#084c3e", landmark: "Magnolia Blossom & Emerald Fade", authenticPlate: true, noBorder: true },
  { code: "MO", name: "Missouri", slogan: "SHOW ME STATE", topText: "", bottomText: "", sampleMain: "FF2 C9E", bgTop: "#eef2f6", bgBottom: "#6cc5f0", accent: "#0d2d74", text: "#0d2d74", topColor: "#0d2d74", bottomColor: "#0d2d74", bar: "#0d2d74", landmark: "Show Me State & Bluebird", authenticPlate: true, noBorder: true },
  { code: "MT", name: "Montana", slogan: "Big Sky", topText: "", bottomText: "", sampleMain: "2P·2653S", bgTop: "#005eab", bgBottom: "#f5eedc", accent: "#f59e0b", text: "#0c1a48", topColor: "#f5eedc", bottomColor: "#005eab", bar: "#005eab", landmark: "Big Sky Sunset & Steer Skull", authenticPlate: true, noBorder: true },
  { code: "NE", name: "Nebraska", slogan: "CORNHUSKER STATE", topText: "", bottomText: "", sampleMain: "567 AND", bgTop: "#facc15", bgBottom: "#f2f1eb", accent: "#c8102e", text: "#102472", topColor: "#c8102e", bottomColor: "#102472", bar: "#102472", landmark: "Chimney Rock & Skyline Sunset", authenticPlate: true, noBorder: true },
  { code: "NV", name: "Nevada", slogan: "THE SILVER STATE", topText: "", bottomText: "", sampleMain: "284·NXY", bgTop: "#f97316", bgBottom: "#0c4a6e", accent: "#0a1d5e", text: "#0a1d5e", topColor: "#0a1d5e", bottomColor: "#ffffff", bar: "#0a1d5e", landmark: "Sierra Sunset · The Silver State", authenticPlate: true, noBorder: true },
  { code: "NJ", name: "New Jersey", slogan: "Garden State", topText: "", bottomText: "", sampleMain: "K47 EGC", bgTop: "#facc15", bgBottom: "#f6f2e4", accent: "#0b0d14", text: "#0b0d14", topColor: "#0b0d14", bottomColor: "#0b0d14", bar: "#0b0d14", landmark: "Garden State Gold Fade", authenticPlate: true, noBorder: true },
  { code: "NM", name: "New Mexico", slogan: "LAND OF ENCHANTMENT", topText: "", bottomText: "", sampleMain: "LLJ 608", bgTop: "#00a6c7", bgBottom: "#0095b6", accent: "#fef001", text: "#fef001", topColor: "#ffffff", bottomColor: "#fef001", bar: "#fef001", landmark: "Centennial Turquoise & Zia Sun", authenticPlate: true, noBorder: true },
  { code: "ND", name: "North Dakota", slogan: "PEACE GARDEN STATE", topText: "", bottomText: "", sampleMain: "DRK 434", bgTop: "#f3f1ea", bgBottom: "#facc15", accent: "#0d4a8c", text: "#0b0d12", topColor: "#0d4a8c", bottomColor: "#78350f", bar: "#0b0d12", landmark: "Discover the Spirit · Bison & Wheat", authenticPlate: true, noBorder: true },
  { code: "OH", name: "Ohio", slogan: "THE BUCKEYE STATE", topText: "", bottomText: "", sampleMain: "EST·1803", bgTop: "#f8fafc", bgBottom: "#f1f5f9", accent: "#004a99", text: "#004a99", topColor: "#004a99", bottomColor: "#004a99", bar: "#004a99", landmark: "Classic White & Blue Buckeye State", authenticPlate: true, noBorder: true },
  { code: "OK", name: "Oklahoma", slogan: "NATIVE AMERICA", topText: "", bottomText: "", sampleMain: "608GQO", bgTop: "#f8fafc", bgBottom: "#003087", accent: "#8e0d1e", text: "#8e0d1e", topColor: "#0b0d12", bottomColor: "#ffffff", bar: "#003087", landmark: "Sacred Rain Arrow · Native America", authenticPlate: true, defaultMainX: 0.115, noBorder: true },
  { code: "OR", name: "Oregon", slogan: "BEAVER STATE", topText: "", bottomText: "", sampleMain: "EST 1859", bgTop: "#b0d6f2", bgBottom: "#9ec9ea", accent: "#173e7a", text: "#173e7a", topColor: "#173e7a", bottomColor: "#173e7a", bar: "#173e7a", landmark: "Douglas Fir · Beaver State", authenticPlate: true, noBorder: true },
  { code: "PA", name: "Pennsylvania", slogan: "KEYSTONE STATE", topText: "", bottomText: "", sampleMain: "ABC 1234", bgTop: "#0284c7", bgBottom: "#facc15", accent: "#0a316e", text: "#0a316e", topColor: "#ffffff", bottomColor: "#0a316e", bar: "#0a316e", landmark: "Keystone Tricolor", authenticPlate: true, noBorder: true },
  { code: "RI", name: "Rhode Island", slogan: "Ocean State", topText: "", bottomText: "", sampleMain: "123 456", bgTop: "#cceeff", bgBottom: "#7cc8f5", accent: "#083b6e", text: "#083b6e", topColor: "#083b6e", bottomColor: "#083b6e", bar: "#083b6e", landmark: "Ocean Waves & Anchor", authenticPlate: true, noBorder: true },
  { code: "SC", name: "South Carolina", slogan: "While I Breath, I Hope", topText: "", bottomText: "", sampleMain: "ABC 123", bgTop: "#2563eb", bgBottom: "#f97316", accent: "#0a2463", text: "#0b0d12", topColor: "#0a2463", bottomColor: "#fef3c7", bar: "#0a2463", landmark: "Palmetto Sunrise & Crescent", authenticPlate: true, noBorder: true },
  { code: "SD", name: "South Dakota", slogan: "GREAT FACES. GREAT PLACES.", topText: "", bottomText: "", sampleMain: "1NU 656", bgTop: "#0066cc", bgBottom: "#d6d3ce", accent: "#dc2626", text: "#122e66", topColor: "#dc2626", bottomColor: "#dc2626", bar: "#0066cc", landmark: "Mount Rushmore · Great Faces", authenticPlate: true, noBorder: true },
  { code: "TN", name: "Tennessee", slogan: "THE VOLUNTEER STATE", topText: "", bottomText: "", sampleMain: "TEN 1796", bgTop: "#081c4b", bgBottom: "#051238", accent: "#ef4444", text: "#ffffff", topColor: "#ffffff", bottomColor: "#ffffff", bar: "#ffffff", landmark: "Midnight Navy & Tri-Star", authenticPlate: true, noBorder: true },
  { code: "UT", name: "Utah", slogan: "LIFE ELEVATED", topText: "", bottomText: "", sampleMain: "Z82 2AA", bgTop: "#38bdf8", bgBottom: "#ea580c", accent: "#ea580c", text: "#0a2a72", topColor: "#0b0d12", bottomColor: "#0b0d12", bar: "#ea580c", landmark: "Delicate Arch · Life Elevated", authenticPlate: true, noBorder: true },
  { code: "VT", name: "Vermont", slogan: "Green Mountain State", topText: "", bottomText: "", sampleMain: "4CB 3A", bgTop: "#064e31", bgBottom: "#053f27", accent: "#ffffff", text: "#ffffff", topColor: "#ffffff", bottomColor: "#ffffff", bar: "#ffffff", landmark: "Forest Green · Pine Tree", authenticPlate: true, noBorder: true },
  { code: "VA", name: "Virginia", slogan: "VIRGINIA IS FOR LOVERS", topText: "", bottomText: "", sampleMain: "ABC 123", bgTop: "#f4f5f7", bgBottom: "#eef0f3", accent: "#dc2626", text: "#0a2885", topColor: "#0a2885", bottomColor: "#0b0d12", bar: "#0a2885", landmark: "Virginia Is For Lovers", authenticPlate: true, noBorder: true },
  { code: "WA", name: "Washington", slogan: "EVERGREEN STATE", topText: "", bottomText: "", sampleMain: "954-ZDX", bgTop: "#f1f5f9", bgBottom: "#67b2e0", accent: "#b91c1c", text: "#0d2357", topColor: "#b91c1c", bottomColor: "#b91c1c", bar: "#0d2357", landmark: "Mount Rainier · Evergreen State", authenticPlate: true, noBorder: true },
  { code: "WV", name: "West Virginia", slogan: "Wild, Wonderful", topText: "", bottomText: "", sampleMain: "ABC 123", bgTop: "#041e42", bgBottom: "#f5f7f9", accent: "#041e42", text: "#041e42", topColor: "#ffffff", bottomColor: "#041e42", bar: "#041e42", landmark: "Wild, Wonderful · Navy Bar", authenticPlate: true, noBorder: true },
  { code: "WI", name: "Wisconsin", slogan: "America's Dairyland", topText: "", bottomText: "", sampleMain: "ABC 123", bgTop: "#f8fafc", bgBottom: "#f1f5f9", accent: "#b91c1c", text: "#0b0d12", topColor: "#b91c1c", bottomColor: "#b91c1c", bar: "#0038a8", landmark: "America's Dairyland · Red Barn", authenticPlate: true, noBorder: true },
  { code: "WY", name: "Wyoming", slogan: "Equality State", topText: "", bottomText: "", sampleMain: "ABC 123", defaultCounty: "15", bgTop: "#e6edf4", bgBottom: "#80c2b2", accent: "#051d63", text: "#051d63", topColor: "#051d63", bottomColor: "#051d63", bar: "#051d63", landmark: "Bucking Horse & Grand Tetons", authenticPlate: true, defaultMainX: 0.195, noBorder: true },
];

export const VINTAGE_US_PLATES = [
  { id: "ca-1963", name: "1960s California Black & Gold", top: "CALIFORNIA", bottom: "1963 CLASSIC", bg: "#141619", text: "#f59e0b", border: "#f59e0b" },
  { id: "nh-1972", name: "1970s New Hampshire Forest Green", top: "LIVE FREE OR DIE", bottom: "NEW HAMPSHIRE", bg: "#14532d", text: "#f8fafc", border: "#f8fafc" },
  { id: "ny-1974", name: "1970s Empire Gold & Navy", top: "NEW YORK", bottom: "EMPIRE STATE", bg: "#f59e0b", text: "#172554", border: "#172554" },
  { id: "tx-1968", name: "1968 Texas Cream & Midnight", top: "TEXAS", bottom: "HEMISFAIR 68", bg: "#fef3c7", text: "#0f172a", border: "#0f172a" },
  { id: "rt-66", name: "Historic Route 66 Barn Red", top: "ROUTE 66", bottom: "MOTHER ROAD", bg: "#7f1d1d", text: "#fef3c7", border: "#fef3c7" },
];

export const WORLDWIDE_PLATES = [
  { id: "eu-de", name: "Germany (EU Euro-Band D)", countryCode: "D", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "eu-fr", name: "France (EU Euro-Band F)", countryCode: "F", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "eu-it", name: "Italy (EU Euro-Band I)", countryCode: "I", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "uk-gb", name: "United Kingdom Rear Yellow (UK)", countryCode: "UK", region: "UK", bg: "#facc15", text: "#0f172a", bandColor: "#003399" },
  { id: "jp-tokyo", name: "Japan JDM Tokyo White/Green", countryCode: "品川 330", region: "JP", bg: "#f8fafc", text: "#14532d", bandColor: "#14532d" },
  { id: "ca-ont", name: "Canada Ontario Crown Blue", countryCode: "ONTARIO", region: "INTL", bg: "#ffffff", text: "#1d4ed8", bandColor: "#1d4ed8" },
  { id: "au-nsw", name: "Australia NSW Gold & Black", countryCode: "NSW · AUSTRALIA", region: "INTL", bg: "#fbbf24", text: "#0f172a", bandColor: "#0f172a" },
];

export const PLATE_OPTIONS = {
  categories: ["Custom / Blank", "Modern US (50 States)", "Vintage US Classic", "Worldwide International"],
  formats: ["Standard 12×6", "Wide 14×8", "Square 8×8", "Compact 10×5", "Euro Strip 20.5×4.5"],
  materials: ["Aluminum", "Acrylic", "Composite"],
  finishes: ["Matte", "Gloss", "Brushed metallic", "Protective"],
  holeStyles: ["Slotted", "Round"],
  borderStyles: ["None", "Single line", "Double line", "Decorative"],
  fonts: ["State Authentic", "Oswald", "Kaushan Script", "Playfair Display", "Block", "Sans", "Serif", "Monospace", "Anton", "Bebas Neue", "Black Ops One", "Bungee"],
  templates: [
    "Gaming & esports",
    "Vintage & retro",
    "Birthday & events",
    "Business branding",
    "Personalized name",
  ],
};

export const PLATE_BACKGROUNDS = [
  {
    id: "none",
    name: "Clean Classic",
    tag: "Default",
    color1: "#f8fafc",
    color2: "#e5e9f0",
    accent: "#143b77",
    textColor: "#172b4d",
    borderColor: "#143b77",
    angle: 180,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)",
  },
  {
    id: "cyber-grid",
    name: "Cyber Neon Grid",
    tag: "Gaming",
    color1: "#070b1e",
    color2: "#240b4c",
    accent: "#00e5ff",
    textColor: "#ffffff",
    borderColor: "#00e5ff",
    angle: 180,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #070b1e 0%, #240b4c 65%, #00e5ff 100%)",
  },
  {
    id: "sunset-wave",
    name: "Retro Sunset",
    tag: "Retro",
    color1: "#ff6b6b",
    color2: "#3b1d5e",
    accent: "#ffd166",
    textColor: "#fff8e7",
    borderColor: "#ffd166",
    angle: 180,
    opacity: 0.92,
    scale: 1,
    preview: "linear-gradient(135deg, #ffd166 0%, #ff6b6b 50%, #3b1d5e 100%)",
  },
  {
    id: "checkered",
    name: "Racing Checkered",
    tag: "Motorsport",
    color1: "#f8fafc",
    color2: "#e2e8f0",
    accent: "#dc2626",
    textColor: "#0f172a",
    borderColor: "#dc2626",
    angle: 180,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #0f172a 0%, #f8fafc 45%, #dc2626 100%)",
  },
  {
    id: "carbon",
    name: "Carbon Fiber",
    tag: "Sport",
    color1: "#111827",
    color2: "#1f2937",
    accent: "#38bdf8",
    textColor: "#f8fafc",
    borderColor: "#38bdf8",
    angle: 135,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #090d16 0%, #273244 70%, #38bdf8 100%)",
  },
  {
    id: "usa-flag",
    name: "Stars & Stripes",
    tag: "Patriotic",
    color1: "#1e3a8a",
    color2: "#f8fafc",
    accent: "#dc2626",
    textColor: "#0f172a",
    borderColor: "#1e3a8a",
    angle: 180,
    opacity: 0.38,
    scale: 1,
    preview: "linear-gradient(135deg, #1e3a8a 0%, #f8fafc 50%, #dc2626 100%)",
  },
  {
    id: "mountains",
    name: "Mountain Skyline",
    tag: "Scenic",
    color1: "#bae6fd",
    color2: "#fef3c7",
    accent: "#1e3a5f",
    textColor: "#0f172a",
    borderColor: "#1e3a5f",
    angle: 180,
    opacity: 0.85,
    scale: 1,
    preview: "linear-gradient(180deg, #7dd3fc 0%, #fef3c7 58%, #1e3a5f 100%)",
  },
  {
    id: "ocean-wave",
    name: "Coastal Wave",
    tag: "Beach",
    color1: "#e0f2fe",
    color2: "#0284c7",
    accent: "#0ea5e9",
    textColor: "#0c4a6e",
    borderColor: "#0284c7",
    angle: 180,
    opacity: 0.85,
    scale: 1,
    preview: "linear-gradient(180deg, #e0f2fe 0%, #38bdf8 55%, #0369a1 100%)",
  },
  {
    id: "galaxy",
    name: "Galaxy Nebula",
    tag: "Cosmic",
    color1: "#09061a",
    color2: "#31105f",
    accent: "#ec4899",
    textColor: "#ffffff",
    borderColor: "#a855f7",
    angle: 135,
    opacity: 0.92,
    scale: 1,
    preview: "linear-gradient(135deg, #09061a 0%, #4c1d95 55%, #ec4899 100%)",
  },
  {
    id: "flames",
    name: "Hot Rod Flames",
    tag: "Classic",
    color1: "#111114",
    color2: "#450a0a",
    accent: "#f97316",
    textColor: "#fef08a",
    borderColor: "#f97316",
    angle: 180,
    opacity: 0.92,
    scale: 1,
    preview: "linear-gradient(180deg, #111114 0%, #991b1b 55%, #facc15 100%)",
  },
  {
    id: "camo",
    name: "Tactical Camo",
    tag: "Outdoor",
    color1: "#3f4f3c",
    color2: "#263125",
    accent: "#8a795d",
    textColor: "#f8fafc",
    borderColor: "#a3b18a",
    angle: 135,
    opacity: 0.88,
    scale: 1,
    preview: "linear-gradient(135deg, #263125 0%, #4f6148 50%, #8a795d 100%)",
  },
  {
    id: "gold-marble",
    name: "Luxury Gold Marble",
    tag: "VIP",
    color1: "#11131a",
    color2: "#1e222d",
    accent: "#f5c542",
    textColor: "#fde68a",
    borderColor: "#f5c542",
    angle: 135,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #11131a 0%, #2a2f3d 65%, #f5c542 100%)",
  },
  {
    id: "tie-dye",
    name: "Tie-Dye Rainbow",
    tag: "Festival",
    color1: "#ff4d94",
    color2: "#00c2ff",
    accent: "#ffe047",
    textColor: "#ffffff",
    borderColor: "#ffffff",
    angle: 135,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #ff4d94 0%, #ffe047 35%, #22c55e 68%, #00c2ff 100%)",
  },
  {
    id: "neon-arcade",
    name: "Neon Arcade 80s",
    tag: "Arcade",
    color1: "#090418",
    color2: "#1a093b",
    accent: "#f43f5e",
    textColor: "#38f9ff",
    borderColor: "#f43f5e",
    angle: 180,
    opacity: 0.92,
    scale: 1,
    preview: "linear-gradient(135deg, #090418 0%, #f43f5e 52%, #38f9ff 100%)",
  },
  {
    id: "graffiti",
    name: "Graffiti Splatter",
    tag: "Street",
    color1: "#18181b",
    color2: "#27272a",
    accent: "#a3e635",
    textColor: "#ffffff",
    borderColor: "#a3e635",
    angle: 135,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #18181b 0%, #ec4899 48%, #a3e635 100%)",
  },
  {
    id: "tropical",
    name: "Tropical Palms",
    tag: "Island",
    color1: "#fb923c",
    color2: "#be185d",
    accent: "#1e1b4b",
    textColor: "#fffbeb",
    borderColor: "#fde047",
    angle: 180,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(180deg, #fde047 0%, #fb923c 45%, #be185d 100%)",
  },
  {
    id: "desert",
    name: "Desert Canyon",
    tag: "Southwest",
    color1: "#fed7aa",
    color2: "#ea580c",
    accent: "#7c2d12",
    textColor: "#431407",
    borderColor: "#9a3412",
    angle: 180,
    opacity: 0.88,
    scale: 1,
    preview: "linear-gradient(180deg, #fef3c7 0%, #fb923c 55%, #7c2d12 100%)",
  },
  {
    id: "lightning",
    name: "Electric Storm",
    tag: "Energy",
    color1: "#020617",
    color2: "#1e3a8a",
    accent: "#38bdf8",
    textColor: "#f0f9ff",
    borderColor: "#38bdf8",
    angle: 160,
    opacity: 0.95,
    scale: 1,
    preview: "linear-gradient(135deg, #020617 0%, #1d4ed8 60%, #7dd3fc 100%)",
  },
  {
    id: "holo-prism",
    name: "Holographic Prism",
    tag: "Iridescent",
    color1: "#c4b5fd",
    color2: "#67e8f9",
    accent: "#f9a8d4",
    textColor: "#0f172a",
    borderColor: "#818cf8",
    angle: 120,
    opacity: 0.88,
    scale: 1,
    preview: "linear-gradient(135deg, #f9a8d4 0%, #c4b5fd 35%, #67e8f9 70%, #fef08a 100%)",
  },
  {
    id: "floral",
    name: "Floral Botanical",
    tag: "Botanical",
    color1: "#fdf2f8",
    color2: "#fce7f3",
    accent: "#db2777",
    textColor: "#831843",
    borderColor: "#db2777",
    angle: 180,
    opacity: 0.85,
    scale: 1,
    preview: "linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 55%, #db2777 100%)",
  },
  {
    id: "comic-pop",
    name: "Comic Pop Burst",
    tag: "Comic",
    color1: "#facc15",
    color2: "#ef4444",
    accent: "#2563eb",
    textColor: "#ffffff",
    borderColor: "#0f172a",
    angle: 180,
    opacity: 0.9,
    scale: 1,
    preview: "linear-gradient(135deg, #facc15 0%, #ef4444 55%, #2563eb 100%)",
  },
  {
    id: "court-wood",
    name: "Hardwood Court",
    tag: "Basketball",
    color1: "#d99b52",
    color2: "#b46f2b",
    accent: "#ffffff",
    textColor: "#1c1917",
    borderColor: "#1c1917",
    angle: 180,
    opacity: 0.88,
    scale: 1,
    preview: "linear-gradient(180deg, #e7b26d 0%, #c68139 55%, #9a571c 100%)",
  },
  ...MODERN_EXTRA_BACKGROUNDS,
].map((item) => ({
  ...item,
  group:
    item.group ||
    (["Gaming", "Arcade", "Cosmic", "Energy", "Iridescent"].includes(item.tag)
      ? "Cyber & Neon"
      : ["VIP", "Sport", "Street", "Outdoor", "Default"].includes(item.tag)
      ? "Luxury & Street"
      : ["Scenic", "Beach", "Island", "Southwest", "Botanical", "Retro"].includes(item.tag)
      ? "Scenic & Vibe"
      : "Sport & Pop"),
}));

export const createDefaultPlate = () => ({
  category: "Custom / Blank",
  usStateCode: "NH",
  vintageId: "ca-1963",
  worldwideId: "eu-de",
  customBgEnabled: false,
  customBgColor: "#f8fafc",
  customTextColor: "#172b4d",
  bgPreset: "none",
  bgColor1: "#f8fafc",
  bgColor2: "#e5e9f0",
  bgAccentColor: "#143b77",
  bgOpacity: 0.9,
  bgAngle: 180,
  bgScale: 1,
  bgFlip: false,
  format: "Standard 12×6",
  width: 12,
  height: 6,
  radius: 24,
  material: "Aluminum",
  finish: "Gloss",
  main: "",
  top: "",
  bottom: "",
  topSize: 1,
  mainSize: 1,
  bottomSize: 1,
  topX: 0,
  topY: 0,
  mainX: 0,
  mainY: 0,
  bottomX: 0,
  bottomY: 0,
  topColor: "",
  mainColor: "",
  bottomColor: "",
  regCounty: "",
  regMonth: "",
  regYear: "",
  regCountyColor: "",
  regMonthColor: "",
  regYearColor: "",
  regYearBg: "",
  font: "Block",
  alignment: "center",
  spacing: 2,
  emboss: true,
  holes: true,
  holeStyle: "Slotted",
  border: "Single line",
  borderColor: "#143b77",
  borderThickness: 5,
  overlay: false,
  quantity: 1,
  pair: false,
  template: "",
  view: "Front",
});

const ALL_SAMPLE_MAINS = new Set([
  "",
  "NLG 2026",
  ...PLATE_BACKGROUNDS.map((p) => p.sampleMain).filter(Boolean),
  ...US_STATES_PLATES.map((s) => s.sampleMain).filter(Boolean),
]);
const ALL_SAMPLE_TOPS = new Set([
  "",
  "NEXT LEVEL",
  ...PLATE_BACKGROUNDS.map((p) => p.sampleTop).filter(Boolean),
  ...US_STATES_PLATES.map((s) => s.name.toUpperCase()),
]);
const ALL_SAMPLE_BOTTOMS = new Set([
  "",
  "CUSTOM SERIES",
  ...PLATE_BACKGROUNDS.map((p) => p.sampleBottom).filter(Boolean),
  ...US_STATES_PLATES.map((s) => s.slogan),
]);

export function applyPlateBackground(d, presetId) {
  const preset = PLATE_BACKGROUNDS.find((p) => p.id === presetId) || PLATE_BACKGROUNDS[0];
  const isAutoMain = !d.main || ALL_SAMPLE_MAINS.has(d.main.trim()) || /^[A-Z]{2} 2026$/.test(d.main.trim());
  const isAutoTop = !d.top || ALL_SAMPLE_TOPS.has(d.top.trim());
  const isAutoBottom = !d.bottom || ALL_SAMPLE_BOTTOMS.has(d.bottom.trim());

  if (preset.id === "none") {
    return {
      ...d,
      category: "Custom / Blank",
      bgPreset: "none",
      customBgEnabled: false,
      customBgColor: "#f8fafc",
      customTextColor: "#172b4d",
      topColor: "",
      mainColor: "",
      bottomColor: "",
      borderColor: "#143b77",
    };
  }
  return {
    ...d,
    category: "Custom / Blank",
    bgPreset: preset.id,
    bgColor1: preset.color1,
    bgColor2: preset.color2,
    bgAccentColor: preset.accent,
    bgAngle: preset.angle,
    bgOpacity: preset.opacity,
    bgScale: preset.scale,
    bgFlip: false,
    customBgEnabled: false,
    customTextColor: preset.textColor,
    topColor: "",
    mainColor: "",
    bottomColor: "",
    borderColor: preset.borderColor,
    top: isAutoTop ? (preset.sampleTop || d.top || "") : d.top,
    main: isAutoMain ? (preset.sampleMain || d.main || "NLG 2026") : d.main,
    bottom: isAutoBottom ? (preset.sampleBottom || d.bottom || "") : d.bottom,
  };
}

export function applyPlateTemplate(d, t) {
  const resetTextLayout = {
    topSize: 1,
    mainSize: 1,
    bottomSize: 1,
    topX: 0,
    topY: 0,
    mainX: 0,
    mainY: 0,
    bottomX: 0,
    bottomY: 0,
    topColor: "",
    mainColor: "",
    bottomColor: "",
  };
  const samples = {
    "Gaming & esports": { ...applyPlateBackground(d, "cyber-grid"), ...resetTextLayout, main: "PLAYER ONE", top: "GAME ON", bottom: "LVL 99" },
    "Vintage & retro": { ...applyPlateBackground(d, "sunset-wave"), ...resetTextLayout, main: "ROAD TRIP", top: "EST. 1984", bottom: "CLASSIC", finish: "Brushed metallic" },
    "Birthday & events": { ...applyPlateBackground(d, "galaxy"), ...resetTextLayout, main: "HAPPY BDAY", top: "CELEBRATE", bottom: "2026" },
    "Business branding": { ...applyPlateBackground(d, "carbon"), ...resetTextLayout, main: "YOUR BRAND", top: "COMPANY", bottom: "YOURCITY" },
    "Personalized name": { ...applyPlateBackground(d, "mountains"), ...resetTextLayout, main: "YOUR NAME", top: "PERSONALIZED", bottom: "CUSTOM" },
  };
  return { ...d, ...(samples[t] || {}), template: t };
}

export function applyUsStatePlate(d, stateCode) {
  const st = US_STATES_PLATES.find((s) => s.code === stateCode) || US_STATES_PLATES[0];
  const curMain = (d.main || "").trim();
  const shouldAutoMain = !curMain || /^[A-Z]{2} 2026$/.test(curMain) || ALL_SAMPLE_MAINS.has(curMain);
  return {
    ...d,
    category: "Modern US (50 States)",
    usStateCode: st.code,
    bgPreset: "none",
    customBgEnabled: false,
    bgColor1: st.bgTop,
    bgColor2: st.bgBottom,
    bgAccentColor: st.accent || st.bar,
    bgAngle: 180,
    bgOpacity: 0.95,
    bgScale: 1,
    bgFlip: false,
    top: st.topText !== undefined ? st.topText : st.name.toUpperCase(),
    main: shouldAutoMain ? (st.sampleMain || `${st.code} 2026`) : d.main,
    bottom: st.bottomText !== undefined ? st.bottomText : st.slogan,
    topColor: st.topColor || "",
    mainColor: "",
    bottomColor: st.bottomColor || "",
    regCounty: st.defaultCounty !== undefined ? st.defaultCounty : "",
    regMonth: st.defaultMonth !== undefined ? st.defaultMonth : "",
    regYear: st.defaultYear !== undefined ? st.defaultYear : "",
    regCountyColor: "",
    regMonthColor: "",
    regYearColor: "",
    regYearBg: "",
    topX: 0,
    topY: 0,
    mainX: st.defaultMainX || 0,
    mainY: st.defaultMainY || 0,
    bottomX: 0,
    bottomY: 0,
    topSize: 1,
    mainSize: st.defaultMainSize || 1,
    bottomSize: 1,
    font: st.authenticPlate ? "State Authentic" : (d.font === "State Authentic" ? "Block" : d.font),
    border: st.noBorder ? "None" : d.border,
    borderColor: st.bar,
    customTextColor: st.text,
  };
}

export function applyVintagePlate(d, vintageId) {
  const vp = VINTAGE_US_PLATES.find((v) => v.id === vintageId) || VINTAGE_US_PLATES[0];
  return {
    ...d,
    category: "Vintage US Classic",
    vintageId: vp.id,
    top: vp.top,
    bottom: vp.bottom,
    borderColor: vp.border,
    customTextColor: vp.text,
  };
}

export function applyWorldwidePlate(d, worldwideId) {
  const wp = WORLDWIDE_PLATES.find((w) => w.id === worldwideId) || WORLDWIDE_PLATES[0];
  return {
    ...d,
    category: "Worldwide International",
    worldwideId: wp.id,
    format: wp.region === "EU" || wp.region === "UK" ? "Euro Strip 20.5×4.5" : "Standard 12×6",
    top: wp.region === "JP" ? wp.countryCode : "",
    bottom: wp.region === "INTL" ? wp.countryCode : "",
    borderColor: wp.text,
    customTextColor: wp.text,
  };
}

export function getPlateRatio(d) {
  return (
    {
      "Standard 12×6": 2,
      "Wide 14×8": 1.75,
      "Square 8×8": 1,
      "Compact 10×5": 2,
      "Euro Strip 20.5×4.5": 20.5 / 4.5,
    }[d.format] || 2
  );
}

export const PLATE_FORMAT_DIMENSIONS = {
  "Standard 12×6": [12, 6],
  "Wide 14×8": [14, 8],
  "Square 8×8": [8, 8],
  "Compact 10×5": [10, 5],
  "Euro Strip 20.5×4.5": [20.5, 4.5],
};

export function setPlateFormat(design, format) {
  const [width, height] = PLATE_FORMAT_DIMENSIONS[format] || PLATE_FORMAT_DIMENSIONS["Standard 12×6"];
  return { ...design, format, width, height };
}

// Authentic stamped aluminum plate geometry (calibrated to US DMV 12"x6" proportions)
// Slots sit 7.0" apart horizontally (2.5"/12" from edges) and 4.75" apart vertically (0.625"/6" from edges)
const getPlateMetrics = (b, d) => {
  const padX = b.width * 0.022;
  const padY = b.height * 0.032;
  const px = padX;
  const py = padY;
  const pw = b.width - padX * 2;
  const ph = b.height - padY * 2;
  const defaultR = Math.min(pw, ph) * 0.065;
  const r = d.radius !== undefined ? Math.max(4, Math.min(Math.min(pw, ph) * 0.16, (d.radius / 24) * defaultR)) : defaultR;
  const isEuro = d.format === "Euro Strip 20.5×4.5";
  const slotW = Math.min(pw * 0.075, ph * 0.165);
  const slotH = slotW * 0.31;
  const slotOffsets = isEuro
    ? [
        [0.06, 0.5],
        [0.94, 0.5],
      ]
    : [
        [2.5 / 12, 0.625 / 6],
        [9.5 / 12, 0.625 / 6],
        [2.5 / 12, 5.375 / 6],
        [9.5 / 12, 5.375 / 6],
      ];
  const slots = slotOffsets.map(([fx, fy]) => ({
    cx: px + pw * fx,
    cy: py + ph * fy,
    w: slotW,
    h: slotH,
    r: slotH / 2,
  }));
  return { px, py, pw, ph, r, slots, isEuro };
};

export function plateHolePoints(b, d = {}) {
  const m = getPlateMetrics(b, d);
  return m.slots.map((slot) => [b.x + slot.cx, b.y + slot.cy]);
}

export function plateHoleOverlap(b, d) {
  if (!b || !d?.holes) return false;
  if (d.alignment !== "center" && ((d.top || "").trim().length > 0 || (d.bottom || "").trim().length > 0)) {
    return true;
  }
  return false;
}

export const getLicensePlatePlacementCenter = (canvas) => ({
  x: (canvas?.width || 640) / 2,
  y: (canvas?.height || 440) / 2,
});

let plateBuffer = null;
const getBuf = (existing, w, h) => {
  const c = existing || document.createElement("canvas");
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  return c;
};

function drawPlateSlots(octx, slots, d) {
  if (!d.holes) return;
  const holeR = Math.max(8, slots[0].h * 0.62);

  slots.forEach((slot) => {
    if (d.holeStyle === "Round") {
      // True transparent circular punch-through
      octx.save();
      octx.globalCompositeOperation = "destination-out";
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR, 0, Math.PI * 2);
      octx.fill();
      octx.restore();

      // Subtle stamped aluminum collar rim
      octx.save();
      octx.strokeStyle = "rgba(80, 92, 108, 0.78)";
      octx.lineWidth = Math.max(2, holeR * 0.16);
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR + 1, 0, Math.PI * 2);
      octx.stroke();
      octx.restore();
      return;
    }

    // Authentic US stamped slotted capsule (true transparent punch-through)
    octx.save();
    octx.globalCompositeOperation = "destination-out";
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2, slot.cy - slot.h / 2, slot.w, slot.h, slot.r);
    octx.fill();
    octx.restore();

    // Subtle stamped collar highlight + thin aluminum edge thickness
    octx.save();
    octx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    octx.lineWidth = Math.max(2.5, slot.h * 0.16);
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2 - 2.5, slot.cy - slot.h / 2 - 2.5, slot.w + 5, slot.h + 5, slot.r + 2.5);
    octx.stroke();

    octx.strokeStyle = "rgba(86, 98, 114, 0.85)";
    octx.lineWidth = Math.max(2, slot.h * 0.12);
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2 - 0.5, slot.cy - slot.h / 2 - 0.5, slot.w + 1, slot.h + 1, slot.r + 0.5);
    octx.stroke();
    octx.restore();
  });
}

function makeAngledGradient(ctx, fx, fy, fw, fh, angleDeg, c1, c2) {
  const rad = ((angleDeg ?? 180) - 90) * (Math.PI / 180);
  const cx = fx + fw / 2;
  const cy = fy + fh / 2;
  const dx = Math.cos(rad) * (fw * 0.55);
  const dy = Math.sin(rad) * (fh * 0.55);
  const grad = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  return grad;
}

function drawPreDesignedBackground(ctx, fx, fy, fw, fh, d) {
  const preset = PLATE_BACKGROUNDS.find((p) => p.id === d.bgPreset);
  if (!preset || preset.id === "none") return;

  const c1 = d.bgColor1 || preset.color1;
  const c2 = d.bgColor2 || preset.color2;
  const accent = d.bgAccentColor || preset.accent;
  const alpha = Math.max(0.1, Math.min(1, d.bgOpacity ?? preset.opacity ?? 0.9));
  const scale = Math.max(0.5, Math.min(2, d.bgScale ?? 1));
  const angle = d.bgAngle ?? preset.angle ?? 180;

  ctx.save();
  // Base editable gradient
  ctx.fillStyle = makeAngledGradient(ctx, fx, fy, fw, fh, angle, c1, c2);
  ctx.fillRect(fx, fy, fw, fh);

  if (d.bgFlip) {
    ctx.translate(fx + fw / 2, fy + fh / 2);
    ctx.scale(-1, 1);
    ctx.translate(-(fx + fw / 2), -(fy + fh / 2));
  }

  ctx.globalAlpha = alpha;

  if (preset.id === "cyber-grid") {
    const horizonY = fy + fh * 0.56;
    // Neon horizon glow
    const glow = ctx.createRadialGradient(fx + fw * 0.5, horizonY, fh * 0.04, fx + fw * 0.5, horizonY, fw * 0.55);
    glow.addColorStop(0, accent);
    glow.addColorStop(1, "transparent");
    ctx.save();
    ctx.globalAlpha = alpha * 0.35;
    ctx.fillStyle = glow;
    ctx.fillRect(fx, fy, fw, fh);
    ctx.restore();

    // Perspective synthwave grid below horizon
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(1.2, fh * 0.005);
    const rows = Math.max(4, Math.round(7 * scale));
    for (let i = 0; i <= rows; i += 1) {
      const t = (i / rows) ** 1.65;
      const y = horizonY + t * (fy + fh - horizonY);
      ctx.beginPath();
      ctx.moveTo(fx, y);
      ctx.lineTo(fx + fw, y);
      ctx.stroke();
    }
    const cols = Math.max(6, Math.round(12 * scale));
    for (let j = -cols; j <= cols; j += 1) {
      const topX = fx + fw * 0.5 + (j / cols) * fw * 0.45;
      const botX = fx + fw * 0.5 + (j / cols) * fw * 1.45;
      ctx.beginPath();
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(botX, fy + fh);
      ctx.stroke();
    }
    // Crisp top neon accent streaks
    ctx.save();
    ctx.globalAlpha = alpha * 0.45;
    ctx.lineWidth = Math.max(2, fh * 0.008);
    ctx.beginPath();
    ctx.moveTo(fx + fw * 0.06, fy + fh * 0.14);
    ctx.lineTo(fx + fw * 0.32, fy + fh * 0.14);
    ctx.moveTo(fx + fw * 0.68, fy + fh * 0.14);
    ctx.lineTo(fx + fw * 0.94, fy + fh * 0.14);
    ctx.stroke();
    ctx.restore();
  } else if (preset.id === "sunset-wave") {
    // Striped retro sun centered behind plate text
    const sunR = fh * 0.31 * scale;
    const sunX = fx + fw * 0.5;
    const sunY = fy + fh * 0.46;
    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.clip();
    const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
    sunGrad.addColorStop(0, accent);
    sunGrad.addColorStop(1, c1);
    ctx.fillStyle = sunGrad;
    ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);
    // Horizontal retro sun cutouts
    ctx.fillStyle = c2;
    for (let k = 0; k < 5; k += 1) {
      const sy = sunY + sunR * (0.08 + k * 0.18);
      const sh = sunR * (0.04 + k * 0.018);
      ctx.fillRect(sunX - sunR, sy, sunR * 2, sh);
    }
    ctx.restore();

    // Horizon silhouettes
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh * 0.72);
    ctx.quadraticCurveTo(fx + fw * 0.25, fy + fh * 0.62, fx + fw * 0.5, fy + fh * 0.72);
    ctx.quadraticCurveTo(fx + fw * 0.75, fy + fh * 0.82, fx + fw, fy + fh * 0.68);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.closePath();
    ctx.fill();
  } else if (preset.id === "checkered") {
    // Bold racing checkered columns on left & right + diagonal speed stripe
    const cell = Math.max(12, Math.round((fh * 0.095) / scale));
    const stripCols = 3;
    const stripW = cell * stripCols;
    const rows = Math.ceil(fh / cell);
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < stripCols; c += 1) {
        ctx.fillStyle = (r + c) % 2 === 0 ? "#0f172a" : "#ffffff";
        ctx.fillRect(fx + c * cell, fy + r * cell, cell, cell);
        ctx.fillRect(fx + fw - stripW + c * cell, fy + r * cell, cell, cell);
      }
    }
    // Dual racing stripes inside the checkerboard borders
    ctx.fillStyle = accent;
    ctx.fillRect(fx + stripW, fy, Math.max(5, fw * 0.012), fh);
    ctx.fillRect(fx + fw - stripW - Math.max(5, fw * 0.012), fy, Math.max(5, fw * 0.012), fh);
    // Subtle center horizontal speed bands
    ctx.globalAlpha = alpha * 0.18;
    ctx.fillRect(fx + stripW, fy + fh * 0.18, fw - stripW * 2, fh * 0.04);
    ctx.fillRect(fx + stripW, fy + fh * 0.78, fw - stripW * 2, fh * 0.04);
  } else if (preset.id === "carbon") {
    // Woven carbon-fiber weave pattern + twin accent racing bars
    const step = Math.max(10, Math.round((fh * 0.06) / scale));
    for (let y = fy; y < fy + fh; y += step) {
      for (let x = fx; x < fx + fw; x += step) {
        const even = ((Math.floor((x - fx) / step) + Math.floor((y - fy) / step)) % 2) === 0;
        ctx.fillStyle = even ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.28)";
        ctx.fillRect(x, y, step * 0.86, step * 0.45);
        ctx.fillStyle = even ? "rgba(0,0,0,0.24)" : "rgba(255,255,255,0.05)";
        ctx.fillRect(x + step * 0.12, y + step * 0.5, step * 0.82, step * 0.44);
      }
    }
    // Sport accent stripes
    ctx.fillStyle = accent;
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillRect(fx, fy + fh * 0.08, fw, Math.max(4, fh * 0.022));
    ctx.fillRect(fx, fy + fh * 0.90, fw, Math.max(4, fh * 0.022));
  } else if (preset.id === "usa-flag") {
    // 13 subtle patriotic stripes + star canton on upper-left
    const stripeH = fh / 13;
    for (let i = 0; i < 13; i += 1) {
      if (i % 2 === 0) {
        ctx.fillStyle = accent;
        ctx.fillRect(fx, fy + i * stripeH, fw, stripeH);
      }
    }
    const cantonW = fw * 0.38;
    const cantonH = stripeH * 7;
    ctx.fillStyle = c1;
    ctx.fillRect(fx, fy, cantonW, cantonH);
    ctx.fillStyle = "#ffffff";
    const cols = Math.max(4, Math.round(6 * scale));
    const rows = Math.max(3, Math.round(4 * scale));
    const starR = Math.max(2.5, (cantonH / (rows * 3.8)));
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const sx = fx + (c + 0.5) * (cantonW / cols);
        const sy = fy + (r + 0.5) * (cantonH / rows);
        ctx.beginPath();
        ctx.arc(sx, sy, starR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (preset.id === "mountains") {
    // Distant translucent mountain range
    ctx.fillStyle = accent;
    ctx.globalAlpha = alpha * 0.35;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh * 0.76);
    ctx.lineTo(fx + fw * 0.16, fy + fh * (0.52 / scale + 0.1));
    ctx.lineTo(fx + fw * 0.34, fy + fh * 0.7);
    ctx.lineTo(fx + fw * 0.56, fy + fh * (0.44 / scale + 0.1));
    ctx.lineTo(fx + fw * 0.78, fy + fh * 0.68);
    ctx.lineTo(fx + fw * 0.92, fy + fh * (0.5 / scale + 0.1));
    ctx.lineTo(fx + fw, fy + fh * 0.66);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.closePath();
    ctx.fill();

    // Foreground sharper ridge along bottom edge
    ctx.globalAlpha = alpha * 0.78;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh * 0.84);
    ctx.lineTo(fx + fw * 0.22, fy + fh * 0.66);
    ctx.lineTo(fx + fw * 0.42, fy + fh * 0.82);
    ctx.lineTo(fx + fw * 0.68, fy + fh * 0.64);
    ctx.lineTo(fx + fw * 0.86, fy + fh * 0.8);
    ctx.lineTo(fx + fw, fy + fh * 0.72);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.closePath();
    ctx.fill();
  } else if (preset.id === "ocean-wave") {
    // Three smooth layered coastal waves
    const waves = [
      { y: 0.60, amp: 0.08 * scale, a: 0.35, color: accent },
      { y: 0.72, amp: 0.07 * scale, a: 0.58, color: accent },
      { y: 0.84, amp: 0.06 * scale, a: 0.85, color: c2 },
    ];
    waves.forEach((w, idx) => {
      ctx.save();
      ctx.globalAlpha = alpha * w.a;
      ctx.fillStyle = w.color;
      ctx.beginPath();
      ctx.moveTo(fx, fy + fh);
      ctx.lineTo(fx, fy + fh * w.y);
      const steps = 40;
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const wx = fx + t * fw;
        const wy = fy + fh * w.y + Math.sin(t * Math.PI * (2.6 + idx * 0.8) * scale + idx) * (fh * w.amp);
        ctx.lineTo(wx, wy);
      }
      ctx.lineTo(fx + fw, fy + fh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  } else if (preset.id === "galaxy") {
    // Glowing nebula clouds
    [
      [0.24, 0.32, 0.32, accent, 0.42],
      [0.76, 0.68, 0.36, accent, 0.34],
      [0.54, 0.48, 0.28, c2, 0.45],
    ].forEach(([rx, ry, rr, col, op]) => {
      const g = ctx.createRadialGradient(fx + fw * rx, fy + fh * ry, 2, fx + fw * rx, fy + fh * ry, fw * rr * scale);
      g.addColorStop(0, col);
      g.addColorStop(1, "transparent");
      ctx.save();
      ctx.globalAlpha = alpha * op;
      ctx.fillStyle = g;
      ctx.fillRect(fx, fy, fw, fh);
      ctx.restore();
    });
    // Deterministic cosmic starfield
    const count = Math.round(58 * scale);
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < count; i += 1) {
      const sx = fx + (((i * 73 + 19) % 97) / 97) * fw;
      const sy = fy + (((i * 41 + 11) % 89) / 89) * fh;
      const sr = ((i % 4) === 0 ? 2.4 : 1.3) * (fh / 320);
      ctx.globalAlpha = alpha * (0.4 + ((i * 29) % 60) / 100);
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0.8, sr), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (preset.id === "flames") {
    // Stylized hot-rod flames sweeping across the bottom & sides
    const drawFlameLayer = (baseY, heightScale, color, layerAlpha, offset) => {
      ctx.save();
      ctx.globalAlpha = alpha * layerAlpha;
      ctx.fillStyle = color;
      const tongues = Math.max(5, Math.round(8 * scale));
      const segW = fw / tongues;
      ctx.beginPath();
      ctx.moveTo(fx, fy + fh);
      ctx.lineTo(fx, fy + fh * baseY);
      for (let i = 0; i < tongues; i += 1) {
        const x0 = fx + i * segW;
        const peakH = fh * heightScale * (0.72 + ((i * 37 + offset) % 35) / 100);
        ctx.quadraticCurveTo(x0 + segW * 0.25, fy + fh * baseY - peakH, x0 + segW * 0.5, fy + fh * baseY - peakH * 0.92);
        ctx.quadraticCurveTo(x0 + segW * 0.72, fy + fh * baseY - peakH * 0.2, x0 + segW, fy + fh * baseY);
      }
      ctx.lineTo(fx + fw, fy + fh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawFlameLayer(0.88, 0.42, accent, 0.85, 3);
    drawFlameLayer(0.92, 0.25, "#fef08a", 0.65, 11);
  } else if (preset.id === "camo") {
    // Geometric multi-tone camo patches
    const patches = [
      [0.08, 0.14, 0.22, 0.28, accent],
      [0.34, 0.08, 0.25, 0.24, c2],
      [0.68, 0.16, 0.24, 0.30, accent],
      [0.18, 0.58, 0.28, 0.28, c2],
      [0.52, 0.52, 0.26, 0.32, accent],
      [0.82, 0.64, 0.20, 0.28, c2],
      [0.02, 0.72, 0.18, 0.24, accent],
      [0.44, 0.28, 0.20, 0.22, c1],
    ];
    patches.forEach(([rx, ry, rw, rh, col], idx) => {
      ctx.save();
      ctx.fillStyle = col;
      ctx.globalAlpha = alpha * (idx % 2 === 0 ? 0.65 : 0.78);
      const px = fx + rx * fw;
      const py = fy + ry * fh;
      const pw = rw * fw * scale;
      const ph = rh * fh * scale;
      ctx.beginPath();
      ctx.moveTo(px, py + ph * 0.35);
      ctx.lineTo(px + pw * 0.35, py);
      ctx.lineTo(px + pw, py + ph * 0.22);
      ctx.lineTo(px + pw * 0.82, py + ph);
      ctx.lineTo(px + pw * 0.18, py + ph * 0.88);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  } else if (preset.id === "gold-marble") {
    // Soft marble clouds
    [
      [0.2, 0.3, 0.35],
      [0.75, 0.65, 0.4],
    ].forEach(([rx, ry, rr]) => {
      const g = ctx.createRadialGradient(fx + fw * rx, fy + fh * ry, 2, fx + fw * rx, fy + fh * ry, fw * rr);
      g.addColorStop(0, "rgba(255,255,255,0.10)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(fx, fy, fw, fh);
    });
    // Diagonal metallic gold foil veins
    const veins = Math.max(3, Math.round(5 * scale));
    for (let i = 0; i < veins; i += 1) {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = alpha * (i % 2 === 0 ? 0.65 : 0.32);
      ctx.lineWidth = (i % 2 === 0 ? 3.2 : 1.6) * (fh / 320);
      const startX = fx + (i / veins) * fw * 0.85 - fw * 0.08;
      ctx.beginPath();
      ctx.moveTo(startX, fy);
      ctx.bezierCurveTo(
        startX + fw * 0.14,
        fy + fh * 0.34,
        startX + fw * 0.08,
        fy + fh * 0.66,
        startX + fw * 0.26,
        fy + fh
      );
      ctx.stroke();
      ctx.restore();
    }
  } else if (preset.id === "tie-dye") {
    const cx = fx + fw * 0.5;
    const cy = fy + fh * 0.5;
    const bands = [c1, accent, "#22c55e", c2, "#a855f7", c1, accent];
    const maxR = Math.hypot(fw, fh) * 0.62;
    const rings = Math.max(8, Math.round(14 * scale));
    for (let i = rings; i >= 1; i -= 1) {
      ctx.save();
      ctx.fillStyle = bands[i % bands.length];
      ctx.globalAlpha = alpha * 0.34;
      ctx.beginPath();
      const baseR = (i / rings) * maxR;
      for (let a = 0; a <= 48; a += 1) {
        const theta = (a / 48) * Math.PI * 2;
        const wobble = 1 + Math.sin(theta * 5 + i * 0.8) * 0.1;
        const px = cx + Math.cos(theta) * baseR * wobble;
        const py = cy + Math.sin(theta) * baseR * wobble * 0.72;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (preset.id === "neon-arcade") {
    // 80s glowing neon chevrons + floating wireframe triangles
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2, fh * 0.01);
    const cols = Math.max(4, Math.round(6 * scale));
    const segW = fw / cols;
    for (let i = -1; i <= cols; i += 1) {
      ctx.save();
      ctx.globalAlpha = alpha * 0.55;
      ctx.beginPath();
      ctx.moveTo(fx + i * segW, fy + fh * 0.84);
      ctx.lineTo(fx + (i + 0.5) * segW, fy + fh * 0.64);
      ctx.lineTo(fx + (i + 1) * segW, fy + fh * 0.84);
      ctx.stroke();
      ctx.restore();
    }
    // Floating geometric triangles
    [
      [0.14, 0.28, 0.14, "#38f9ff"],
      [0.86, 0.30, 0.15, accent],
      [0.50, 0.24, 0.11, "#facc15"],
    ].forEach(([rx, ry, rs, col]) => {
      const tx = fx + fw * rx;
      const ty = fy + fh * ry;
      const tr = fh * rs * scale;
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2, fh * 0.01);
      ctx.globalAlpha = alpha * 0.72;
      ctx.beginPath();
      ctx.moveTo(tx, ty - tr);
      ctx.lineTo(tx + tr * 0.9, ty + tr * 0.7);
      ctx.lineTo(tx - tr * 0.9, ty + tr * 0.7);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    });
  } else if (preset.id === "graffiti") {
    // Street-art paint drips from top + vibrant spray splatters
    const dripCols = [accent, "#ec4899", "#38bdf8", "#facc15"];
    const drips = Math.max(8, Math.round(14 * scale));
    for (let i = 0; i < drips; i += 1) {
      const dx = fx + ((i + 0.4) / drips) * fw;
      const dh = fh * (0.14 + ((i * 29) % 24) / 100) * scale;
      const dw = Math.max(8, (fw / drips) * 0.36);
      ctx.save();
      ctx.fillStyle = dripCols[i % dripCols.length];
      ctx.globalAlpha = alpha * 0.52;
      ctx.beginPath();
      ctx.roundRect(dx - dw / 2, fy - 4, dw, dh, dw / 2);
      ctx.fill();
      ctx.restore();
    }
    for (let j = 0; j < 26; j += 1) {
      const sx = fx + (((j * 67 + 13) % 97) / 97) * fw;
      const sy = fy + (((j * 43 + 19) % 89) / 89) * fh;
      const sr = (4 + (j % 5) * 3.5) * (fh / 320) * scale;
      ctx.save();
      ctx.fillStyle = dripCols[j % dripCols.length];
      ctx.globalAlpha = alpha * 0.42;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (preset.id === "tropical") {
    // Glowing tropical sun + silhouetted palm fronds framing left & right edges
    const sunR = fh * 0.28 * scale;
    const g = ctx.createRadialGradient(fx + fw * 0.5, fy + fh * 0.45, 2, fx + fw * 0.5, fy + fh * 0.45, sunR * 1.4);
    g.addColorStop(0, "#fef08a");
    g.addColorStop(0.65, "rgba(254, 240, 138, 0.35)");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(fx, fy, fw, fh);

    const drawPalm = (trunkBaseX, leanDir) => {
      ctx.save();
      ctx.fillStyle = accent;
      ctx.strokeStyle = accent;
      ctx.globalAlpha = alpha * 0.82;
      const topX = trunkBaseX + leanDir * fw * 0.08;
      const topY = fy + fh * 0.26;
      ctx.lineWidth = Math.max(6, fw * 0.016);
      ctx.beginPath();
      ctx.moveTo(trunkBaseX, fy + fh);
      ctx.quadraticCurveTo(trunkBaseX + leanDir * fw * 0.02, fy + fh * 0.62, topX, topY);
      ctx.stroke();
      // Palm fronds radiating from crown
      const frondAngles = [-2.5, -1.9, -1.2, -0.5, 0.2, 0.8];
      frondAngles.forEach((ang) => {
        const len = fh * 0.34 * scale;
        const ex = topX + Math.cos(ang) * len;
        const ey = topY + Math.sin(ang) * len * 0.72 + fh * 0.08;
        ctx.lineWidth = Math.max(4, fh * 0.022);
        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo((topX + ex) / 2, topY - fh * 0.06, ex, ey);
        ctx.stroke();
      });
      ctx.restore();
    };
    drawPalm(fx + fw * 0.04, 1);
    drawPalm(fx + fw * 0.96, -1);
  } else if (preset.id === "desert") {
    // Desert sun + stepped canyon mesa silhouette
    ctx.save();
    ctx.fillStyle = "#fff7ed";
    ctx.globalAlpha = alpha * 0.75;
    ctx.beginPath();
    ctx.arc(fx + fw * 0.5, fy + fh * 0.34, fh * 0.18 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = accent;
    ctx.globalAlpha = alpha * 0.45;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh * 0.68);
    ctx.lineTo(fx + fw * 0.12, fy + fh * 0.56);
    ctx.lineTo(fx + fw * 0.26, fy + fh * 0.56);
    ctx.lineTo(fx + fw * 0.32, fy + fh * 0.72);
    ctx.lineTo(fx + fw * 0.66, fy + fh * 0.72);
    ctx.lineTo(fx + fw * 0.72, fy + fh * 0.54);
    ctx.lineTo(fx + fw * 0.88, fy + fh * 0.54);
    ctx.lineTo(fx + fw, fy + fh * 0.68);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = alpha * 0.82;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh * 0.82);
    ctx.quadraticCurveTo(fx + fw * 0.32, fy + fh * 0.74, fx + fw * 0.55, fy + fh * 0.84);
    ctx.quadraticCurveTo(fx + fw * 0.78, fy + fh * 0.92, fx + fw, fy + fh * 0.78);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.closePath();
    ctx.fill();
  } else if (preset.id === "lightning") {
    // Glowing electric storm bolts
    const bolts = [
      [[0.14, 0], [0.19, 0.32], [0.12, 0.48], [0.22, 0.78], [0.16, 1]],
      [[0.84, 0], [0.78, 0.28], [0.87, 0.46], [0.76, 0.76], [0.83, 1]],
      [[0.52, 0], [0.46, 0.22], [0.55, 0.36], [0.48, 0.58]],
    ];
    bolts.forEach((pts, idx) => {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14 * scale;
      ctx.lineWidth = (idx === 2 ? 2.5 : 4) * (fh / 320) * scale;
      ctx.globalAlpha = alpha * (idx === 2 ? 0.5 : 0.85);
      ctx.beginPath();
      pts.forEach(([rx, ry], i) => {
        const bx = fx + rx * fw;
        const by = fy + ry * fh;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      });
      ctx.stroke();
      // White hot core
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1, (fh / 320) * 1.4);
      ctx.stroke();
      ctx.restore();
    });
  } else if (preset.id === "holo-prism") {
    // Iridescent diagonal prism facets
    const facets = [
      [0.0, 0.0, 0.32, 0.55, accent, 0.36],
      [0.24, 0.0, 0.58, 0.45, "#ffffff", 0.28],
      [0.54, 0.0, 0.92, 0.62, c1, 0.34],
      [0.08, 0.45, 0.48, 1.0, c2, 0.36],
      [0.44, 0.40, 0.85, 1.0, "#fef08a", 0.32],
      [0.74, 0.28, 1.0, 1.0, accent, 0.34],
    ];
    facets.forEach(([x1, y1, x2, y2, col, op]) => {
      ctx.save();
      ctx.fillStyle = col;
      ctx.globalAlpha = alpha * op;
      ctx.beginPath();
      ctx.moveTo(fx + x1 * fw, fy + y1 * fh);
      ctx.lineTo(fx + x2 * fw, fy + y1 * fh);
      ctx.lineTo(fx + ((x1 + x2) * 0.5 + 0.08 * scale) * fw, fy + y2 * fh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  } else if (preset.id === "floral") {
    // Botanical corner blossoms & leaves framing the plate
    const corners = [
      [0.08, 0.18],
      [0.92, 0.18],
      [0.08, 0.82],
      [0.92, 0.82],
    ];
    corners.forEach(([rx, ry]) => {
      const cx = fx + fw * rx;
      const cy = fy + fh * ry;
      const pr = fh * 0.11 * scale;
      ctx.save();
      ctx.globalAlpha = alpha * 0.55;
      // 6 petals
      ctx.fillStyle = accent;
      for (let p = 0; p < 6; p += 1) {
        const ang = (p * Math.PI) / 3;
        ctx.beginPath();
        ctx.ellipse(
          cx + Math.cos(ang) * pr * 0.72,
          cy + Math.sin(ang) * pr * 0.72,
          pr * 0.55,
          pr * 0.3,
          ang,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(cx, cy, pr * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  } else if (preset.id === "comic-pop") {
    // Radial superhero comic speedburst rays
    const cx = fx + fw * 0.5;
    const cy = fy + fh * 0.5;
    const rays = Math.max(10, Math.round(16 * scale));
    const maxR = Math.hypot(fw, fh);
    for (let i = 0; i < rays; i += 1) {
      if (i % 2 !== 0) continue;
      const a1 = (i / rays) * Math.PI * 2;
      const a2 = ((i + 0.75) / rays) * Math.PI * 2;
      ctx.save();
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.28;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a1) * maxR, cy + Math.sin(a1) * maxR);
      ctx.lineTo(cx + Math.cos(a2) * maxR, cy + Math.sin(a2) * maxR);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    // Halftone dot border strip
    const step = Math.max(14, Math.round((fh * 0.08) / scale));
    ctx.fillStyle = "#0f172a";
    ctx.globalAlpha = alpha * 0.22;
    for (let x = fx + step * 0.5; x < fx + fw; x += step) {
      ctx.beginPath();
      ctx.arc(x, fy + fh * 0.07, step * 0.2, 0, Math.PI * 2);
      ctx.arc(x, fy + fh * 0.93, step * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (preset.id === "court-wood") {
    // Basketball arena hardwood plank lines + painted court markings
    const planks = Math.max(6, Math.round(10 * scale));
    const plankH = fh / planks;
    for (let i = 0; i < planks; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
      ctx.fillRect(fx, fy + i * plankH, fw, plankH);
      ctx.strokeStyle = "rgba(67, 20, 7, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fx, fy + i * plankH);
      ctx.lineTo(fx + fw, fy + i * plankH);
      ctx.stroke();
    }
    // Crisp painted court center circle & 3-point arcs
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(3, fh * 0.014);
    ctx.globalAlpha = alpha * 0.65;
    ctx.beginPath();
    ctx.arc(fx + fw * 0.5, fy + fh * 0.5, fh * 0.34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx + fw * 0.5, fy);
    ctx.lineTo(fx + fw * 0.5, fy + fh);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx, fy + fh * 0.5, fh * 0.42, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx + fw, fy + fh * 0.5, fh * 0.42, Math.PI / 2, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
  } else {
    drawModernExtraBackground(ctx, fx, fy, fw, fh, id, { c1, c2, accent, alpha, scale });
  }

  // Subtle modern studio-printed metallic sheen
  const sheen = ctx.createLinearGradient(fx, fy, fx + fw * 0.45, fy + fh);
  sheen.addColorStop(0, "rgba(255,255,255,0.14)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0.02)");
  sheen.addColorStop(1, "rgba(0,0,0,0.08)");
  ctx.fillStyle = sheen;
  ctx.globalAlpha = 1;
  ctx.fillRect(fx, fy, fw, fh);

  ctx.restore();
}

export function getLicensePlateTextBoxes(b, d) {
  if (!b || !d) return [];
  const metrics = getPlateMetrics(b, d);
  const px = (b.x || 0) + metrics.px;
  const py = (b.y || 0) + metrics.py;
  const { pw, ph, isEuro } = metrics;
  const inset = Math.max(2, Math.min(pw, ph) * 0.008);
  const fx = px + inset;
  const fy = py + inset;
  const fw = pw - inset * 2;
  const fh = ph - inset * 2;
  const sideCorridorMaxW = d.holes && !isEuro ? fw * 0.42 : fw * 0.82;
  const mainMaxW = d.category === "Modern US (50 States)" && d.usStateCode === "WY" ? fw * 0.49 : fw * 0.88;
  const align = d.alignment || "center";
  const centerX = fx + fw / 2;
  const topBottomX =
    align === "left"
      ? d.holes && !isEuro ? fx + fw * 0.30 : fx + fw * 0.08
      : align === "right"
      ? d.holes && !isEuro ? fx + fw * 0.70 : fx + fw * 0.92
      : centerX;
  const mainBaseX =
    align === "left" ? fx + fw * 0.07 : align === "right" ? fx + fw * 0.93 : centerX;

  const defs = [
    {
      key: "top",
      str: (d.top || "").trim(),
      cx: topBottomX + (d.topX || 0) * fw,
      cy: fy + fh * 0.125 + (d.topY || 0) * fh,
      w: Math.min(sideCorridorMaxW, Math.max(fw * 0.24, (d.top || "").trim().length * fh * 0.068 * (d.topSize ?? 1))),
      h: Math.max(18, fh * 0.14 * (d.topSize ?? 1)),
    },
    {
      key: "main",
      str: (d.main || "").trim(),
      cx: mainBaseX + (d.mainX || 0) * fw,
      cy: fy + fh * 0.515 + (d.mainY || 0) * fh,
      w: Math.min(mainMaxW, Math.max(fw * 0.38, (d.main || "").trim().length * fh * 0.22 * (d.mainSize ?? 1))),
      h: Math.max(28, fh * 0.36 * (d.mainSize ?? 1)),
    },
    {
      key: "bottom",
      str: (d.bottom || "").trim(),
      cx: topBottomX + (d.bottomX || 0) * fw,
      cy: fy + fh * 0.885 + (d.bottomY || 0) * fh,
      w: Math.min(sideCorridorMaxW, Math.max(fw * 0.24, (d.bottom || "").trim().length * fh * 0.062 * (d.bottomSize ?? 1))),
      h: Math.max(18, fh * 0.13 * (d.bottomSize ?? 1)),
    },
  ];

  const isUsState = d.category === "Modern US (50 States)";
  const textBoxes = defs
    .filter((item) => item.str.length > 0 && (!isUsState || item.key === "main"))
    .map((item) => ({
      ...item,
      x: align === "left" ? item.cx : align === "right" ? item.cx - item.w : item.cx - item.w / 2,
      y: item.cy - item.h / 2,
    }));

  if (d.category === "Modern US (50 States)" && ["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "WY"].includes(d.usStateCode)) {
    const decals = getAuthenticStateDecalBoxes(fx, fy, fw, fh, d.usStateCode);
    if (decals) {
      if (decals.regCounty) {
        textBoxes.unshift({
          key: "regCounty",
          str: d.regCounty ?? "",
          cx: decals.regCounty.x + decals.regCounty.w / 2,
          cy: decals.regCounty.y + decals.regCounty.h / 2,
          ...decals.regCounty,
          isDecal: true,
        });
      }
      if (decals.regMonth) {
        textBoxes.unshift({
          key: "regMonth",
          str: d.regMonth ?? "",
          cx: decals.regMonth.x + decals.regMonth.w / 2,
          cy: decals.regMonth.y + decals.regMonth.h / 2,
          ...decals.regMonth,
          isDecal: true,
        });
      }
      if (decals.regYear) {
        textBoxes.unshift({
          key: "regYear",
          str: d.regYear ?? "",
          cx: decals.regYear.x + decals.regYear.w / 2,
          cy: decals.regYear.y + decals.regYear.h / 2,
          ...decals.regYear,
          isDecal: true,
        });
      }
    }
    // For split-center plates (NY, TX, FL), adjust main text box to the left flank so clicking left hits Main and clicking right hits Date!
    if (["NY", "TX", "FL", "DE", "GA"].includes(d.usStateCode)) {
      const mainBox = textBoxes.find((tb) => tb.key === "main");
      if (mainBox) {
        const leftW = d.usStateCode === "NY" ? fw * 0.38 : fw * 0.32;
        mainBox.x = fx + fw * 0.055 + (d.mainX || 0) * fw;
        mainBox.w = leftW;
        mainBox.cx = mainBox.x + leftW / 2;
      }
    }
  }
  return textBoxes;
}

export function hitTestLicensePlateTextHandle(point, b, d, activeKey) {
  if (!point || !b || !d || !activeKey || activeKey === "regCounty" || activeKey === "regMonth" || activeKey === "regYear") return null;
  if (d.category === "Modern US (50 States)" && (activeKey === "top" || activeKey === "bottom")) return null;
  const box = getLicensePlateTextBoxes(b, d).find((item) => item.key === activeKey);
  if (!box) return null;
  const corners = [
    { name: "nw", x: box.x, y: box.y },
    { name: "ne", x: box.x + box.w, y: box.y },
    { name: "sw", x: box.x, y: box.y + box.h },
    { name: "se", x: box.x + box.w, y: box.y + box.h },
  ];
  const hit = corners.find((c) => Math.hypot(point.x - c.x, point.y - c.y) <= 15);
  return hit ? { handle: hit.name, box } : null;
}

export function hitTestLicensePlateText(point, b, d) {
  if (!point || !b || !d) return null;
  const boxes = getLicensePlateTextBoxes(b, d);
  // 0. Check corner Month & Date/Year registration stickers FIRST for instant 1-click accuracy!
  const decalBoxes = boxes.filter((item) => item.isDecal);
  for (let i = 0; i < decalBoxes.length; i += 1) {
    const box = decalBoxes[i];
    if (
      point.x >= box.x - 10 &&
      point.x <= box.x + box.w + 10 &&
      point.y >= box.y - 10 &&
      point.y <= box.y + box.h + 10
    ) {
      return box.key;
    }
  }
  // 1. Check exact text boxes (in true canvas coordinates) with generous padding; top & bottom checked first
  const ordered = [
    ...boxes.filter((item) => !item.isDecal && item.key !== "main"),
    ...boxes.filter((item) => !item.isDecal && item.key === "main"),
  ];
  for (let i = 0; i < ordered.length; i += 1) {
    const box = ordered[i];
    if (
      point.x >= box.x - 24 &&
      point.x <= box.x + box.w + 24 &&
      point.y >= box.y - 14 &&
      point.y <= box.y + box.h + 14
    ) {
      return box.key;
    }
  }
  // 2. Plate face vertical zone fallback (US 50 States lock Top state name & Bottom tagline so only Plate # & Date are editable!)
  const metrics = getPlateMetrics(b, d);
  const px = (b.x || 0) + metrics.px;
  const py = (b.y || 0) + metrics.py;
  const { pw, ph } = metrics;
  if (point.x >= px - 10 && point.x <= px + pw + 10 && point.y >= py - 10 && point.y <= py + ph + 10) {
    const relY = (point.y - py) / Math.max(1, ph);
    if (d.category === "Modern US (50 States)") {
      // Only middle plate-number band opens main editing; clicking top state name or bottom tagline stays locked!
      if (relY >= 0.27 && relY <= 0.74) return "main";
      return null;
    }
    if (relY < 0.3) return "top";
    if (relY > 0.7) return "bottom";
    return "main";
  }
  return null;
}

function drawStarShape(ctx, cx, cy, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const sx = cx + Math.cos(a) * r;
    const sy = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
}

function drawUsStateBackground(ctx, fx, fy, fw, fh, d) {
  const st = US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0];
  drawDetailedUsStateBackground(ctx, fx, fy, fw, fh, d, st);
}

export function drawLicensePlate(ctx, _img, b, d, options = {}) {
  if (!b) return;
  const forPrintProduction = Boolean(options?.forPrintProduction);
  const artworkOnly = Boolean(options?.artworkOnly);

  // Render at high resolution (2x display bounds, capped cleanly)
  const scale = 2;
  const bw = Math.max(320, Math.round(b.width * scale));
  const bh = Math.max(160, Math.round(b.height * scale));
  const localBounds = { x: 0, y: 0, width: bw, height: bh };
  const { px, py, pw, ph, r, slots, isEuro } = getPlateMetrics(localBounds, d);

  plateBuffer = getBuf(plateBuffer, bw, bh);
  const octx = plateBuffer.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, bw, bh);

  const hasBgPreset = Boolean(d.bgPreset && d.bgPreset !== "none");
  let mainTextColor = (d.customBgEnabled || hasBgPreset) ? (d.customTextColor || "#ffffff") : d.emboss ? "#1f2937" : "#0f172a";
  let leftShift = 0;

  const inset = Math.max(3, Math.min(pw, ph) * 0.008);
  const fx = px + inset;
  const fy = py + inset;
  const fw = pw - inset * 2;
  const fh = ph - inset * 2;
  const fr = Math.max(3, r - inset);

  if (!artworkOnly) {

  // 1. Soft realistic ambient drop shadow beneath the plate (hidden during flat print export)
  if (!forPrintProduction) {
    octx.save();
    octx.shadowColor = "rgba(0,0,0,0.52)";
    octx.shadowBlur = Math.max(12, bh * 0.045);
    octx.shadowOffsetY = Math.max(4, bh * 0.015);
    octx.fillStyle = "#d1d5db";
    octx.beginPath();
    octx.roundRect(px, py, pw, ph, r);
    octx.fill();
    octx.restore();
  }

  // 2. Thin stamped aluminum outer rim (realistic 2mm metal thickness — NOT a chunky chrome frame)
  octx.save();
  octx.beginPath();
  octx.roundRect(px, py, pw, ph, r);
  octx.fillStyle = "#94a3b8";
  octx.fill();
  octx.restore();

  // 3. Clipped plate face (clean glossy white enamel by default)
  octx.save();
  octx.beginPath();
  octx.roundRect(fx, fy, fw, fh, fr);
  octx.clip();

  if (d.category === "Modern US (50 States)") {
    const st = US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0];
    drawUsStateBackground(octx, fx, fy, fw, fh, d);
    mainTextColor = d.customTextColor || st.text;
  } else if (d.category === "Vintage US Classic") {
    const vp = VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0];
    octx.fillStyle = vp.bg;
    octx.fillRect(fx, fy, fw, fh);
    mainTextColor = vp.text;
  } else if (d.category === "Worldwide International") {
    const wp = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    octx.fillStyle = wp.bg;
    octx.fillRect(fx, fy, fw, fh);
    if (wp.region === "EU" || wp.region === "UK") {
      const stripW = fw * 0.105;
      octx.fillStyle = wp.bandColor;
      octx.fillRect(fx, fy, stripW, fh);
      const bandCx = fx + stripW * 0.5;
      octx.strokeStyle = "#facc15";
      octx.lineWidth = Math.max(2, stripW * 0.045);
      octx.setLineDash([4, 5]);
      octx.beginPath();
      octx.arc(bandCx, fy + fh * 0.34, stripW * 0.26, 0, Math.PI * 2);
      octx.stroke();
      octx.setLineDash([]);
      octx.fillStyle = "#ffffff";
      octx.font = `900 ${Math.round(stripW * 0.5)}px Arial, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(wp.countryCode, bandCx, fy + fh * 0.72);
      leftShift = stripW * 0.48;
    }
    mainTextColor = wp.text;
  } else if (hasBgPreset) {
    drawPreDesignedBackground(octx, fx, fy, fw, fh, d);
    mainTextColor = d.customTextColor || "#ffffff";
  } else if (d.customBgEnabled) {
    octx.fillStyle = d.customBgColor || "#f8fafc";
    octx.fillRect(fx, fy, fw, fh);
    mainTextColor = d.customTextColor || "#0f172a";
  } else {
    // Authentic crisp white enamel stamped aluminum plate face
    const faceGrad = octx.createLinearGradient(0, fy, 0, fy + fh);
    faceGrad.addColorStop(0, "#f8fafc");
    faceGrad.addColorStop(0.18, "#ffffff");
    faceGrad.addColorStop(0.62, "#f4f6f9");
    faceGrad.addColorStop(1, "#e5e9f0");
    octx.fillStyle = faceGrad;
    octx.fillRect(fx, fy, fw, fh);
  }

  // Material tint (when using default blank surface)
  if (d.category === "Custom / Blank" && !d.customBgEnabled && !hasBgPreset) {
    if (d.material === "Acrylic") {
      octx.fillStyle = "rgba(186, 224, 248, 0.18)";
      octx.fillRect(fx, fy, fw, fh);
    } else if (d.material === "Composite") {
      octx.fillStyle = "rgba(195, 200, 208, 0.22)";
      octx.fillRect(fx, fy, fw, fh);
    }
  }

  // Finish effect (Matte / Gloss / Brushed metallic / Protective)
  if (d.finish === "Brushed metallic") {
    octx.save();
    octx.globalAlpha = 0.11;
    octx.strokeStyle = "#475569";
    octx.lineWidth = 1;
    for (let y = fy; y < fy + fh; y += 5) {
      octx.beginPath();
      octx.moveTo(fx, y);
      octx.lineTo(fx + fw, y);
      octx.stroke();
    }
    octx.restore();
  } else if (d.finish === "Gloss" || d.finish === "Protective") {
    octx.save();
    const sheen = octx.createLinearGradient(fx, fy, fx + fw * 0.72, fy + fh);
    sheen.addColorStop(0, "rgba(255,255,255,0.28)");
    sheen.addColorStop(0.32, "rgba(255,255,255,0.03)");
    sheen.addColorStop(0.54, "rgba(255,255,255,0.16)");
    sheen.addColorStop(1, "rgba(0,0,0,0.04)");
    octx.fillStyle = sheen;
    octx.fillRect(fx, fy, fw, fh);
    octx.restore();
  } else if (d.finish === "Matte") {
    octx.fillStyle = "rgba(15, 23, 42, 0.05)";
    octx.fillRect(fx, fy, fw, fh);
  }

  // 4. Authentic stepped embossed perimeter border bead around the plate edge
  const beadPad = Math.min(pw, ph) * 0.028;
  octx.save();
  octx.strokeStyle = "rgba(148, 163, 184, 0.42)";
  octx.lineWidth = Math.max(2, beadPad * 0.24);
  octx.beginPath();
  octx.roundRect(fx + beadPad + 1, fy + beadPad + 1.5, fw - beadPad * 2, fh - beadPad * 2, Math.max(4, fr - beadPad * 0.7));
  octx.stroke();
  octx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  octx.lineWidth = Math.max(1.5, beadPad * 0.16);
  octx.beginPath();
  octx.roundRect(fx + beadPad, fy + beadPad, fw - beadPad * 2, fh - beadPad * 2, Math.max(4, fr - beadPad * 0.7));
  octx.stroke();
  octx.restore();

  // 5. Optional custom Border & Frame
  if (d.border !== "None" && d.borderThickness > 0) {
    const strokeW = Math.max(2, d.borderThickness * (Math.min(pw, ph) / 360));
    const bPad = beadPad + strokeW * 0.75 + 2;
    octx.save();
    octx.strokeStyle = d.borderColor || "#143b77";
    octx.lineWidth = strokeW;
    octx.beginPath();
    octx.roundRect(fx + bPad, fy + bPad, fw - bPad * 2, fh - bPad * 2, Math.max(4, fr - bPad * 0.6));
    octx.stroke();

    if (d.border === "Double line") {
      const innerPad = bPad + strokeW + Math.max(4, strokeW * 0.7);
      octx.lineWidth = Math.max(1.5, strokeW * 0.55);
      octx.beginPath();
      octx.roundRect(fx + innerPad, fy + innerPad, fw - innerPad * 2, fh - innerPad * 2, Math.max(3, fr - innerPad * 0.55));
      octx.stroke();
    } else if (d.border === "Decorative") {
      octx.lineWidth = Math.max(2, strokeW * 0.55);
      octx.beginPath();
      octx.moveTo(fx + fw * 0.14 + leftShift, fy + fh * 0.23);
      octx.lineTo(fx + fw * 0.86, fy + fh * 0.23);
      octx.moveTo(fx + fw * 0.14 + leftShift, fy + fh * 0.77);
      octx.lineTo(fx + fw * 0.86, fy + fh * 0.77);
      octx.stroke();
    }
    octx.restore();
  }

  } else if (d.category === "Modern US (50 States)") {
    mainTextColor = d.customTextColor || (US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0]).text;
  } else if (d.category === "Vintage US Classic") {
    mainTextColor = (VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0]).text;
  } else if (d.category === "Worldwide International") {
    const plate = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    mainTextColor = plate.text;
    if (plate.region === "EU" || plate.region === "UK") leftShift = fw * 0.105 * 0.48;
  }

  // 6. Stamped / Embossed Plate Typography (with authentic state-specific fonts for CA, MA, NH!)
  const activeStateObj =
    d.category === "Modern US (50 States)"
      ? US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0]
      : null;
  const useAuthenticStateFonts =
    Boolean(activeStateObj?.authenticPlate) && (!d.font || d.font === "State Authentic");

  const font =
    d.font === "Serif" || d.font === "Playfair Display"
      ? '"Playfair Display", Georgia, serif'
      : d.font === "Kaushan Script"
      ? '"Kaushan Script", "Brush Script MT", cursive'
      : d.font === "Oswald"
      ? '"Oswald", "Arial Narrow", Arial, sans-serif'
      : d.font === "Monospace"
      ? "monospace"
      : ["Anton", "Bebas Neue", "Black Ops One", "Bungee"].includes(d.font)
      ? `"${d.font}", "Arial Black", sans-serif`
      : '"Arial Black", Arial, sans-serif';

  const align = d.alignment || "center";
  const centerX = fx + fw / 2 + leftShift;
  const sideCorridorMaxW = useAuthenticStateFonts
    ? fw * 0.58
    : d.holes && !isEuro
    ? fw * 0.44
    : fw * 0.82;
  const isSplitMainDate = useAuthenticStateFonts && Boolean(activeStateObj?.splitMainDate);
  const mainMaxW =
    useAuthenticStateFonts && activeStateObj?.code === "NH"
      ? fw * 0.64
      : useAuthenticStateFonts && activeStateObj?.code === "ME"
      ? fw * 0.76
      : useAuthenticStateFonts && activeStateObj?.code === "OK"
      ? fw * 0.65
      : useAuthenticStateFonts && activeStateObj?.code === "WY"
      ? fw * 0.49
      : isSplitMainDate
      ? activeStateObj?.code === "NY"
        ? fw * 0.38
        : fw * 0.31
      : fw * 0.88 - leftShift * 1.4;

  const topBottomX =
    align === "left"
      ? (d.holes && !isEuro ? fx + fw * 0.30 : fx + fw * 0.08) + leftShift
      : align === "right"
      ? d.holes && !isEuro ? fx + fw * 0.70 : fx + fw * 0.92
      : centerX;

  const mainX =
    align === "left"
      ? fx + fw * 0.07 + leftShift
      : align === "right"
      ? fx + fw * 0.93
      : centerX;

  const fitSize = (str, maxFont, maxWidth, charRatio = 0.63) => {
    const len = Math.max(1, (str || "").length);
    return Math.min(maxFont, maxWidth / (len * charRatio));
  };

  const isUsStateLocked = d.category === "Modern US (50 States)";
  const rawActiveKey = !forPrintProduction && !artworkOnly ? options?.activeTextKey || null : null;
  const rawHoveredKey = !forPrintProduction && !artworkOnly ? options?.hoveredTextKey || null : null;
  const activeTextKey = isUsStateLocked && (rawActiveKey === "top" || rawActiveKey === "bottom") ? null : rawActiveKey;
  const hoveredTextKey = isUsStateLocked && (rawHoveredKey === "top" || rawHoveredKey === "bottom") ? null : rawHoveredKey;
  const textOverlayBoxes = [];
  const topScale = Math.max(0.55, Math.min(1.6, d.topSize ?? 1));
  const mainScale = Math.max(0.5, Math.min(1.4, d.mainSize ?? 1));
  const bottomScale = Math.max(0.55, Math.min(1.6, d.bottomSize ?? 1));

  const stCode = activeStateObj?.code;
  const topMult = useAuthenticStateFonts ? (activeStateObj?.topScaleMult || 1) : 1;
  const botMult = useAuthenticStateFonts ? (activeStateObj?.bottomScaleMult || 1) : 1;
  const topBaseY =
    useAuthenticStateFonts && stCode === "CA"
      ? 0.175
      : useAuthenticStateFonts && stCode === "TX"
      ? 0.195
      : useAuthenticStateFonts && stCode === "NY"
      ? 0.175
      : useAuthenticStateFonts && stCode === "FL"
      ? 0.155
      : useAuthenticStateFonts && stCode === "MA"
      ? 0.145
      : useAuthenticStateFonts && stCode === "HI"
      ? 0.14
      : useAuthenticStateFonts && stCode === "AZ"
      ? 0.128
      : useAuthenticStateFonts && stCode === "NC"
      ? 0.155
      : useAuthenticStateFonts && stCode === "CT"
      ? 0.155
      : useAuthenticStateFonts && stCode === "AL"
      ? 0.145
      : useAuthenticStateFonts && stCode === "AR"
      ? 0.18
      : useAuthenticStateFonts && stCode === "DE"
      ? 0.185
      : useAuthenticStateFonts && stCode === "AK"
      ? 0.165
      : useAuthenticStateFonts && stCode === "DC"
      ? 0.125
      : useAuthenticStateFonts && stCode === "GA"
      ? 0.135
      : useAuthenticStateFonts && stCode === "ID"
      ? 0.145
      : useAuthenticStateFonts && stCode === "IL"
      ? 0.15
      : useAuthenticStateFonts && stCode === "IN"
      ? 0.135
      : useAuthenticStateFonts && stCode === "IA"
      ? 0.2
      : useAuthenticStateFonts && stCode === "KS"
      ? 0.145
      : useAuthenticStateFonts && stCode === "KY"
      ? 0.115
      : useAuthenticStateFonts && stCode === "LA"
      ? 0.145
      : useAuthenticStateFonts && stCode === "NH"
      ? 0.112
      : 0.125;
  const mainBaseY =
    useAuthenticStateFonts && stCode === "CA"
      ? 0.56
      : useAuthenticStateFonts && stCode === "TX"
      ? 0.555
      : useAuthenticStateFonts && stCode === "NY"
      ? 0.535
      : useAuthenticStateFonts && stCode === "FL"
      ? 0.52
      : useAuthenticStateFonts && stCode === "DE"
      ? 0.515
      : useAuthenticStateFonts && stCode === "AR"
      ? 0.555
      : useAuthenticStateFonts && stCode === "AK"
      ? 0.56
      : useAuthenticStateFonts && stCode === "DC"
      ? 0.515
      : useAuthenticStateFonts && stCode === "GA"
      ? 0.525
      : useAuthenticStateFonts && stCode === "ID"
      ? 0.52
      : useAuthenticStateFonts && stCode === "IN"
      ? 0.48
      : useAuthenticStateFonts && stCode === "IL"
      ? 0.545
      : useAuthenticStateFonts && stCode === "IA"
      ? 0.55
      : useAuthenticStateFonts && stCode === "KS"
      ? 0.585
      : useAuthenticStateFonts && stCode === "KY"
      ? 0.54
      : useAuthenticStateFonts && stCode === "LA"
      ? 0.52
      : useAuthenticStateFonts && stCode === "ME"
      ? 0.505
      : useAuthenticStateFonts && stCode === "MD"
      ? 0.515
      : useAuthenticStateFonts && stCode === "MI"
      ? 0.515
      : useAuthenticStateFonts && stCode === "MN"
      ? 0.56
      : useAuthenticStateFonts && stCode === "MS"
      ? 0.49
      : useAuthenticStateFonts && stCode === "MO"
      ? 0.5
      : useAuthenticStateFonts && stCode === "MT"
      ? 0.555
      : useAuthenticStateFonts && stCode === "NE"
      ? 0.615
      : useAuthenticStateFonts && stCode === "NV"
      ? 0.54
      : useAuthenticStateFonts && stCode === "NJ"
      ? 0.505
      : useAuthenticStateFonts && stCode === "ND"
      ? 0.48
      : useAuthenticStateFonts && stCode === "NM"
      ? 0.435
      : useAuthenticStateFonts && stCode === "OH"
      ? 0.495
      : useAuthenticStateFonts && stCode === "OK"
      ? 0.535
      : useAuthenticStateFonts && stCode === "OR"
      ? 0.49
      : useAuthenticStateFonts && stCode === "PA"
      ? 0.5
      : useAuthenticStateFonts && stCode === "RI"
      ? 0.49
      : useAuthenticStateFonts && stCode === "SC"
      ? 0.49
      : useAuthenticStateFonts && stCode === "SD"
      ? 0.54
      : useAuthenticStateFonts && stCode === "TN"
      ? 0.52
      : useAuthenticStateFonts && stCode === "UT"
      ? 0.56
      : useAuthenticStateFonts && stCode === "VT"
      ? 0.525
      : useAuthenticStateFonts && stCode === "VA"
      ? 0.525
      : useAuthenticStateFonts && stCode === "WA"
      ? 0.525
      : useAuthenticStateFonts && stCode === "WV"
      ? 0.51
      : useAuthenticStateFonts && stCode === "WI"
      ? 0.57
      : useAuthenticStateFonts && stCode === "WY"
      ? 0.575
      : useAuthenticStateFonts && stCode === "MA"
      ? 0.52
      : useAuthenticStateFonts && stCode === "NH"
      ? 0.495
      : 0.515;
  const bottomBaseY =
    useAuthenticStateFonts && stCode === "AZ"
      ? 0.822
      : useAuthenticStateFonts && stCode === "HI"
      ? 0.875
      : useAuthenticStateFonts && stCode === "CO"
      ? 0.852
      : useAuthenticStateFonts && stCode === "NC"
      ? 0.855
      : useAuthenticStateFonts && stCode === "CT"
      ? 0.858
      : useAuthenticStateFonts && stCode === "AL"
      ? 0.855
      : useAuthenticStateFonts && stCode === "DE"
      ? 0.805
      : useAuthenticStateFonts && stCode === "AR"
      ? 0.88
      : useAuthenticStateFonts && stCode === "AK"
      ? 0.885
      : useAuthenticStateFonts && stCode === "DC"
      ? 0.87
      : useAuthenticStateFonts && stCode === "GA"
      ? 0.858
      : useAuthenticStateFonts && stCode === "ID"
      ? 0.905
      : useAuthenticStateFonts && stCode === "IL"
      ? 0.855
      : useAuthenticStateFonts && stCode === "IA"
      ? 0.855
      : useAuthenticStateFonts && stCode === "KY"
      ? 0.885
      : useAuthenticStateFonts && stCode === "LA"
      ? 0.805
      : useAuthenticStateFonts && ["NH", "MA", "NY", "TX", "FL"].includes(stCode)
      ? 0.858
      : 0.885;

  const splitMainLeftX =
    stCode === "NY"
      ? fx + fw * 0.252
      : stCode === "DE"
      ? fx + fw * 0.24
      : stCode === "TX"
      ? fx + fw * 0.225
      : fx + fw * 0.205;
  const effectiveTopX =
    useAuthenticStateFonts && stCode === "TX" ? fx + fw * 0.605 : topBottomX;
  const effectiveTopMaxW =
    useAuthenticStateFonts && stCode === "TX" ? fw * 0.33 : sideCorridorMaxW;

  const rows = [
    {
      key: "top",
      str: d.top,
      x: effectiveTopX + (d.topX || 0) * fw,
      y: fy + fh * topBaseY + (d.topY || 0) * fh,
      size: fitSize(
        d.top,
        fh * 0.095 * topMult * topScale,
        effectiveTopMaxW,
        useAuthenticStateFonts && ["CA", "MA", "NY", "TX"].includes(stCode) ? 0.48 : 0.62
      ),
      maxW: effectiveTopMaxW,
      color: d.topColor || mainTextColor,
    },
    {
      key: "main",
      str: d.main,
      x: (isSplitMainDate ? splitMainLeftX : mainX) + (d.mainX || 0) * fw,
      y: fy + fh * mainBaseY + (d.mainY || 0) * fh,
      size: fitSize(
        d.main,
        fh * (isSplitMainDate ? 0.38 : useAuthenticStateFonts ? 0.35 : 0.29) * mainScale,
        mainMaxW,
        useAuthenticStateFonts ? 0.44 : 0.63
      ),
      maxW: mainMaxW,
      color: d.mainColor || mainTextColor,
    },
    {
      key: "bottom",
      str: d.bottom,
      x: (useAuthenticStateFonts && stCode === "AZ" ? fx + fw * 0.745 : useAuthenticStateFonts && stCode === "LA" ? fx + fw * 0.275 : topBottomX) + (d.bottomX || 0) * fw,
      y: fy + fh * bottomBaseY + (d.bottomY || 0) * fh,
      size: fitSize(
        d.bottom,
        fh * 0.08 * botMult * bottomScale,
        useAuthenticStateFonts && stCode === "MA"
          ? fw * 0.48
          : useAuthenticStateFonts && stCode === "AZ"
          ? fw * 0.37
          : useAuthenticStateFonts && stCode === "LA"
          ? fw * 0.42
          : useAuthenticStateFonts && stCode === "LA"
          ? fw * 0.42
          : useAuthenticStateFonts && stCode === "DC"
          ? fw * 0.91
          : useAuthenticStateFonts && stCode === "ID"
          ? fw * 0.54
          : useAuthenticStateFonts && stCode === "DC"
          ? fw * 0.91
          : useAuthenticStateFonts && stCode === "ID"
          ? fw * 0.54
          : useAuthenticStateFonts && stCode === "NC"
          ? fw * 0.82
          : useAuthenticStateFonts && stCode === "NC"
          ? fw * 0.82
          : useAuthenticStateFonts && stCode === "CO"
          ? fw * 0.52
          : sideCorridorMaxW,
        useAuthenticStateFonts ? 0.48 : 0.62
      ),
      maxW:
        useAuthenticStateFonts && stCode === "MA"
          ? fw * 0.48
          : useAuthenticStateFonts && stCode === "AZ"
          ? fw * 0.37
          : useAuthenticStateFonts && stCode === "CO"
          ? fw * 0.52
          : sideCorridorMaxW,
      color: d.bottomColor || mainTextColor,
    },
  ];

  const getRowFontSpec = (key, size) => {
    const px = Math.round(size);
    if (useAuthenticStateFonts) {
      if (stCode === "CA") {
        if (key === "top") return `700 ${px}px "Kaushan Script", "Brush Script MT", cursive`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", Arial, sans-serif`;
      }
      if (stCode === "MA") {
        if (key === "top" || key === "bottom") return `italic 700 ${px}px "Playfair Display", Georgia, serif`;
        return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "NH") {
        if (key === "top") return `700 ${px}px "Inter", Arial, sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "NY") {
        if (key === "top") return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `800 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "TX") {
        if (key === "top") return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Inter", Arial, sans-serif`;
      }
      if (stCode === "FL") {
        if (key === "top") return `800 ${px}px "Inter", Arial, sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Inter", Arial, sans-serif`;
      }
      if (stCode === "CO") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "AZ") {
        if (key === "top") return `800 ${px}px "Inter", Arial, sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "HI") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `800 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "NC") {
        if (key === "top") return `700 ${px}px "Inter", Arial, sans-serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `800 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "CT") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "AL") {
        if (key === "top") return `700 ${px}px "Playfair Display", Georgia, serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "AR") {
        if (key === "top" || key === "bottom") return `800 ${px}px "Playfair Display", Georgia, serif`;
        return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "DE") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `800 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "AK") {
        if (key === "top" || key === "bottom") return `800 ${px}px "Playfair Display", Georgia, serif`;
        return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "DC") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "GA") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `800 ${px}px "Inter", Arial, sans-serif`;
      }
      if (stCode === "ID") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "IL") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "IN") {
        if (key === "top") return `800 ${px}px "Playfair Display", Georgia, serif`;
        return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "IA") {
        if (key === "top") return `800 ${px}px "Playfair Display", Georgia, serif`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Oswald", "Arial Narrow", sans-serif`;
      }
      if (stCode === "KS" || stCode === "KY") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "LA") {
        if (key === "top") return `700 ${px}px "Kaushan Script", "Brush Script MT", cursive`;
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
      if (stCode === "ME" || stCode === "MD" || stCode === "MI" || stCode === "MN" || stCode === "MS" || stCode === "MO" || stCode === "MT" || stCode === "NE" || stCode === "NV" || stCode === "NJ" || stCode === "ND" || stCode === "NM" || stCode === "OH" || stCode === "OK" || stCode === "OR" || stCode === "PA" || stCode === "RI" || stCode === "SC" || stCode === "SD" || stCode === "TN" || stCode === "UT" || stCode === "VT" || stCode === "VA" || stCode === "WA" || stCode === "WV" || stCode === "WI" || stCode === "WY") {
        if (key === "main") return `400 ${px}px "Oswald", "Arial Narrow", sans-serif`;
        return `700 ${px}px "Playfair Display", Georgia, serif`;
      }
    }
    if (key === "main") return `${d.emboss ? "700" : "500"} ${px}px ${font}`;
    return `${d.emboss ? "900" : "700"} ${px}px ${font}`;
  };

  octx.save();
  octx.textAlign = align;
  octx.textBaseline = "middle";
  rows.forEach(({ key, str, x, y, size, maxW, color }) => {
    const text = (str || "").trim().slice(0, 34);
    if (!text) {
      if (activeTextKey === key) {
        const placeholderW = Math.min(maxW, key === "main" ? fw * 0.54 : fw * 0.42);
        const boxH = Math.max(36, size * 1.18 + 16);
        const boxX = align === "left" ? x - 13 : align === "right" ? x - placeholderW + 13 : x - placeholderW / 2;
        textOverlayBoxes.push({
          key,
          isActive: true,
          x: boxX,
          y: y - boxH / 2,
          w: placeholderW,
          h: boxH,
        });
      }
      return;
    }

    // Authentic Kansas main plate text ("TDA 505") split cleanly on either side of the Kansas Capitol dome!
    if (useAuthenticStateFonts && ["KS", "KY", "LA", "MI", "MS", "MO", "NE", "NJ", "ND", "NM", "OR", "PA", "RI", "SC", "SD", "TN", "UT", "VT"].includes(stCode) && key === "main" && /\s+/.test(text)) {
      const parts = text.split(/\s+/);
      const leftWord = parts[0];
      const rightWord = parts.slice(1).join(" ");
      const halfMaxW = stCode === "MS" || stCode === "SC" ? fw * 0.31 : stCode === "NM" ? fw * 0.3 : stCode === "OR" || stCode === "TN" || stCode === "VT" ? fw * 0.34 : fw * 0.37;
      const leftRatio = stCode === "MS" ? 0.19 : stCode === "SC" ? 0.215 : stCode === "NM" ? 0.205 : stCode === "OR" || stCode === "TN" || stCode === "VT" ? 0.225 : 0.245;
      const rightRatio = stCode === "MS" ? 0.81 : stCode === "SC" ? 0.785 : stCode === "NM" ? 0.795 : stCode === "OR" || stCode === "TN" || stCode === "VT" ? 0.775 : 0.755;
      const ksPx = Math.round(fitSize(leftWord.length >= rightWord.length ? leftWord : rightWord, fh * 0.37 * mainScale, halfMaxW, 0.44));
      octx.font = getRowFontSpec("main", ksPx);
      if ("letterSpacing" in octx) octx.letterSpacing = `${5 * (fw / 560)}px`;
      const drawKsHalf = (word, wx) => {
        if (d.emboss) {
          octx.save();
          octx.lineWidth = Math.max(3, ksPx * 0.048);
          octx.lineJoin = "round";
          octx.strokeStyle = stCode === "NM" ? "rgba(6,78,99,0.55)" : stCode === "TN" ? "rgba(4,15,45,0.72)" : stCode === "VT" ? "rgba(4,47,28,0.72)" : "rgba(255,255,255,0.92)";
          octx.shadowColor = "rgba(15,23,42,0.34)";
          octx.shadowBlur = 5;
          octx.shadowOffsetX = 2.5;
          octx.shadowOffsetY = 3.5;
          octx.strokeText(word, wx, y, halfMaxW);
          octx.restore();
        }
        octx.shadowColor = "transparent";
        octx.shadowBlur = 0;
        octx.fillStyle = color;
        octx.fillText(word, wx, y, halfMaxW);
      };
      const shiftX = (d.mainX || 0) * fw;
      drawKsHalf(leftWord, fx + fw * leftRatio + shiftX);
      drawKsHalf(rightWord, fx + fw * rightRatio + shiftX);
      if (activeTextKey === key || hoveredTextKey === key) {
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: fx + fw * 0.05 + shiftX,
          y: y - ksPx * 0.62,
          w: fw * 0.9,
          h: ksPx * 1.24,
        });
      }
      return;
    }

    // Authentic Washington, D.C. main text ("DA 9836") split cleanly on either side of the red DC Flag emblem!
    if (useAuthenticStateFonts && stCode === "DC" && key === "main" && /\s+/.test(text)) {
      const parts = text.split(/\s+/);
      const leftWord = parts[0];
      const rightWord = parts.slice(1).join(" ");
      const dcPx = Math.round(fitSize(rightWord, fh * 0.36 * mainScale, fw * 0.48, 0.44));
      octx.font = getRowFontSpec("main", dcPx);
      if ("letterSpacing" in octx) octx.letterSpacing = `${4 * (fw / 560)}px`;
      const drawDcHalf = (word, wx, mw) => {
        if (d.emboss) {
          octx.save();
          octx.lineWidth = Math.max(3, dcPx * 0.05);
          octx.lineJoin = "round";
          octx.strokeStyle = "rgba(255,255,255,0.85)";
          octx.shadowColor = "rgba(15,23,42,0.22)";
          octx.shadowBlur = 3;
          octx.shadowOffsetX = 1.5;
          octx.shadowOffsetY = 2;
          octx.strokeText(word, wx, y, mw);
          octx.restore();
        }
        octx.shadowColor = "transparent";
        octx.shadowBlur = 0;
        octx.fillStyle = color;
        octx.fillText(word, wx, y, mw);
      };
      const shiftX = (d.mainX || 0) * fw;
      drawDcHalf(leftWord, fx + fw * 0.165 + shiftX, fw * 0.24);
      drawDcHalf(rightWord, fx + fw * 0.688 + shiftX, fw * 0.48);
      if (activeTextKey === key || hoveredTextKey === key) {
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: fx + fw * 0.04 + shiftX,
          y: y - dcPx * 0.6,
          w: fw * 0.91,
          h: dcPx * 1.2,
        });
      }
      return;
    }

    // Authentic Iowa top header: oversized serif capital "I" + bold small-caps "OWA"!
    if (useAuthenticStateFonts && stCode === "IA" && key === "top" && /^iowa$/i.test(text)) {
      const bigI = Math.round(size * 1.28);
      const smallOwa = Math.round(size * 0.92);
      const shiftX = (d.topX || 0) * fw;
      octx.shadowColor = "transparent";
      octx.shadowBlur = 0;
      octx.fillStyle = color;
      octx.textAlign = "left";
      octx.font = `700 ${bigI}px "Playfair Display", Georgia, serif`;
      const wI = octx.measureText("I").width;
      octx.font = `700 ${smallOwa}px "Playfair Display", Georgia, serif`;
      const wOwa = octx.measureText("OWA").width;
      const totalW = wI + wOwa + 2;
      const startX = x - totalW / 2 + shiftX;
      octx.font = `700 ${bigI}px "Playfair Display", Georgia, serif`;
      octx.fillText("I", startX, y - bigI * 0.04);
      octx.font = `700 ${smallOwa}px "Playfair Display", Georgia, serif`;
      octx.fillText("OWA", startX + wI + 2, y + smallOwa * 0.09);
      octx.textAlign = align;
      if (activeTextKey === key || hoveredTextKey === key) {
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: startX - 12,
          y: y - bigI * 0.58,
          w: totalW + 24,
          h: bigI * 1.15,
        });
      }
      return;
    }

    // Authentic Idaho top header: flowing cursive "Scenic" + bold classic serif "IDAHO"!
    if (useAuthenticStateFonts && stCode === "ID" && key === "top" && /^scenic\s+idaho$/i.test(text)) {
      const idPx = Math.round(size * 1.15);
      const scPx = Math.round(size * 1.05);
      const shiftX = (d.topX || 0) * fw;
      octx.shadowColor = "rgba(0,0,0,0.22)";
      octx.shadowBlur = 3;
      octx.fillStyle = color;
      octx.save();
      octx.translate(fx + fw * 0.235 + shiftX, y + fh * 0.02);
      octx.rotate(-0.14);
      octx.font = `700 ${scPx}px "Kaushan Script", "Brush Script MT", cursive`;
      octx.fillText("Scenic", 0, 0, fw * 0.24);
      octx.restore();
      if ("letterSpacing" in octx) octx.letterSpacing = `${2.5 * (fw / 560)}px`;
      octx.font = `700 ${idPx}px "Playfair Display", Georgia, serif`;
      octx.fillText("IDAHO", fx + fw * 0.505 + shiftX, y, fw * 0.36);
      if (activeTextKey === key || hoveredTextKey === key) {
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: fx + fw * 0.11 + shiftX,
          y: y - idPx * 0.65,
          w: fw * 0.58,
          h: idPx * 1.35,
        });
      }
      return;
    }

    // Authentic Alaska main plate text ("DHL 809") split cleanly on either side of the center waving Alaska flag!
    if (useAuthenticStateFonts && stCode === "AK" && key === "main" && /\s+/.test(text)) {
      const parts = text.split(/\s+/);
      const leftWord = parts[0];
      const rightWord = parts.slice(1).join(" ");
      const akPx = Math.round(fitSize(leftWord.length >= rightWord.length ? leftWord : rightWord, fh * 0.49 * mainScale, fw * 0.36, 0.45));
      octx.font = getRowFontSpec("main", akPx);
      if ("letterSpacing" in octx) octx.letterSpacing = `${4 * (fw / 560)}px`;
      const drawAkHalf = (word, wx) => {
        if (d.emboss) {
          octx.save();
          octx.lineWidth = Math.max(4, akPx * 0.068);
          octx.lineJoin = "round";
          octx.strokeStyle = "rgba(255,248,210,0.85)";
          octx.shadowColor = "rgba(15,23,42,0.34)";
          octx.shadowBlur = 5;
          octx.shadowOffsetX = 2.5;
          octx.shadowOffsetY = 3.5;
          octx.strokeText(word, wx, y, fw * 0.36);
          octx.restore();
        }
        octx.shadowColor = "transparent";
        octx.shadowBlur = 0;
        octx.fillStyle = color;
        octx.fillText(word, wx, y, fw * 0.36);
      };
      const shiftX = (d.mainX || 0) * fw;
      drawAkHalf(leftWord, fx + fw * 0.235 + shiftX);
      drawAkHalf(rightWord, fx + fw * 0.765 + shiftX);
      if (activeTextKey === key || hoveredTextKey === key) {
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: fx + fw * 0.05 + shiftX,
          y: y - akPx * 0.62,
          w: fw * 0.9,
          h: akPx * 1.24,
        });
      }
      return;
    }

    // Authentic New York "NEW   YORK" split cleanly on either side of Statue of Liberty's torch!
    if (useAuthenticStateFonts && stCode === "NY" && key === "top" && /^new\s+york$/i.test(text)) {
      const nyTopPx = Math.round(size * 1.15);
      octx.font = `700 ${nyTopPx}px "Oswald", "Arial Narrow", sans-serif`;
      if ("letterSpacing" in octx) octx.letterSpacing = `${3 * (fw / 560)}px`;
      const drawEmb = (word, wx) => {
        if (d.emboss) {
          octx.save();
          octx.lineWidth = Math.max(3, nyTopPx * 0.06);
          octx.lineJoin = "round";
          octx.strokeStyle = "rgba(255,255,255,0.9)";
          octx.shadowColor = "rgba(15,23,42,0.28)";
          octx.shadowBlur = 4;
          octx.shadowOffsetX = 2;
          octx.shadowOffsetY = 2.5;
          octx.strokeText(word, wx, y, fw * 0.24);
          octx.restore();
        }
        octx.shadowColor = "transparent";
        octx.shadowBlur = 0;
        octx.fillStyle = color;
        octx.fillText(word, wx, y, fw * 0.24);
      };
      const shiftX = (d.topX || 0) * fw;
      drawEmb("NEW", fx + fw * 0.345 + shiftX);
      drawEmb("YORK", fx + fw * 0.625 + shiftX);
      if (activeTextKey === key || hoveredTextKey === key) {
        const boxW = fw * 0.54;
        const boxH = nyTopPx * 1.25;
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: fx + fw * 0.23 + shiftX,
          y: y - boxH / 2,
          w: boxW,
          h: boxH,
        });
      }
      return;
    }

    // Authentic stacked "New" (script) + "HAMPSHIRE" (classic serif) signature lockup for New Hampshire!
    if (useAuthenticStateFonts && stCode === "NH" && key === "bottom" && /^new\s+hampshire$/i.test(text)) {
      const hampSize = Math.round(size * 1.08);
      const newSize = Math.round(size * 1.18);
      if ("letterSpacing" in octx) octx.letterSpacing = "0px";
      octx.shadowColor = "transparent";
      octx.shadowBlur = 0;
      octx.fillStyle = color;
      octx.font = `700 ${newSize}px "Kaushan Script", "Brush Script MT", cursive`;
      octx.fillText("New", x - fw * 0.01, y - hampSize * 0.86, maxW);
      if ("letterSpacing" in octx) octx.letterSpacing = `${Math.max(1, fw * 0.004)}px`;
      octx.font = `700 ${hampSize}px "Playfair Display", Georgia, serif`;
      octx.fillText("HAMPSHIRE", x, y + hampSize * 0.06, maxW);

      if (activeTextKey === key || hoveredTextKey === key) {
        const measuredW = Math.min(maxW, octx.measureText("HAMPSHIRE").width) + 28;
        const boxH = hampSize * 2.15;
        const boxX = align === "left" ? x - 14 : align === "right" ? x - measuredW + 14 : x - measuredW / 2;
        textOverlayBoxes.push({
          key,
          isActive: activeTextKey === key,
          x: boxX,
          y: y - boxH * 0.68,
          w: measuredW,
          h: boxH,
        });
      }
      return;
    }

    octx.font = getRowFontSpec(key, size);
    if ("letterSpacing" in octx) {
      const sp =
        useAuthenticStateFonts && (stCode === "FL" || stCode === "AZ" || stCode === "GA") && key === "top"
          ? (stCode === "AZ" ? 6 : 8) * (fw / 560)
          : useAuthenticStateFonts && stCode === "CO" && key === "bottom"
          ? 5.5 * (fw / 560)
          : useAuthenticStateFonts && stCode === "HI" && key !== "main"
          ? 4.5 * (fw / 560)
          : useAuthenticStateFonts && stCode === "NC" && key === "bottom"
          ? 5 * (fw / 560)
          : useAuthenticStateFonts && ["AL", "IL", "IN", "KS"].includes(stCode) && key === "top"
          ? 4 * (fw / 560)
          : useAuthenticStateFonts && stCode === "CT" && key !== "main"
          ? 1.5 * (fw / 560)
          : useAuthenticStateFonts && stCode === "NH" && key === "top"
          ? 5.5 * (fw / 560)
          : useAuthenticStateFonts && ["NY", "TX", "FL"].includes(stCode) && key === "bottom"
          ? 3.5 * (fw / 560)
          : useAuthenticStateFonts && key === "main"
          ? (isSplitMainDate ? 3.5 : 4.5) * (fw / 560)
          : useAuthenticStateFonts && (stCode === "CA" || stCode === "MA") && key !== "main"
          ? 0.5 * (fw / 560)
          : (d.spacing ?? 2) * (fw / 560);
      octx.letterSpacing = `${sp}px`;
    }

    const shouldEmbossRow = d.emboss && (!useAuthenticStateFonts || key === "main");
    if (shouldEmbossRow) {
      // Realistic 3D stamped aluminum emboss bevel (bright top-left aluminum highlight + recessed bottom-right shadow)
      if (useAuthenticStateFonts && key === "main") {
        octx.save();
        octx.lineWidth = Math.max(3, size * 0.048);
        octx.lineJoin = "round";
        octx.strokeStyle = stCode === "DE" ? "rgba(2, 16, 42, 0.72)" : "rgba(255,255,255,0.92)";
        octx.shadowColor = "rgba(15,23,42,0.34)";
        octx.shadowBlur = 6;
        octx.shadowOffsetX = 3;
        octx.shadowOffsetY = 4;
        octx.strokeText(text, x, y, maxW);
        octx.restore();

        // Crisp inner top-left metallic ridge gleam
        octx.save();
        octx.lineWidth = Math.max(1.2, size * 0.018);
        octx.lineJoin = "round";
        octx.strokeStyle = stCode === "DE" ? "rgba(120, 165, 220, 0.36)" : "rgba(255,255,255,0.55)";
        octx.strokeText(text, x - 1, y - 1.5, maxW);
        octx.restore();
      }
      octx.fillStyle = "rgba(255,255,255,0.68)";
      octx.fillText(text, x, y - Math.max(1.5, size * 0.025), maxW);
      octx.shadowColor = "rgba(0,0,0,0.32)";
      octx.shadowBlur = 3;
      octx.shadowOffsetX = 1.5;
      octx.shadowOffsetY = 2.5;
    } else {
      octx.shadowColor = "transparent";
      octx.shadowBlur = 0;
    }
    if (useAuthenticStateFonts && stCode === "AZ" && key === "top") {
      octx.save();
      octx.translate(x, y);
      octx.scale(1.32, 0.92);
      octx.lineWidth = Math.max(3, size * 0.085);
      octx.lineJoin = "round";
      octx.strokeStyle = "#ffffff";
      octx.strokeText(text, 0, 0, maxW / 1.32);
      octx.fillStyle = color;
      octx.fillText(text, 0, 0, maxW / 1.32);
      octx.restore();
    } else {
      octx.fillStyle = color;
      octx.fillText(text, x, y, maxW);
    }

    if (activeTextKey === key || hoveredTextKey === key) {
      const measuredW = Math.min(maxW, octx.measureText(text).width) + 26;
      const boxH = size * 1.18 + 16;
      const boxX = align === "left" ? x - 13 : align === "right" ? x - measuredW + 13 : x - measuredW / 2;
      textOverlayBoxes.push({
        key,
        isActive: activeTextKey === key,
        x: boxX,
        y: y - boxH / 2,
        w: measuredW,
        h: boxH,
      });
    }
  });

  // Render editable right-side Date/Year ("1788" for NY, "1845" for TX & FL) flanking the center emblem!
  if (isSplitMainDate) {
    const rawYear = (d.regYear !== undefined ? d.regYear : activeStateObj.defaultYear || "2026").trim().slice(0, 6);
    if (rawYear) {
      const rightX =
        stCode === "NY"
          ? fx + fw * 0.752
          : stCode === "DE"
          ? fx + fw * 0.715
          : stCode === "TX"
          ? fx + fw * 0.722
          : fx + fw * 0.73;
      const rightMaxW = stCode === "NY" ? fw * 0.37 : fw * 0.41;
      const rightY = fy + fh * mainBaseY + (d.mainY || 0) * fh;
      const rightSize = fitSize(rawYear, fh * 0.38 * mainScale, rightMaxW, 0.44);
      octx.font = getRowFontSpec("main", rightSize);
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      if ("letterSpacing" in octx) {
        octx.letterSpacing = `${3.5 * (fw / 560)}px`;
      }
      if (d.emboss) {
        octx.save();
        octx.lineWidth = Math.max(3, rightSize * 0.048);
        octx.lineJoin = "round";
        octx.strokeStyle = stCode === "DE" ? "rgba(2, 16, 42, 0.72)" : "rgba(255,255,255,0.88)";
        octx.shadowColor = "rgba(15,23,42,0.34)";
        octx.shadowBlur = 5;
        octx.shadowOffsetX = 2.5;
        octx.shadowOffsetY = 3.5;
        octx.strokeText(rawYear, rightX, rightY, rightMaxW);
        octx.restore();
        octx.fillStyle = "rgba(255,255,255,0.68)";
        octx.fillText(rawYear, rightX, rightY - Math.max(1.5, rightSize * 0.025), rightMaxW);
        octx.shadowColor = "rgba(0,0,0,0.32)";
        octx.shadowBlur = 3;
        octx.shadowOffsetX = 1.5;
        octx.shadowOffsetY = 2.5;
      } else {
        octx.shadowColor = "transparent";
        octx.shadowBlur = 0;
      }
      octx.fillStyle = d.regYearColor || d.mainColor || mainTextColor;
      octx.fillText(rawYear, rightX, rightY, rightMaxW);
    }
  }

  // Render editable left-side stacked Wyoming county prefix number (e.g. "1" over "5")
  if (useAuthenticStateFonts && stCode === "WY") {
    const rawLeft = (d.regCounty !== undefined ? d.regCounty : activeStateObj.defaultCounty || "15")
      .trim()
      .replace(/\s+/g, "")
      .slice(0, 4);
    if (rawLeft) {
      const wyLeftX = fx + fw * 0.092;
      const wyLeftMaxW = fw * 0.105;
      const wyLeftColor = d.regCountyColor || d.mainColor || mainTextColor;
      const drawWyDigit = (ch, cy, pxSize) => {
        octx.font = `400 ${Math.round(pxSize)}px "Oswald", "Arial Narrow", sans-serif`;
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        if ("letterSpacing" in octx) octx.letterSpacing = "0px";
        if (d.emboss) {
          octx.save();
          octx.lineWidth = Math.max(2.5, pxSize * 0.055);
          octx.lineJoin = "round";
          octx.strokeStyle = "rgba(255,255,255,0.92)";
          octx.shadowColor = "rgba(15,23,42,0.34)";
          octx.shadowBlur = 4;
          octx.shadowOffsetX = 2;
          octx.shadowOffsetY = 3;
          octx.strokeText(ch, wyLeftX, cy, wyLeftMaxW);
          octx.restore();
          octx.fillStyle = "rgba(255,255,255,0.68)";
          octx.fillText(ch, wyLeftX, cy - Math.max(1.2, pxSize * 0.024), wyLeftMaxW);
          octx.shadowColor = "rgba(0,0,0,0.28)";
          octx.shadowBlur = 2.5;
          octx.shadowOffsetX = 1.2;
          octx.shadowOffsetY = 2;
        } else {
          octx.shadowColor = "transparent";
          octx.shadowBlur = 0;
        }
        octx.fillStyle = wyLeftColor;
        octx.fillText(ch, wyLeftX, cy, wyLeftMaxW);
      };
      if (rawLeft.length === 1) {
        drawWyDigit(rawLeft, fy + fh * 0.5, fh * 0.24 * mainScale);
      } else if (rawLeft.length === 2) {
        const digitPx = fh * 0.215 * mainScale;
        drawWyDigit(rawLeft[0], fy + fh * 0.39, digitPx);
        drawWyDigit(rawLeft[1], fy + fh * 0.615, digitPx);
      } else {
        const mid = Math.ceil(rawLeft.length / 2);
        const topPart = rawLeft.slice(0, mid);
        const botPart = rawLeft.slice(mid);
        const digitPx = fitSize(topPart, fh * 0.185 * mainScale, wyLeftMaxW, 0.48);
        drawWyDigit(topPart, fy + fh * 0.4, digitPx);
        drawWyDigit(botPart, fy + fh * 0.605, digitPx);
      }
    }
  }

  octx.restore();

  if (artworkOnly) {
    octx.restore();
    ctx.drawImage(plateBuffer, b.x, b.y, b.width, b.height);
    return;
  }

  // Crisp subtle inner edge bevel highlight
  octx.save();
  octx.strokeStyle = "rgba(255,255,255,0.5)";
  octx.lineWidth = 2;
  octx.beginPath();
  octx.roundRect(fx + 1, fy + 1, fw - 2, fh - 2, fr);
  octx.stroke();
  octx.restore();

  octx.restore(); // end plate face clip

  // Thin crisp metallic outer hairline border
  octx.save();
  octx.strokeStyle = "rgba(100, 116, 139, 0.72)";
  octx.lineWidth = Math.max(1.5, Math.min(pw, ph) * 0.004);
  octx.beginPath();
  octx.roundRect(px + 0.5, py + 0.5, pw - 1, ph - 1, r);
  octx.stroke();
  octx.restore();

  // 7. Punch exact US DMV transparent mounting slots / round holes
  drawPlateSlots(octx, slots, d);

  // 7a. Add hover/active highlight box for Month & Date/Year registration stickers on CA, MA, NH
  if (
    !forPrintProduction &&
    !artworkOnly &&
    d.category === "Modern US (50 States)" &&
    ["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "WY"].includes(d.usStateCode)
  ) {
    const decals = getAuthenticStateDecalBoxes(fx, fy, fw, fh, d.usStateCode);
    if (decals) {
      ["regCounty", "regMonth", "regYear"].forEach((dk) => {
        if (decals[dk] && (activeTextKey === dk || hoveredTextKey === dk)) {
          const box = decals[dk];
          textOverlayBoxes.push({
            key: dk,
            isActive: activeTextKey === dk,
            isDecal: true,
            x: box.x - 6,
            y: box.y - 6,
            w: box.w + 12,
            h: box.h + 12,
          });
        }
      });
    }
  }

  // 7b. Interactive hover cue & Canva-style active text selection box with 4 corner resize handles
  if (textOverlayBoxes.length && !forPrintProduction && !artworkOnly) {
    textOverlayBoxes.forEach((box) => {
      octx.save();
      octx.shadowColor = "transparent";
      octx.fillStyle = box.isActive ? "rgba(0, 153, 255, 0.10)" : "rgba(56, 189, 248, 0.08)";
      octx.strokeStyle = box.isActive ? "#38bdf8" : "rgba(125, 211, 252, 0.85)";
      octx.lineWidth = box.isActive ? 3.5 : 2.5;
      octx.setLineDash(box.isActive ? [10, 6] : [6, 5]);
      octx.beginPath();
      octx.roundRect(box.x, box.y, box.w, box.h, 10);
      octx.fill();
      octx.stroke();
      octx.setLineDash([]);

      // Pill badge naming Top / Main / Bottom explicitly
      const zoneTitle =
        box.key === "regCounty"
          ? stCode === "WY" ? "LEFT #" : "COUNTY"
          : box.key === "regMonth"
          ? "MONTH"
          : box.key === "regYear"
          ? "DATE"
          : box.key === "top"
          ? "TOP"
          : box.key === "bottom"
          ? "BOTTOM"
          : "MAIN";
      const label = box.isActive
        ? box.isDecal
          ? `✎ EDITING ${zoneTitle}`
          : `✎ EDITING ${zoneTitle} · DRAG`
        : `✎ CLICK TO EDIT ${zoneTitle}`;
      octx.font = "800 18px Inter, Arial, sans-serif";
      const badgeW = octx.measureText(label).width + 24;
      const badgeH = 30;
      const badgeX = Math.max(8, Math.min(bw - badgeW - 8, box.x + (box.w - badgeW) / 2));
      const badgeY = box.y > badgeH + 10 ? box.y - badgeH - 8 : box.y + box.h + 8;
      octx.fillStyle = box.isActive ? "#0099FF" : "rgba(5, 18, 36, 0.94)";
      octx.strokeStyle = "#38bdf8";
      octx.lineWidth = 2;
      octx.beginPath();
      octx.roundRect(badgeX, badgeY, badgeW, badgeH, 15);
      octx.fill();
      octx.stroke();
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(label, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);

      // 4 white circular corner resize handles when selected (for movable text rows)
      if (box.isActive && !box.isDecal) {
        [
          [box.x, box.y],
          [box.x + box.w, box.y],
          [box.x, box.y + box.h],
          [box.x + box.w, box.y + box.h],
        ].forEach(([hx, hy]) => {
          octx.beginPath();
          octx.arc(hx, hy, 9, 0, Math.PI * 2);
          octx.fillStyle = "#ffffff";
          octx.fill();
          octx.lineWidth = 3;
          octx.strokeStyle = "#0099FF";
          octx.stroke();
        });
      }
      octx.restore();
    });
  }

  // 8. Optional safe-zone overlay guides (hidden during print export)
  if (d.overlay && !forPrintProduction) {
    octx.save();
    octx.strokeStyle = "rgba(56, 189, 248, 0.8)";
    octx.lineWidth = 2.5;
    octx.setLineDash([10, 7]);
    octx.beginPath();
    octx.roundRect(fx + fw * 0.055, fy + fh * 0.065, fw * 0.89, fh * 0.87, Math.max(6, fr * 0.75));
    octx.stroke();
    if (d.holes) {
      octx.strokeStyle = "rgba(251, 191, 36, 0.88)";
      octx.setLineDash([6, 5]);
      slots.forEach((slot) => {
        octx.beginPath();
        if (d.holeStyle === "Round") {
          octx.arc(slot.cx, slot.cy, Math.max(14, slot.h * 0.95), 0, Math.PI * 2);
        } else {
          octx.roundRect(slot.cx - slot.w / 2 - 7, slot.cy - slot.h / 2 - 7, slot.w + 14, slot.h + 14, slot.r + 7);
        }
        octx.stroke();
      });
    }
    octx.restore();
  }

  octx.restore();

  ctx.drawImage(plateBuffer, b.x, b.y, b.width, b.height);
}

// Cached WYSIWYG miniature plate thumbnail renderer (220x110 real canvas output)
const plateThumbCache = new Map();
onStateArtReady(() => {
  plateThumbCache.clear();
});

export function getPlateThumbnailDataUrl(mode, id) {
  const cacheKey = `${mode}:${id}`;
  if (plateThumbCache.has(cacheKey)) return plateThumbCache.get(cacheKey);
  if (typeof document === "undefined") return "";
  try {
    const thumbCanvas = document.createElement("canvas");
    thumbCanvas.width = 220;
    thumbCanvas.height = 110;
    const tctx = thumbCanvas.getContext("2d");
    if (!tctx) return "";
    let sampleDesign = createDefaultPlate();
    if (mode === "state") {
      sampleDesign = applyUsStatePlate(sampleDesign, id);
    } else {
      const preset = PLATE_BACKGROUNDS.find((p) => p.id === id) || PLATE_BACKGROUNDS[0];
      sampleDesign = applyPlateBackground(sampleDesign, preset.id);
      if (!sampleDesign.main) sampleDesign.main = preset.sampleMain || "NLG 2026";
      if (!sampleDesign.top && preset.sampleTop) sampleDesign.top = preset.sampleTop;
      if (!sampleDesign.bottom && preset.sampleBottom) sampleDesign.bottom = preset.sampleBottom;
    }
    drawLicensePlate(tctx, null, { x: 2, y: 2, width: 216, height: 106 }, sampleDesign, {
      forPrintProduction: false,
    });
    const dataUrl = thumbCanvas.toDataURL("image/png");
    plateThumbCache.set(cacheKey, dataUrl);
    return dataUrl;
  } catch {
    return "";
  }
}
