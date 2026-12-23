const SITE_URL = "https://nextlevelgamingevents.com";
const DEFAULT_IMAGE = `${SITE_URL}/hero-bg.jpg`;

const NH_CITY_LINKS = [
  { label: "Hudson NH Party Rentals (03051 HQ)", href: "/hudson-nh-party-rentals", tag: "Local HQ" },
  { label: "Manchester NH Event Rentals", href: "/manchester-nh-event-rentals", tag: "NH Hub" },
  { label: "Nashua NH Party Rentals", href: "/nashua-nh-event-rentals", tag: "NH Hub" },
  { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals", tag: "Seacoast NH" },
  { label: "Concord, Salem & Derry NH Party Rentals", href: "/concord-salem-derry-nh-party-rentals", tag: "Statewide NH" },
];

const FL_CITY_LINKS = [
  { label: "Orlando & Central Florida Event Rentals (OCCC & I-Drive)", href: "/orlando-fl-event-rentals", tag: "Orlando FL" },
  { label: "Orlando 360 & Magic Mirror Photo Booth Rental", href: "/orlando-photo-booth-rental", tag: "Orlando Booth" },
  { label: "Kissimmee, Lake Buena Vista & Winter Park FL Rentals", href: "/kissimmee-winter-park-event-rentals", tag: "Near Orlando" },
  { label: "Tampa, Lakeland, Daytona & Central FL I-4 Rentals", href: "/tampa-central-florida-event-rentals", tag: "Central FL" },
];

const REGIONAL_LINKS = [
  { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals", tag: "New England" },
  { label: "Boston, Cambridge & Greater MA Event Rentals", href: "/boston-ma-event-rentals", tag: "Boston MA" },
  { label: "Lowell, Andover & Worcester MA Event Rentals", href: "/lowell-worcester-ma-event-rentals", tag: "Merrimack & Central MA" },
  { label: "Portland & Southern Maine Event & Photo Booth Rentals", href: "/portland-southern-maine-event-rentals", tag: "Southern Maine" },
  { label: "Rhode Island Event Rentals (Providence & Newport RI)", href: "/rhode-island-event-rentals", tag: "Rhode Island" },
  { label: "Connecticut Event Rentals (Hartford, New Haven & Stamford CT)", href: "/connecticut-event-rentals", tag: "CT Events" },
  { label: "North Carolina Branch (Charlotte, Raleigh, Durham & Eastern NC)", href: "/north-carolina-event-rentals", tag: "NC Branch" },
  { label: "Charlotte & Concord NC Event & Sim Racing Rentals", href: "/charlotte-nc-event-rentals", tag: "Charlotte NC" },
  { label: "Raleigh, Durham & Research Triangle NC Event Rentals", href: "/raleigh-durham-nc-event-rentals", tag: "Raleigh NC" },
  { label: "Greensboro, Winston-Salem & High Point Triad NC Rentals", href: "/greensboro-triad-nc-event-rentals", tag: "Triad NC" },
  ...FL_CITY_LINKS,
  { label: "College, High School Post-Prom & Corporate Events", href: "/college-school-corporate-events", tag: "Campus & Corp" },
];

const SPECIALTY_LINKS = [
  { label: "Video Game Event Production, Live Gaming Events & Event Planning Equipment for Gamers", href: "/gaming-events" },
  { label: "Outdoor Movie Nights & 16–40 ft Inflatable / LED Screens", href: "/movie-nights" },
  { label: "16–40 ft Inflatable Movie Screens", href: "/inflatable-movie-screen-rental" },
  { label: "14–20 ft Mobile LED Video Walls", href: "/led-video-wall-rental" },
  { label: "New Hampshire Photo Booth Rental & NH Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
  { label: "360 Slow-Motion Video Booth", href: "/360-video-booth" },
  { label: "Interactive Mirror Photo Booth", href: "/mirror-photo-booth-rental" },
  { label: "Sim Racing & Race Car Simulator Rentals", href: "/sim-racing" },
  { label: "Glow Park Experience & LED Glow Swings", href: "/glow-park" },
  { label: "LED Glow Swings & Seesaws", href: "/led-glow-swings-rental" },
  { label: "3-Channel Silent Disco Headphones", href: "/silent-disco" },
  { label: "Trivia Game Rental & Interactive Live Trivia Nights", href: "/trivia-nights" },
  { label: "Just Dance Giant-Screen Parties", href: "/just-dance" },
  { label: "All 12 Custom Event Novelties", href: "/novelties" },
  { label: "VR Graffiti LAB — VR Rentals, Virtual Reality Graffiti & Custom Souvenirs", href: "/novelties/vr-graffiti" },
  { label: "Custom Trucker Hat Bar & Patched City", href: "/custom-trucker-hat-bar-rental" },
  { label: "Custom Photo Pillow Dolls & Sequin Pillows", href: "/custom-pillow-dolls-rental" },
  { label: "Laser Keychains, Stamped Rings & Plates", href: "/custom-keychains-rings-novelty" },
  { label: "Custom Event Socks, Bracelets & Silly Sacks", href: "/custom-event-socks-bracelets" },
];

const ALL_NH_LINKS_EXCEPT = (currentPath) =>
  [...NH_CITY_LINKS, ...REGIONAL_LINKS].filter((item) => item.href !== currentPath);

const ROUTE_SEO = {
  "/": {
    title: "Next Level Gaming | Event & Party Rentals NH, MA, NC & FL",
    description:
      "Book Next Level Gaming & Novelties in NH, MA, NC & Orlando FL: live gaming events, 360 photo booths, VR arcades, sim racing, outdoor movie screens & novelties.",
    keywords:
      "event rentals, party rentals, party equipment rentals, event rentals NH, nh party rentals, photo booth rental new hampshire, photo booth nh, nh photo booth rental, portsmouth photo booth rental, portsmouth nh photo booth rental, nh movie screen rental, party rentals Manchester NH, party rentals Nashua NH, party rentals Hudson NH, Boston event rentals, event rentals North Carolina, party rentals Charlotte NC, Raleigh event rentals, esports rental, esports rental company, bulk esports rental, event planning equipment for gamers, party planning equipment for gamers, real life gaming experience, video gaming competition production, video gaming tournament event management, video game tournament event production, video game event management, outdoor movie screen rental, inflatable movie screen rental, mobile LED video wall rental, 360 photo booth rental, mirror photo booth rental, photo booth rental NH MA NC, silent disco rental, virtual reality event rental, virtual reality near me, vr arcade near me, vr arena near me, vr gaming near me, vr event games, VR escape room rental, rent racing simulator near me, sim racing simulator rental, glow swings rental, glow park rental, live gaming events, video game event planner, video game tournaments, gaming competitions near me, college event entertainment, corporate event entertainment, novelties, Next Level Gaming, Nxt Level Gaming",
    image: `${SITE_URL}/hero-bg.jpg`,
    preloadImage: "/hero-starfield-bg.webp",
    canonicalPath: "/",
    heroEyebrow: "HUDSON, NH (03051) · NEW ENGLAND · NORTH CAROLINA",
    serviceName: "Turnkey Event & Party Equipment Rentals, Photo Booths, Gaming & Custom Novelties",
    heading: "Event & Party Rentals, Interactive Entertainment & Gaming Events in NH, MA & NC",
    summary:
      "Next Level Gaming & Novelties is a full-service party equipment rental company headquartered in Hudson, New Hampshire (03051) with a regional branch serving North Carolina. Our insured crew delivers, sets up, and staffs giant outdoor inflatable movie screens, daylight mobile LED video walls, 360 video and interactive mirror photo booths, live gaming events and esports tournament production, room-scale Virtual Reality stations, Silent Disco wireless headphones, Sim Racing simulators, Glow Park LED swings, live Trivia Nights, and 12 custom novelty workshops.",
    subhead: "Serving Hudson, Manchester, Nashua, Portsmouth NH, Greater Boston, CT & North Carolina",
    details:
      "Trusted by 23+ universities and colleges, high school post-proms, municipal festivals, corporate teams, and private celebrations across Hudson, Nashua, Manchester, Portsmouth, Salem, Derry, and Concord NH, Greater Boston and Massachusetts, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro, and New Bern NC).",
    highlights: [
      "Headquartered in Hudson, NH (03051) + North Carolina Regional Branch",
      "360 Slow-Motion Video Booths & Full-Length Magic Mirror Photo Booths",
      "16–40 ft Inflatable Movie Screens & 14–20 ft Daylight Mobile LED Video Walls",
      "Room-Scale VR Arcades, 4-Player VR Escape Rooms & Force-Feedback Sim Racing",
      "Turnkey Live Gaming Events, Bulk Esports Rentals & Tournament Production",
      "11 On-Site Make-and-Take Novelty Stations (Trucker Hats, Pillow Dolls, Socks & More)",
    ],
    relatedLinks: [
      ...NH_CITY_LINKS,
      { label: "Photo Booth NH & 360 Booths", href: "/photo-booth" },
      { label: "Outdoor Movie Screens & LED Walls", href: "/movie-nights" },
      { label: "Live Gaming Events & Esports", href: "/gaming-events" },      { label: "Sim Racing Cockpit Simulators", href: "/sim-racing" },
      { label: "Custom Event Novelties (All 11)", href: "/novelties" },
    ],
    faqs: [
      {
        q: "Where can I rent video gaming events, photo booths, outdoor movie screens, and event entertainment in NH, MA, and North Carolina?",
        a: "Next Level Gaming & Novelties is headquartered in Hudson, New Hampshire (03051) with a regional branch serving North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro, Winston-Salem, Cary, Wilmington, New Bern, and Asheville). We deliver turnkey gaming events, outdoor inflatable and mobile LED movie screens, VR stations, 360 and mirror photo booths, silent disco, sim racing, glow parks, trivia nights, and custom event novelties across NH, MA, CT, New England, and North Carolina.",
      },
      {
        q: "What is included in a Next Level Gaming & Novelties event rental package?",
        a: "Every rental is 100% turnkey, commercially insured, and staffed by our event crew. We handle transportation, heavy commercial setup, live technical operation or hosting, custom overlays/graphics where applicable, and complete teardown after your event.",
      },
      {
        q: "What sizes of outdoor movie screens and LED video walls can I rent?",
        a: "We rent both daylight-visible Mobile LED Video Wall Trailers (14 ft, 16 ft, and 20 ft screens) and giant Outdoor Inflatable Movie Screens (16 ft, 21 ft, 26 ft, and 40 ft drive-in screens), complete with HD projection or LED processing, concert-grade audio towers, and FM drive-in radio transmitters.",
      },
      {
        q: "Do you provide photo booth rentals in Portsmouth, Manchester, Nashua, and Hudson, NH?",
        a: "Yes! Our crew regularly delivers 360 slow-motion video booths and full-length interactive mirror photo booths with VIP red carpets, stanchions, studio LED lighting, props, custom overlays, and instant QR/SMS sharing across Portsmouth, Dover, Exeter, Hampton, Manchester, Nashua, Hudson, Concord, Salem, and Derry, NH.",
      },
      {
        q: "What custom event novelties and interactive maker workshops do you offer?",
        a: "Our 11 on-site DIY novelty stations include Patched City custom trucker hats and beanies, custom trucker hats, custom printed socks, Bead-tastics and intention bracelets, custom photo pillow dolls, reversible sequin pillows, laser-engraved wood and metal keychains, hammerless stamped custom rings, Silly Sacks character plush bags, and personalized novelty license plates.",
      },
    ],
  },
  "/gaming-events": {
    title: "Video Game Event Production, Tournaments & Arcade Rentals",
    description:
      "Turnkey video game event production, competition & tournament management, bulk esports & arcade game rentals (16–64+ players) across NH, Boston MA, CT, NC & FL.",
    keywords:
      "video game event production, video gaming event management, video game competition production, video gaming competition production, video gaming tournament production, video gaming tournament event production, arcade video game rentals boston ma, video gaming convention production, esports convention production, private gaming party, video game event planner, event planning equipment for gamers, live gaming events, next level fec attraction, gaming events, real life gaming experience, gaming event, video game event, video game events, video gaming events, video game events near me, esports tournaments near me, esports screening, video game event management, video game convention management, video gaming tournament event management, video gaming competition production, video game tournament event production, esports rental company, bulk esports rental, party planning equipment for gamers, esports rental, next level gaming ct, new england gaming, gaming events this weekend, next level gaming, nxt level gaming, video game tournaments, gaming event rental, gaming event planning, boston gaming events, gaming events Boston MA, college gaming events Boston, video game party rental Manchester NH, gaming events Hudson NH, gaming events Portsmouth NH, video gaming event rental New Hampshire, Connecticut gaming events, gaming event rentals Charlotte NC, mobile video game party Raleigh NC, esports tournament production NH MA CT NC, Super Smash Bros tournament rental, Mario Kart event rental Boston MA Charlotte NC",
    image: `${SITE_URL}/gaming-events-experience-1.jpg`,
    preloadImage: "/gaming-events-experience-1.jpg",
    canonicalPath: "/gaming-events",
    heroEyebrow: "ESPORTS RENTAL COMPANY & TOURNAMENT PRODUCTION · NH, MA, CT & NC",
    heroDisplayTitle: "VIDEO GAME EVENT PRODUCTION & LIVE GAMING",
    serviceName: "Video Game Event Production, Live Gaming Events & Esports Tournament Rentals",
    heading: "Video Game Event Production, Live Gaming Events & Video Gaming Tournament Event Production in NH, MA, CT & NC",
    summary:
      "Next Level Gaming & Novelties (Nxt Level Gaming) is a premier New England and North Carolina video game event production company, video game event planner, esports rental company, and Next Level FEC attraction provider delivering turnkey live gaming events, private gaming party setups, video gaming tournament event production, video gaming convention production, esports convention production, bulk esports rentals, and event & party planning equipment for gamers across Hudson, Nashua, Manchester, Portsmouth, and Concord NH, Greater Boston and Massachusetts, Connecticut (Hartford, New Haven, Hamden, Danbury, Stamford, New London CT), and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Full-Scale Video Gaming Tournament Event Production, Consoles & 12–40 ft Jumbo Screens",
    details:
      "From a private gaming party or Deluxe four-screen lounge to Ultimate eight-screen arenas and full Bulk Esports, Esports Convention Production, and Video Gaming Convention Production with PlayStation 5, Xbox Series X, Nintendo Switch, and classic retro NES consoles, our crew brings every controller, bracket, concert speaker, and 12 ft to 40 ft HD spectator screen needed for a real-life gaming experience, corporate holiday party, or campus championship.",
    highlights: [
      "Complete event & party planning equipment for gamers — 16 to 64+ simultaneous players",
      "Full video game event production, tournament bracket management & esports convention production",
      "Turnkey private gaming party lounges, Next Level FEC attraction & bulk esports rental packages",
      "PlayStation 5, Xbox Series X, Nintendo Switch & classic retro NES library",
      "Serving Hudson NH, Manchester, Boston, Connecticut (CT) & North Carolina",
    ],
    relatedLinks: [      { label: "Force-Feedback Sim Racing Cockpits", href: "/sim-racing" },
      { label: "Just Dance Giant-Screen Parties", href: "/just-dance" },
      { label: "Interactive Trivia Game Shows", href: "/trivia-nights" },
      { label: "NH, MA & CT Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "North Carolina Event Rentals", href: "/north-carolina-event-rentals" },
    ],
    offers: [
      {
        name: "Live Gaming Events & Private Gaming Party Rental Package",
        description: "Turnkey private gaming party and campus live gaming events setup with four 12 ft HD multiplayer gaming stations plus a giant 21 ft to 32 ft HD spectator screen, modern consoles (PS5, Xbox Series X, Switch), concert sound, and on-site event crew.",
      },
      {
        name: "Next Level FEC Attraction & Ultimate Live Gaming Event Package",
        description: "Eight 12 ft HD gaming screens plus a colossal 26 ft jumbo championship screen, virtual smartphone DJ dance party integration, and full technician staffing.",
      },
      {
        name: "Event Planning Equipment for Gamers & Video Gaming Tournament Event Production",
        description: "High-capacity event planning equipment for gamers, custom bracket management, main-stage championship projection, and turnkey video gaming tournament event production for colleges, schools, and arenas.",
      },
      {
        name: "Video Game Event Production, Video Gaming Event Management & Competition Production",
        description: "Full-scale video game event production, video gaming event management, video game competition production, video gaming tournament production, arcade video game rentals, video gaming convention production, esports convention production, live esports screening displays, and party planning equipment for gamers across NH, Boston MA, CT, NC, and Orlando FL.",
      },
    ],
    faqs: [
      {
        q: "How many players can participate at once in a Next Level live gaming event?",
        a: "Our setups accommodate from 16 to over 64 simultaneous players, with hundreds of spectators watching live matches on giant 21 ft to 40 ft jumbo projection or LED screens. We tailor station counts to your crowd size and venue.",
      },
      {
        q: "What is included in your bulk esports rental and video game tournament event production?",
        a: "Every video game tournament event production package includes four to eight 12 ft HD player stations, a 21 ft to 40 ft giant spectator championship screen, PlayStation 5, Xbox Series X, Nintendo Switch, and retro NES consoles, controllers, tournament bracket management, concert audio, and full on-site video game event management crew.",
      },
      {
        q: "Do you provide party planning equipment for gamers and real-life gaming experiences for private parties and campuses?",
        a: "Yes! Our crew supplies complete party planning equipment for gamers—creating a spacious, high-capacity real-life gaming experience inside college student unions, high school gyms, corporate venues, and private events without squeezing guests into a cramped game truck.",
      },
      {
        q: "Do you host gaming events in Connecticut (CT), Massachusetts, New Hampshire, and North Carolina?",
        a: "Yes! From our Hudson, NH (03051) base and our North Carolina branch, we produce live gaming events and esports tournaments across NH, Boston MA, Connecticut (Hartford, New Haven, Hamden, Danbury, Stamford, New London), Rhode Island, and NC (Charlotte, Raleigh, Durham, Greensboro).",
      },
    ],
  },
  "/movie-nights": {
    title: "Outdoor Movie Screen & Mobile LED Wall Rentals | 16–40 ft",
    description:
      "Book giant 16–40 ft inflatable movie screens & 14–20 ft daylight mobile LED walls in NH, MA, NC & Orlando FL. Concert sound, FM drive-in & crew. Free quote!",
    keywords:
      "nh movie screen rental, outdoor movie screen rental, inflatable movie screen rental, mobile LED video wall trailer rental, movie screen rental NH, hudson nh movie screen rental, manchester nh movie screen rental, portsmouth nh movie screen rental, outdoor movie rental Boston MA, inflatable movie screen rental Charlotte NC, movie screen rental Raleigh NC, drive-in movie screen rental, backyard movie night rental, event rentals NH",
    image: `${SITE_URL}/experience-movie-nights.jpg`,
    canonicalPath: "/movie-nights",
    heroEyebrow: "NH MOVIE SCREEN RENTALS & MOBILE LED TRAILERS · NH, MA, CT & NC",
    heroDisplayTitle: "OUTDOOR MOVIE SCREEN & LED WALL RENTALS",
    serviceName: "Outdoor Inflatable Movie Screen & Mobile LED Video Wall Rentals",
    heading: "Outdoor Movie Screen & Mobile LED Video Wall Rentals in NH, MA & NC",
    summary:
      "Rent giant outdoor inflatable movie screens (16 ft, 21 ft, 26 ft, and 40 ft) and daylight-visible mobile LED video wall trailers (14 ft, 16 ft, and 20 ft) from Next Level Gaming & Novelties across Hudson NH, Nashua, Manchester, Portsmouth, Concord, Greater Boston, Massachusetts, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
    subhead: "16–40 ft Inflatable Cinema Screens & 14–20 ft Daylight Mobile LED Video Walls",
    details:
      "Whether you are planning a daytime tailgate or commencement screen rental with a high-nit Mobile LED Trailer or an under-the-stars campus or backyard movie night with a giant Inflatable Screen and FM drive-in radio transmitter, every rental includes concert-grade audio and full crew operation.",
    highlights: [
      "Daylight-visible 14 ft, 16 ft & 20 ft Mobile LED Video Wall Trailers",
      "Evening & Drive-In 16 ft, 21 ft, 26 ft & 40 ft Outdoor Inflatable Screens",
      "Concert-grade dual audio towers + FM radio car stereo broadcast transmitters",
      "Video playback & licensing guidance for schools, towns & colleges",
      "Local NH Movie Screen delivery in Hudson, Manchester, Nashua, Portsmouth & NC",
    ],
    relatedLinks: [
      { label: "14–20 ft Mobile LED Video Wall Trailers", href: "/led-video-wall-rental" },
      { label: "16–40 ft Inflatable Movie Screen Rentals", href: "/inflatable-movie-screen-rental" },
      { label: "Silent Disco Drive-In Headphone Option", href: "/silent-disco" },
      { label: "Live Video Gaming Big-Screen Setups", href: "/gaming-events" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
      { label: "Portsmouth NH & Seacoast Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },
    ],
    offers: [
      {
        name: "16 ft, 21 ft, 26 ft & 40 ft Outdoor Inflatable Movie Screen Rentals",
        description: "Giant commercial air-inflated cinema screens with high-lumen HD projection, concert-grade audio towers, and on-site projectionist crew for 75 ft to 200 ft viewing distances.",
      },
      {
        name: "14 ft, 16 ft & 20 ft Daylight Mobile LED Video Wall Trailer & Mobile LED Screen Rental NC / NH",
        description: "Ultra-bright daylight-visible mobile LED video wall trailers engineered for midday outdoor festivals, college tailgates, graduation ceremonies, and sports watch parties across NH, Boston MA, and North Carolina.",
      },
      {
        name: "Drive-In Movie FM Radio Transmitter & Concert Sound Package",
        description: "Commercial FM radio broadcast transmitters and high-output speaker arrays allowing guests to listen from car stereos or lawn seating.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between an inflatable movie screen and a mobile LED video wall trailer?",
        a: "Inflatable movie screens (16 ft to 40 ft) use high-lumen digital projectors and are engineered for evening screenings, twilight movies, or indoor gym auditoriums. Mobile LED video wall trailers (14 ft to 20 ft) feature ultra-bright daylight-visible LED panels that deliver vivid picture quality in direct midday sunlight.",
      },
      {
        q: "Which outdoor movie screen size should I rent for my crowd and viewing distance?",
        a: "Our 16 ft inflatable screen offers a 75 ft viewing distance for medium gatherings; the 21 ft screen supports up to 125 ft; the 26 ft screen reaches 200 ft for large campus quads and parks; and our colossal 40 ft cinema screen is built for full drive-ins and city festivals.",
      },
      {
        q: "Can we broadcast movie sound through FM car radios for drive-in movies?",
        a: "Yes! Alongside our concert-grade audio towers, we provide commercial FM radio transmitters so attendees can listen comfortably through their own car sound systems.",
      },
      {
        q: "Where do you deliver outdoor movie screens and LED video walls?",
        a: "We deliver turnkey NH movie screen rentals and LED trailer rentals across New Hampshire (Hudson, Manchester, Nashua, Portsmouth, Concord), Massachusetts (Boston, Lowell, Worcester), Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro, Winston-Salem).",
      },
    ],
  },
  "/led-video-wall-rental": {
    title: "Mobile LED Video Wall Trailer Rental | 14–20 ft Daylight LED",
    description:
      "Book 14–20 ft daylight mobile LED video wall trailers in NH, MA, CT, Raleigh-Durham Triangle NC & Orlando FL. Direct-sun screen, PA sound & crew. Free quote!",
    keywords:
      "mobile LED video wall rental, triangle rental led, LED screen trailer rental, outdoor LED wall rental, daylight LED screen rental, mobile LED wall trailer NH, LED video wall rental Boston MA, mobile LED screen rental Charlotte NC, LED video wall rental Raleigh NC, tailgate LED screen trailer rental, jumbotron rental NH MA NC",
    image: `${SITE_URL}/movie-nights-led.jpg`,
    canonicalPath: "/led-video-wall-rental",
    heroEyebrow: "DAYLIGHT-VISIBLE 14 FT, 16 FT & 20 FT JUMBOTRON TRAILERS",
    heroDisplayTitle: "MOBILE LED VIDEO WALL TRAILER RENTALS",
    heroSubtitleOverride:
      "Ultra-bright 14 ft, 16 ft, and 20 ft daylight mobile LED screen trailers for midday outdoor festivals, college tailgates, graduation ceremonies, and live sports watch parties across NH, MA, CT & NC.",
    serviceName: "Mobile LED Video Wall Trailer & Daylight Jumbotron Screen Rentals",
    heading: "Mobile LED Video Wall & Daylight LED Screen Trailer Rentals in NH, MA, CT & NC",
    summary:
      "Rent ultra-bright 14 ft, 16 ft, and 20 ft daylight-visible mobile LED video wall trailers from Next Level Gaming Events & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Boston MA, Connecticut, New England, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Built for Direct Midday Sunlight — Zero Darkness Required",
    details:
      "Our hydraulic trailer-mounted mobile LED video walls deploy quickly at parks, stadiums, campuses, and street festivals—complete with live HDMI/SDI video switching, streaming playback, concert audio towers, and an on-site LED engineer.",
    highlights: [
      "Available in 14 ft, 16 ft, and 20 ft high-brightness daylight LED panels",
      "Visible in direct afternoon sunshine — no waiting until sunset",
      "Live HDMI/SDI camera feeds, sports streaming & sponsor looping graphics",
      "Includes concert-grade outdoor PA speakers & FM drive-in transmission",
    ],
    relatedLinks: [
      { label: "All Outdoor Movie & Cinema Options", href: "/movie-nights" },
      { label: "16–40 ft Inflatable Movie Screens", href: "/inflatable-movie-screen-rental" },
      { label: "Live Gaming Tournament Big Screens", href: "/gaming-events" },
      { label: "Hudson NH Party Rentals", href: "/hudson-nh-party-rentals" },
      { label: "Manchester NH Event Rentals", href: "/manchester-nh-event-rentals" },
      { label: "North Carolina Event Rentals", href: "/north-carolina-event-rentals" },
    ],
    offers: [
      {
        name: "14 ft, 16 ft & 20 ft Mobile LED Video Wall Trailer Rental",
        description: "Daylight-visible outdoor mobile LED screen trailer with concert audio system and on-site video technician for daytime and evening events.",
      },
    ],
    faqs: [
      {
        q: "Can a mobile LED video wall be seen clearly in direct daytime sunlight?",
        a: "Yes! Our 14 ft, 16 ft, and 20 ft mobile LED video wall trailers use high-nit outdoor LED panels specifically engineered for crisp, vivid visibility in full afternoon sunshine as well as at night.",
      },
      {
        q: "How fast does the mobile LED screen trailer set up on event day?",
        a: "Our hydraulic mobile LED trailers position and elevate cleanly without bulky truss rigging, making them ideal for tight festival schedules, tailgates, races, and graduation commencements.",
      },
    ],
  },
  "/inflatable-movie-screen-rental": {
    title: "Inflatable Movie Screen Rental (16–40 ft) | NH, MA & NC",
    description:
      "Rent giant 16ft, 21ft, 26ft & 40ft outdoor inflatable movie screens with HD projection, concert audio & FM drive-in transmitters in NH, Boston MA & NC.",
    keywords:
      "inflatable movie screen rental, outdoor movie screen rental, giant movie screen rental, drive-in movie screen rental, backyard movie screen rental, nh movie screen rental, inflatable movie screen rental NH, outdoor movie screen rental Boston MA, inflatable movie screen rental Charlotte NC, movie screen rental Raleigh NC",
    image: `${SITE_URL}/movie-nights-experience-1.jpg`,
    canonicalPath: "/movie-nights",
    heroEyebrow: "GIANT 16 FT, 21 FT, 26 FT & 40 FT DRIVE-IN CINEMA SCREENS",
    heroDisplayTitle: "GIANT INFLATABLE MOVIE SCREEN RENTALS",
    heroSubtitleOverride:
      "Turn any campus quad, town park, school field, or backyard into an open-air movie theater with 16 ft to 40 ft inflatable cinema screens, HD projection, concert sound, and FM drive-in transmitters.",
    serviceName: "Giant Outdoor Inflatable Movie Screen & Drive-In Cinema Rentals",
    heading: "Giant 16 ft to 40 ft Outdoor Inflatable Movie Screen Rentals in NH, MA, CT & NC",
    summary:
      "Turn any campus quad, town park, school field, or backyard into an open-air cinema with 16 ft, 21 ft, 26 ft, and 40 ft inflatable movie screen rentals from Next Level Gaming Events & Novelties across Hudson NH (03051), Manchester, Nashua, Portsmouth, Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "16 ft, 21 ft, 26 ft & Colossal 40 ft Air-Inflated Cinema Screens with Concert Sound",
    details:
      "Every inflatable movie night rental is 100% turnkey and includes commercial movie screens, high-lumen HD digital projection, concert-grade audio towers, optional FM radio transmitters for drive-in movies, and full setup and operation by our projection crew.",
    highlights: [
      "16 ft (75 ft view), 21 ft (125 ft view), 26 ft (200 ft view) & 40 ft Drive-In Screens",
      "High-lumen HD laser/digital projection with crisp nighttime contrast",
      "Concert sound towers + FM car radio transmitter for drive-in seating",
      "Full setup, anchoring, licensing guidance & teardown across NH, MA, CT & NC",
    ],
    relatedLinks: [
      { label: "All Outdoor Movie & Cinema Options", href: "/movie-nights" },
      { label: "Daylight Mobile LED Video Walls", href: "/led-video-wall-rental" },
      { label: "Silent Disco Quiet Movie Screening", href: "/silent-disco" },
      { label: "Nashua NH Event Rentals", href: "/nashua-nh-event-rentals" },
      { label: "Concord, Salem & Derry NH Rentals", href: "/concord-salem-derry-nh-party-rentals" },
    ],
    offers: [
      {
        name: "16 ft & 21 ft Outdoor Inflatable Movie Screen Package",
        description: "Ideal for backyards, HOAs, schools, camps, and community parks, complete with HD projector, concert audio, and technician.",
      },
      {
        name: "26 ft & 40 ft Giant Drive-In & Campus Quad Inflatable Cinema Screen",
        description: "Massive stadium-scale outdoor movie screens with concert line-array audio and FM drive-in radio transmitter.",
      },
    ],
    faqs: [
      {
        q: "What sizes of inflatable movie screens do you rent?",
        a: "We rent 16 ft (up to 75 ft viewing distance), 21 ft (up to 125 ft viewing distance), 26 ft (up to 200 ft viewing distance), and colossal 40 ft drive-in outdoor inflatable movie screens.",
      },
      {
        q: "Does the inflatable movie screen rental include a projector, sound system, and operator?",
        a: "Yes! Every rental is 100% turnkey with commercial blower/frame, HD projector, media playback deck, concert speakers, optional FM drive-in transmitter, and an on-site crew member from setup through breakdown.",
      },
    ],
  },
  "/trivia-nights": {
    title: "Trivia Game Rental & Live Trivia Night Host | Buzzers & Crew",
    description:
      "Book a live-hosted trivia game rental with wireless team buzzers, giant HD scoreboards & custom categories in NH, MA, NC & Orlando FL. Fast free quote!",
    keywords:
      "trivia game rental, nh trivia night rental, interactive trivia night rental NH, game show rental NH MA NC, trivia night rental, corporate trivia host Charlotte NC, college trivia night Raleigh Durham NC, live trivia host New Hampshire Massachusetts, corporate game show rental New England North Carolina, wireless buzzer game show rental",
    image: `${SITE_URL}/experience-trivia-nights.jpg`,
    canonicalPath: "/trivia-nights",
    heroEyebrow: "LIVE GAME SHOW HOST · WIRELESS BUZZERS · BIG-SCREEN LEADERBOARDS",
    heroDisplayTitle: "INTERACTIVE TRIVIA NIGHT & GAME SHOW RENTALS",
    serviceName: "Interactive Trivia Night, Trivia Game Rental & Game Show Event Rentals",
    heading: "Interactive Trivia Night, Trivia Game Rental & Game Show Rentals in NH, MA & NC",
    summary:
      "Bring live-hosted interactive trivia night, turnkey trivia game rental, and wireless buzzer game show rentals to your college campus, corporate team-building or holiday party, school, or venue with Next Level Gaming & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Boston MA, New England, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
    subhead: "Charismatic Live Hosts, Digital Wireless Buzzers & Giant-Screen Scoring",
    details:
      "Our turnkey trivia game rentals and live game shows transform cafeterias, student centers, hotel ballrooms, and corporate offices into high-energy television game shows—complete with custom question categories, live sound, timers, and automated team leaderboards on screens up to 32 feet.",
    highlights: [
      "Energetic live game show emcee/host & concert sound included",
      "Wireless handheld team buzzers or smartphone team response scoring",
      "Custom branded trivia game rental categories for companies, campuses & themes",
      "Scalable from 20 corporate teammates to 500+ college orientation crowds",
    ],
    relatedLinks: [
      { label: "Live Gaming Events & Esports", href: "/gaming-events" },
      { label: "Just Dance Giant-Screen Party", href: "/just-dance" },
      { label: "Silent Disco Wireless Headphones", href: "/silent-disco" },
      { label: "College, School & Corporate Events", href: "/college-school-corporate-events" },
      { label: "Manchester NH Event Rentals", href: "/manchester-nh-event-rentals" },
    ],
    offers: [
      {
        name: "Live-Hosted Interactive Trivia Night & Trivia Game Rental Package",
        description: "Professional live game show host, concert sound system, giant-screen leaderboards, and multi-round multimedia trivia game rental competition.",
      },
      {
        name: "Wireless Digital Team Buzzer Game Show Rental",
        description: "Fast-finger wireless tabletop buzzers and smartphone scoring systems for college orientations, corporate team building, and school assemblies.",
      },
    ],
    faqs: [
      {
        q: "What is included with your interactive trivia night and trivia game rental?",
        a: "Every trivia game rental includes an energetic live game show host, concert sound equipment, giant-screen leaderboards up to 32 ft, custom multimedia trivia rounds, and wireless buzzers or smartphone team scoring.",
      },
      {
        q: "Can trivia questions be customized for our company or university?",
        a: "Yes! We can build custom trivia rounds highlighting your company culture, campus history, industry topics, or pop culture themes.",
      },
    ],
  },
  "/photo-booth": {
    title: "New Hampshire Photo Booth Rental | 360 & Magic Mirror Booths",
    description:
      "Book a 360 slow-motion video booth or Magic Mirror photo booth rental in NH, MA, NC & Orlando FL. Includes VIP red carpet, custom overlays, props & attendant.",
    keywords:
      "new hampshire photo booth rental, photo booth rental new hampshire, nh photo booth rental, photo booth nh, 360 photo booth rental, photo booth rental, mirror photo booth rental, mirror photobooth rental, photo booth rental NH, manchester nh photo booth rental, nashua nh photo booth rental, hudson nh photo booth rental, concord nh photo booth rental, dover nh photo booth rental, salem nh photo booth rental, 360 video booth rental NH, photo booth rental Boston MA, 360 photo booth rental Charlotte NC, photo booth rental Raleigh NC, interactive photo booth, wedding photo booth rental, corporate holiday party photo booth rental",
    image: `${SITE_URL}/experience-360-video-booth.jpg`,
    canonicalPath: "/photo-booth",
    heroEyebrow: "PHOTO BOOTH RENTAL NEW HAMPSHIRE · MANCHESTER, NASHUA, HUDSON & NC",
    heroDisplayTitle: "PHOTO BOOTH NH — 360 & MIRROR BOOTHS",
    heroTagline: "360 Video Photo Booth  /  Interactive Mirror Photo Booth",
    serviceName: "Photo Booth Rental New Hampshire — 360 Video Booth & Magic Mirror Photo Booth Rentals",
    heading: "Photo Booth Rental New Hampshire (NH Photo Booth Rental) — 360 Video & Magic Mirror Booths",
    summary:
      "Capture viral slow-motion videos and instant printed photo keepsakes with turnkey Photo Booth Rental New Hampshire (NH photo booth rental) packages from Next Level Gaming & Novelties. Choose our 360 slow-motion Video Booth platform or full-length interactive Magic Mirror Photo Booth—delivered with red carpet, VIP stanchions, studio LED ring lighting, party props, custom event overlays, QR/SMS instant sharing, and an on-site attendant across Hudson, Nashua, Manchester, Concord, Salem, Derry, and Portsmouth NH, Greater Boston MA, Connecticut, and North Carolina.",
    subhead: "Statewide New Hampshire 360 Video Booths & Full-Length Interactive Magic Mirror Photo Booths",
    details:
      "Whether you are booking a wedding or gala in New Hampshire, a corporate holiday party in Manchester, Nashua, or Boston, a high school prom in Hudson or Salem, or a campus formal in North Carolina, our commercial 360 video booth and touch-screen mirror photo booth packages arrive 100% turnkey and staffed.",
    highlights: [
      "360 Slow-Motion Video Photo Booth & Full-Length Interactive Magic Mirror Photo Booth",
      "Red carpet entrance, velvet VIP stanchions & commercial LED studio ring lighting",
      "Custom branded photo/video overlays, props & instant QR / SMS phone downloads",
      "Statewide NH photo booth delivery (Manchester, Nashua, Hudson, Concord, Salem & Seacoast NH)",
    ],
    relatedLinks: [
      { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "Manchester NH Event & Photo Booth Rentals", href: "/manchester-nh-event-rentals" },
      { label: "Nashua NH Party & Photo Booth Rentals", href: "/nashua-nh-event-rentals" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
      { label: "Concord, Salem & Derry NH Party Rentals", href: "/concord-salem-derry-nh-party-rentals" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
    ],
    offers: [
      {
        name: "NH Photo Booth Rental — 360 Slow-Motion Video Photo Booth Platform",
        description: "Motorized 360-degree rotating camera platform with studio LED ring lighting, custom slow-motion video overlays, music tracks, and instant QR/SMS sharing.",
      },
      {
        name: "Photo Booth Rental New Hampshire — Interactive Full-Length Magic Mirror Booth",
        description: "Touch-screen full-length mirror photo booth with animated voice prompts, interactive glass signature drawing, party props, and instant keepsake prints.",
      },
      {
        name: "Manchester, Nashua & Hudson NH VIP Red Carpet & Booth Attendant Package",
        description: "Included with every NH, MA, CT & NC photo booth rental: red carpet entrance, velvet ropes, custom event graphics, and full setup and attendant service.",
      },
    ],
    faqs: [
      {
        q: "Where do you deliver photo booth rentals in New Hampshire, Massachusetts, and North Carolina?",
        a: "We deliver, set up, and staff NH photo booth rentals—including 360 video booths and interactive mirror photo booths—across Portsmouth NH, the NH Seacoast (Dover, Exeter, Hampton, Durham), Manchester NH, Nashua NH, Hudson NH, Concord NH, Salem NH, Derry NH, Londonderry NH, Greater Boston, Lowell, and Worcester MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
      },
      {
        q: "How does the 360 video photo booth work?",
        a: "Guests step onto an elevated platform while a motorized camera arm rotates 360 degrees around them, capturing high-resolution slow-motion video rendered with custom event graphics and music for immediate QR code or SMS phone download.",
      },
      {
        q: "What is an interactive mirror photo booth?",
        a: "The interactive mirror photo booth is a full-length touch-screen mirror displaying playful animations, countdowns, and voice prompts. Guests pose, sign their names directly on the mirror glass, and take home glossy printed photos and digital copies.",
      },
      {
        q: "How much space, power, and staffing is needed for a photo booth rental?",
        a: "The 360 video booth needs a 10x10 ft open area and the mirror photo booth needs 8x8 ft, running on a standard 120V outlet. Every rental includes a dedicated on-site booth attendant from setup through teardown.",
      },
    ],
  },
  "/360-video-booth": {
    title: "360 Video Booth & 360 Photo Booth Rental | NH, MA & NC",
    description:
      "Rent a 360 slow-motion video booth platform with VIP red carpet, LED studio ring lighting, custom video overlays & instant QR sharing in NH, MA, CT & NC.",
    keywords:
      "360 photo booth rental, 360 video booth rental, 360 camera booth rental, slow motion 360 photo booth rental, 360 photo booth rental NH, portsmouth nh 360 photo booth rental, manchester nh 360 photo booth rental, hudson nh 360 photo booth rental, 360 photo booth rental Boston MA, 360 photo booth rental Charlotte NC, 360 video booth rental Raleigh NC",
    image: `${SITE_URL}/photo-booth-experience-2.jpg`,
    canonicalPath: "/photo-booth",
    heroEyebrow: "COMMERCIAL 360 CAMERA PLATFORM · INSTANT QR & SMS VIDEO SHARING",
    heroDisplayTitle: "360 VIDEO BOOTH & 360 PHOTO BOOTH RENTAL",
    heroTagline: "Slow-Motion 360 Camera Arm  /  VIP Red Carpet  /  Custom Overlays",
    heroSubtitleOverride:
      "Step onto our commercial 360 platform for viral slow-motion videos rendered with custom event branding, music tracks, studio ring lighting, red carpet stanchions, and instant smartphone sharing across NH, MA, CT & NC.",
    featuredCard: "360 Video Booth",
    serviceName: "360 Slow-Motion Video Booth & 360 Camera Platform Rentals",
    heading: "360 Photo Booth & Slow-Motion 360 Video Booth Rentals in NH, MA, CT & NC",
    summary:
      "Rent a commercial 360 slow-motion video booth platform from Next Level Gaming Events & Novelties across Hudson NH (03051), Portsmouth, Manchester, Nashua, Concord, Greater Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC). Guests step onto our elevated platform while a motorized HD camera arm captures viral 360-degree slow-motion videos rendered instantly with custom event graphics and music.",
    subhead: "Motorized 360 Camera Arm, VIP Red Carpet, Studio Lighting & Instant QR/SMS Video Sharing",
    details:
      "Every 360 video booth rental includes an elevated multi-guest platform (fitting 3–5 guests per spin), motorized overhead rotating arm, LED studio ring lighting, VIP red carpet and stanchions, party props, custom overlay graphics, instant QR/SMS downloads, and an attendant.",
    highlights: [
      "Spacious commercial 360 platform fits 3 to 5 guests per slow-motion take",
      "Instant automated rendering with custom event border overlays & music",
      "Instant contactless download to guest phones via QR code, AirDrop or SMS",
      "Includes VIP red carpet, stanchions, LED studio lights & dedicated attendant",
    ],
    relatedLinks: [
      { label: "Compare All NH & Seacoast Photo Booths", href: "/photo-booth" },
      { label: "Interactive Mirror Photo Booth Rental", href: "/mirror-photo-booth-rental" },
      { label: "Portsmouth NH Photo Booth Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "Manchester NH Event Rentals", href: "/manchester-nh-event-rentals" },
      { label: "Custom Trucker Hat Bar Workshop", href: "/custom-trucker-hat-bar-rental" },
    ],
    offers: [
      {
        name: "360 Slow-Motion Video Booth Platform Rental",
        description: "Turnkey 360 rotating camera booth with LED studio lighting, VIP stanchions, red carpet, custom event video overlays, instant QR/SMS sharing, and attendant.",
      },
    ],
    faqs: [
      {
        q: "How many guests can stand on the 360 video booth platform at once?",
        a: "Our commercial 360 video booth platform comfortably accommodates 3 to 5 guests at a time for group slow-motion videos.",
      },
      {
        q: "How do guests receive their 360 slow-motion videos?",
        a: "Videos are processed automatically within seconds with your custom event overlay and soundtrack, and guests download them immediately to their smartphones via QR code, SMS text, or email.",
      },
    ],
  },
  "/360-booth": {
    title: "360 Photo Booth & 360 Video Booth Rental | Hudson NH, Portsmouth, Boston & NC",
    description:
      "Rent a 360 slow-motion video booth platform with VIP red carpet, LED studio ring lighting, custom video overlays & instant QR sharing in NH, MA, CT & NC.",
    keywords:
      "360 photo booth rental, 360 video booth rental, 360 camera booth rental, slow motion 360 photo booth rental, 360 photo booth rental NH, 360 photo booth rental Boston MA, 360 photo booth rental Charlotte NC",
    image: `${SITE_URL}/photo-booth-experience-2.jpg`,
    canonicalPath: "/360-video-booth",
    noindex: true,
    serviceName: "360 Slow-Motion Video Booth & 360 Camera Platform Rentals",
  },
  "/mirror-photo-booth-rental": {
    title: "Interactive Mirror Photo Booth Rental | NH, MA & NC",
    description:
      "Rent a full-length interactive magic mirror photo booth with touch-screen animations, custom prints, red carpet & attendant in NH, Boston MA, CT & NC.",
    keywords:
      "mirror photo booth rental, magic mirror photobooth rental, magic mirror photo booth rental, interactive mirror photo booth rental, mirror photo booth rental NH, portsmouth nh mirror photo booth rental, manchester nh photo booth rental, mirror photo booth rental Boston MA, mirror photo booth rental Charlotte NC, wedding mirror photo booth rental",
    image: `${SITE_URL}/photo-booth-experience-1.jpg`,
    canonicalPath: "/photo-booth",
    heroEyebrow: "FULL-LENGTH TOUCH-SCREEN MAGIC MIRROR · PRINTS & DIGITAL SHARING",
    heroDisplayTitle: "INTERACTIVE MIRROR PHOTO BOOTH RENTAL",
    heroTagline: "Full-Length Magic Mirror  /  On-Glass Signatures  /  Keepsake Prints",
    heroSubtitleOverride:
      "Elevate weddings, proms, formals, and corporate galas with our full-length touch-screen Magic Mirror Photo Booth—featuring animated voice prompts, interactive glass signing, glossy photo keepsakes, and red carpet VIP setup.",
    featuredCard: "Mirror Photo Booth",
    serviceName: "Interactive Full-Length Mirror Photo Booth Rentals",
    heading: "Interactive Full-Length Mirror Photo Booth Rentals in NH, MA, CT & NC",
    summary:
      "Book a full-length interactive mirror photo booth rental from Next Level Gaming Events & Novelties in Hudson NH, Portsmouth, Manchester, Nashua, Greater Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC). Guests pose in front of a giant touch-screen mirror featuring animated voice prompts, neon signature drawing on the glass, instant keepsake photo prints, and digital sharing.",
    subhead: "Full-Length Touch-Screen Magic Mirror, Custom Print Overlays, Red Carpet & Attendant",
    details:
      "Ideal for weddings, college formals, high school proms, and corporate galas, our mirror photo booth package includes an 8x8 ft red carpet setup, VIP stanchions, studio flash lighting, fun props, custom print templates, instant SMS/QR digital sharing, and a professional on-site attendant.",
    highlights: [
      "Sleek open-air full-length reflective touch-screen mirror frame",
      "Guests draw custom neon signatures & emojis directly onto the mirror glass",
      "Instant glossy commemorative print strips + QR/SMS digital gallery downloads",
      "Compact 8x8 ft footprint ideal for Portsmouth weddings, galas & campus ballrooms",
    ],
    relatedLinks: [
      { label: "All NH & Seacoast Photo Booth Rentals", href: "/photo-booth" },
      { label: "360 Slow-Motion Video Booth Rental", href: "/360-video-booth" },
      { label: "Portsmouth NH Photo Booth & Party Hub", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
      { label: "Glow Park LED Swings Rental", href: "/led-glow-swings-rental" },
    ],
    offers: [
      {
        name: "Full-Length Interactive Mirror Photo Booth Rental Package",
        description: "Touch-screen magic mirror photo booth with custom photo strips, neon glass signing, props, red carpet, and on-site attendant.",
      },
    ],
    faqs: [
      {
        q: "What makes a mirror photo booth different from a traditional photo booth?",
        a: "Unlike cramped enclosed box booths, the interactive mirror photo booth is a sleek, open-air full-length touch-screen mirror that lets large groups pose together, see full-body reflections, interact with animations, and sign their names directly on the mirror glass.",
      },
      {
        q: "Are instant printed photos and digital downloads included?",
        a: "Yes! Guests receive physical glossy keepsake prints tailored with your event logo or wedding monogram, plus instant QR/SMS digital sharing.",
      },
    ],
  },
  "/just-dance": {
    title: "Just Dance Party Rental & Giant-Screen Dance Battles | NH & NC",
    description:
      "Book a live Just Dance party rental with giant 12–32 ft HD screens, concert PA speakers, subwoofers & emcee crew in NH, MA, CT, NC & Orlando FL. Free quote!",
    keywords:
      "just dance, just dance party rental, nh just dance rental, Just Dance event rental NH MA NC, giant screen dance party rental, college Just Dance party New England North Carolina, interactive dance game rental Boston MA Charlotte NC",
    image: `${SITE_URL}/experience-just-dance.jpg`,
    canonicalPath: "/just-dance",
    heroEyebrow: "MULTIPLAYER DANCE BATTLES · 12–32 FT HD SCREENS & CONCERT SOUND",
    heroDisplayTitle: "JUST DANCE GIANT-SCREEN PARTY RENTALS",
    serviceName: "Just Dance Giant-Screen Event Rentals",
    heading: "Just Dance Giant Screen Event Party Rentals in NH, MA & NC",
    summary:
      "Turn any campus center, school gymnasium, or event venue into an interactive dance floor with Just Dance giant screen event party rentals from Next Level Gaming & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Massachusetts, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Massive HD Projection Screens, Concert Audio & Head-to-Head Dance Battles",
    details:
      "Trusted at Dean College, New England College, Bridgewater State, Springfield College, and Emmanuel College, our Just Dance stage production features 12 ft to 32 ft HD screens, subwoofers, party lighting, and an emcee crew that gets every guest moving.",
    highlights: [
      "Giant 12 ft to 32 ft HD projection screens visible across full gymnasiums",
      "High-output concert PA speakers, subwoofers & synchronized dance floor lighting",
      "Dozens of guests dance simultaneously while spectators cheer live scores",
      "Proven crowd-favorite across NH, MA, CT & NC university student activities",
    ],
    relatedLinks: [
      { label: "3-Channel Silent Disco Headphone Parties", href: "/silent-disco" },
      { label: "Video Game Event Production & Live Gaming Events", href: "/gaming-events" },
      { label: "Trivia Game Rental & Live Trivia Nights", href: "/trivia-nights" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "College, School & Corporate Event Rentals", href: "/college-school-corporate-events" },
    ],
    offers: [
      {
        name: "Just Dance Giant-Screen Stage Party Package",
        description: "Multiplayer Just Dance stage setup with 12 ft to 32 ft HD projection screens, high-output concert speakers and subwoofers, dance lighting, and on-site host crew.",
      },
      {
        name: "College Welcome Week & Post-Prom Dance Battle Bundle",
        description: "High-capacity Just Dance stage paired with Silent Disco headphones, 360 video booth, or live gaming arenas for campuses and high schools across NH, MA, CT & NC.",
      },
    ],
    faqs: [
      {
        q: "How many guests can participate in a Just Dance stage party?",
        a: "Dozens of guests can dance together simultaneously on the dance floor while hundreds watch, sing along, and cheer on the massive HD screen.",
      },
      {
        q: "What equipment is included with the Just Dance party rental?",
        a: "We provide 12 ft to 32 ft HD screens, high-output sound systems and subwoofers, dynamic dance lighting, modern game consoles, and staff to run dance-offs.",
      },
    ],
  },
  "/silent-disco": {
    title: "Silent Disco Headphone Rental | 3-Channel LED (50–5,000+)",
    description:
      "Rent glowing 3-channel LED wireless Silent Disco headphones for 50 to 5,000+ guests in NH, MA, CT, NC & Orlando FL. Zero noise curfews, 3 DJ channels & crew!",
    keywords:
      "nh silent disco rental, silent disco rental, silent disco headphone rental, silent disco party rental, silent disco rental NH, silent disco rental Boston MA, silent disco rental Charlotte NC, silent disco rental Raleigh Durham NC, LED headphone party rental",
    image: `${SITE_URL}/experience-silent-disco.jpg`,
    canonicalPath: "/silent-disco",
    heroEyebrow: "3 SIMULTANEOUS DJ CHANNELS · TRI-COLOR GLOWING LED HEADPHONES",
    heroDisplayTitle: "SILENT DISCO WIRELESS HEADPHONE RENTALS",
    serviceName: "Silent Disco Wireless Headphone Party Rentals",
    heading: "Silent Disco Wireless Headphone Party Rentals in NH, MA & NC",
    summary:
      "Throw the loudest quiet party on campus or outdoors with Silent Disco LED wireless headphone party rentals from Next Level Gaming & Novelties in Hudson NH, Manchester, Nashua, Portsmouth, Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
    subhead: "Three-Channel Tri-Color LED Wireless Headphones for 50 to 5,000+ Guests",
    details:
      "Guests switch between up to three live DJ or playlist channels right on their earcup, lighting up the room in red, green, or blue LED glow—eliminating loudspeaker noise ordinances for late-night quads, rooftops, residence halls, and post-proms.",
    highlights: [
      "Red, green & blue LED earcups illuminate which DJ channel each guest is dancing to",
      "Supports up to 3 independent live DJs, laptops, phones, or Spotify playlists",
      "Scalable inventory from 50 to 5,000+ sanitized rechargeable wireless headphones",
      "Zero noise-curfew violations for late-night campuses, rooftops & outdoor parks",
    ],
    relatedLinks: [
      { label: "Just Dance Giant-Screen Parties", href: "/just-dance" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "Video Game Event Production & Live Gaming Events", href: "/gaming-events" },
      { label: "Trivia Game Rental & Live Trivia Nights", href: "/trivia-nights" },
    ],
    offers: [
      {
        name: "3-Channel Tri-Color LED Wireless Silent Disco Headphone Rental",
        description: "50 to 5,000+ rechargeable LED wireless headphones with red, green, and blue channel indicators and three long-range audio transmitters.",
      },
      {
        name: "College Campus, Rooftop & Post-Prom Silent Disco Production Package",
        description: "Zero-noise-curfew late-night Silent Disco headphone rental with on-site staff, sanitized rechargeable gear, and optional Glow Park or 360 photo booth bundles across NH, MA, CT & NC.",
      },
    ],
    faqs: [
      {
        q: "How does a Silent Disco work?",
        a: "Guests wear wireless LED headphones that pick up audio from up to three separate transmitters. Each listener can toggle between music genres or DJs, with LED lights indicating their channel.",
      },
      {
        q: "Can Silent Disco be hosted in venues with noise curfews?",
        a: "Yes! Silent Discos produce zero amplified loudspeaker noise, making them ideal for outdoor quads, residential halls, and public spaces after hours.",
      },
      {
        q: "Can we connect our own playlists, laptops, or live DJs to the 3 Silent Disco channels?",
        a: "Yes! Our 3-channel transmitters accept standard audio inputs from smartphones, laptops, Spotify playlists, or live DJ mixers so you can run three music genres simultaneously.",
      },
    ],
  },
  "/sim-racing": {
    title: "Rent Racing Simulators & Sim Racing Cockpits | NH, MA & NC",
    description:
      "Rent commercial racing simulators, racing sims & race car simulators near you with force-feedback wheels, bucket seats & leaderboards in NH, Boston MA & NC.",
    keywords:
      "rent racing simulator near me, racing sim rental near me, racing sim rental, car simulator near me, race car simulator rental, car simulator rental, racing simulator rental near me, sim racing places near me, nh sim racing rental, sim racing rental, racing simulator rental, sim racing simulator rental, racing simulator event rental, sim racing rental NH MA, racing simulator rental Boston MA, sim racing simulator rental Charlotte NC, racing simulator event rental Raleigh NC, racing simulator rental Connecticut CT, force feedback racing cockpit rental, F1 racing simulator rental",
    image: `${SITE_URL}/experience-sim-racing.jpg`,
    canonicalPath: "/sim-racing",
    heroEyebrow: "RENT A RACING SIMULATOR · FORCE-FEEDBACK COCKPITS · NH, MA, CT & NC",
    heroDisplayTitle: "RENT RACING SIMULATORS & SIM COCKPITS",
    serviceName: "Sim Racing Cockpit, Racing Sim Rental & Race Car Simulator Event Rentals",
    heading: "Sim Racing Cockpit, Racing Sim Rental & Race Car Simulator Rentals in NH, MA, CT & NC",
    summary:
      "Looking to rent a racing simulator, searching for a racing sim rental near you, or looking for a car simulator near you? Bring authentic motorsport competition to your corporate trade show, dealership event, college campus, or private celebration with Sim Racing cockpit, racing sim, and race car simulator rentals from Next Level Gaming & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Boston MA, Connecticut, and North Carolina (Charlotte, Concord, Raleigh, Durham, Greensboro NC).",
    subhead: "Force-Feedback Steering Wheels, Bucket Seats & Live Fastest-Lap Leaderboards",
    details:
      "Each turnkey Sim Racing and car simulator rig combines responsive force-feedback steering wheels, pedal sets, authentic bucket racing seats, external big-screen spectator telemetry, and live fastest-lap leaderboard challenges supervised by our race crew.",
    highlights: [
      "Pro force-feedback racing wheels, precision pedals & ergonomic bucket seats",
      "Drive Formula 1, GT3, NASCAR, rally & supercars on international circuits",
      "Side-by-side multi-car simulator setups with live fastest-lap tournament leaderboards",
      "Delivered for trade shows, corporate parties & colleges across NH, MA, CT & NC",
    ],
    relatedLinks: [      { label: "Live Gaming Events & Esports", href: "/gaming-events" },
      { label: "360 Slow-Motion Video Booth", href: "/360-video-booth" },
      { label: "NH, MA & CT Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "North Carolina Event Rentals", href: "/north-carolina-event-rentals" },
    ],
    offers: [
      {
        name: "Rent Racing Simulator & Race Car Simulator Cockpit Package",
        description: "Full-size racing simulator cockpit with bucket seat, force-feedback wheel and pedals, HD telemetry monitor, and on-site racing attendant.",
      },
      {
        name: "Multi-Car Simulator Head-to-Head Racing Tournament & Fastest-Lap Leaderboard",
        description: "Side-by-side Sim Racing simulator cockpits linked for head-to-head racing competitions and fastest-lap leaderboard challenges at trade shows, colleges, and corporate events.",
      },
    ],
    faqs: [
      {
        q: "Where can I find a car simulator near me or rent a racing simulator for an event?",
        a: "Next Level Gaming & Novelties delivers commercial force-feedback race car simulators directly to your venue across New Hampshire (Hudson, Manchester, Nashua, Portsmouth), Greater Boston & Massachusetts, Connecticut, and North Carolina (Charlotte, Concord, Raleigh, Durham, Greensboro).",
      },
      {
        q: "What equipment comes with your racing simulator rental?",
        a: "Each Sim Racing cockpit features an authentic racing bucket seat, precision force-feedback steering wheel and pedal set, high-definition display, surround audio, and live fastest-lap leaderboard tracking managed by our crew.",
      },
      {
        q: "What types of cars and tracks can participants drive?",
        a: "Drivers can compete in Formula 1, GT3, stock car, rally, and exotic supercars across laser-scanned international circuits with realistic physics.",
      },
      {
        q: "Can we rent multiple racing simulators for a trade show or fastest-lap tournament?",
        a: "Yes! We deploy single showpiece rigs or multiple linked cockpits side by side with giant spectator screens and live time-trial leaderboards across NH, Boston MA, Connecticut, and North Carolina.",
      },
    ],
  },
  "/glow-park": {
    title: "Glow Park LED Swings & Mini Golf Rentals | NH, MA & NC",
    description:
      "Rent the Glow Park Experience with illuminated LED glow swings, glowing seesaws, uplighting & glowing mini golf in Hudson NH, Boston MA & North Carolina.",
    keywords:
      "nh glow party rental, glow park rental, LED glow swings rental, illuminated seesaws rental, glow mini golf rental, glow party rental NH MA, glow swings rental Charlotte Raleigh NC",
    image: `${SITE_URL}/experience-glow-park.jpg`,
    canonicalPath: "/glow-park",
    heroEyebrow: "8 LED GLOW SWINGS · 4 GLOW SEESAWS · UPLIGHTING & GLOW MINI GOLF",
    heroDisplayTitle: "GLOW PARK LED SWINGS & MINI GOLF RENTALS",
    serviceName: "Glow Park Experience — Illuminated Swings, Seesaws & Mini Golf Rentals",
    heading: "Glow Park Swings, Seesaws & Mini Golf Rental in NH, MA & NC",
    summary:
      "Transform indoor gymnasiums, hotel ballrooms, or outdoor campus quads with the full Glow Park Experience rental from Next Level Gaming & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Massachusetts, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
    subhead: "Eight Illuminated LED Swings, Four Glow Seesaws & Glowing Mini Golf",
    details:
      "Our complete Glow Park package pairs 8 commercial truss-mounted LED glow swings with 4 glowing multi-rider seesaws, programmable venue uplighting, and an interactive glowing mini-golf course—fully installed and staffed by our crew.",
    highlights: [
      "8 commercial color-changing LED glow swings suspended on heavy-duty truss frames",
      "4 illuminated multi-rider seesaws built for viral photos & social hangouts",
      "Portable LED glowing mini-golf course with glowing putters and balls",
      "Full venue uplighting + structural assembly & staffing across NH, MA, CT & NC",
    ],
    relatedLinks: [
      { label: "LED Glow Swings & Seesaws Specs", href: "/led-glow-swings-rental" },
      { label: "3-Channel Silent Disco Headphone Party", href: "/silent-disco" },
      { label: "360 Video Booth & Mirror Photo Booth", href: "/photo-booth" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
    ],
    offers: [
      {
        name: "8 Commercial LED Illuminated Glow Swings on Truss Frames",
        description: "Eight color-changing LED glow swings suspended on heavy-duty commercial truss structures for indoor gymnasiums or outdoor quads.",
      },
      {
        name: "4 Illuminated Multi-Rider Glow Seesaws & Full-Color Venue Uplighting",
        description: "Four glowing LED seesaws paired with ambient full-color room or lawn uplighting.",
      },
      {
        name: "Interactive Glowing LED Mini-Golf Course Rental",
        description: "Portable illuminated mini-golf holes, glowing putters, and LED golf balls included with the Glow Park Experience.",
      },
    ],
    faqs: [
      {
        q: "What items are included in the Glow Park Experience?",
        a: "The full Glow Park package features 8 illuminated LED glow swings on truss frames, 4 glowing seesaws, dynamic venue uplighting, and a glowing mini-golf course.",
      },
      {
        q: "Can the Glow Park be installed indoors?",
        a: "Yes! It creates a breathtaking glow lounge indoors in darkened gymnasiums, field houses, and ballrooms, as well as on outdoor lawns.",
      },
      {
        q: "Does the Glow Park rental include delivery, truss assembly, and on-site staff?",
        a: "Yes! Our crew handles full delivery, commercial truss assembly, LED programming, on-site attendant supervision, and post-event teardown.",
      },
    ],
  },
  "/led-glow-swings-rental": {
    title: "LED Glow Swings & Seesaws Event Rental | NH, MA & NC",
    description:
      "Book 8 commercial truss-mounted LED glow swings, 4 illuminated seesaws & glowing mini golf in NH, MA, CT, NC & Orlando FL. Indoor/outdoor setup & crew!",
    keywords:
      "LED glow swings rental, glow swings rental, illuminated seesaws rental, glow mini golf rental, LED furniture rental NH MA NC, glow party equipment rental, college glow night rentals Boston Charlotte Raleigh",
    image: `${SITE_URL}/glow-park-experience-1.jpg`,
    canonicalPath: "/led-glow-swings-rental",
    heroEyebrow: "COMMERCIAL TRUSS-MOUNTED LED GLOW SWINGS & ILLUMINATED SEESAWS",
    heroDisplayTitle: "LED GLOW SWINGS, SEESAWS & MINI GOLF RENTAL",
    heroSubtitleOverride:
      "Commercial truss-mounted LED glow swings (8 swings), 4 glowing seesaws, vibrant room uplighting, and portable glowing mini golf delivered and assembled across NH, Boston MA, CT & North Carolina.",
    serviceName: "LED Illuminated Glow Swings, Glow Seesaws & Glowing Mini Golf Rentals",
    heading: "LED Illuminated Glow Swings, Seesaws & Glow Mini Golf Rentals in NH, MA, CT & NC",
    summary:
      "Rent 8 commercial LED illuminated glow swings suspended on truss frames, 4 multi-rider glowing seesaws, full-color venue uplighting, and an interactive glowing mini-golf course from Next Level Gaming Events & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Commercial Truss-Mounted LED Glow Swings, Glowing Seesaws & Portable Glow Mini Golf",
    details:
      "Installed indoors inside darkened gymnasiums and student union ballrooms or outdoors on campus quads and festival lawns, our LED glow swings and glowing seesaws create an unforgettable neon playground and social photo magnet.",
    highlights: [
      "8 suspended LED swings with programmable neon RGB color modes",
      "4 glowing seesaws + 9-hole glowing mini-golf layout",
      "Freestanding commercial truss system — no ceiling rigging required",
      "Ideal for college glow nights, post-prom lock-ins & summer festivals",
    ],
    relatedLinks: [
      { label: "Full Glow Park Experience", href: "/glow-park" },
      { label: "Silent Disco Wireless Headphones", href: "/silent-disco" },
      { label: "360 Slow-Motion Video Booth", href: "/360-video-booth" },
      { label: "College, School & Corporate Events", href: "/college-school-corporate-events" },
    ],
    offers: [
      {
        name: "8 Commercial LED Glow Swings & 4 Illuminated Seesaws Rental",
        description: "Full truss-mounted LED swing set, 4 glowing seesaws, glowing mini golf course, and venue uplighting delivered and assembled by our crew.",
      },
    ],
    faqs: [
      {
        q: "How does setup work for the 8 LED glow swings and 4 glow seesaws?",
        a: "Our commercial LED glow swings hang from freestanding heavy-duty truss frames, so they install cleanly indoors inside gyms and ballrooms or outdoors on level lawns with zero ceiling attachment needed.",
      },
    ],
  },
  "/novelties": {
    title: "Custom Event Novelties & Hat Bar Rentals | 12 DIY Stations",
    description:
      "Book 12 staffed make-and-take novelty bars in NH, MA, NC & Orlando FL: Patched City trucker hats, custom socks, photo pillow dolls, keychains & rings!",
    keywords:
      "custom event novelties rental, nh custom hat bar rental, party novelty rentals Hudson NH, college novelty event ideas NH MA NC, custom trucker hat bar rental, Patched City trucker hats and beanies, custom event socks, Bead-tastics custom bracelets, custom photo pillow dolls, reversible sequin pillows, intention bracelets, laser engraved wood and metal keychains, stamped custom rings, hammerless ring press, Silly Sacks custom plush bags, custom novelty license plates",
    image: `${SITE_URL}/novelties-bg.jpg`,
    canonicalPath: "/novelties",
    heroEyebrow: "01 / CUSTOM EVENT NOVELTIES · HUDSON NH, BOSTON MA & NORTH CAROLINA",
    serviceName: "Custom Event Novelties & On-Site Maker Workshops",
    heading: "Custom Event Novelties & On-Site DIY Maker Workshops in Hudson NH, MA & NC",
    summary:
      "Next Level Gaming Events & Novelties brings 12 hands-on custom event novelty products and interactive maker workshops to colleges, universities, high schools, summer camps, corporate events, and private parties across Hudson NH (03051), Nashua, Manchester, Portsmouth, Boston MA, Connecticut, New England, and North Carolina (Charlotte, Raleigh, Durham, Chapel Hill, Greensboro NC).",
    subhead: "12 Make-and-Take Custom Novelty Products: Hats, Socks, Pillow Dolls, Keychains, Rings & Plush Bags",
    details:
      "Attendees customize and take home personalized novelty keepsakes made on-site: Patched City trucker hats and beanies, custom trucker hats, custom printed socks, Bead-tastics bracelets, intention bracelets, custom photo pillow dolls, reversible sequin pillows, laser-engraved wood and metal keychains, hammerless stamped custom rings, Silly Sacks plush character bags, novelty license plates, and our interactive VR Graffiti LAB experience.",
    highlights: [
      "12 commercial DIY maker stations staffed & stocked with all materials",
      "Patched City Hat Bar, Custom Printed Socks & Photo Pillow Dolls",
      "Quiet Hammerless Ring Press, Laser Keychains & Stamped Intention Bracelets",
      "Produces 50–200+ take-home keepsakes per hour for campuses & corporate events",
    ],
    relatedLinks: [
      { label: "VR Graffiti LAB — Create It In VR, Take It Home", href: "/novelties/vr-graffiti" },
      { label: "Custom Trucker Hat Bar & Patched City", href: "/custom-trucker-hat-bar-rental" },
      { label: "Custom Photo Pillow Dolls & Sequin Pillows", href: "/custom-pillow-dolls-rental" },
      { label: "Laser Keychains, Stamped Rings & Plates", href: "/custom-keychains-rings-novelty" },
      { label: "Custom Socks, Bracelets & Silly Sacks", href: "/custom-event-socks-bracelets" },
      { label: "Order Custom Novelties Now", href: "/novelty-order" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
    ],
    offers: [
      {
        name: "(Patched City) Custom Trucker Hats & Beanies Workshop",
        description: "Heat-pressed custom patch trucker hats and knit beanies with hundreds of trendy iron-on patches applied on-site.",
      },
      {
        name: "Custom Trucker Hat Bar Rental",
        description: "Personalized foam and mesh trucker hats customized on-site for college orientations, corporate activations, and parties.",
      },
      {
        name: "Custom Printed Event Crew Socks Station",
        description: "On-site custom sublimated and printed crew socks featuring event graphics, school logos, or custom designs.",
      },
      {
        name: "Bead-tastics Custom Bracelets Workshop",
        description: "Interactive DIY beaded bracelet and charm keepsake station for campuses, camps, and festivals.",
      },
      {
        name: "Custom Photo Pillow Dolls Station",
        description: "Turn guest photos, pets, or campus mascots into stuffed 3D custom pillow dolls made right at your event.",
      },
      {
        name: "Custom Reversible Sequin (Sequence) Pillows",
        description: "Brushable magic sequin pillows customized on-site to reveal guest photos or event logos.",
      },
      {
        name: "Custom Intention Bracelets Station",
        description: "Meaningful stamped and woven bracelets personalized with custom words of intention.",
      },
      {
        name: "Laser-Engraved Wood & Metal Keychains",
        description: "Precision on-site laser engraving on natural wood and anodized metal keychains.",
      },
      {
        name: "Stamped Custom Rings (Hammerless Ring Press)",
        description: "Custom metal-stamped rings created safely and quietly on-site using our specialized Hammerless Ring Press.",
      },
      {
        name: "Silly Sacks Custom Character Plush Bags",
        description: "Make-your-own stuffed plush character drawstring bags and backpacks.",
      },
      {
        name: "Custom Novelty License Plates Station",
        description: "Personalized aluminum novelty license plates printed on-site with names, states, and custom themes.",
      },
      {
        name: "VR Graffiti LAB Interactive Experience",
        description: "Interactive virtual reality graffiti studio where event guests spray-paint original digital artwork and turn it into personalized physical souvenirs like custom trucker hats, license plates, and tote bags.",
      },
    ],
    faqs: [
      {
        q: "What are all 12 custom event novelty products you offer?",
        a: "We offer 12 turnkey make-and-take novelty stations: (1) Patched City Custom Trucker Hats & Beanies, (2) Custom Trucker Hats, (3) Custom Printed Socks, (4) Bead-tastics Custom Bracelets, (5) Custom Photo Pillow Dolls, (6) Custom Sequin (Sequence) Pillows, (7) Intention Bracelets, (8) Laser-Engraved Wood & Metal Keychains, (9) Stamped Custom Rings with our Hammerless Ring Press, (10) Silly Sacks Custom Character Plush Bags, (11) Custom Novelty License Plates, and (12) VR Graffiti LAB (interactive virtual reality graffiti turned into personalized souvenirs).",
      },
      {
        q: "Do guests get to take home their novelty creations immediately?",
        a: "Yes! All novelties—including heat-pressed Patched City hats, laser-engraved keychains, custom pillow dolls, and custom printed socks—are created and completed on-site during your event.",
      },
      {
        q: "How many items can your novelty workshop produce per hour?",
        a: "Depending on the station and staffing, our crew can produce 50 to over 200 custom souvenir items per hour for college welcome weeks, orientations, post-proms, and corporate events.",
      },
      {
        q: "Where can we rent custom novelty stations in New Hampshire, Massachusetts, and North Carolina?",
        a: "From our headquarters in Hudson, NH (03051) and our North Carolina branch, we deliver staffed novelty workshops across Hudson, Nashua, Manchester, Portsmouth, Boston, Worcester, Hartford, New Haven, Charlotte, Raleigh, Durham, and Greensboro.",
      },
    ],
  },
  "/novelties/vr-graffiti": {
    title: "VR Graffiti LAB | Create It In VR, Take It Home For Real",
    description:
      "Step into VR Graffiti LAB: paint original graffiti artwork in virtual reality and transform your masterpiece into custom trucker hats, license plates, or tote bags.",
    keywords:
      "VR Graffiti LAB, virtual reality graffiti event rental, VR graffiti wall rental, interactive VR art novelty, custom VR graffiti trucker hats, VR graffiti license plates, VR graffiti tote bags, college event VR graffiti, corporate event VR art activation, Next Level Gaming Novelties",
    image: `${SITE_URL}/vr-graffiti/vr-graffiti-hero.jpg`,
    heroImageLocal: "/vr-graffiti/vr-graffiti-hero.jpg",
    canonicalPath: "/novelties/vr-graffiti",
    heroEyebrow: "INTERACTIVE VR NOVELTY EXPERIENCE · CREATE IT IN VR, TAKE IT HOME FOR REAL",
    serviceName: "VR Graffiti LAB Interactive Virtual Reality Art & Custom Souvenirs",
    heading: "VR Graffiti LAB — Create Original Graffiti Artwork in Virtual Reality & Take It Home",
    summary:
      "Step into a virtual graffiti world, design your own original artwork, and watch it come to life on a personalized keepsake! From vibrant spray-paint effects to creative lettering and colorful designs, VR Graffiti LAB turns your imagination into something you can actually take home.",
    subhead: "Virtual Spray Painting + Custom Trucker Hats, License Plates & Tote Bags",
    details:
      "VR Graffiti LAB combines immersive virtual reality spray painting with real-life souvenir customization. Guests put on a VR headset, pick virtual spray cans, colors, stencils, and brush effects, save their original creation, and transform it into an available personalized souvenir such as a custom trucker hat, novelty license plate, or tote bag.",
    highlights: [
      "Interactive virtual graffiti studio with spray painting, custom colors, stencils & lettering",
      "No artistic experience required — intuitive and engaging for all event guests",
      "Available souvenir options include Custom Trucker Hats, License Plates & Tote Bags (subject to event arrangements)",
      "Ideal for college events, school festivals, corporate activations, team-building & private celebrations",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Event Novelties", href: "/novelties" },
      { label: "Custom Trucker Hat Bar & Patched City", href: "/custom-trucker-hat-bar-rental" },
      { label: "Laser Keychains, Stamped Rings & Plates", href: "/custom-keychains-rings-novelty" },
      { label: "Live Gaming Events & Esports", href: "/gaming-events" },
      { label: "Request a Quote for VR Graffiti LAB", href: "/quote" },
    ],
    offers: [
      {
        name: "VR Graffiti LAB — Custom Trucker Hats Option",
        description: "Turn original VR graffiti artwork into bold, wearable custom trucker hats (subject to event arrangements).",
      },
      {
        name: "VR Graffiti LAB — Custom Novelty License Plates Option",
        description: "Transform original VR graffiti creations into personalized novelty license plates (subject to event arrangements).",
      },
      {
        name: "VR Graffiti LAB — Custom Tote Bags Option",
        description: "Showcase original VR graffiti designs on custom canvas tote bags (subject to event arrangements).",
      },
    ],
    faqs: [
      {
        q: "What is VR Graffiti LAB?",
        a: "VR Graffiti LAB is an interactive virtual reality art experience where event guests put on a VR headset, step into a virtual graffiti studio, paint their own original artwork using virtual spray-painting tools, and turn their finished creation into a personalized physical souvenir.",
      },
      {
        q: "Do I need artistic experience?",
        a: "Not at all! VR Graffiti LAB is designed for every skill level—from first-time painters experimenting with colors and stencils to experienced artists creating detailed lettering and layered designs.",
      },
      {
        q: "How does the VR graffiti experience work?",
        a: "Guests put on a VR headset, pick their colors and virtual spray tools, paint their own custom design inside the studio, save the completed artwork, and select an available keepsake option to have their creation transferred onto a real souvenir.",
      },
      {
        q: "Can I choose my own colors and graffiti style?",
        a: "Yes. Guests can explore vibrant color palettes, spray effects, stencils, patterns, lettering, and freehand strokes so every finished design reflects their personal style.",
      },
      {
        q: "Can I save my finished artwork?",
        a: "Yes. Once a guest completes their artwork in the virtual studio, the finished creation is captured and prepared for souvenir customization according to your event setup.",
      },
      {
        q: "What souvenirs can I customize?",
        a: "Popular souvenir options include Custom Trucker Hats, Custom Novelty License Plates, and Custom Tote Bags. Specific keepsake availability is confirmed with our team when arranging your event package.",
      },
      {
        q: "Can guests take home their own creations?",
        a: "Yes! The centerpiece of VR Graffiti LAB is turning digital imagination into a tangible personalized keepsake that guests created themselves.",
      },
      {
        q: "Is VR Graffiti suitable for school and corporate events?",
        a: "Absolutely. VR Graffiti LAB is a clean, mess-free, high-engagement attraction that works well for college and university programs, school festivals, corporate events, team-building sessions, community festivals, camps, and private celebrations.",
      },
      {
        q: "How can I book VR Graffiti LAB for my event?",
        a: "Click Book VR Graffiti or Request a Quote to share your event date, location, expected guest count, and preferred souvenir options. Our events team will follow up to confirm availability and build a tailored package.",
      },
    ],
  },
  "/custom-trucker-hat-bar-rental": {
    title: "Custom Trucker Hat Bar & Beanie Workshops | NH, MA & NC",
    description:
      "Book an on-site Custom Trucker Hat Bar & Patched City beanie workshop with hundreds of patches & staff in NH, MA, CT, NC & Orlando FL. Free quote!",
    keywords:
      "custom trucker hat bar rental, trucker hat bar party rental, Patched City trucker hats and beanies, custom patch hat bar event, DIY trucker hat station college event, custom hat press bar rental NH Boston Charlotte Raleigh",
    image: `${SITE_URL}/novelty-cards/patch-city.jpg`,
    preloadImage: "/novelties-bg.jpg",
    canonicalPath: "/custom-trucker-hat-bar-rental",
    heroEyebrow: "01 / PATCHED CITY & CUSTOM TRUCKER HAT BAR · NH, MA & NC",
    heroDisplayTitle: "Custom Trucker Hat",
    heroDisplayHighlight: "Bar & Beanies.",
    heroSubtitleOverride:
      "On-site Patched City heat-press patch hat & knit beanie workshops and custom trucker hat bars with hundreds of curated patches—staffed and stocked for campuses, corporate events & parties.",
    featuredWorkshopIds: ["01", "02"],
    serviceName: "Custom Trucker Hat Bar & Patched City Hat and Beanie Maker Workshops",
    heading: "Custom Trucker Hat Bar & Patched City Hat & Beanie Workshop Rentals in NH, MA, CT & NC",
    summary:
      "Bring the viral Custom Trucker Hat Bar and Patched City custom patch hat & knit beanie maker workshop to your college campus, orientation, high school post-prom, corporate activation, or private party with Next Level Gaming Events & Novelties across Hudson NH (03051), Boston MA, Connecticut, New England, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Hundreds of Iron-On Embroidered & Chenille Patches, Trucker Hats & Knit Beanies",
    details:
      "Guests pick their favorite foam or mesh trucker hat or cuffed knit beanie, arrange curated retro, campus, or custom-branded patches, and watch our event crew heat-press their wearable creation in seconds.",
    highlights: [
      "Foam & mesh trucker hats plus winter cuffed knit beanies in multiple colorways",
      "Hundreds of embroidered, chenille, mascot & custom branded patches",
      "Commercial dual-platen hat heat presses & staffed event bar setup",
      "Ideal for college welcome weeks, corporate activations & Seacoast/NH parties",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Novelties", href: "/novelties" },
      { label: "Custom Photo Pillow Dolls Station", href: "/custom-pillow-dolls-rental" },
      { label: "Laser Keychains, Stamped Rings & Plates", href: "/custom-keychains-rings-novelty" },
      { label: "Custom Socks, Bracelets & Silly Sacks", href: "/custom-event-socks-bracelets" },
      { label: "Order Novelty Workshop", href: "/novelty-order" },
    ],
    offers: [
      {
        name: "(Patched City) Custom Patch Trucker Hats & Knit Beanies Station",
        description: "Turnkey on-site hat bar with commercial hat heat presses, hundreds of iron-on patches, trucker hats, knit beanies, and event staff.",
      },
      {
        name: "Custom Graphic & Logo Trucker Hat Bar",
        description: "Personalized foam and mesh trucker hats printed and pressed on-site for up to 200+ guests per hour.",
      },
    ],
    faqs: [
      {
        q: "What is included in a Custom Trucker Hat Bar or Patched City rental?",
        a: "We supply all foam and mesh trucker hats, knit beanies, hundreds of iron-on embroidered patches, commercial hat heat presses, display racks, and on-site staff so every guest walks away with a custom hat.",
      },
      {
        q: "Can we include custom school mascots or company logo patches?",
        a: "Yes! Alongside our massive trendy patch library, we can press custom school emblems, fraternity/sorority letters, or corporate event artwork.",
      },
    ],
  },
  "/custom-pillow-dolls-rental": {
    title: "Custom Photo Pillow Dolls & Sequin Pillows | NH & NC",
    description:
      "Book on-site Custom Photo Pillow Dolls & Magic Reversible Sequin Pillow maker stations with instant QR upload & crew in NH, MA, NC & FL. Free quote!",
    keywords:
      "custom photo pillow dolls, custom pillow dolls college event, reversible sequin pillows novelty rental, custom sequence pillows event station, make your own photo pillow event NH MA NC, college orientation novelty stations",
    image: `${SITE_URL}/novelty-cards/pillow-dolls.jpg`,
    preloadImage: "/novelties-bg.jpg",
    canonicalPath: "/custom-pillow-dolls-rental",
    heroEyebrow: "01 / CUSTOM PHOTO PILLOW DOLLS & SEQUIN PILLOWS · NH, MA & NC",
    heroDisplayTitle: "Custom Pillow Dolls",
    heroDisplayHighlight: "& Sequin Pillows.",
    heroSubtitleOverride:
      "Turn guest photos, best friends, roommates, pets, or campus mascots into stuffed 3D Custom Photo Pillow Dolls and brushable Magic Reversible Sequin Pillows right at your event.",
    featuredWorkshopIds: ["05", "06"],
    serviceName: "Custom Photo Pillow Dolls & Reversible Sequin Pillow Event Stations",
    heading: "Custom Photo Pillow Dolls & Magic Reversible Sequin Pillow Stations in NH, MA, CT & NC",
    summary:
      "Delight students and event guests with on-site Custom Photo Pillow Dolls and Custom Reversible Sequin (Sequence) Pillow maker stations from Next Level Gaming Events & Novelties across Hudson NH, Boston MA, Connecticut, New England, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "On-Site 3D Stuffed Photo Pillow Dolls & Brushable Magic Sequin Pillows",
    details:
      "Guests text or snap a photo of themselves, their friends, their pet, or a school mascot, and our on-site sublimation and stuffing crew transforms it into a 3D shaped Custom Photo Pillow Doll or Reversible Magic Sequin Pillow in minutes.",
    highlights: [
      "3D die-cut plush Custom Photo Pillow Dolls stuffed & sealed live on-site",
      "Brushable Magic Reversible Sequin Pillows revealing photos or custom graphics",
      "Instant QR smartphone photo upload — no pre-event photo collection needed",
      "Top dorm-room keepsake hit across NH, MA, CT & North Carolina colleges",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Novelties", href: "/novelties" },
      { label: "Custom Trucker Hat Bar Rental", href: "/custom-trucker-hat-bar-rental" },
      { label: "Laser Keychains & Stamped Rings", href: "/custom-keychains-rings-novelty" },
      { label: "Custom Socks & Silly Sacks Bags", href: "/custom-event-socks-bracelets" },
      { label: "Order Novelty Workshop", href: "/novelty-order" },
    ],
    offers: [
      {
        name: "Custom Photo Pillow Dolls On-Site Maker Station",
        description: "Guests turn any photo of a person, pet, or mascot into a stuffed 3D custom pillow doll printed and stuffed on-site.",
      },
      {
        name: "Custom Reversible Sequin (Sequence) Pillows Station",
        description: "Brushable two-tone sequin throw pillows custom-printed on-site with guest photos or campus logos.",
      },
    ],
    faqs: [
      {
        q: "How fast are Custom Photo Pillow Dolls and Sequin Pillows made at an event?",
        a: "Guests simply submit their photo via smartphone at the station, and our crew prints, heat-transfers, and stuffs their custom pillow doll or reversible sequin pillow on-site within minutes.",
      },
    ],
  },
  "/custom-keychains-rings-novelty": {
    title: "Laser Keychains, Stamped Rings & Plates | NH, MA & NC",
    description:
      "Book on-site Laser-Engraved Wood & Metal Keychains, Hammerless Stamped Custom Rings & Custom Novelty License Plate stations in NH, Boston MA & NC.",
    keywords:
      "laser engraved wood and metal keychains, stamped custom rings event novelty, hammerless ring press rental, custom novelty license plates event station, personalized keychain station college event, custom metal stamped rings NH MA NC",
    image: `${SITE_URL}/novelty-cards/wood-metal-keychains.jpg`,
    preloadImage: "/novelties-bg.jpg",
    canonicalPath: "/novelties",
    heroEyebrow: "01 / LASER KEYCHAINS, STAMPED RINGS & LICENSE PLATES · NH, MA & NC",
    heroDisplayTitle: "Laser Keychains,",
    heroDisplayHighlight: "Rings & Plates.",
    heroSubtitleOverride:
      "Live precision laser-engraved wood and metal keychains, quiet Hammerless Ring Press metal-stamped keepsake rings, and custom full-color aluminum novelty license plates.",
    featuredWorkshopIds: ["08", "09", "11"],
    serviceName: "Laser-Engraved Keychains, Stamped Custom Rings & Custom License Plate Stations",
    heading: "Laser-Engraved Keychains, Stamped Custom Rings & License Plate Novelties in NH, MA, CT & NC",
    summary:
      "Offer permanent personalized keepsakes with on-site Laser-Engraved Wood & Metal Keychains, Stamped Custom Rings using our quiet Hammerless Ring Press, and Custom Novelty License Plates from Next Level Gaming Events & Novelties across Hudson NH, Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "Precision Laser Engraving, Quiet Hammerless Ring Stamping & Aluminum Plates",
    details:
      "Designed for student unions, indoor corporate receptions, proms, and orientation fairs: our Hammerless Ring Press stamps clean lettering quietly without hammers, while guests watch live laser engraving and dye-sub aluminum plate pressing.",
    highlights: [
      "Natural wood & anodized metal keychains laser-engraved live on-site",
      "Whisper-quiet Hammerless Ring Press for safe indoor metal ring stamping",
      "Full-color personalized aluminum dorm & novelty license plates",
      "Zero loud hammering — campus student-center & hotel ballroom friendly",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Novelties", href: "/novelties" },
      { label: "Custom Trucker Hat Bar & Beanies", href: "/custom-trucker-hat-bar-rental" },
      { label: "Custom Photo Pillow Dolls Station", href: "/custom-pillow-dolls-rental" },
      { label: "Custom Socks & Intention Bracelets", href: "/custom-event-socks-bracelets" },
      { label: "Order Novelty Workshop", href: "/novelty-order" },
    ],
    offers: [
      {
        name: "Laser-Engraved Wood & Metal Keychains Station",
        description: "Live on-site laser engraving of names, logos, and messages onto wood and anodized metal keychains.",
      },
      {
        name: "Stamped Custom Rings (Hammerless Ring Press) Workshop",
        description: "Quiet, safe hammerless metal ring stamping station where guests personalize adjustable metal band rings.",
      },
      {
        name: "Custom Novelty Aluminum License Plates Station",
        description: "Full-color custom mini and standard aluminum novelty license plates printed on-site.",
      },
    ],
    faqs: [
      {
        q: "Is the Stamped Custom Rings station noisy for indoor venues?",
        a: "Not at all! We use a specialized Hammerless Ring Press that stamps letters cleanly into metal ring bands without loud hammering, making it ideal for indoor student centers, libraries, and corporate receptions.",
      },
    ],
  },
  "/custom-event-socks-bracelets": {
    title: "Custom Printed Socks, Bracelets & Plush | NH, MA & NC",
    description:
      "Rent on-site Custom Printed Event Socks, Bead-tastics Custom Bracelets, Intention Bracelets & Silly Sacks Plush Bag stations in NH, Boston MA & NC.",
    keywords:
      "custom printed event socks, custom socks novelty station, Bead-tastics custom bracelets, custom intention bracelets event, Silly Sacks custom plush bags, DIY plush backpack college event, college welcome week novelty rentals NH MA NC",
    image: `${SITE_URL}/novelty-cards/custom-socks.jpg`,
    preloadImage: "/novelties-bg.jpg",
    canonicalPath: "/novelties",
    heroEyebrow: "01 / CUSTOM PRINTED SOCKS, BRACELETS & SILLY SACKS · NH, MA & NC",
    heroDisplayTitle: "Custom Socks,",
    heroDisplayHighlight: "Bracelets & Plush.",
    heroSubtitleOverride:
      "High-throughput campus and party stations featuring on-site sublimated Custom Printed Crew Socks, Bead-tastics & Intention Bracelets, and stuff-your-own Silly Sacks Plush Character Bags.",
    featuredWorkshopIds: ["03", "04", "07", "10"],
    serviceName: "Custom Printed Socks, Bead-tastics Bracelets, Intention Bracelets & Silly Sacks Stations",
    heading: "Custom Event Socks, Bead-tastics & Intention Bracelets & Silly Sacks Plush Bags in NH, MA & NC",
    summary:
      "Energize college welcome weeks, orientations, summer camps, and school events with on-site Custom Printed Crew Socks, Bead-tastics Custom Bracelets, Custom Intention Bracelets, and Silly Sacks Character Plush Bags from Next Level Gaming Events & Novelties across Hudson NH (03051), Boston MA, Connecticut, and North Carolina (Charlotte, Raleigh, Durham, Greensboro NC).",
    subhead: "On-Site Sublimated Crew Socks, Beaded & Intention Bracelets & Plush Backpacks",
    details:
      "Bundle multiple fast-moving DIY tables so hundreds of students and guests create custom-printed crew socks, beaded/stamped bracelets, or stuffed character plush backpacks without long waits.",
    highlights: [
      "Custom sublimated crew socks printed live with graphics, photos & mascots",
      "Bead-tastics DIY charm bracelets + stamped wearable Intention Bracelets",
      "Silly Sacks make-your-own stuffed plush character bags & backpacks",
      "Fast guest throughput ideal for welcome weeks, orientations & family days",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Novelties", href: "/novelties" },
      { label: "Custom Trucker Hat Bar & Beanies", href: "/custom-trucker-hat-bar-rental" },
      { label: "Custom Photo Pillow Dolls Station", href: "/custom-pillow-dolls-rental" },
      { label: "Laser Keychains, Stamped Rings & Plates", href: "/custom-keychains-rings-novelty" },
      { label: "Order Novelty Workshop", href: "/novelty-order" },
    ],
    offers: [
      {
        name: "Custom Printed Crew Socks On-Site Station",
        description: "Custom sublimated crew socks printed on-site with school colors, mascots, photos, or event graphics.",
      },
      {
        name: "Bead-tastics & Custom Intention Bracelets Workshop",
        description: "Hands-on beaded charm bracelet and stamped word-of-intention bracelet maker stations.",
      },
      {
        name: "Silly Sacks Custom Character Plush Bags Station",
        description: "Make-and-take stuffed plush character drawstring bags and backpacks for campuses, schools, and camps.",
      },
    ],
    faqs: [
      {
        q: "Can we combine Custom Socks, Bracelets, and Silly Sacks in a multi-station novelty event?",
        a: "Yes! Many colleges and schools bundle 2 to 4 novelty stations together for orientations, spring weekends, and post-prom lock-ins.",
      },
    ],
  },
  "/about": {
    title: "About Next Level Gaming Events | 10+ Years & 23+ Universities",
    description:
      "Meet Next Level Gaming Events & Novelties (Hudson NH HQ & NC Branch): 10+ years of insured gaming events, photo booths, movie screens & custom novelty bars.",
    keywords:
      "About Next Level Gaming, Calvin Reid, Yaw Boateng, Hudson NH event rental company, esports rental near me, video game tournament production, party planning equipment for gamers, new hampshire photo booth rental, portsmouth photo booth rental, North Carolina event rental branch, New England college entertainment company",
    image: `${SITE_URL}/about-gaming-event.jpg`,
    preloadImage: "/hero-bg.jpg",
    canonicalPath: "/about",
    serviceName: "About Next Level Gaming & Novelties — Insured Event Production Team",
    heading: "About Next Level Gaming & Novelties — Hudson NH & North Carolina Team",
    summary:
      "Founded by Calvin Reid and Yaw Boateng, Next Level Gaming & Novelties is headquartered in Hudson, New Hampshire (03051) with an expanding regional branch in North Carolina, bringing over 10 years of turnkey video game event production, esports rental near you, party planning equipment for gamers, outdoor inflatable and mobile LED movie screens, VR gaming arcades, New Hampshire and Portsmouth photo booths, trivia game rentals, and custom novelty workshops.",
    subhead: "10+ Years of Insured Turnkey Production Across 23+ Universities, Schools & Corporate Clients",
    details:
      "From a loud game of Madden in 2007 to producing large-scale interactive events for Harvard, Boston University, Penn State, Babson, Quinnipiac, Holy Cross, and hundreds of campuses, high schools, municipalities, and corporations across NH, MA, CT, RI, ME, VT, NC, NY, NJ, PA, and FL.",
    highlights: [
      "Founded by Calvin Reid & Yaw Boateng — 10+ years in interactive event production",
      "New England Headquarters: Hudson, NH 03051 (978-601-5473)",
      "Regional Branch Serving North Carolina (Charlotte, Raleigh, Durham, Greensboro)",
      "Full Commercial General Liability Insurance for Universities & Municipalities",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Esports Rental Near Me", href: "/gaming-events" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },      { label: "Trivia Game Rental & Live Trivia Nights", href: "/trivia-nights" },
      ...NH_CITY_LINKS,
      ...REGIONAL_LINKS,
      { label: "Request Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Turnkey Video Game Event Production, Esports Rental & Tournament Management",
        description: "Fully staffed multiplayer gaming arenas, esports rental packages, and party planning equipment for gamers across NH, MA, CT & North Carolina.",
      },
      {
        name: "New Hampshire & Seacoast Photo Booths, Outdoor Movie Screens, VR & Custom Novelties",
        description: "Insured delivery and staffing from our Hudson, NH 03051 headquarters and North Carolina regional branch for campuses, schools, weddings, and corporate events.",
      },
    ],
    faqs: [
      {
        q: "Who founded Next Level Gaming & Novelties?",
        a: "Next Level Gaming & Novelties was founded by Calvin Reid and Yaw Boateng, growing from local New England setups into a dual-region event production company headquartered in Hudson, NH with a regional branch in North Carolina.",
      },
      {
        q: "Is Next Level Gaming & Novelties insured for campus and municipal venues?",
        a: "Yes. We maintain comprehensive commercial liability insurance satisfying requirements for universities, colleges, public school districts, hotel ballrooms, and municipal parks.",
      },
    ],
  },
  "/contact": {
    title: "Contact Next Level Gaming Events | Call 978-601-5473 (NH & NC)",
    description:
      "Call 978-601-5473 or message Next Level Gaming Events (Hudson NH & NC) for same-day event availability: photo booths, gaming, LED screens & custom novelties.",
    keywords:
      "contact Next Level Gaming, Hudson NH event rentals phone number, North Carolina event rentals contact, 978-601-5473, sales@nextlevelgamingevents.com",
    image: DEFAULT_IMAGE,
    preloadImage: "/hero-bg.jpg",
    canonicalPath: "/contact",
    serviceName: "Contact Next Level Gaming & Novelties Booking Office",
    heading: "Contact Next Level Gaming & Novelties — Hudson NH & North Carolina (978-601-5473)",
    summary:
      "Get in touch with Next Level Gaming & Novelties in Hudson, New Hampshire (03051) or our North Carolina branch to check availability and request pricing for gaming events, outdoor movie screens, mobile LED walls, VR escape rooms, 360 and mirror photo booths, silent disco, sim racing, glow park swings, or custom novelties.",
    subhead: "Fast Availability Checks & Venue Spec Guidance for NH, MA, CT & NC",
    details:
      "Call 978-601-5473, email sales@nextlevelgamingevents.com, or build a custom package online anytime for rapid recommendations on room layout, power, screen sizing, and bundled event pricing.",
    highlights: [
      "Hudson, NH Local HQ: Hudson, NH 03051",
      "Direct Booking Line: 978-601-5473 · Email: sales@nextlevelgamingevents.com",
      "Regional Branch Coverage Across North Carolina (Charlotte, Raleigh, Durham, Greensboro)",
      "Open Daily for Quotes, Site Logistics & Multi-Attraction Bundles",
    ],
    relatedLinks: [
      { label: "Build a Custom Event Quote", href: "/quote" },
      { label: "Order Custom Event Novelties", href: "/novelty-order" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Video Game Event Production & Live Gaming Events", href: "/gaming-events" },
      ...NH_CITY_LINKS,
      ...REGIONAL_LINKS,
    ],
    offers: [
      {
        name: "Direct Event Availability Check & Custom Rental Quote (NH, MA, CT & NC)",
        description: "Same-day scheduling, room layout guidance, power specs, and COI documentation for gaming events, photo booths, outdoor movie screens, VR, and custom novelties.",
      },
      {
        name: "Multi-Attraction Campus, Post-Prom & Corporate Bundle Pricing",
        description: "Custom bundled pricing combining 2+ commercial attractions under one insured crew dispatched from Hudson NH (03051) or our North Carolina regional branch.",
      },
    ],
    faqs: [
      {
        q: "What is the fastest way to check availability for an event date?",
        a: "Submit our interactive quote request at /quote or call our booking desk directly at 978-601-5473 or email sales@nextlevelgamingevents.com.",
      },
      {
        q: "What regions do you travel to from your NH and NC bases?",
        a: "We deliver throughout New Hampshire, Massachusetts, Maine, Vermont, Rhode Island, Connecticut, and across North Carolina, South Carolina, and the East Coast.",
      },
    ],
  },
  "/quote": {
    title: "Get a Free Event Rental Quote | Photo Booths, Gaming & Screens",
    description:
      "Get a fast, no-obligation event rental quote in NH, MA, CT, RI, ME, NC & Orlando FL for 360 photo booths, live gaming, sim racing, movie screens & hat bars!",
    keywords:
      "gaming event rental quote NH NC FL, orlando event rentals quote, orlando party rentals pricing, esports rental near me, esports venue av equipment, equipment needed for on-site gaming event coverage, sim racing event staffing, video game tournament production, party planning equipment for gamers, new hampshire photo booth rental quote, portsmouth photo booth rental pricing, outdoor movie screen rental pricing NH MA NC FL, trivia game rental quote, raleigh virtual reality rental quote, book college event entertainment Charlotte Raleigh Boston Orlando",
    image: DEFAULT_IMAGE,
    preloadImage: null,
    canonicalPath: "/quote",
    serviceName: "Custom Interactive Event Rental Quote & Package Planner",
    heading: "Request an Event Rental Quote — Next Level Gaming NH, MA & NC",
    summary:
      "Use our interactive event planner to request a custom rental quote for video game event production, event planning equipment for gamers, New Hampshire and Portsmouth photo booth rentals, outdoor movie screens, mobile LED walls, virtual reality arcades, silent disco, sim racing, glow parks, trivia game rentals, or custom novelties in Hudson NH, Massachusetts, New England, and North Carolina.",
    subhead: "Fast Custom Pricing for Single Attractions or Multi-Station Event Bundles",
    details:
      "Choose your event type, guest count, preferred date, venue city, and attraction package—no payment required up front. Our Hudson NH (03051) and North Carolina booking crews confirm availability, venue layout requirements, and all-inclusive turnkey delivery pricing.",
    highlights: [
      "No-obligation turnkey quotes covering delivery, setup, staffing & COI insurance",
      "Covers 1–25 private parties up to 5,000+ college welcome weeks & corporate days",
      "Bundle gaming arenas, 360/Mirror photo booths, VR, movie screens & novelties",
      "Dispatched from Hudson, NH (03051) across New England & our North Carolina branch",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Live Gaming Events", href: "/gaming-events" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Portsmouth NH Photo Booth Rental & Party Rentals", href: "/portsmouth-nh-photo-booth-party-rentals" },      { label: "Outdoor Movie Screens & Mobile LED Walls", href: "/movie-nights" },
      { label: "Trivia Game Rental & Live Trivia Nights", href: "/trivia-nights" },
      ...NH_CITY_LINKS,
      ...REGIONAL_LINKS,
    ],
    offers: [
      {
        name: "Deluxe, Ultimate, Esports Rental Near Me & Video Game Tournament Production",
        description: "4 to 8 multiplayer 12 ft HD console stations, event and party planning equipment for gamers, giant 21–40 ft tournament screens, PS5, Xbox Series X, Nintendo Switch, brackets, and crew.",
      },
      {
        name: "360 Video Booth, Magic Mirror Photo Booth & Branded Event Packages",
        description: "Turnkey New Hampshire, Portsmouth, Boston MA & NC photo booth rentals with custom overlays, studio lighting, red carpet, props, and attendant.",
      },
      {
        name: "Outdoor Cinema, VR Lounge, Glow Park, Trivia & Custom Novelty Bundles",
        description: "Combine 16–40 ft movie screens, mobile LED trailers, 4-player VR escape rooms, 8 LED glow swings, live trivia game shows, and DIY novelty bars.",
      },
    ],
    faqs: [
      {
        q: "How quickly will I receive an event rental quote after submitting the planner?",
        a: "Our booking team reviews every quote submission promptly and follows up with availability, turnkey package pricing, and venue logistics—or call 978-601-5473 for immediate assistance.",
      },
      {
        q: "Do I have to pay anything online to request a custom event quote?",
        a: "No! Submitting our interactive quote planner is completely free and no-obligation. We confirm your date, venue, and custom package before any booking deposit is arranged.",
      },
    ],
  },
  "/novelty-order": {
    title: "Order Custom Event Novelties | 12 DIY Bars & Bulk Swag Quotes",
    description:
      "Request fast pricing on 12 custom novelty bars & shipped swag in NH, MA, NC & FL: Patched City trucker hats, VR Graffiti LAB, socks, pillow dolls & rings!",
    keywords:
      "order custom event novelties NH NC, custom trucker hat bar order, Patched City hat bar booking, custom photo pillow dolls order, college novelty workshop booking North Carolina New England, custom college orientation giveaways",
    image: `${SITE_URL}/novelties-bg.jpg`,
    preloadImage: null,
    canonicalPath: "/novelty-order",
    serviceName: "Custom Event Novelty Order & Dropshipping Quote Planner",
    heading: "Order Custom Event Novelties — Next Level Gaming NH & NC",
    summary:
      "Request pricing and book on-site or shipped custom event novelties including Patched City trucker hats and beanies, custom printed crew socks, Bead-tastics bracelets, intention bracelets, custom photo pillow dolls, reversible sequin pillows, laser-engraved wood and metal keychains, hammerless stamped custom rings, Silly Sacks plush bags, and novelty license plates across New Hampshire, Massachusetts, New England, and North Carolina.",
    subhead: "Select Multi-Item Quantities for Campus Events, Orientations & Custom Shipped Orders",
    details:
      "Build a multi-product custom novelty cart with exact quantities for college welcome weeks, high school post-proms, corporate swag drops, or private celebrations. Our crew confirms artwork, production timelines, and turnkey on-site staffing or shipping.",
    highlights: [
      "All 12 signature novelty products available for staffed stations or custom bulk orders",
      "Patched City Trucker Hats & Beanies, Custom Socks, Pillow Dolls & Sequin Pillows",
      "Laser-Engraved Wood & Metal Keychains, Stamped Rings, Bracelets & Silly Sacks",
      "Fast quote confirmation with zero online payment required up front",
    ],
    relatedLinks: [
      { label: "Explore All 12 Custom Event Novelties", href: "/novelties" },
      { label: "College, School & Corporate Event Rentals", href: "/college-school-corporate-events" },
      { label: "Request Full Event Rental Quote", href: "/quote" },
      { label: "Hudson NH Party Rentals (03051)", href: "/hudson-nh-party-rentals" },
      ...REGIONAL_LINKS,
    ],
    offers: [
      {
        name: "Patched City Custom Trucker Hats, Beanies & Custom Printed Event Socks",
        description: "Bulk custom hat bars, heat-pressed knit beanies, and custom sublimated crew socks for college orientations, student activities, and corporate activations.",
      },
      {
        name: "Custom Photo Pillow Dolls, Reversible Sequin Pillows & Silly Sacks Plush Bags",
        description: "Personalized 3D photo pillow dolls, magic sequin reveal pillows, and custom plush character bags ordered by quantity for campuses and parties.",
      },
      {
        name: "Laser-Engraved Keychains, Hammerless Stamped Rings, Bracelets & License Plates",
        description: "Permanent personalized metal and wood keychains, quiet hammerless stamped rings, Bead-tastics and intention bracelets, and custom aluminum license plates.",
      },
    ],
    faqs: [
      {
        q: "Can we order multiple custom novelty products in a single quote?",
        a: "Yes! Select quantities across any combination of our 12 novelty items and submit one unified quote request for either staffed on-site maker workshops or shipped custom orders.",
      },
      {
        q: "Do I need finalized artwork before submitting my novelty order quote?",
        a: "No—our design team confirms school logos, event graphics, patch selections, and custom mockups with you directly after receiving your quote request.",
      },
    ],
  },
  "/explore-experiences": {
    title: "All Event & Party Rentals | Photo Booths, VR, Gaming & Screens",
    description:
      "Browse 10+ turnkey event rentals in NH, MA, CT, NC & Orlando FL: 360 & mirror photo booths, VR arcades, sim racing, movie screens, glow park & hat bars!",
    keywords:
      "explore events, event rentals, party equipment rentals, event planning equipment for gamers, new hampshire photo booth rental, portsmouth photo booth rental, video game event production, video gaming convention production, trivia game rental, next level fec attraction, raleigh virtual reality rental, outdoor movies, silent disco, virtual reality, photo booth, sim racing, glow park",
    image: DEFAULT_IMAGE,
    preloadImage: "/experience-gaming-events.avif",
    canonicalPath: "/explore-experiences",
    serviceName: "Complete Catalog of Interactive Event & Party Equipment Rentals",
    heading: "Explore What's Next — Interactive Event Rentals in NH, MA, CT & NC",
    summary:
      "Browse every flagship turnkey experience offered by Next Level Gaming & Novelties across Hudson NH, Manchester, Nashua, Portsmouth, Greater Boston, Connecticut, and North Carolina—including multiplayer video gaming events, inflatable and LED outdoor movie screens, interactive trivia nights, room-scale VR & escape rooms, Just Dance, 3-channel Silent Disco, Sim Racing cockpits, 360 & Mirror photo booths, Glow Park LED swings, and 12 custom novelty stations.",
    subhead: "FEC-Grade Commercial Attractions Delivered & Staffed at Your Venue",
    details:
      "Combine single attractions or multi-station campus and corporate bundles with unified delivery, setup, staffing, and commercial liability insurance.",
    highlights: [
      "Complete lineup of indoor & outdoor turnkey experiences",
      "Delivered from Hudson, NH (03051) & our North Carolina branch",
      "Commercial-grade equipment with trained on-site event crew",
      "Popular multi-attraction bundles for college welcome weeks, post-proms & corporate days",
    ],
    relatedLinks: [
      ...SPECIALTY_LINKS.slice(0, 12),
      ...NH_CITY_LINKS,
      ...REGIONAL_LINKS,
    ],
    offers: [
      {
        name: "Video Game Event Production, Live Gaming Events & Event Planning Equipment for Gamers",
        description: "4 to 8 multiplayer 12 ft HD console stations plus 21–40 ft giant championship screens, PS5, Xbox Series X, Nintendo Switch, brackets, and crew across NH, MA, CT & NC.",
      },
      {
        name: "New Hampshire Photo Booth Rental & Portsmouth Photo Booth Rental (360 & Magic Mirror)",
        description: "360 slow-motion video booth platforms and full-length interactive Magic Mirror photo booths with VIP red carpet, LED lighting, prints, props, and attendant.",
      },
      {
        name: "Outdoor Inflatable Movie Screens (16–40 ft) & Daylight Mobile LED Video Walls (14–20 ft)",
        description: "Turnkey outdoor cinema screens, HD projection, concert sound towers, FM drive-in radio, and daylight-visible mobile LED screen trailers for NH, MA & NC.",
      },
      {
        name: "VR Gaming Arcade, VR Event Games & 4-Player Mobile VR Escape Rooms",
        description: "Motion-tracked virtual reality stations (Beat Saber, SUPERHOT VR) and 4-player cooperative VR escape rooms for colleges, corporate events, and parties in NH, MA, Raleigh, Durham & Charlotte NC.",
      },
      {
        name: "Sim Racing Cockpit Simulators, Glow Park LED Swings, Silent Disco, Just Dance, Trivia & Novelties",
        description: "Force-feedback racing simulators, 8 LED glow swings & mini golf, 3-channel silent disco headphones, Just Dance battles, live trivia game shows, and 12 custom novelty maker bars.",
      },
    ],
    faqs: [
      {
        q: "Can we bundle multiple experiences like New Hampshire Photo Booth Rental, Gaming Events, and Glow Park for one event?",
        a: "Yes! Most campus, post-prom, and corporate bookings bundle multiple attractions—such as a 360 video booth, VR escape room, giant movie screen, and custom novelty bar—under one coordinated crew.",
      },
    ],
  },
  "/explore": {
    title: "All Event Rentals & Interactive Experiences | Next Level",
    description:
      "Explore 10+ turnkey event & party rentals in NH, MA & NC: live gaming, outdoor movie screens, 360 photo booths, VR arcades, silent disco, glow park & more.",
    canonicalPath: "/explore-experiences",
    noindex: true,
  },
  "/experiences": {
    title: "All Event Rentals & Interactive Experiences | Next Level",
    description:
      "Explore 10+ turnkey event & party rentals in NH, MA & NC: live gaming, outdoor movie screens, 360 photo booths, VR arcades, silent disco, glow park & more.",
    canonicalPath: "/explore-experiences",
    noindex: true,
  },
  "/north-carolina-event-rentals": {
    title: "North Carolina Event Rentals | Charlotte, Raleigh & Durham NC",
    description:
      "Book NC event & party rentals in Charlotte, Raleigh, Durham & Eastern NC: mobile VR arcades, 14–20 ft LED screens, 360 photo booths, live gaming & novelties.",
    keywords:
      "North Carolina event rentals, raleigh virtual reality rental, virtual reality rental raleigh nc, vr party rental charlotte, vr party rental charlotte nc, mobile led screen rental nc, LED video wall rental NC, party rentals Charlotte NC, Raleigh NC event rentals, party rentals Greensboro NC, Durham NC party rentals, durham virtual reality rental, gamer birthday party NC, Eastern NC party rentals, New Bern NC party rentals, 360 photo booth rental Charlotte NC, outdoor movie screen rental Raleigh NC, video game truck alternative NC",
    image: `${SITE_URL}/gaming-events-experience-1.jpg`,
    heroImageLocal: "/gaming-events-experience-1.jpg",
    canonicalPath: "/north-carolina-event-rentals",
    heroEyebrow: "CHARLOTTE · RALEIGH · DURHAM · GREENSBORO · NEW BERN & EASTERN NC",
    heroDisplayTitle: "North Carolina\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Turnkey event entertainment from our North Carolina regional crew: outdoor movie screens, LED video walls, 360 & mirror photo booths, live gaming events, VR escape rooms, glow park & custom novelties.",
    serviceName: "North Carolina Event Rentals, Raleigh Virtual Reality Rental & Mobile LED Screen Rental NC",
    heading: "North Carolina Event Rentals, Raleigh Virtual Reality Rental & Party Rentals — Charlotte, Raleigh & Durham",
    summary:
      "Next Level Gaming & Novelties delivers turnkey North Carolina event rentals, party rentals, Raleigh virtual reality rental stations, Charlotte VR party rentals, Durham virtual reality rentals and 4-player VR escape rooms, mobile LED screen rental NC (14 ft, 16 ft, and 20 ft daylight mobile LED video wall trailers), giant 16–40 ft inflatable outdoor movie screens, gamer birthday parties, video gaming events, esports tournaments, 360 video booths, mirror photo booths, Silent Disco wireless headphones, Sim Racing cockpits, Glow Park swings, live Trivia Nights, and custom novelty workshops across Charlotte, Raleigh, Durham, Chapel Hill, Greensboro, Winston-Salem, Cary, Concord, Wilmington, Fayetteville, Greenville, New Bern, Northeast NC, and Asheville, North Carolina.",
    subhead: "Serving Universities, High Schools, Corporate Teams & Celebrations Across NC",
    details:
      "Our North Carolina branch provides full delivery, setup, and on-site event staff in the Charlotte Metro, Research Triangle (Raleigh-Durham-Chapel Hill), Piedmont Triad (Greensboro-Winston-Salem-High Point), Coastal & Eastern NC (New Bern, Greenville, Wilmington), and Western NC.",
    highlights: [
      "Raleigh virtual reality rental, Durham VR & Research Triangle Park (RTP) corporate activations",
      "Charlotte VR party rentals, Concord, Mooresville, Matthews & Gastonia Metro NC coverage",
      "Mobile LED screen rental NC (14–20 ft daylight trailers) & 16–40 ft outdoor movie screens",
      "Full lineup: 360 Photo Booths, Live Gaming Events, VR Escape Rooms, Glow Park & Novelties",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Live Gaming Events NC", href: "/gaming-events" },
      { label: "Outdoor Movie Screens & Mobile LED Screen Rental NC", href: "/movie-nights" },
      { label: "360 & Mirror Photo Booth Rentals NC", href: "/photo-booth" },      { label: "Sim Racing & Race Car Simulator Rentals NC", href: "/sim-racing" },
      { label: "All 12 Custom Event Novelties NC", href: "/novelties" },
      ...ALL_NH_LINKS_EXCEPT("/north-carolina-event-rentals"),
    ],
    offers: [
      {
        name: "Raleigh Virtual Reality Rental, Durham VR & Charlotte VR Party Rentals",
        description: "Turnkey mobile VR arcade stations (Beat Saber, SUPERHOT VR, Walkabout Mini Golf) and 4-player cooperative VR escape rooms delivered with HD spectator TVs and staff across Raleigh, Durham, and Charlotte, NC.",
      },
      {
        name: "Mobile LED Screen Rental NC & Giant Outdoor Inflatable Movie Screens",
        description: "14 ft, 16 ft, and 20 ft daylight-visible mobile LED video wall trailers plus 16–40 ft inflatable outdoor cinema screens with concert audio for North Carolina festivals, campuses, and corporate events.",
      },
      {
        name: "Charlotte & Raleigh Live Gaming Events, 360 Photo Booths & Custom Novelties",
        description: "Full-scale multiplayer gaming lounges, esports tournament production, 360 slow-motion video booths, Magic Mirror photo booths, and 12 make-and-take novelty maker stations across North Carolina.",
      },
    ],
    faqs: [
      {
        q: "Do you provide Raleigh virtual reality rentals, Durham VR, and Charlotte VR party rentals?",
        a: "Yes! Our North Carolina regional crew delivers turnkey Raleigh virtual reality rentals, Durham VR escape rooms, and Charlotte VR party rentals complete with motion-tracked headsets, Beat Saber, SUPERHOT VR, live spectator monitors, sanitary masks, and on-site attendants.",
      },
      {
        q: "Which cities in North Carolina do you deliver event rentals and mobile LED screens to?",
        a: "Our North Carolina crew serves Charlotte, Raleigh, Durham, Chapel Hill, Greensboro, Winston-Salem, Cary, Apex, Concord, High Point, Wilmington, New Bern, Greenville, Fayetteville, and Asheville, NC.",
      },
      {
        q: "What types of events do you produce in North Carolina?",
        a: "We produce college campus events (orientation, homecoming, spring weekend), gamer birthday parties, high school proms and post-proms, corporate family picnics, trade show activations, and municipal festivals across NC.",
      },
    ],
  },
  "/new-hampshire-massachusetts-event-rentals": {
    title: "New Hampshire & MA Event Rentals | Photo Booths, Screens & VR",
    description:
      "Book turnkey NH, MA & CT event rentals from our Hudson NH HQ: 360 & Magic Mirror photo booths, 16–40 ft movie screens, live gaming, VR & novelties. Free quote!",
    keywords:
      "NH event rentals, nh party rentals, nh photo booth rental, nh movie screen rental, Massachusetts event rentals, party rentals Manchester NH, party rentals Nashua NH, party rentals Hudson NH, Portsmouth NH photo booth rental, Portsmouth NH event rentals, Seacoast NH party rentals, Boston MA event rentals, Connecticut event rentals, next level gaming ct, new england gaming, corporate event rentals Boston, college event rentals New England, outdoor movie screen rental NH, 360 photo booth rental Boston",
    image: `${SITE_URL}/movie-nights-led.jpg`,
    heroImageLocal: "/movie-nights-led.jpg",
    canonicalPath: "/new-hampshire-massachusetts-event-rentals",
    heroEyebrow: "HUDSON NH HQ (03051) · BOSTON MA · PORTSMOUTH NH · CONNECTICUT",
    heroDisplayTitle: "NH, Massachusetts &\nNew England Rentals",
    heroSubtitleOverride:
      "Headquartered in Hudson, NH (03051): full-service photo booths, 16–40 ft movie screens, mobile LED walls, live gaming tournaments, VR escape rooms, glow park & custom novelties across NH, MA, CT & RI.",
    serviceName: "New Hampshire, Massachusetts & New England Interactive Event Rentals",
    heading: "NH, MA & New England Event Rentals — Hudson, Manchester, Portsmouth, Boston & CT",
    summary:
      "Headquartered in Hudson, New Hampshire (03051), Next Level Gaming & Novelties delivers turnkey party rentals, event entertainment, giant inflatable and mobile LED movie screens, 360 photo booths, mirror photo booths, video gaming tournaments, Virtual Reality stations, Silent Disco headphones, Sim Racing simulators, Glow Park LED swings, Trivia Nights, and custom novelty workshops across Hudson, Nashua, Manchester, Portsmouth, Dover, Exeter, Hampton, Salem, Derry, Londonderry, Concord NH, Boston, Cambridge, Lowell, Worcester, Springfield MA, and Connecticut (Hartford, New Haven, Hamden, Danbury, Stamford, New London CT).",
    subhead: "Direct Dispatch Across Southern NH, Seacoast NH, Greater Boston & Connecticut",
    details:
      "For over ten years, our Hudson, NH headquarters has served Southern, Central, and Seacoast New Hampshire, the Merrimack Valley, Greater Boston, Central and Western Massachusetts, Rhode Island, Connecticut, Maine, and Vermont.",
    highlights: [
      "Direct local NH coverage: Hudson, Manchester, Nashua, Portsmouth, Concord, Salem & Derry",
      "Greater Boston & Massachusetts: Boston, Cambridge, Lowell, Worcester & Springfield",
      "Connecticut & Southern New England: Hartford, New Haven, Hamden, Danbury & Providence RI",
      "Commercially insured for universities, K-12 post-proms, municipalities & corporate galas",
    ],
    relatedLinks: [
      ...NH_CITY_LINKS,
      { label: "NH Photo Booth Rental & Photo Booth Rental New Hampshire", href: "/photo-booth" },
      { label: "NH Movie Screen Rental & Mobile LED Video Walls", href: "/movie-nights" },
      { label: "Video Game Event Production & Live Gaming Events", href: "/gaming-events" },      { label: "College, School & Corporate Events", href: "/college-school-corporate-events" },
    ],
    offers: [
      {
        name: "NH & Boston Outdoor Movie Screen & Daylight Mobile LED Video Wall Rentals",
        description: "14–20 ft daylight-visible mobile LED video wall trailers and 16–40 ft inflatable cinema screens with concert audio delivered from Hudson, NH across New England.",
      },
      {
        name: "New England Video Game Event Production, Bulk Esports & VR Arcade Rentals",
        description: "Multi-screen console arenas (PS5, Xbox Series X, Switch), bracketed esports tournament production, room-scale VR event games, and force-feedback sim racing across NH, MA, and CT.",
      },
      {
        name: "NH Photo Booth Rentals, Glow Park Swings, Silent Disco & Custom Novelties",
        description: "360 slow-motion video booths, Magic Mirror photo booths, 8 LED glow swings, 3-channel silent disco headphones, and 12 DIY novelty bars with one insured crew.",
      },
    ],
    faqs: [
      {
        q: "Where is Next Level Gaming located in New Hampshire?",
        a: "We are headquartered in Hudson, NH (03051) and deliver interactive entertainment across Southern, Central, and Seacoast New Hampshire (Manchester, Nashua, Portsmouth, Concord, Dover, Exeter, Salem, Derry), Greater Boston, Connecticut, and throughout New England.",
      },
      {
        q: "Do you deliver photo booth rentals and gaming events to Portsmouth NH, Boston MA, and Connecticut?",
        a: "Yes! Our crew regularly delivers 360 photo booths, mirror photo booths, outdoor movie screens, sim racing cockpits, and live gaming events to Portsmouth NH and Boston MA, plus campuses and venues across Connecticut (Hartford, New Haven, Hamden, Danbury, Stamford, and New London CT).",
      },
      {
        q: "How far in advance should we reserve event rentals in NH, MA, or CT?",
        a: "We recommend booking 4 to 12 weeks ahead for peak college spring weekends, high school post-prom lock-ins, and summer festivals, though last-minute dates can often be accommodated from our Hudson HQ.",
      },
    ],
  },
  "/orlando-fl-event-rentals": {
    title: "Orlando Event & Party Rentals | Photo Booths, Gaming & Screens",
    description:
      "Book Orlando, Kissimmee, Winter Park & OCCC event rentals: 360 & mirror photo booths, live gaming, sim racing, LED walls & hat bars. Fast free quote!",
    areaServed: [
      { "@type": "City", name: "Orlando, FL" },
      { "@type": "City", name: "Kissimmee, FL" },
      { "@type": "City", name: "Winter Park, FL" },
      { "@type": "City", name: "Lake Buena Vista, FL" },
      { "@type": "City", name: "Celebration, FL" },
      { "@type": "City", name: "Altamonte Springs, FL" },
      { "@type": "City", name: "Maitland, FL" },
      { "@type": "City", name: "Oviedo, FL" },
      { "@type": "City", name: "Lake Mary, FL" },
      { "@type": "City", name: "Sanford, FL" },
      { "@type": "City", name: "Winter Garden, FL" },
      { "@type": "City", name: "Apopka, FL" },
      { "@type": "City", name: "Clermont, FL" },
      { "@type": "City", name: "Windermere, FL" },
      { "@type": "City", name: "Lake Nona, FL" },
      { "@type": "City", name: "Lakeland, FL" },
      { "@type": "City", name: "Daytona Beach, FL" },
      { "@type": "City", name: "Tampa, FL" },
      { "@type": "State", name: "Florida" },
    ],
    keywords:
      "orlando event rentals, orlando party rentals, party rentals near orlando fl, central florida event rentals, orlando photo booth rental, 360 photo booth rental orlando fl, mirror photo booth rental orlando, winter park photo booth rental, kissimmee party rentals, lake buena vista corporate event rentals, orange county convention center trade show gaming, occc trade show booth attractions orlando, sim racing rental orlando fl, sim racing event staffing, esports rental orlando fl, esports venue av equipment, equipment needed for on-site gaming event coverage, video game event production orlando, video gaming tournament event production florida, virtual reality rental orlando fl, vr arcade rental orlando, outdoor movie screen rental orlando fl, mobile led screen rental orlando fl, silent disco rental orlando fl, glow park rental florida, custom trucker hat bar orlando, custom event novelties orlando fl, altamonte springs party rentals, sanford fl event rentals, winter garden party rentals, lake nona event rentals, ucf campus event rentals",
    image: `${SITE_URL}/gaming-events-experience-1.jpg`,
    heroImageLocal: "/gaming-events-experience-1.jpg",
    canonicalPath: "/orlando-fl-event-rentals",
    heroEyebrow: "ORLANDO · KISSIMMEE · WINTER PARK · LAKE BUENA VISTA · CENTRAL FL",
    heroDisplayTitle: "Orlando & Central FL\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Turnkey interactive event production for Orlando conventions, OCCC trade shows, resort retreats, campuses & private celebrations: live gaming arenas, esports AV, sim racing staffing, 360 photo booths, VR, LED screens & custom novelties.",
    serviceName: "Orlando & Central Florida Event Rentals, Esports AV Production & Party Entertainment",
    heading: "Orlando, FL & Central Florida Event Rentals — Kissimmee, Winter Park, OCCC & Nearby",
    summary:
      "Next Level Gaming Events & Novelties delivers insured, fully staffed Orlando event rentals and Central Florida interactive entertainment across Orlando, Kissimmee, Winter Park, Lake Buena Vista, Celebration, International Drive (Orange County Convention Center / OCCC), Altamonte Springs, Maitland, Oviedo, Lake Mary, Sanford, Winter Garden, Apopka, Clermont, Windermere, Lake Nona, Lakeland, Daytona Beach, and Tampa Bay. Book video gaming tournament event production, esports venue AV equipment, complete equipment for on-site gaming event coverage, force-feedback sim racing cockpits with sim racing event staffing, 360 slow-motion and Magic Mirror photo booths, room-scale VR arcades and 4-player VR escape rooms, 16–40 ft inflatable movie screens, 14–20 ft daylight mobile LED video walls, 3-channel Silent Disco headphones, Glow Park LED swings, live Trivia Nights, and 12 custom DIY novelty stations.",
    subhead: "Serving Orange County Convention Center (OCCC), I-Drive Resorts, UCF & Greater Orlando",
    details:
      "Whether activating a trade show booth at the Orange County Convention Center, hosting a corporate reception in Lake Buena Vista or Kissimmee, planning a UCF or Rollins College campus weekend, or throwing a milestone celebration in Winter Park, Lake Nona, or Winter Garden, our crew handles delivery, commercial setup, live technical operation, COI documentation, and teardown.",
    highlights: [
      "Full Orlando & Central FL reach: Orlando, Kissimmee, Winter Park, Lake Buena Vista, Sanford & Tampa corridor",
      "OCCC & I-Drive trade show ready: sim racing event staffing, esports venue AV equipment & branded 360 booths",
      "Complete on-site gaming event coverage, multiplayer console arenas (16–64+ players) & VR escape rooms",
      "16–40 ft outdoor movie screens, 14–20 ft daylight LED walls, Glow Park LED swings & 12 custom novelty bars",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Esports Venue AV", href: "/gaming-events" },
      { label: "Sim Racing Cockpits & Sim Racing Event Staffing", href: "/sim-racing" },
      { label: "360 Video Booth & Magic Mirror Photo Booth Rentals", href: "/photo-booth" },      { label: "Outdoor Movie Screens & Daylight Mobile LED Walls", href: "/movie-nights" },
      { label: "All 12 Custom Event Novelty Maker Stations", href: "/novelties" },
      ...REGIONAL_LINKS.filter((item) => item.href !== "/orlando-fl-event-rentals"),
      { label: "Request an Orlando Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Orlando Esports Production, Venue AV Equipment & On-Site Gaming Event Coverage",
        description: "Turnkey multiplayer console zones, esports venue AV equipment, giant 12–40 ft screens, live brackets, and staffed on-site gaming event coverage for OCCC conventions, UCF, and corporate events in Orlando, FL.",
      },
      {
        name: "Orlando Trade Show Sim Racing Cockpits & Sim Racing Event Staffing",
        description: "Commercial force-feedback race car simulators with branded fastest-lap leaderboards and trained sim racing event staffing for Orange County Convention Center (OCCC), I-Drive hotels, and dealership activations.",
      },
      {
        name: "Orlando & Winter Park 360 Video Booths, Magic Mirror Photo Booths & Custom Novelties",
        description: "Staffed 360 slow-motion booths, full-length Magic Mirror photo booths with prints/QR sharing, and 12 make-and-take novelty bars (Patched City trucker hats, pillow dolls, socks, laser keychains) across Orlando, Kissimmee, and Lake Buena Vista.",
      },
      {
        name: "Central Florida Outdoor Movie Screens, Mobile LED Walls, VR & Glow Park Swings",
        description: "16–40 ft inflatable cinema screens, 14–20 ft daylight mobile LED video walls, 4-player VR escape rooms, 3-channel Silent Disco, and 8 LED glow swings delivered throughout Greater Orlando and Central Florida.",
      },
    ],
    faqs: [
      {
        q: "Which cities near Orlando, FL do you serve for event and party rentals?",
        a: "We serve Orlando and all surrounding Central Florida communities including Kissimmee, Winter Park, Lake Buena Vista, Celebration, Altamonte Springs, Maitland, Oviedo, Lake Mary, Sanford, Winter Garden, Apopka, Clermont, Windermere, Lake Nona, Lakeland, Daytona Beach, and Tampa Bay.",
      },
      {
        q: "Can you staff trade show booths and corporate events at the Orange County Convention Center (OCCC) and I-Drive resorts?",
        a: "Yes! Our insured crew supplies COI documentation, branded force-feedback sim racing cockpits with sim racing event staffing, esports venue AV equipment, 360 video booths, VR stations, and custom novelty bars for OCCC exhibitors and International Drive or Lake Buena Vista conference resorts.",
      },
      {
        q: "What equipment is included for on-site gaming event coverage and esports tournaments in Orlando?",
        a: "Every turnkey gaming event includes commercial console rigs (PS5, Xbox Series X, Nintendo Switch), 12 ft to 40 ft displays, esports venue AV equipment, PA sound, bracket management, and dedicated on-site technicians from setup through teardown.",
      },
      {
        q: "How do I request pricing for an Orlando or Central Florida event rental?",
        a: "Build your custom event package online at /quote or call 978-601-5473 (or email sales@nextlevelgamingevents.com) with your Orlando-area venue, date, and guest count for fast turnkey pricing.",
      },
    ],
  },
  "/orlando-photo-booth-rental": {
    title: "Orlando Photo Booth Rental | 360 Video & Magic Mirror (FL)",
    description:
      "Book a 360 video booth or Magic Mirror photo booth in Orlando, Winter Park, Kissimmee & OCCC. Red carpet, branded overlays, prints & crew. Free quote!",
    areaServed: [
      { "@type": "City", name: "Orlando, FL" },
      { "@type": "City", name: "Winter Park, FL" },
      { "@type": "City", name: "Kissimmee, FL" },
      { "@type": "City", name: "Lake Buena Vista, FL" },
      { "@type": "City", name: "Celebration, FL" },
      { "@type": "City", name: "Maitland, FL" },
      { "@type": "City", name: "Altamonte Springs, FL" },
      { "@type": "City", name: "Lake Nona, FL" },
      { "@type": "City", name: "Winter Garden, FL" },
      { "@type": "State", name: "Florida" },
    ],
    keywords:
      "orlando photo booth rental, photo booth rental orlando fl, 360 photo booth rental orlando, 360 video booth rental orlando fl, mirror photo booth rental orlando, magic mirror photo booth orlando fl, winter park photo booth rental, kissimmee photo booth rental, lake buena vista photo booth rental, occc trade show photo booth orlando, corporate photo booth rental orlando fl, wedding photo booth rental orlando, central florida photo booth rental",
    image: `${SITE_URL}/experience-360-video-booth.jpg`,
    heroImageLocal: "/experience-360-video-booth.jpg",
    canonicalPath: "/orlando-photo-booth-rental",
    heroEyebrow: "ORLANDO · WINTER PARK · KISSIMMEE · OCCC · LAKE BUENA VISTA",
    heroDisplayTitle: "Orlando Photo Booth\nRental (360 & Mirror)",
    heroSubtitleOverride:
      "Turnkey 360 slow-motion video booths and full-length interactive Magic Mirror photo booths with VIP red carpet, studio LED lighting, custom brand overlays, prints, instant QR/SMS sharing & attendant across Orlando and Central Florida.",
    serviceName: "Orlando, Winter Park & Kissimmee 360 Video Booth and Magic Mirror Photo Booth Rentals",
    heading: "Orlando Photo Booth Rental — 360 Video Booths & Magic Mirror Booths in Orlando & Winter Park, FL",
    summary:
      "Book a turnkey Orlando photo booth rental from Next Level Gaming Events & Novelties for Orange County Convention Center (OCCC) trade shows, International Drive conferences, Winter Park and Maitland weddings, Lake Buena Vista and Kissimmee resort receptions, UCF formals, and private celebrations. Choose our 360 slow-motion video booth platform or full-length touch-screen Magic Mirror photo booth—both delivered with studio LED lighting, red carpet, VIP stanchions, props, custom event overlays, instant QR/SMS sharing, and a dedicated attendant.",
    subhead: "OCCC Trade Show Ready · Luxury Winter Park Weddings · Resort Corporate Galas",
    details:
      "Every Orlando and Central Florida photo booth package is commercially insured (COI ready for OCCC, Disney-area resorts, and hotel ballrooms) and pairs seamlessly with our Glow Park LED swings, Silent Disco headphones, Sim Racing cockpits, or custom novelty bars.",
    highlights: [
      "360 slow-motion video booth platform with custom branded overlays & instant QR/SMS clips",
      "Full-length interactive Magic Mirror photo booth with glass signing & glossy print strips",
      "COI-insured setup for OCCC trade shows, I-Drive hotels, Winter Park estates & Kissimmee resorts",
      "Bundle with Glow Park LED swings, Sim Racing, VR, or Patched City custom trucker hat bars",
    ],
    relatedLinks: [
      { label: "Orlando & Central FL Event Rentals Hub", href: "/orlando-fl-event-rentals" },
      { label: "Kissimmee, Lake Buena Vista & Winter Park Rentals", href: "/kissimmee-winter-park-event-rentals" },
      { label: "Tampa, Lakeland & Daytona Central FL Rentals", href: "/tampa-central-florida-event-rentals" },
      { label: "All 360 & Magic Mirror Photo Booth Specs", href: "/photo-booth" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "Request an Orlando Photo Booth Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Orlando 360 Slow-Motion Video Booth Rental (OCCC, Resorts & Parties)",
        description: "Illuminated 360 camera arm platform with studio LED ring lighting, VIP red carpet, stanchions, custom branded video overlays, instant QR/SMS sharing, and attendant.",
      },
      {
        name: "Orlando & Winter Park Full-Length Magic Mirror Photo Booth Rental",
        description: "Interactive touch-screen full-length mirror booth with animated prompts, on-glass neon signatures, glossy keepsake photo prints, props, and professional attendant.",
      },
    ],
    faqs: [
      {
        q: "Do you provide 360 and Magic Mirror photo booth rentals for Orange County Convention Center (OCCC) trade shows and Orlando hotels?",
        a: "Yes! We carry full commercial general liability insurance (COI ready) and regularly outfit OCCC trade show booths, I-Drive conference hotels, and Lake Buena Vista resort ballrooms with custom-branded 360 video booths and Magic Mirror photo booths.",
      },
      {
        q: "Which cities near Orlando do you deliver photo booths to?",
        a: "We deliver staffed 360 and Magic Mirror photo booths throughout Orlando, Winter Park, Kissimmee, Lake Buena Vista, Celebration, Maitland, Altamonte Springs, Lake Mary, Sanford, Oviedo, Winter Garden, Windermere, Lake Nona, Lakeland, and Tampa.",
      },
      {
        q: "Are custom corporate logos or wedding monograms included on Orlando photo booth overlays?",
        a: "Yes! Every Orlando 360 video booth and Magic Mirror photo booth rental includes custom graphic overlay design matching your company branding, trade show campaign, or wedding colors.",
      },
    ],
  },
  "/kissimmee-winter-park-event-rentals": {
    title: "Kissimmee & Winter Park FL Party Rentals | Near Orlando FL",
    description:
      "Book near-Orlando party rentals in Kissimmee, Winter Park, Lake Buena Vista, Celebration & Sanford: 360 booths, movie screens, glow park & VR Graffiti!",
    areaServed: [
      { "@type": "City", name: "Kissimmee, FL" },
      { "@type": "City", name: "Winter Park, FL" },
      { "@type": "City", name: "Lake Buena Vista, FL" },
      { "@type": "City", name: "Celebration, FL" },
      { "@type": "City", name: "Maitland, FL" },
      { "@type": "City", name: "Altamonte Springs, FL" },
      { "@type": "City", name: "Lake Mary, FL" },
      { "@type": "City", name: "Sanford, FL" },
      { "@type": "City", name: "Oviedo, FL" },
      { "@type": "City", name: "Winter Garden, FL" },
      { "@type": "City", name: "Apopka, FL" },
      { "@type": "City", name: "Windermere, FL" },
      { "@type": "City", name: "Lake Nona, FL" },
      { "@type": "City", name: "Orlando, FL" },
      { "@type": "State", name: "Florida" },
    ],
    keywords:
      "kissimmee party rentals, kissimmee event rentals, winter park event rentals, winter park party rentals, lake buena vista corporate event rentals, celebration fl party rentals, sanford fl event rentals, lake mary party rentals, altamonte springs event rentals, oviedo party rentals, winter garden event rentals, windermere party rentals, lake nona event rentals, party rentals near orlando fl, outdoor movie screen rental kissimmee, vr party rental winter park fl, glow park rental near orlando",
    image: `${SITE_URL}/experience-glow-park.jpg`,
    heroImageLocal: "/experience-glow-park.jpg",
    canonicalPath: "/kissimmee-winter-park-event-rentals",
    heroEyebrow: "KISSIMMEE · WINTER PARK · LAKE BUENA VISTA · SANFORD · LAKE NONA",
    heroDisplayTitle: "Kissimmee & Winter Park\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Turnkey event entertainment for every community surrounding Orlando: Kissimmee resorts, Lake Buena Vista retreats, Winter Park galas, Celebration lawns, Sanford, Lake Mary, Oviedo, Winter Garden & Lake Nona.",
    serviceName: "Kissimmee, Winter Park, Lake Buena Vista & Greater Orlando Suburbs Event Rentals",
    heading: "Kissimmee, Winter Park, Lake Buena Vista & Near-Orlando Event Rentals (FL)",
    summary:
      "Next Level Gaming Events & Novelties delivers commercial, insured, fully staffed party and event rentals to every city surrounding Orlando—including Kissimmee, Lake Buena Vista, Celebration, Winter Park, Maitland, Altamonte Springs, Lake Mary, Sanford, Oviedo, Winter Garden, Apopka, Windermere, and Lake Nona, FL. Book 16–40 ft outdoor inflatable movie screens, 14–20 ft daylight mobile LED video walls, Glow Park LED swings and glowing mini golf, 360 and Magic Mirror photo booths, room-scale VR arcades, multiplayer live gaming arenas, 3-channel Silent Disco, Sim Racing, live Trivia Nights, and 12 custom DIY novelty stations.",
    subhead: "Resort Pool Decks, Corporate Campuses, Private Estates & Community Parks Around Orlando",
    details:
      "Our crew handles complete freight, commercial setup, COI paperwork for resort and HOA properties, live staffing, and teardown—making it effortless to host unforgettable corporate retreats in Lake Buena Vista, milestone parties in Winter Park or Windermere, or community movie nights in Celebration and Lake Nona.",
    highlights: [
      "Direct coverage across Kissimmee, Celebration, Lake Buena Vista, Winter Park & Maitland",
      "North & West Orlando suburbs: Altamonte Springs, Lake Mary, Sanford, Oviedo, Apopka & Winter Garden",
      "Zero-noise-curfew Silent Disco & Glow Park LED swings ideal for resorts & HOA neighborhoods",
      "16–40 ft outdoor cinema screens, daylight LED walls, mobile VR, photo booths & 12 novelty bars",
    ],
    relatedLinks: [
      { label: "Orlando & Central FL Event Rentals Hub", href: "/orlando-fl-event-rentals" },
      { label: "Orlando 360 & Magic Mirror Photo Booth Rental", href: "/orlando-photo-booth-rental" },
      { label: "Tampa, Lakeland & Daytona Central FL Rentals", href: "/tampa-central-florida-event-rentals" },
      { label: "Outdoor Movie Screens & Daylight LED Walls", href: "/movie-nights" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "Request a Near-Orlando Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Kissimmee, Celebration & Lake Nona Outdoor Movie Screens & Mobile LED Walls",
        description: "Giant 16–40 ft inflatable cinema screens and 14–20 ft daylight LED video wall trailers with concert audio for resort pool decks, HOAs, and parks near Orlando.",
      },
      {
        name: "Winter Park, Lake Buena Vista & Sanford Corporate & Gala Bundles",
        description: "Staffed 360 and Magic Mirror photo booths, 4-player VR escape rooms, live-hosted wireless buzzer trivia shows, Glow Park LED swings, and custom novelty bars.",
      },
    ],
    faqs: [
      {
        q: "Do you deliver event rentals to resorts and private estates in Kissimmee, Lake Buena Vista, and Winter Park?",
        a: "Yes! We deliver, set up, and staff full turnkey attractions at Kissimmee and Celebration resorts, Lake Buena Vista conference hotels, Winter Park and Windermere estates, and community parks throughout Orange, Osceola, and Seminole counties.",
      },
      {
        q: "Can we host an outdoor Glow Park or Silent Disco at a resort or HOA with evening noise rules?",
        a: "Yes! Our 3-channel wireless LED Silent Disco produces zero amplified speaker noise, and our truss-mounted Glow Park LED swings and glowing mini golf install cleanly on resort lawns or inside ballrooms.",
      },
    ],
  },
  "/tampa-central-florida-event-rentals": {
    title: "Tampa & Central FL Event Rentals | Lakeland & Daytona Beach",
    description:
      "Book Tampa, St. Pete, Lakeland & Daytona Beach event rentals: sim racing staffing, esports AV, 14–20 ft daylight LED walls, 360 booths & hat bars. Quote!",
    areaServed: [
      { "@type": "City", name: "Tampa, FL" },
      { "@type": "City", name: "St. Petersburg, FL" },
      { "@type": "City", name: "Clearwater, FL" },
      { "@type": "City", name: "Lakeland, FL" },
      { "@type": "City", name: "Daytona Beach, FL" },
      { "@type": "City", name: "Clermont, FL" },
      { "@type": "City", name: "Melbourne, FL" },
      { "@type": "City", name: "Cocoa Beach, FL" },
      { "@type": "City", name: "Ocala, FL" },
      { "@type": "City", name: "Gainesville, FL" },
      { "@type": "City", name: "Sarasota, FL" },
      { "@type": "City", name: "Orlando, FL" },
      { "@type": "State", name: "Florida" },
    ],
    keywords:
      "tampa event rentals, tampa party rentals, central florida event rentals, i-4 corridor event production, lakeland fl party rentals, daytona beach event rentals, sim racing rental tampa fl, sim racing rental daytona beach, sim racing event staffing florida, esports rental tampa fl, esports venue av equipment florida, video gaming trade show production, mobile led screen rental tampa fl, outdoor movie screen rental tampa, 360 photo booth rental tampa fl, virtual reality rental tampa fl, st petersburg event rentals, clearwater corporate event rentals, clermont fl party rentals, gainesville campus event rentals, space coast melbourne fl event rentals",
    image: `${SITE_URL}/movie-nights-led.jpg`,
    heroImageLocal: "/movie-nights-led.jpg",
    canonicalPath: "/tampa-central-florida-event-rentals",
    heroEyebrow: "TAMPA · ST. PETERSBURG · LAKELAND · DAYTONA BEACH · SPACE COAST",
    heroDisplayTitle: "Tampa & Central FL\nI-4 Event Rentals",
    heroSubtitleOverride:
      "Commercial event production across the full Central Florida I-4 corridor—Tampa Bay, St. Petersburg, Clearwater, Lakeland, Clermont, Daytona Beach, Space Coast, Ocala & Gainesville.",
    serviceName: "Tampa Bay, Lakeland, Daytona Beach & Central Florida I-4 Corridor Event Rentals",
    heading: "Tampa, Lakeland, Daytona Beach & Central Florida I-4 Corridor Event Rentals",
    summary:
      "Extending our Orlando and Central Florida coverage coast-to-coast along the I-4 corridor, Next Level Gaming Events & Novelties delivers insured, staffed interactive event rentals across Tampa, St. Petersburg, Clearwater, Lakeland, Clermont, Daytona Beach, Melbourne / Space Coast, Cocoa Beach, Ocala, Gainesville, and Sarasota, FL. Book force-feedback sim racing cockpits with sim racing event staffing, esports venue AV equipment and live gaming tournament production, 14–20 ft daylight mobile LED video wall trailers, 16–40 ft outdoor movie screens, 360 and Magic Mirror photo booths, mobile VR escape rooms, Glow Park swings, Silent Disco, and 12 custom DIY novelty stations.",
    subhead: "Tampa Convention Center, Daytona Motorsport Activations, Campuses & Gulf/Atlantic Resorts",
    details:
      "Built for enterprise trade shows, motorsport hospitality suites, university student activities (USF, UF, Embry-Riddle, Florida Southern, Tampa-area colleges), and municipal festivals requiring COI insurance and turnkey crew logistics.",
    highlights: [
      "Full I-4 corridor reach: Tampa, St. Petersburg, Clearwater, Lakeland, Clermont & Daytona Beach",
      "Space Coast, Ocala, Gainesville & Sarasota coverage for universities, festivals & trade shows",
      "Daylight-visible 14–20 ft mobile LED video walls built for bright Florida sun",
      "Sim racing event staffing, esports venue AV equipment, mobile VR, photo booths & 12 novelty bars",
    ],
    relatedLinks: [
      { label: "Orlando & Central FL Event Rentals Hub", href: "/orlando-fl-event-rentals" },
      { label: "Orlando 360 & Magic Mirror Photo Booth Rental", href: "/orlando-photo-booth-rental" },
      { label: "Kissimmee, Lake Buena Vista & Winter Park Rentals", href: "/kissimmee-winter-park-event-rentals" },
      { label: "Sim Racing Cockpits & Event Staffing", href: "/sim-racing" },
      { label: "Video Game Event Production & Esports AV", href: "/gaming-events" },
      { label: "Request a Central Florida Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Tampa & Daytona Force-Feedback Sim Racing & Motorsport Event Staffing",
        description: "Multi-cockpit racing simulators with fastest-lap leaderboards, big-screen telemetry, and dedicated sim racing event staffing for trade shows and hospitality suites.",
      },
      {
        name: "Central FL Daylight Mobile LED Video Walls, Esports AV & Custom Novelty Bars",
        description: "14–20 ft sunlight-visible LED trailer walls, turnkey esports venue AV equipment, 4-player VR escape rooms, 360 photo booths, and 12 custom novelty stations across Tampa Bay and Central FL.",
      },
    ],
    faqs: [
      {
        q: "How far around Orlando and Central Florida does Next Level Gaming travel?",
        a: "We serve all of Greater Orlando and the full Central Florida I-4 corridor including Tampa, St. Petersburg, Clearwater, Lakeland, Clermont, Daytona Beach, Melbourne, Cocoa Beach, Ocala, Gainesville, and Sarasota.",
      },
      {
        q: "Can your mobile LED video walls run outdoors during bright Florida afternoons?",
        a: "Yes! Our 14 ft, 16 ft, and 20 ft high-nit mobile LED video wall trailers are engineered for crisp, vivid visibility in direct daytime Florida sun for tailgates, festivals, and campus events.",
      },
    ],
  },
  "/boston-ma-event-rentals": {
    title: "Boston MA Event & Party Rentals | Gaming, Photo Booth & VR",
    description:
      "Turnkey Boston & Cambridge MA event rentals 45 min from our NH HQ: live gaming & esports production, 360 photo booths, sim racing, VR, movie screens & novelties.",
    areaServed: [
      { "@type": "City", name: "Boston, MA" },
      { "@type": "City", name: "Cambridge, MA" },
      { "@type": "City", name: "Somerville, MA" },
      { "@type": "City", name: "Brookline, MA" },
      { "@type": "City", name: "Newton, MA" },
      { "@type": "City", name: "Waltham, MA" },
      { "@type": "City", name: "Lowell, MA" },
      { "@type": "City", name: "Worcester, MA" },
      { "@type": "State", name: "Massachusetts" },
    ],
    keywords:
      "boston event rentals, boston party rentals, boston photo booth rental, 360 photo booth rental boston ma, mirror photo booth rental boston, arcade video game rentals boston ma, arcade video game rentals boston, boston gaming events, video gaming tournament production boston, video game competition production boston, bulk esports rental boston ma, boston sim racing rental, boston virtual reality rental, boston silent disco rental, boston outdoor movie screen rental, mobile led screen rental boston ma, cambridge ma event rentals, bcec trade show gaming booth boston, college campus event rentals boston",
    image: `${SITE_URL}/gaming-events-experience-2.jpg`,
    heroImageLocal: "/gaming-events-experience-2.jpg",
    canonicalPath: "/boston-ma-event-rentals",
    heroEyebrow: "BOSTON · CAMBRIDGE · SEAPORT (BCEC) · WALTHAM · GREATER MA",
    heroDisplayTitle: "Boston & Cambridge\nEvent & Party Rentals",
    heroSubtitleOverride:
      "45-minute commercial dispatch from our Hudson NH HQ into Boston, Cambridge, Seaport & Greater MA: live gaming & esports production, 360 & Mirror photo booths, sim racing staffing, VR arcades, silent disco & 12 novelty bars.",
    serviceName: "Boston, Cambridge & Greater Massachusetts Event Rentals and Gaming Production",
    heading: "Boston, MA & Cambridge Event Rentals — Gaming, Photo Booths, VR & Sim Racing",
    summary:
      "Dispatched 45 minutes down I-93 and Route 3 from our Hudson, NH headquarters, Next Level Gaming Events & Novelties delivers insured, fully staffed Boston event rentals across Boston, Cambridge, Somerville, Brookline, Newton, Waltham, Lowell, Andover, and Worcester, MA. Trusted by Harvard, Boston University, Babson, Emmanuel, Fisher, and Bridgewater State, we supply video gaming tournament production, bulk esports rentals, esports venue AV equipment, force-feedback sim racing with staffing for BCEC and Hynes trade shows, 360 and Magic Mirror photo booths, mobile VR escape rooms, 3-channel Silent Disco headphones, outdoor movie screens, Glow Park LED swings, and 12 custom novelty stations.",
    subhead: "Serving Boston Universities, BCEC Seaport Trade Shows, Kendall Square & Waterfront Ballrooms",
    details:
      "Every Boston and Massachusetts event includes full commercial general liability insurance (COI ready for universities, municipal parks, hotel ballrooms, and convention centers), turnkey freight, technical setup, live staffing, and post-event teardown.",
    highlights: [
      "45-minute direct truck dispatch from Hudson, NH HQ to Boston, Cambridge & Seaport",
      "Proven partner at Harvard, Boston University, Babson, Emmanuel, Fisher & Bridgewater State",
      "BCEC & Hynes trade show ready: sim racing staffing, esports AV & branded 360 photo booths",
      "Full lineup: live gaming arenas, VR escape rooms, Silent Disco, movie screens & 12 novelty bars",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Bulk Esports Rental", href: "/gaming-events" },
      { label: "Sim Racing Cockpits & Trade Show Staffing", href: "/sim-racing" },
      { label: "360 Video Booth & Magic Mirror Photo Booths", href: "/photo-booth" },      { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "Request a Boston Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Boston Live Gaming, Bulk Esports Rental & Video Gaming Tournament Production",
        description: "4 to 8 multiplayer 12 ft HD console stations plus 21–40 ft giant tournament screens, esports venue AV equipment, live brackets, and crew across Boston & Cambridge MA.",
      },
      {
        name: "Boston & Seaport 360 Video Booth, Magic Mirror Photo Booth & Trade Show Sim Racing",
        description: "Branded slow-motion 360 booths, full-length Magic Mirror photo booths, and force-feedback racing simulators with fastest-lap staffing for BCEC, hotels, and weddings.",
      },
      {
        name: "Greater Boston Campus Silent Disco, Mobile VR, Glow Park & 12 Custom Novelties",
        description: "Zero-noise-curfew 3-channel Silent Disco (50–5,000+ headphones), 4-player VR escape rooms, 8 LED glow swings, and make-and-take novelty bars producing 50–200 items/hr.",
      },
    ],
    faqs: [
      {
        q: "How fast can you deliver event rentals to Boston, Cambridge, and Seaport venues?",
        a: "Our New England headquarters in Hudson, NH is just 45 minutes up Route 3 / I-93 from Downtown Boston and Cambridge, enabling early-morning load-ins for BCEC trade shows, university quads, and hotel ballrooms.",
      },
      {
        q: "Are you insured for Boston universities, public parks, and BCEC convention halls?",
        a: "Yes! We carry comprehensive commercial general liability insurance and issue venue-specific COIs for universities (Harvard, BU, Babson, etc.), Boston hotels, and convention centers.",
      },
    ],
  },
  "/raleigh-durham-nc-event-rentals": {
    title: "Raleigh & Durham NC Event Rentals | VR, LED Screens & Gaming",
    description:
      "Turnkey Raleigh, Durham, Chapel Hill & RTP NC event rentals: Raleigh virtual reality rental, 4-player VR escape rooms, mobile LED walls, gaming & 360 photo booths.",
    areaServed: [
      { "@type": "City", name: "Raleigh, NC" },
      { "@type": "City", name: "Durham, NC" },
      { "@type": "City", name: "Chapel Hill, NC" },
      { "@type": "City", name: "Cary, NC" },
      { "@type": "City", name: "Apex, NC" },
      { "@type": "City", name: "Morrisville, NC" },
      { "@type": "City", name: "Wake Forest, NC" },
      { "@type": "State", name: "North Carolina" },
    ],
    keywords:
      "raleigh virtual reality rental, virtual reality rental raleigh nc, durham virtual reality rental, raleigh event rentals, raleigh party rentals, durham nc event rentals, chapel hill event rentals, cary nc party rentals, research triangle park corporate event rentals, mobile led screen rental raleigh nc, outdoor movie screen rental raleigh nc, 360 photo booth rental raleigh nc, mirror photo booth rental durham nc, gaming event rental raleigh nc, video gaming tournament production nc, sim racing rental raleigh nc, custom trucker hat bar raleigh nc",
    image: `${SITE_URL}/gaming-events-experience-1.jpg`,
    heroImageLocal: "/gaming-events-experience-1.jpg",
    canonicalPath: "/raleigh-durham-nc-event-rentals",
    heroEyebrow: "RALEIGH · DURHAM · CHAPEL HILL · CARY · RESEARCH TRIANGLE PARK",
    heroDisplayTitle: "Raleigh & Durham NC\nVR & Event Rentals",
    heroSubtitleOverride:
      "Turnkey Research Triangle event production from our NC crew: Raleigh virtual reality rentals, 4-player VR escape rooms, daylight mobile LED walls, live gaming & esports arenas, 360 photo booths & 12 custom novelty stations.",
    serviceName: "Raleigh, Durham, Chapel Hill & RTP Virtual Reality and Event Rentals",
    heading: "Raleigh & Durham, NC Event Rentals — Virtual Reality, Mobile LED Screens & Gaming",
    summary:
      "Next Level Gaming Events & Novelties delivers insured, fully staffed Raleigh virtual reality rentals, Durham virtual reality rentals, and turnkey event entertainment across Raleigh, Durham, Chapel Hill, Cary, Apex, Morrisville, Wake Forest, and Research Triangle Park (RTP), North Carolina. Book room-scale VR gaming arcades and 4-player mobile VR escape rooms, 14–20 ft daylight mobile LED video wall trailers, 16–40 ft inflatable movie screens, video gaming tournament production and bulk esports arenas, force-feedback sim racing with staffing, 360 and Magic Mirror photo booths, Glow Park LED swings, Silent Disco, live Trivia Nights, and 12 custom DIY novelty workshops.",
    subhead: "Serving Research Triangle Park (RTP) Tech Teams, NC State / Duke / UNC & Raleigh Venues",
    details:
      "Staffed by our regional North Carolina crew with full COI commercial liability insurance for RTP corporate campuses, Raleigh Convention Center trade shows, university student centers, and Cary or Wake Forest community parks.",
    highlights: [
      "Raleigh virtual reality rental & Durham 4-player cooperative mobile VR escape rooms",
      "14–20 ft daylight mobile LED video wall trailers & 16–40 ft outdoor inflatable movie screens",
      "Bulk esports rentals, video gaming tournament production & trade show sim racing staffing",
      "360 & Magic Mirror photo booths, Silent Disco, Glow Park swings & 12 DIY novelty stations",
    ],
    relatedLinks: [      { label: "North Carolina Event Rentals (Charlotte, Raleigh & Eastern NC)", href: "/north-carolina-event-rentals" },
      { label: "Outdoor Movie Screens & Daylight Mobile LED Walls", href: "/movie-nights" },
      { label: "Video Game Event Production & Bulk Esports Rental", href: "/gaming-events" },
      { label: "360 Video Booth & Magic Mirror Photo Booths", href: "/photo-booth" },
      { label: "Request a Raleigh / Durham Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Raleigh Virtual Reality Rental & Durham 4-Player Mobile VR Escape Rooms",
        description: "Motion-tracked room-scale VR gaming stations (Beat Saber, SUPERHOT VR, Pistol Whip) and 4-player cooperative VR escape rooms with spectator screens and sanitary covers across Raleigh, Durham, Cary & RTP.",
      },
      {
        name: "Research Triangle Mobile LED Video Walls, Outdoor Cinema & Live Esports Production",
        description: "14–20 ft daylight LED trailers, 16–40 ft inflatable movie screens, multiplayer console zones, and video gaming tournament production for NC State, Duke, UNC, and RTP events.",
      },
      {
        name: "Raleigh & Durham 360 Photo Booths, Sim Racing Staffing & Custom Novelty Bars",
        description: "Branded 360 slow-motion booths, Magic Mirror photo booths, force-feedback racing simulators, and 11 on-site DIY novelty workshops (Patched City hats, pillow dolls, custom socks).",
      },
    ],
    faqs: [
      {
        q: "Where can I book a Raleigh virtual reality rental or Durham mobile VR escape room for a corporate or campus event?",
        a: "Next Level Gaming Events & Novelties delivers commercial VR gaming arcades and 4-player cooperative VR escape rooms directly to offices, hotels, and universities across Raleigh, Durham, Chapel Hill, Cary, and Research Triangle Park (RTP) with full on-site staff.",
      },
      {
        q: "Do you rent daylight mobile LED screens and 360 photo booths in Raleigh, Cary, and Durham, NC?",
        a: "Yes! Our North Carolina crew supplies 14–20 ft sunlight-visible mobile LED video wall trailers, 16–40 ft outdoor movie screens, 360 slow-motion video booths, Magic Mirror photo booths, and 12 custom novelty stations throughout the Triangle.",
      },
    ],
  },
  "/charlotte-nc-event-rentals": {
    title: "Charlotte NC Event & Party Rentals | VR, Sim Racing & Booths",
    description:
      "Turnkey Charlotte, Concord & Lake Norman NC event rentals: VR party rental Charlotte, sim racing cockpits, 360 photo booths, live gaming, LED walls & novelties.",
    areaServed: [
      { "@type": "City", name: "Charlotte, NC" },
      { "@type": "City", name: "Concord, NC" },
      { "@type": "City", name: "Matthews, NC" },
      { "@type": "City", name: "Mooresville, NC" },
      { "@type": "City", name: "Huntersville, NC" },
      { "@type": "City", name: "Gastonia, NC" },
      { "@type": "State", name: "North Carolina" },
    ],
    keywords:
      "charlotte event rentals, party rentals charlotte nc, vr party rental charlotte, vr party rental charlotte nc, virtual reality rental charlotte nc, sim racing rental charlotte nc, sim racing simulator rental charlotte nc, 360 photo booth rental charlotte nc, mirror photo booth rental charlotte nc, charlotte photo booth rental, gaming event rentals charlotte nc, outdoor movie screen rental charlotte nc, mobile led screen rental charlotte nc, silent disco rental charlotte nc, glow swings rental charlotte nc, concord nc party rentals, lake norman event rentals",
    image: `${SITE_URL}/experience-sim-racing.jpg`,
    heroImageLocal: "/experience-sim-racing.jpg",
    canonicalPath: "/charlotte-nc-event-rentals",
    heroEyebrow: "CHARLOTTE · CONCORD · LAKE NORMAN · MATTHEWS · MOORESVILLE NC",
    heroDisplayTitle: "Charlotte & Concord NC\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Turnkey Queen City event production from our NC crew: VR party rental Charlotte, force-feedback sim racing with staffing, 360 & Mirror photo booths, live gaming & esports arenas, daylight LED walls & 12 novelty stations.",
    serviceName: "Charlotte, Concord & Lake Norman NC Event Rentals, VR Parties and Sim Racing",
    heading: "Charlotte, NC Event & Party Rentals — VR Parties, Sim Racing & 360 Photo Booths",
    summary:
      "Next Level Gaming Events & Novelties delivers insured, fully staffed Charlotte event rentals and VR party rental Charlotte packages across Uptown Charlotte, South End, Ballantyne, University City, Concord, Mooresville, Lake Norman, Huntersville, Matthews, and Gastonia, North Carolina. Book commercial force-feedback sim racing cockpits with sim racing event staffing, room-scale VR gaming arcades and 4-player mobile VR escape rooms, 360 slow-motion and Magic Mirror photo booths, video gaming tournament production and bulk esports arenas, 14–20 ft daylight mobile LED video walls, 16–40 ft inflatable movie screens, Glow Park LED swings, Silent Disco, Trivia Nights, and 12 custom DIY novelty stations.",
    subhead: "Serving Charlotte Convention Center, Concord Motor Corridor, UNC Charlotte & Corporate Teams",
    details:
      "Every Charlotte and Lake Norman booking includes COI commercial general liability insurance for convention centers, hotel ballrooms, universities, and HOA venues—complete with freight, technical setup, live crew operation, and teardown.",
    highlights: [
      "VR party rental Charlotte & 4-player cooperative mobile VR escape rooms with live casting",
      "Multi-cockpit force-feedback sim racing & staffing for Charlotte trade shows and Concord suites",
      "360 slow-motion video booths, Magic Mirror photo booths & 14–20 ft daylight mobile LED walls",
      "Bulk esports arenas, Glow Park LED swings, 3-channel Silent Disco & 12 custom novelty bars",
    ],
    relatedLinks: [
      { label: "Rent Racing Simulators & Sim Racing Cockpits", href: "/sim-racing" },      { label: "360 Video Booth & Magic Mirror Photo Booths", href: "/photo-booth" },
      { label: "Raleigh & Durham NC VR & Event Rentals", href: "/raleigh-durham-nc-event-rentals" },
      { label: "North Carolina Statewide Event Rentals", href: "/north-carolina-event-rentals" },
      { label: "Request a Charlotte Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "VR Party Rental Charlotte & 4-Player Mobile VR Escape Rooms",
        description: "Motion-tracked commercial VR stations (Beat Saber, SUPERHOT VR, Walkabout Mini Golf) and 4-player cooperative VR escape rooms delivered across Charlotte, Concord, and Lake Norman.",
      },
      {
        name: "Charlotte & Concord Force-Feedback Sim Racing Cockpits & Event Staffing",
        description: "Side-by-side racing simulators with bucket seats, force-feedback wheels, live fastest-lap leaderboards, and dedicated race crew for trade shows and hospitality suites.",
      },
      {
        name: "Charlotte 360 Photo Booths, Live Gaming Arenas, LED Walls & 12 DIY Novelties",
        description: "Branded 360 video booths, Magic Mirror photo booths, multiplayer console tournaments, daylight mobile LED trailers, and make-and-take novelty bars.",
      },
    ],
    faqs: [
      {
        q: "Where can I book a VR party rental or racing simulator rental in Charlotte and Concord, NC?",
        a: "Next Level Gaming Events & Novelties delivers commercial VR gaming arcades, 4-player VR escape rooms, and force-feedback sim racing cockpits with full on-site staffing throughout Charlotte, Concord, Mooresville, Lake Norman, Matthews, and Gastonia, NC.",
      },
      {
        q: "Do you provide 360 photo booths and esports production for Charlotte Convention Center events?",
        a: "Yes! We carry full commercial general liability insurance (COI ready) and staff Charlotte Convention Center trade show booths, Uptown hotel galas, and UNC Charlotte campus weekends.",
      },
    ],
  },
  "/connecticut-event-rentals": {
    title: "Connecticut Event & Party Rentals | Hartford, New Haven & CT",
    description:
      "Turnkey Connecticut event rentals in Hartford, New Haven, Stamford, Hamden & Danbury CT: live gaming, sim racing, VR, 360 photo booths, silent disco & novelties.",
    areaServed: [
      { "@type": "City", name: "Hartford, CT" },
      { "@type": "City", name: "New Haven, CT" },
      { "@type": "City", name: "Stamford, CT" },
      { "@type": "City", name: "Hamden, CT" },
      { "@type": "City", name: "Danbury, CT" },
      { "@type": "City", name: "New London, CT" },
      { "@type": "State", name: "Connecticut" },
    ],
    keywords:
      "next level gaming ct, connecticut event rentals, connecticut gaming events, racing simulator rental connecticut ct, sim racing rental connecticut, hartford ct event rentals, new haven event rentals, stamford ct corporate event rentals, hamden ct party rentals, connecticut photo booth rental, 360 photo booth rental ct, virtual reality rental connecticut, silent disco rental connecticut, outdoor movie screen rental ct, college campus event rentals connecticut, post prom entertainment connecticut",
    image: `${SITE_URL}/gaming-events-experience-1.jpg`,
    heroImageLocal: "/gaming-events-experience-1.jpg",
    canonicalPath: "/connecticut-event-rentals",
    heroEyebrow: "HARTFORD · NEW HAVEN · STAMFORD · HAMDEN · NEW LONDON CT",
    heroDisplayTitle: "Connecticut\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Proven at Quinnipiac & Connecticut College: turnkey CT live gaming & bulk esports, force-feedback sim racing, 4-player VR escape rooms, 360 & Mirror photo booths, Silent Disco, Glow Park & 12 novelty bars.",
    serviceName: "Connecticut Event Rentals — Hartford, New Haven, Stamford & Statewide CT",
    heading: "Connecticut Event & Party Rentals — Hartford, New Haven, Stamford & Hamden CT",
    summary:
      "Next Level Gaming Events & Novelties (Next Level Gaming CT) delivers insured, fully staffed Connecticut event rentals across Hartford, West Hartford, New Haven, Hamden (Quinnipiac University), Stamford, Greenwich, Danbury, New London (Connecticut College), Mystic, and Storrs (UConn). Book video gaming tournament production and bulk esports rentals, force-feedback racing simulator rentals with staffing, room-scale VR arcades and 4-player VR escape rooms, 360 and Magic Mirror photo booths, 3-channel Silent Disco headphones, Glow Park LED swings, 16–40 ft outdoor movie screens, daylight mobile LED walls, live Trivia Nights, and 12 custom DIY novelty workshops.",
    subhead: "Trusted by Quinnipiac University, Connecticut College, High Schools & CT Corporate Teams",
    details:
      "Dispatched by our New England crew with full COI commercial liability insurance satisfying Connecticut university, public school district, hotel ballroom, and convention center requirements.",
    highlights: [
      "Proven Connecticut university partner (Quinnipiac University, Connecticut College & more)",
      "Statewide CT delivery: Hartford, New Haven, Stamford, Greenwich, Hamden, Danbury & New London",
      "Bulk esports arenas, sim racing cockpits, mobile VR escape rooms & 360/Mirror photo booths",
      "Post-prom & welcome week bundles: Glow Park LED swings, Silent Disco & 12 custom novelty bars",
    ],
    relatedLinks: [
      { label: "Video Game Event Production & Bulk Esports Rental", href: "/gaming-events" },
      { label: "Rent Racing Simulators & Sim Racing Cockpits", href: "/sim-racing" },      { label: "Boston & Cambridge MA Event Rentals", href: "/boston-ma-event-rentals" },
      { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "Request a Connecticut Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Connecticut Live Gaming Events, Bulk Esports & Sim Racing Rentals",
        description: "Multiplayer console stations, 21–40 ft tournament screens, esports venue AV, and commercial force-feedback racing simulators delivered across Hartford, New Haven, and Stamford CT.",
      },
      {
        name: "CT Campus & Post-Prom Silent Disco, Glow Park, VR & 12 Custom Novelty Bars",
        description: "3-channel LED Silent Disco (50–5,000+ guests), 8 truss-mounted Glow Park LED swings, 4-player VR escape rooms, 360 photo booths, and on-site DIY novelty workshops.",
      },
    ],
    faqs: [
      {
        q: "Does Next Level Gaming deliver event and gaming rentals throughout Connecticut?",
        a: "Yes! Our New England crew regularly delivers, sets up, and staffs events across Hartford, New Haven, Hamden (Quinnipiac), New London (Connecticut College), Stamford, Greenwich, Danbury, and Storrs, CT.",
      },
      {
        q: "Are you insured for Connecticut universities, high school post-proms, and convention centers?",
        a: "Yes! We carry full commercial general liability insurance and supply certificates of insurance (COI) tailored to Connecticut colleges, school districts, hotels, and municipal venues.",
      },
    ],
  },
  "/lowell-worcester-ma-event-rentals": {
    title: "Lowell, Andover & Worcester MA Event Rentals | 978 Local Crew",
    description:
      "Book Lowell, Andover, Chelmsford & Worcester MA party rentals 15 min from our Hudson HQ: 360 & mirror photo booths, VR, gaming, movie screens & hat bars!",
    areaServed: [
      { "@type": "City", name: "Lowell, MA" },
      { "@type": "City", name: "Chelmsford, MA" },
      { "@type": "City", name: "Andover, MA" },
      { "@type": "City", name: "North Andover, MA" },
      { "@type": "City", name: "Tewksbury, MA" },
      { "@type": "City", name: "Billerica, MA" },
      { "@type": "City", name: "Lawrence, MA" },
      { "@type": "City", name: "Haverhill, MA" },
      { "@type": "City", name: "Worcester, MA" },
      { "@type": "City", name: "Framingham, MA" },
      { "@type": "State", name: "Massachusetts" },
    ],
    keywords:
      "lowell ma party rentals, lowell ma event rentals, photo booth rental lowell ma, worcester ma event rentals, worcester ma party rentals, photo booth rental worcester ma, andover ma party rentals, chelmsford ma party rentals, merrimack valley event rentals, tewksbury ma party rentals, billerica ma party rentals, haverhill ma party rentals, framingham ma event rentals, outdoor movie screen rental worcester ma, vr rental worcester ma, sim racing rental lowell ma, UMass Lowell campus event rentals, Holy Cross college event rentals, post prom rentals merrimack valley ma",
    image: `${SITE_URL}/photo-booth-experience-2.jpg`,
    heroImageLocal: "/photo-booth-experience-2.jpg",
    canonicalPath: "/lowell-worcester-ma-event-rentals",
    heroEyebrow: "LOWELL · ANDOVER · CHELMSFORD · WORCESTER · MERRIMACK VALLEY MA",
    heroDisplayTitle: "Lowell, Andover &\nWorcester MA Rentals",
    heroSubtitleOverride:
      "Just 15 minutes south of our Hudson, NH headquarters (978-601-5473): turnkey 360 & Magic Mirror photo booths, 16–40 ft movie screens, mobile LED walls, VR arcades, sim racing, live gaming & 11 DIY novelty bars across Merrimack Valley & Central MA.",
    serviceName: "Lowell, Andover, Merrimack Valley & Worcester MA Event & Party Rentals",
    heading: "Lowell, Andover, Merrimack Valley & Worcester, MA Event & Party Rentals",
    summary:
      "Minutes across the border from our Hudson, NH headquarters—serving the 978 Merrimack Valley and Central Massachusetts—Next Level Gaming Events & Novelties delivers insured, fully staffed party and event rentals across Lowell, Chelmsford, Andover, North Andover, Tewksbury, Billerica, Dracut, Lawrence, Haverhill, Worcester, Shrewsbury, Framingham, and Natick, MA. Book 360 slow-motion and Magic Mirror photo booths, 16–40 ft inflatable movie screens, 14–20 ft daylight mobile LED video walls, mobile VR arcades and 4-player VR escape rooms, force-feedback sim racing cockpits, live gaming tournaments, Glow Park LED swings, 3-channel Silent Disco, live Trivia Nights, and 11 custom DIY novelty stations.",
    subhead: "Fastest 978 Local Dispatch for UMass Lowell, Holy Cross, Post-Proms & Corporate Events",
    details:
      "Proven across Holy Cross, Framingham State, Bridgewater State, Merrimack Valley high schools, Lowell Memorial Auditorium, and Andover/Worcester corporate campuses—every event arrives turnkey with COI documentation, commercial setup, live staffing, and teardown.",
    highlights: [
      "15-minute crew dispatch from Hudson NH HQ into Lowell, Chelmsford, Andover & Tewksbury",
      "Full Central MA & I-495/I-290 reach: Worcester, Shrewsbury, Framingham, Haverhill & Billerica",
      "360 Video Booths, Magic Mirror Photo Booths, 16–40 ft Movie Screens & Daylight LED Walls",
      "Live Gaming Arenas, Mobile VR Escape Rooms, Sim Racing, Glow Park & 11 DIY Novelty Bars",
    ],
    relatedLinks: [
      { label: "Boston & Cambridge MA Event Rentals", href: "/boston-ma-event-rentals" },
      { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "VR Graffiti LAB & Custom Souvenir Novelties", href: "/novelties/vr-graffiti" },
      { label: "Outdoor Movie Screens & Mobile LED Walls", href: "/movie-nights" },
      { label: "Hudson NH Party Rentals (15 Min North)", href: "/hudson-nh-party-rentals" },
      { label: "Request a Lowell or Worcester MA Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Lowell, Andover & Worcester MA 360 & Magic Mirror Photo Booth Rentals",
        description: "Turnkey 360 slow-motion video booth platforms and full-length interactive Magic Mirror photo booths with red carpet, custom overlays, studio lighting, prints, and attendant.",
      },
      {
        name: "Merrimack Valley & Central MA Live Gaming, VR Arcade & Sim Racing Packages",
        description: "Multiplayer console lounges, esports tournament production, room-scale VR escape rooms, and force-feedback racing simulators for UMass Lowell, Holy Cross, post-proms, and corporate teams.",
      },
      {
        name: "Lowell & Worcester Outdoor Movie Screens, Daylight LED Walls & Custom Novelties",
        description: "16–40 ft inflatable cinema screens, 14–20 ft daylight mobile LED trailers, Glow Park LED swings, Silent Disco, and 11 staffed make-and-take novelty bars.",
      },
    ],
    faqs: [
      {
        q: "How close is your event rental crew to Lowell, Andover, and Worcester, MA?",
        a: "Our New England headquarters in Hudson, NH (03051) is only 15 minutes from Lowell, Dracut, Tyngsborough, and Chelmsford, 25 minutes from Andover and Tewksbury, and under an hour from Worcester and Framingham—giving Merrimack Valley and Central MA rapid local dispatch.",
      },
      {
        q: "Do you carry COI insurance for Massachusetts colleges, high school post-proms, and town parks?",
        a: "Yes! We carry full commercial general liability insurance and regularly supply Certificates of Insurance (COIs) for Massachusetts universities (including Holy Cross and Framingham State), public school districts, hotels, and municipal parks.",
      },
    ],
  },
  "/rhode-island-event-rentals": {
    title: "Rhode Island Event & Party Rentals | Providence & Newport RI",
    description:
      "Book Rhode Island event & party rentals in Providence, Newport, Warwick & Cranston RI: 360 & mirror photo booths, VR arcades, sim racing, LED walls & novelties!",
    areaServed: [
      { "@type": "City", name: "Providence, RI" },
      { "@type": "City", name: "Newport, RI" },
      { "@type": "City", name: "Warwick, RI" },
      { "@type": "City", name: "Cranston, RI" },
      { "@type": "City", name: "East Greenwich, RI" },
      { "@type": "City", name: "Narragansett, RI" },
      { "@type": "City", name: "Bristol, RI" },
      { "@type": "City", name: "Kingston, RI" },
      { "@type": "State", name: "Rhode Island" },
    ],
    keywords:
      "rhode island event rentals, rhode island party rentals, providence ri event rentals, providence ri party rentals, newport ri event rentals, photo booth rental providence ri, 360 photo booth rental rhode island, newport ri photo booth rental, warwick ri party rentals, cranston ri party rentals, outdoor movie screen rental rhode island, vr rental rhode island, sim racing rental rhode island, silent disco rental rhode island, glow swings rental rhode island, Salve Regina event rentals, Brown University event rentals, Providence College event rentals, URI campus event rentals",
    image: `${SITE_URL}/experience-glow-park.jpg`,
    heroImageLocal: "/experience-glow-park.jpg",
    canonicalPath: "/rhode-island-event-rentals",
    heroEyebrow: "PROVIDENCE · NEWPORT · WARWICK · CRANSTON · SALVE REGINA & URI",
    heroDisplayTitle: "Rhode Island\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Turnkey interactive event production across all of Rhode Island—Providence Convention Center, Newport mansions & waterfront galas, Salve Regina, Brown, PC, URI, Warwick & Cranston: photo booths, VR, sim racing, movie screens, glow park & novelties.",
    serviceName: "Rhode Island Event Rentals, Providence Photo Booths & Newport Gala Entertainment",
    heading: "Rhode Island Event & Party Rentals — Providence, Newport, Warwick & Cranston RI",
    summary:
      "Next Level Gaming Events & Novelties delivers insured, fully staffed Rhode Island event and party rentals across Providence, Newport, Warwick, Cranston, East Greenwich, Narragansett, Bristol, Pawtucket, and Kingston (URI). Trusted at Salve Regina University and New England campuses, our crew delivers 360 slow-motion and Magic Mirror photo booths, Glow Park LED swings and glowing mini golf, 3-channel Silent Disco wireless headphones, room-scale VR arcades and 4-player VR escape rooms, force-feedback sim racing cockpits, live video gaming tournaments, 16–40 ft outdoor movie screens, 14–20 ft daylight mobile LED video walls, live Trivia Nights, and 11 custom DIY novelty bars.",
    subhead: "Serving Providence Convention Center, Newport Waterfront Galas & RI Campuses",
    details:
      "From Newport wedding receptions and Salve Regina student weekends to Rhode Island Convention Center trade shows, Brown/RISD/PC/URI campus activities, and high school post-proms, our insured New England crew handles complete delivery, commercial setup, live staffing, and teardown.",
    highlights: [
      "Statewide Rhode Island coverage: Providence, Newport, Warwick, Cranston, Bristol & Kingston",
      "Proven campus partner (Salve Regina) + COI-ready for RI Convention Center & Newport venues",
      "Curfew-safe 3-channel Silent Disco & Glow Park LED swings for coastal & mansion venues",
      "360 & Magic Mirror Photo Booths, Mobile VR, Sim Racing, Live Gaming & 11 DIY Novelty Bars",
    ],
    relatedLinks: [
      { label: "Boston & Cambridge MA Event Rentals", href: "/boston-ma-event-rentals" },
      { label: "Connecticut Event Rentals (New London & CT)", href: "/connecticut-event-rentals" },
      { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "360 & Magic Mirror Photo Booth Rentals", href: "/photo-booth" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "VR Graffiti LAB & Custom Souvenir Novelties", href: "/novelties/vr-graffiti" },
      { label: "Request a Rhode Island Event Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Providence & Newport RI 360 Video Booth & Magic Mirror Photo Booth Rentals",
        description: "Red-carpet 360 slow-motion video platforms and full-length interactive Magic Mirror photo booths with custom overlays, studio lighting, prints, and attendant across Rhode Island.",
      },
      {
        name: "Rhode Island Campus, Post-Prom & Trade Show Gaming, VR & Sim Racing",
        description: "Multiplayer console arenas, esports tournament production, 4-player mobile VR escape rooms, and force-feedback racing simulators for Providence Convention Center, Salve Regina, Brown, PC, and URI.",
      },
      {
        name: "Newport & RI Glow Park LED Swings, Silent Disco, Movie Screens & Novelty Bars",
        description: "8 illuminated LED glow swings, zero-noise 3-channel Silent Disco headphones, 16–40 ft outdoor cinema screens, daylight LED walls, and 11 staffed make-and-take novelty bars.",
      },
    ],
    faqs: [
      {
        q: "Do you deliver event rentals and photo booths across both Providence and Newport, Rhode Island?",
        a: "Yes! Our New England production crew delivers, sets up, and staffs full turnkey packages across Providence, Newport, Warwick, Cranston, East Greenwich, Narragansett, Bristol, and Kingston, RI.",
      },
      {
        q: "Are your Silent Disco and Glow Park rentals suitable for Newport venues with strict noise rules?",
        a: "Yes! Our 3-channel wireless LED Silent Disco produces zero amplified speaker noise, and our freestanding truss-mounted Glow Park LED swings require no ceiling rigging—making them ideal for historic Newport properties and coastal estates.",
      },
    ],
  },
  "/portland-southern-maine-event-rentals": {
    title: "Portland & Southern Maine Event & Photo Booth Rentals | York ME",
    description:
      "Book Portland, York, Kittery, Ogunquit & Kennebunkport ME event & photo booth rentals: 360 & mirror booths, movie screens, gaming, glow park & hat bars!",
    areaServed: [
      { "@type": "City", name: "Portland, ME" },
      { "@type": "City", name: "South Portland, ME" },
      { "@type": "City", name: "Kittery, ME" },
      { "@type": "City", name: "York, ME" },
      { "@type": "City", name: "Ogunquit, ME" },
      { "@type": "City", name: "Kennebunkport, ME" },
      { "@type": "City", name: "Biddeford, ME" },
      { "@type": "City", name: "Saco, ME" },
      { "@type": "City", name: "Brunswick, ME" },
      { "@type": "City", name: "Portsmouth, NH" },
      { "@type": "State", name: "Maine" },
    ],
    keywords:
      "portland maine event rentals, portland me party rentals, southern maine event rentals, photo booth rental portland maine, 360 photo booth rental maine, york me photo booth rental, kittery me party rentals, ogunquit wedding photo booth rental, kennebunkport event rentals, biddeford me party rentals, saco me event rentals, outdoor movie screen rental maine, silent disco rental portland me, glow park rental maine, new england gaming events, live gaming rentals maine, sim racing rental portland me, vr graffiti lab maine, Bowdoin College event rentals, USM Portland event rentals, UNE Biddeford campus rentals",
    image: `${SITE_URL}/experience-360-video-booth.jpg`,
    heroImageLocal: "/experience-360-video-booth.jpg",
    canonicalPath: "/portland-southern-maine-event-rentals",
    heroEyebrow: "PORTLAND · KITTERY · YORK · OGUNQUIT · KENNEBUNKPORT · SOUTHERN ME",
    heroDisplayTitle: "Portland & Southern\nMaine Event Rentals",
    heroSubtitleOverride:
      "Minutes across the Portsmouth NH bridge into Kittery, York, Ogunquit, Kennebunkport & Portland, Maine: 360 & Magic Mirror photo booths, outdoor movie screens, daylight LED walls, live gaming, sim racing, Glow Park, Silent Disco & 12 custom novelty bars.",
    serviceName: "Portland & Southern Maine Event Rentals, Photo Booths & New England Gaming",
    heading: "Portland & Southern Maine Event & Photo Booth Rentals — Kittery, York & Kennebunkport ME",
    summary:
      "Extending directly across the Piscataqua River from Portsmouth, NH into Southern Maine, Next Level Gaming Events & Novelties delivers insured, fully staffed party and event rentals across Portland, South Portland, Kittery, York, Ogunquit, Wells, Kennebunk, Kennebunkport, Biddeford, Saco, Scarborough, and Brunswick, ME. Book 360 slow-motion and Magic Mirror photo booths for coastal weddings and galas, New England gaming arenas and esports tournament production, 16–40 ft inflatable movie screens, 14–20 ft daylight mobile LED video walls, force-feedback sim racing cockpits, Glow Park LED swings, zero-noise 3-channel Silent Disco, live Trivia Nights, and 12 custom DIY novelty bars including VR Graffiti LAB.",
    subhead: "Serving Coastal Maine Weddings, Bowdoin, USM, UNE & Greater Portland Venues",
    details:
      "Our Seacoast New England crew delivers commercial equipment with COI insurance directly to Portland Old Port venues, Kennebunkport and York coastal resorts, Ogunquit estates, and Maine college campuses (Bowdoin, University of Southern Maine, University of New England) — with zero noise-curfew risk on Silent Disco and full on-site staffing.",
    highlights: [
      "Direct Seacoast dispatch across the Portsmouth bridge into Kittery, York, Ogunquit & Portland ME",
      "Coastal Maine wedding & gala 360 Video Booths & full-length Magic Mirror Photo Booths",
      "Curfew-safe 3-channel LED Silent Disco & freestanding Glow Park LED swings for resorts",
      "New England Gaming arenas, Sim Racing cockpits, 16–40 ft Movie Screens & VR Graffiti LAB",
    ],
    relatedLinks: [
      { label: "Portsmouth NH Photo Booth Rental & Seacoast Hub", href: "/portsmouth-nh-photo-booth-party-rentals" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "NH, MA, CT & New England Event Rentals", href: "/new-hampshire-massachusetts-event-rentals" },
      { label: "Video Game Event Production & Esports", href: "/gaming-events" },
      { label: "Outdoor Movie Screens & Daylight LED Walls", href: "/movie-nights" },
      { label: "VR Graffiti LAB & 12 Custom Event Novelties", href: "/novelties/vr-graffiti" },
      { label: "Request a Portland or Southern Maine Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Portland, York & Kennebunkport ME 360 & Magic Mirror Photo Booth Rentals",
        description: "Turnkey 360 slow-motion video booth platforms and full-length touch-screen Magic Mirror photo booths with red carpet, custom wedding/gala overlays, studio lighting, prints, and attendant.",
      },
      {
        name: "Southern Maine Campus & Corporate Gaming, Sim Racing & VR Graffiti LAB",
        description: "Multiplayer console lounges, esports tournament production, force-feedback racing simulators, and VR Graffiti LAB custom souvenirs for Portland, Bowdoin, USM, and UNE events.",
      },
      {
        name: "Coastal Maine Outdoor Movie Screens, Silent Disco, Glow Park & Novelty Bars",
        description: "16–40 ft inflatable cinema screens, 14–20 ft daylight mobile LED walls, zero-noise 3-channel Silent Disco, 8 LED glow swings, and 12 staffed make-and-take novelty bars.",
      },
    ],
    faqs: [
      {
        q: "Do you deliver photo booths and event rentals to York, Ogunquit, Kennebunkport, and Portland, Maine?",
        a: "Yes! Our New England crew regularly crosses the Seacoast border right from Portsmouth, NH to deliver and staff 360 photo booths, Magic Mirror booths, Silent Disco, Glow Park swings, outdoor movie screens, live gaming, and novelty bars across Kittery, York, Ogunquit, Kennebunkport, Biddeford, Saco, and Greater Portland, ME.",
      },
      {
        q: "Are your event rentals insured for Maine coastal resorts, historic venues, and universities?",
        a: "Yes! We carry full commercial general liability insurance and supply Certificates of Insurance (COIs) tailored to Maine wedding resorts, municipal parks, high schools, and colleges including USM, UNE, and Bowdoin.",
      },
    ],
  },
  "/greensboro-triad-nc-event-rentals": {
    title: "Greensboro & Winston-Salem NC Event & Party Rentals | Triad NC",
    description:
      "Book Greensboro, Winston-Salem & High Point NC party rentals: 360 & mirror photo booths, live gaming, sim racing, LED video walls, glow park & VR Graffiti!",
    areaServed: [
      { "@type": "City", name: "Greensboro, NC" },
      { "@type": "City", name: "Winston-Salem, NC" },
      { "@type": "City", name: "High Point, NC" },
      { "@type": "City", name: "Burlington, NC" },
      { "@type": "City", name: "Kernersville, NC" },
      { "@type": "City", name: "Elon, NC" },
      { "@type": "State", name: "North Carolina" },
    ],
    keywords:
      "greensboro nc event rentals, greensboro nc party rentals, winston-salem nc event rentals, winston-salem party rentals, high point nc event rentals, piedmont triad event rentals, photo booth rental greensboro nc, 360 photo booth rental winston-salem nc, outdoor movie screen rental greensboro nc, mobile led screen rental greensboro nc, sim racing rental greensboro nc, live gaming event greensboro nc, silent disco rental winston-salem nc, glow swings rental greensboro nc, vr graffiti lab nc, UNCG campus event rentals, NC A&T event rentals, Wake Forest University event rentals, High Point University event rentals, Elon University event rentals",
    image: `${SITE_URL}/movie-nights-led.jpg`,
    heroImageLocal: "/movie-nights-led.jpg",
    canonicalPath: "/greensboro-triad-nc-event-rentals",
    heroEyebrow: "GREENSBORO · WINSTON-SALEM · HIGH POINT · WAKE FOREST, UNCG & NC A&T",
    heroDisplayTitle: "Greensboro & Triad\nNC Event Rentals",
    heroSubtitleOverride:
      "Full-service Piedmont Triad NC production across Greensboro, Winston-Salem, High Point, Burlington & Elon: daylight mobile LED walls, 16–40 ft movie screens, 360 & mirror photo booths, live gaming, sim racing, Glow Park, Silent Disco & VR Graffiti LAB.",
    serviceName: "Greensboro, Winston-Salem, High Point & Piedmont Triad NC Event Rentals",
    heading: "Greensboro, Winston-Salem & High Point NC Event & Party Rentals (Piedmont Triad)",
    summary:
      "Serving the entire Piedmont Triad from our North Carolina regional branch, Next Level Gaming Events & Novelties delivers insured, fully staffed event and party rentals across Greensboro, Winston-Salem, High Point, Kernersville, Burlington, and Elon, NC. Book 14–20 ft daylight mobile LED video wall trailers, 16–40 ft outdoor inflatable movie screens, 360 slow-motion and Magic Mirror photo booths, multiplayer video gaming arenas and esports tournaments, force-feedback sim racing cockpits, Glow Park LED swings, 3-channel Silent Disco, live Trivia Nights, and 12 custom DIY novelty bars including VR Graffiti LAB.",
    subhead: "Serving Wake Forest, UNCG, NC A&T, High Point University, Elon & Greensboro Coliseum",
    details:
      "From university homecoming and welcome week festivals at NC A&T, UNCG, Wake Forest, High Point University, and Elon to High Point Market corporate activations, Greensboro Coliseum events, and Piedmont Triad weddings and galas, our NC crew handles complete logistics, COI paperwork, staffing, and teardown.",
    highlights: [
      "Full Piedmont Triad NC coverage: Greensboro, Winston-Salem, High Point, Burlington & Elon",
      "Daylight 14–20 ft Mobile LED Video Walls & 16–40 ft Outdoor Inflatable Movie Screens",
      "High-capacity campus setups for Wake Forest, UNCG, NC A&T, High Point U & Elon",
      "360 & Mirror Photo Booths, Live Gaming, Sim Racing, Glow Park, Silent Disco & VR Graffiti LAB",
    ],
    relatedLinks: [
      { label: "North Carolina Event Rentals Hub", href: "/north-carolina-event-rentals" },
      { label: "Raleigh, Durham & Research Triangle NC Rentals", href: "/raleigh-durham-nc-event-rentals" },
      { label: "Charlotte & Concord NC Event Rentals", href: "/charlotte-nc-event-rentals" },
      { label: "Outdoor Movie Screens & Mobile LED Walls", href: "/movie-nights" },
      { label: "VR Graffiti LAB & 12 Custom Event Novelties", href: "/novelties/vr-graffiti" },
      { label: "360 & Magic Mirror Photo Booth Rentals", href: "/photo-booth" },
      { label: "Request a Greensboro or Triad NC Quote", href: "/quote" },
    ],
    offers: [
      {
        name: "Greensboro & Winston-Salem Daylight Mobile LED Walls & Outdoor Movie Screens",
        description: "14–20 ft daylight-visible mobile LED video wall trailers and 16–40 ft inflatable cinema screens with concert audio for Triad campuses, tailgates, and festivals.",
      },
      {
        name: "Triad NC Live Gaming, Esports Production, Sim Racing & VR Graffiti LAB",
        description: "Multi-screen console arenas, bracketed esports tournaments, force-feedback racing simulators, and interactive VR Graffiti LAB custom souvenirs across Greensboro, Winston-Salem, and High Point.",
      },
      {
        name: "Greensboro & High Point 360 Photo Booths, Glow Park, Silent Disco & Novelty Bars",
        description: "VIP red-carpet 360 & Magic Mirror photo booths, 8 illuminated LED glow swings, 3-channel Silent Disco (50–5,000+ guests), and 12 staffed make-and-take novelty bars.",
      },
    ],
    faqs: [
      {
        q: "Do you deliver event rentals across Greensboro, Winston-Salem, High Point, and Elon, NC?",
        a: "Yes! Our North Carolina regional crew delivers, sets up, and staffs full turnkey packages across Greensboro, Winston-Salem, High Point, Kernersville, Burlington, and Elon—connecting seamlessly with our Charlotte and Raleigh-Durham NC service routes.",
      },
      {
        q: "Can you supply COI insurance for Piedmont Triad universities and High Point Market corporate venues?",
        a: "Yes! We carry full commercial general liability insurance and regularly provide COI documentation for NC universities (Wake Forest, UNCG, NC A&T, High Point University, Elon), convention halls, and corporate showrooms.",
      },
    ],
  },
  "/college-school-corporate-events": {
    title: "College, Post-Prom & Corporate Event Rentals | Insured Crew",
    description:
      "Trusted by 23+ universities for welcome week, high school post-prom lock-ins & corporate events in NH, MA, CT, NC & FL. COI insured, 50–5,000+ guests. Quote!",
    keywords:
      "college campus event rentals, university welcome week entertainment, spring weekend rentals, high school post prom entertainment NH MA NC, project graduation party rentals, corporate event entertainment Boston Charlotte Raleigh, video game event production, video gaming convention production, event planning equipment for gamers, trivia game rental, new hampshire photo booth rental",
    image: `${SITE_URL}/gaming-events-experience-3.jpg`,
    heroImageLocal: "/gaming-events-experience-3.jpg",
    canonicalPath: "/college-school-corporate-events",
    heroEyebrow: "TRUSTED BY 23+ UNIVERSITIES · HIGH SCHOOL POST-PROMS · CORPORATE",
    heroDisplayTitle: "College, School &\nCorporate Event Rentals",
    heroSubtitleOverride:
      "High-capacity, insured interactive entertainment for campus orientations, spring weekends, project graduation lock-ins, trade shows & company picnics across NH, MA, CT & North Carolina.",
    serviceName: "College Campus, High School Post-Prom & Corporate Event Rentals",
    heading: "College, School & Corporate Event Rentals in NH, MA & NC",
    summary:
      "Next Level Gaming & Novelties specializes in turnkey large-crowd entertainment for college student activities boards (welcome week, orientation, homecoming, spring weekend), high school post-prom and project graduation lock-ins, corporate family fun days, trade shows, summer camps, and municipal festivals across New Hampshire, Massachusetts, Connecticut, New England, and North Carolina.",
    subhead: "Commercial-Grade Multi-Attraction Production — Insured & Fully Staffed",
    details:
      "Trusted by Harvard University, Boston University, Penn State, Babson College, Quinnipiac University, Holy Cross, Springfield College, Emmanuel College, Bridgewater State, Fisher College, Dean College, New England College, Framingham State, Connecticut College, Salve Regina, Seton Hall, Fairleigh Dickinson, and SUNY Polytechnic.",
    highlights: [
      "High-throughput campus & post-prom attractions serving 100 to 5,000+ guests",
      "COI & comprehensive commercial liability insurance ready for risk management",
      "Popular campus mixes: Silent Disco, Custom Hat Bar, Pillow Dolls, VR Escape Rooms & Movie Nights",
      "Serving universities, schools & companies across NH, MA, CT & North Carolina",
    ],
    relatedLinks: [
      { label: "All 12 Custom Campus Novelties", href: "/novelties" },
      { label: "Video Game Event Production & Esports", href: "/gaming-events" },
      { label: "New Hampshire Photo Booth Rental (360 & Mirror)", href: "/photo-booth" },
      { label: "Trivia Game Rental & Live Trivia Nights", href: "/trivia-nights" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },      ...ALL_NH_LINKS_EXCEPT("/college-school-corporate-events"),
    ],
    offers: [
      {
        name: "College Welcome Week, Orientation & Spring Weekend Bundles",
        description: "High-throughput campus entertainment including live gaming arenas, 3-channel Silent Disco (50–5,000+ headphones), 4-player VR escape rooms, and custom DIY novelty stations producing 50–200 items/hr.",
      },
      {
        name: "High School Post-Prom & Project Graduation All-Night Lock-In Packages",
        description: "Fully insured overnight gymnasium and cafeteria bundles featuring Glow Park LED swings, 360 video booths, Magic Mirror photo booths, inflatable movie screens, and multiplayer console zones.",
      },
      {
        name: "Corporate Team Building, Holiday Parties & Trade Show Activations",
        description: "Branded force-feedback sim racing fastest-lap leaderboards, live-hosted wireless buzzer trivia game shows, mobile VR stations, and custom trucker hat bars across NH, Boston MA, CT, and NC.",
      },
    ],
    faqs: [
      {
        q: "Are Next Level Gaming & Novelties events fully insured for university and school venues?",
        a: "Yes. We carry comprehensive commercial general liability insurance and supply certificates of insurance (COI) meeting university, school district, and municipal risk requirements.",
      },
      {
        q: "Which colleges and universities has Next Level Gaming & Novelties partnered with?",
        a: "Our crew has produced campus events for 23+ colleges and universities including Harvard, Boston University, Penn State, Babson College, Quinnipiac University, Holy Cross, Springfield College, Emmanuel College, Bridgewater State, Fisher College, Dean College, New England College, Framingham State, Connecticut College, Salve Regina, and Seton Hall.",
      },
      {
        q: "Can we bundle multiple attractions for a welcome week or post-prom lock-in?",
        a: "Yes! Most campus boards and post-prom committees bundle a 26 ft movie screen or Silent Disco with a 360 video booth, VR escape rooms, and custom novelty stations for seamless multi-hour entertainment.",
      },
    ],
  },
  "/hudson-nh-party-rentals": {
    title: "Hudson NH Party & Event Rentals | Next Level (03051 HQ)",
    description:
      "Local Hudson NH party & event equipment rentals in Hudson, NH (03051): 360 photo booths, inflatable movie screens, LED video walls, VR, glow swings & novelties.",
    areaServed: [
      { "@type": "City", name: "Hudson, NH" },
      { "@type": "City", name: "Litchfield, NH" },
      { "@type": "City", name: "Pelham, NH" },
      { "@type": "City", name: "Windham, NH" },
      { "@type": "City", name: "Londonderry, NH" },
      { "@type": "City", name: "Nashua, NH" },
      { "@type": "State", name: "New Hampshire" },
    ],
    keywords:
      "hudson nh party rentals, party rentals hudson nh, event rentals hudson nh, photo booth rental hudson nh, outdoor movie screen rental hudson nh, party equipment rentals hudson nh 03051, litchfield nh party rentals, pelham nh party rentals, windham nh party rentals, londonderry nh party rentals",
    image: `${SITE_URL}/about-big-screen.jpg`,
    heroImageLocal: "/about-big-screen.jpg",
    canonicalPath: "/hudson-nh-party-rentals",
    heroEyebrow: "HUDSON, NH 03051 · HOME HEADQUARTERS",
    heroDisplayTitle: "Hudson, NH\nParty & Event Rentals",
    heroSubtitleOverride:
      "Dispatched directly from our headquarters in Hudson, NH (03051): 360 photo booths, mirror photo booths, 16–40 ft movie screens, mobile LED walls, VR, glow swings, gaming events & custom novelties.",
    serviceName: "Hudson, NH Party Equipment Rentals & Custom Event Novelties",
    heading: "Hudson, NH Party Equipment Rentals & Event Entertainment (Hudson, NH 03051)",
    summary:
      "Headquartered locally in Hudson, New Hampshire (03051), Next Level Gaming Events & Novelties is Hudson's home-grown party equipment rental service and custom event novelty provider serving Hudson, Litchfield, Pelham, Windham, Londonderry, Derry, Salem, Merrimack, and Nashua NH.",
    subhead: "Fastest Local NH Crew Dispatch for Schools, Parks, Backyards & Venues",
    details:
      "Whether planning an Alvirne High School post-prom, a Hudson NH backyard or Benson Park movie night, a corporate picnic, or a private milestone birthday, our Hudson, NH team handles delivery, commercial setup, live staffing, and teardown.",
    highlights: [
      "Headquartered locally in Hudson, NH 03051 — 978-601-5473",
      "Serving Hudson, Litchfield, Pelham, Windham, Londonderry & Greater Nashua",
      "Local Hudson Photo Booth NH, Outdoor Movie Screen & Glow Park rentals",
      "All 12 DIY Custom Novelties (Patched City Trucker Hats, Pillow Dolls & Socks)",
    ],
    relatedLinks: [
      { label: "Photo Booth & 360 Booth Rentals", href: "/photo-booth" },
      { label: "Outdoor Movie Screens & LED Walls", href: "/movie-nights" },      { label: "Live Gaming Events & Esports", href: "/gaming-events" },
      ...ALL_NH_LINKS_EXCEPT("/hudson-nh-party-rentals"),
    ],
    offers: [
      {
        name: "Hudson NH Outdoor Movie Screen & Mobile LED Wall Rentals",
        description: "16–40 ft inflatable cinema screens and 14–20 ft daylight LED video wall trailers delivered from our Hudson NH 03051 headquarters.",
      },
      {
        name: "Hudson NH 360 Video Booth & Interactive Mirror Photo Booth Rentals",
        description: "Turnkey photo booth rentals with red carpet, studio lighting, custom overlays, and attendant in Hudson, Litchfield, Pelham, and Windham NH.",
      },
      {
        name: "Hudson NH Custom Event Novelties & Gaming Party Rentals",
        description: "Patched City trucker hats, pillow dolls, custom socks, VR escape rooms, glow swings, and multiplayer video gaming events.",
      },
    ],
    faqs: [
      {
        q: "Where is Next Level Gaming Events & Novelties located in Hudson, NH?",
        a: "Our main New England equipment warehouse and headquarters is based in Hudson, NH (03051), open daily for quotes and event bookings at 978-601-5473.",
      },
      {
        q: "Which neighboring towns around Hudson, NH (03051) do you serve fastest?",
        a: "Because our HQ is right in Hudson, NH (03051), we provide rapid local delivery across Hudson, Litchfield, Pelham, Windham, Nashua, Londonderry, Derry, Salem, and Merrimack NH.",
      },
    ],
  },
  "/manchester-nh-event-rentals": {
    title: "Manchester NH Party & Photo Booth Rentals | 360, Screens & VR",
    description:
      "Book Manchester NH party rentals 20 min from our Hudson HQ: 360 & Magic Mirror photo booths, outdoor movie screens, VR, live gaming & novelties. Insured crew!",
    areaServed: [
      { "@type": "City", name: "Manchester, NH" },
      { "@type": "City", name: "Bedford, NH" },
      { "@type": "City", name: "Goffstown, NH" },
      { "@type": "City", name: "Hooksett, NH" },
      { "@type": "City", name: "Auburn, NH" },
      { "@type": "State", name: "New Hampshire" },
    ],
    keywords:
      "manchester nh party rentals, party rentals manchester nh, event rentals manchester nh, manchester nh photo booth rental, photo booth nh, outdoor movie screen rental manchester nh, casino night rentals manchester nh, corporate party entertainment manchester nh, bedford nh party rentals, goffstown nh party rentals, hooksett nh party rentals, SNHU campus event rentals, Saint Anselm college event rentals",
    image: `${SITE_URL}/gaming-events-experience-2.jpg`,
    heroImageLocal: "/gaming-events-experience-2.jpg",
    canonicalPath: "/manchester-nh-event-rentals",
    heroEyebrow: "MANCHESTER · BEDFORD · GOFFSTOWN · HOOKSETT · SNHU & ST. ANSELM",
    heroDisplayTitle: "Manchester, NH\nEvent & Party Rentals",
    heroSubtitleOverride:
      "Minutes north from our Hudson HQ: full-service Manchester NH photo booth rentals (360 & mirror booths), 16–40 ft movie screens, mobile LED walls, VR escape rooms, glow park & custom novelties.",
    serviceName: "Manchester, NH Party Equipment Rentals, Photo Booths & Event Production",
    heading: "Manchester, NH Event & Party Equipment Rentals — Photo Booths, Movie Screens & Novelties",
    summary:
      "Next Level Gaming Events & Novelties delivers turnkey party equipment rentals, 360 photo booths, mirror photo booths, outdoor inflatable movie screens, daylight mobile LED video wall trailers, Glow Park LED swings, Virtual Reality escape rooms, Silent Disco headphones, Sim Racing simulators, live gaming tournaments, and 12 custom novelty workshops across Manchester, Bedford, Goffstown, Hooksett, Auburn, and Candia, New Hampshire.",
    subhead: "Serving Manchester NH Campuses, Elm Street Venues, Ballrooms & Neighborhoods",
    details:
      "Only 20 minutes up the Everett Turnpike / I-93 from our headquarters in Hudson, NH, our insured event crew outfits Southern New Hampshire University (SNHU), Saint Anselm College, Manchester high schools, downtown Elm Street venues, and private celebrations.",
    highlights: [
      "20-minute crew dispatch from Hudson NH (03051) to Greater Manchester",
      "Manchester NH 360 Slow-Motion Video Booth & Magic Mirror Photo Booths",
      "SNHU, Saint Anselm College, Manchester high schools & Bedford weddings/galas",
      "Outdoor Movie Screens, Mobile LED Trailers, VR, Sim Racing & Novelties",
    ],
    relatedLinks: [
      { label: "Photo Booth NH & 360 Booths", href: "/photo-booth" },
      { label: "360 Slow-Motion Video Booth", href: "/360-video-booth" },
      { label: "Interactive Mirror Photo Booth", href: "/mirror-photo-booth-rental" },
      { label: "Outdoor Movie Screens & LED Walls", href: "/movie-nights" },
      ...ALL_NH_LINKS_EXCEPT("/manchester-nh-event-rentals"),
    ],
    offers: [
      {
        name: "Manchester NH 360 Photo Booth & Mirror Photo Booth Rentals",
        description: "Full-service 360 slow-motion video booths and touch-screen mirror photo booths for Manchester weddings, proms, and corporate galas.",
      },
      {
        name: "Manchester NH Giant Outdoor Movie Screen & LED Video Wall Rentals",
        description: "16–40 ft inflatable movie screens and 14–20 ft daylight mobile LED trailers with concert sound for Manchester parks, campuses, and tailgates.",
      },
    ],
    faqs: [
      {
        q: "How far is your warehouse from Manchester, NH?",
        a: "Our headquarters in Hudson, NH (03051) is just 20 minutes south of Manchester, NH, allowing us to deliver and staff events across Manchester, Bedford, Goffstown, and Hooksett every day of the week.",
      },
      {
        q: "Do you provide photo booths and big screens for SNHU, Saint Anselm, and Manchester corporate venues?",
        a: "Yes! We supply commercially insured 360 and mirror photo booths, Silent Disco headphones, custom trucker hat bars, VR stations, and LED screens to colleges, schools, and Elm Street corporate events.",
      },
    ],
  },
  "/nashua-nh-event-rentals": {
    title: "Nashua NH Party & Photo Booth Rentals | Screens, VR & Gaming",
    description:
      "Local Nashua NH party rentals across the bridge from Hudson: 360 & Magic Mirror photo booths, 16–40 ft movie screens, LED walls, VR & novelties. Free quote!",
    areaServed: [
      { "@type": "City", name: "Nashua, NH" },
      { "@type": "City", name: "Hudson, NH" },
      { "@type": "City", name: "Merrimack, NH" },
      { "@type": "City", name: "Hollis, NH" },
      { "@type": "City", name: "Amherst, NH" },
      { "@type": "City", name: "Milford, NH" },
      { "@type": "State", name: "New Hampshire" },
    ],
    keywords:
      "nashua nh party rentals, party rentals nashua nh, event rentals nashua nh, nashua nh photo booth rental, outdoor movie screen rental nashua nh, merrimack nh party rentals, hollis nh party rentals, amherst nh party rentals, milford nh party rentals, Rivier University event rentals",
    image: `${SITE_URL}/photo-booth-experience-1.jpg`,
    heroImageLocal: "/photo-booth-experience-1.jpg",
    canonicalPath: "/nashua-nh-event-rentals",
    heroEyebrow: "NASHUA · MERRIMACK · HOLLIS · AMHERST · MILFORD · RIVIER UNIVERSITY",
    heroDisplayTitle: "Nashua, NH\nParty & Event Rentals",
    heroSubtitleOverride:
      "Right across the river from our Hudson NH HQ: Nashua party rentals, 360 photo booths, mirror booths, outdoor movie screens, mobile LED walls, VR escape rooms, glow park & DIY novelty bars.",
    serviceName: "Nashua, NH Party Equipment Rentals, Photo Booths & Custom Novelties",
    heading: "Nashua, NH Party & Event Equipment Rentals — Movie Screens, 360 Booths & Novelties",
    summary:
      "Just across the Taylor Falls Bridge from our headquarters in Hudson, NH, Next Level Gaming Events & Novelties provides turnkey Nashua NH party rentals, 360 photo booths, mirror photo booths, giant inflatable movie screens, mobile LED video wall trailers, VR escape rooms, Glow Park LED swings, Silent Disco headphones, Sim Racing cockpits, live gaming events, and custom novelty maker workshops across Nashua, Merrimack, Hollis, Brookline, Amherst, and Milford NH.",
    subhead: "Immediate Local Delivery Across Greater Nashua & Route 3 Corridor",
    details:
      "From Rivier University campus activities and Nashua North & South post-proms to Mine Falls Park concerts, country club weddings, corporate outings, and backyard celebrations, every rental includes delivery, setup, staffing, and teardown.",
    highlights: [
      "Immediate neighbor dispatch across the bridge from Hudson, NH (03051)",
      "Serving all Nashua ZIPs (03060, 03062, 03063, 03064) plus Merrimack, Hollis & Amherst",
      "360 Video Booths, Mirror Photo Booths & 16–40 ft Outdoor Movie Screens",
      "Live Gaming Events, VR Escape Rooms, Sim Racing & 12 Custom Novelties",
    ],
    relatedLinks: [
      { label: "Photo Booth NH & 360 Booths", href: "/photo-booth" },
      { label: "Outdoor Movie Screens & LED Walls", href: "/movie-nights" },
      { label: "Sim Racing Cockpit Rentals", href: "/sim-racing" },
      { label: "Custom Event Novelties (All 11)", href: "/novelties" },
      ...ALL_NH_LINKS_EXCEPT("/nashua-nh-event-rentals"),
    ],
    offers: [
      {
        name: "Nashua NH Photo Booth, Movie Screen & Glow Park Rentals",
        description: "Turnkey 360 video booths, mirror photo booths, 16–40 ft inflatable movie screens, mobile LED walls, and LED glow swings in Nashua and Merrimack NH.",
      },
      {
        name: "Nashua NH Event AV Equipment, LED Video Walls & Concert Sound Rentals",
        description: "Commercial daylight mobile LED video walls, giant HD projection screens, concert-grade audio towers, and event AV production delivered to Nashua NH venues.",
      },
    ],
    faqs: [
      {
        q: "Do you serve Nashua, Merrimack, Hollis, and Amherst NH?",
        a: "Yes! Our Hudson NH headquarters borders Nashua directly across the Merrimack River, making Nashua, Merrimack, Hollis, Brookline, Amherst, and Milford our closest local service area.",
      },
    ],
  },
  "/portsmouth-nh-photo-booth-party-rentals": {
    title: "Portsmouth NH Photo Booth Rental | 360 & Magic Mirror Booths",
    description:
      "Top-rated Portsmouth NH photo booth rental (360 video & Magic Mirror booths) + Seacoast party rentals. Red carpet, prints, custom overlays & attendant included.",
    areaServed: [
      { "@type": "City", name: "Portsmouth, NH" },
      { "@type": "City", name: "Rye, NH" },
      { "@type": "City", name: "New Castle, NH" },
      { "@type": "City", name: "Hampton, NH" },
      { "@type": "City", name: "Exeter, NH" },
      { "@type": "City", name: "Durham, NH" },
      { "@type": "City", name: "Dover, NH" },
      { "@type": "City", name: "Rochester, NH" },
      { "@type": "State", name: "New Hampshire" },
    ],
    keywords:
      "portsmouth nh photo booth rental, portsmouth photo booth rental, photo booth rental new hampshire, photo booth nh, nh photo booth rental, portsmouth nh 360 photo booth rental, portsmouth nh mirror photo booth rental, portsmouth nh wedding photo booth rental, portsmouth nh holiday party photo booth rental, portsmouth nh party rentals, seacoast nh party rentals, dover nh party rentals, exeter nh party rentals, hampton nh party rentals, durham nh UNH event rentals, rochester nh party rentals, rye nh wedding photo booth rental",
    image: `${SITE_URL}/experience-360-video-booth.jpg`,
    heroImageLocal: "/experience-360-video-booth.jpg",
    canonicalPath: "/portsmouth-nh-photo-booth-party-rentals",
    heroEyebrow: "PORTSMOUTH · RYE · HAMPTON · EXETER · DOVER · UNH DURHAM",
    heroDisplayTitle: "Portsmouth, NH Photo\nBooth & Party Rentals",
    heroSubtitleOverride:
      "Premier Portsmouth NH photo booth rentals (360 slow-motion video booths & full-length mirror photo booths), giant outdoor movie screens, daylight LED walls, VR & custom novelties across Seacoast NH.",
    serviceName: "Portsmouth NH Photo Booth Rental & Seacoast Photo Booth Rentals",
    heading: "Portsmouth NH Photo Booth Rental & Portsmouth Photo Booth Rental (360 & Mirror Booths)",
    summary:
      "Next Level Gaming Events & Novelties is the Seacoast's premier provider of Portsmouth NH photo booth rental and Portsmouth photo booth rental packages (360 slow-motion video booths and full-length interactive Magic Mirror photo booths), giant outdoor inflatable movie screens, daylight mobile LED video wall trailers, Glow Park LED swings, Silent Disco wireless headphones, Virtual Reality escape rooms, Sim Racing cockpits, live gaming events, and custom novelty stations across Portsmouth, Rye, New Castle, Hampton, Exeter, Stratham, Durham (UNH), Dover, Somersworth, and Rochester, New Hampshire.",
    subhead: "360 Video Booth & Magic Mirror Portsmouth NH Photo Booth Rental for Weddings, Holiday Parties & Events",
    details:
      "From waterfront weddings, private yacht club receptions, and corporate galas in downtown Portsmouth and Rye NH to University of New Hampshire (UNH) campus programs in Durham, boardwalk festivals in Hampton, and proms in Exeter and Dover—every photo booth and rental arrives 100% turnkey with VIP red carpet, lighting, props, custom overlays, and an attendant.",
    highlights: [
      "Portsmouth NH 360 Slow-Motion Video Booth & Magic Mirror Photo Booth Rentals",
      "Red carpet VIP entrance, studio ring lighting, props & instant QR/SMS downloads",
      "Dedicated Seacoast NH coverage: Portsmouth, Rye, Exeter, Hampton, Dover & UNH Durham",
      "Also delivering Outdoor Movie Screens, LED Walls, Silent Disco, VR & Custom Hat Bars",
    ],
    relatedLinks: [
      { label: "Full NH Photo Booth Packages", href: "/photo-booth" },
      { label: "360 Slow-Motion Video Booth Rental", href: "/360-video-booth" },
      { label: "Interactive Mirror Photo Booth Rental", href: "/mirror-photo-booth-rental" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "Silent Disco Wireless Headphones", href: "/silent-disco" },
      ...ALL_NH_LINKS_EXCEPT("/portsmouth-nh-photo-booth-party-rentals"),
    ],
    offers: [
      {
        name: "Portsmouth NH Photo Booth Rental — 360 Slow-Motion Video Booth",
        description: "Red-carpet 360 video platform with studio LED ring lighting, custom Seacoast event overlays, instant QR/SMS video sharing, props, and on-site attendant in Portsmouth, NH.",
      },
      {
        name: "Portsmouth Photo Booth Rental — Interactive Magic Mirror Photo Booth",
        description: "Full-length touch-screen Magic Mirror photo booth rental in Portsmouth, Rye, Exeter, Hampton, Dover, and Durham NH with instant print keepsakes and glass signature signing.",
      },
      {
        name: "Photo Booth Rental New Hampshire & Seacoast Event Bundle (Movie Screens, Glow Park & Silent Disco)",
        description: "Combine Portsmouth NH photo booth rentals with 16–40 ft inflatable movie screens, 14–20 ft daylight mobile LED walls, LED glow swings, and 3-channel silent disco headphones.",
      },
    ],
    faqs: [
      {
        q: "What is included in a Portsmouth NH photo booth rental?",
        a: "Every Portsmouth NH 360 video booth or interactive mirror photo booth rental includes delivery and setup at any Seacoast NH venue, red carpet and VIP stanchions, studio LED ring lighting, fun props, custom event overlay graphics, instant QR/SMS smartphone sharing, and a professional on-site booth attendant.",
      },
      {
        q: "Do you serve Rye, Hampton, Exeter, Dover, and Durham (UNH) around Portsmouth, NH?",
        a: "Yes! Our crew regularly serves Portsmouth, Rye, New Castle, Greenland, Stratham, Exeter, Hampton, Durham (UNH), Dover, Somersworth, and Rochester across Seacoast New Hampshire.",
      },
    ],
  },
  "/concord-salem-derry-nh-party-rentals": {
    title: "Concord, Salem & Derry NH Party & Photo Booth Rentals | NH",
    description:
      "Book Concord, Salem, Derry & Londonderry NH party rentals: 360 & Magic Mirror photo booths, outdoor movie screens, Glow Park swings, VR & novelties. Insured!",
    keywords:
      "concord nh party rentals, salem nh party rentals, derry nh party rentals, londonderry nh party rentals, windham nh party rentals, keene nh event rentals, hanover nh event rentals, laconia nh party rentals, nh party rentals, nh event rentals",
    image: `${SITE_URL}/experience-glow-park.jpg`,
    heroImageLocal: "/experience-glow-park.jpg",
    canonicalPath: "/concord-salem-derry-nh-party-rentals",
    heroEyebrow: "SALEM · DERRY · LONDONDERRY · WINDHAM · CONCORD · LAKES & KEENE NH",
    heroDisplayTitle: "Concord, Salem &\nDerry NH Party Rentals",
    heroSubtitleOverride:
      "Full-service party & event equipment rentals along the I-93 & statewide NH corridors: 360 photo booths, mirror booths, 16–40 ft movie screens, LED video walls, VR, glow park & DIY novelty bars.",
    serviceName: "Concord, Salem, Derry & Londonderry NH Party & Event Equipment Rentals",
    heading: "Concord, Salem, Derry & Londonderry NH Party & Event Equipment Rentals",
    summary:
      "From Southern New Hampshire's I-93 corridor (Salem, Windham, Derry, and Londonderry NH) to the state capital in Concord, the Lakes Region (Laconia, Meredith), Keene, and Hanover/Lebanon NH, Next Level Gaming Events & Novelties delivers turnkey party rentals, 360 photo booths, mirror photo booths, giant outdoor movie screens, mobile LED video walls, VR escape rooms, Glow Park LED swings, Silent Disco headphones, Sim Racing cockpits, and custom novelty workshops.",
    subhead: "Statewide New Hampshire Event Production for Towns, Schools, Colleges & Parties",
    details:
      "Just minutes from our Hudson, NH headquarters, we outfit Salem/Windham/Derry/Londonderry events, Concord civic gatherings, New England College, Plymouth State, Keene State, Colby-Sawyer, Franklin Pierce, and Dartmouth campus celebrations.",
    highlights: [
      "Immediate proximity to Salem, Windham, Derry & Londonderry NH (Route 111 / I-93)",
      "Statewide NH travel to Concord, Henniker, Keene, Plymouth, Laconia & Hanover",
      "Full photo booth NH lineup, giant inflatable movie screens & LED video walls",
      "Commercial insurance & full crew handling delivery, setup and breakdown",
    ],
    relatedLinks: [
      { label: "Photo Booth NH & 360 Booths", href: "/photo-booth" },
      { label: "Outdoor Movie Screens & LED Walls", href: "/movie-nights" },
      { label: "Glow Park LED Swings & Mini Golf", href: "/glow-park" },
      { label: "All 12 Custom Event Novelties", href: "/novelties" },
      ...ALL_NH_LINKS_EXCEPT("/concord-salem-derry-nh-party-rentals"),
    ],
    offers: [
      {
        name: "Salem, Derry, Londonderry & Concord NH Event Rental Packages",
        description: "Full-service outdoor movie nights, 360 photo booths, mirror photo booths, glow swings, VR stations, esports tournaments, and custom novelty workshops across NH.",
      },
    ],
    faqs: [
      {
        q: "Do you deliver party and event rentals throughout all of New Hampshire?",
        a: "Yes! From our Hudson NH (03051) warehouse, we deliver, set up, and staff events in Salem, Derry, Londonderry, Windham, Concord, Henniker, Laconia, Keene, Hanover, Plymouth, and every town across New Hampshire.",
      },
    ],
  },
  "/build-novelty": {
    title: "Novelty Customization Studio | Next Level Gaming",
    description: "Design and customize novelty items with Next Level Gaming & Novelties.",
    canonicalPath: "/build-novelty",
    noindex: true,
  },
  "/build": {
    title: "Novelty Customization Studio | Next Level Gaming",
    description: "Design and customize novelty items with Next Level Gaming & Novelties.",
    canonicalPath: "/build-novelty",
    noindex: true,
  },
  "/admin/build-novelty": {
    title: "Build Novelty Studio | Next Level Gaming & Novelties",
    description: "Internal in-house interactive novelty studio.",
    canonicalPath: "/admin/build-novelty",
    noindex: true,
  },
  "/cms": {
    title: "Website CMS | Next Level Gaming & Novelties",
    description: "Admin content management dashboard for Next Level Gaming & Novelties.",
    canonicalPath: "/cms",
    noindex: true,
  },
};

const BASE_HOME_FAQS = ROUTE_SEO["/"].faqs;

const AREA_SERVED = [
  { "@type": "City", name: "Hudson, NH" },
  { "@type": "City", name: "Nashua, NH" },
  { "@type": "City", name: "Manchester, NH" },
  { "@type": "City", name: "Portsmouth, NH" },
  { "@type": "City", name: "Concord, NH" },
  { "@type": "City", name: "Salem, NH" },
  { "@type": "City", name: "Derry, NH" },
  { "@type": "City", name: "Londonderry, NH" },
  { "@type": "City", name: "Dover, NH" },
  { "@type": "City", name: "Exeter, NH" },
  { "@type": "City", name: "Hampton, NH" },
  { "@type": "City", name: "Durham, NH" },
  { "@type": "City", name: "Boston, MA" },
  { "@type": "City", name: "Cambridge, MA" },
  { "@type": "City", name: "Lowell, MA" },
  { "@type": "City", name: "Worcester, MA" },
  { "@type": "City", name: "Springfield, MA" },
  { "@type": "City", name: "Hartford, CT" },
  { "@type": "City", name: "New Haven, CT" },
  { "@type": "City", name: "Hamden, CT" },
  { "@type": "City", name: "Danbury, CT" },
  { "@type": "City", name: "Stamford, CT" },
  { "@type": "City", name: "Charlotte, NC" },
  { "@type": "City", name: "Raleigh, NC" },
  { "@type": "City", name: "Durham, NC" },
  { "@type": "City", name: "Chapel Hill, NC" },
  { "@type": "City", name: "Greensboro, NC" },
  { "@type": "City", name: "Winston-Salem, NC" },
  { "@type": "City", name: "Cary, NC" },
  { "@type": "City", name: "Wilmington, NC" },
  { "@type": "City", name: "New Bern, NC" },
  { "@type": "City", name: "Greenville, NC" },
  { "@type": "City", name: "Providence, RI" },
  { "@type": "City", name: "Orlando, FL" },
  { "@type": "City", name: "Kissimmee, FL" },
  { "@type": "City", name: "Winter Park, FL" },
  { "@type": "City", name: "Lake Buena Vista, FL" },
  { "@type": "City", name: "Celebration, FL" },
  { "@type": "City", name: "Altamonte Springs, FL" },
  { "@type": "City", name: "Maitland, FL" },
  { "@type": "City", name: "Oviedo, FL" },
  { "@type": "City", name: "Lake Mary, FL" },
  { "@type": "City", name: "Sanford, FL" },
  { "@type": "City", name: "Winter Garden, FL" },
  { "@type": "City", name: "Clermont, FL" },
  { "@type": "City", name: "Lake Nona, FL" },
  { "@type": "City", name: "Lakeland, FL" },
  { "@type": "City", name: "Daytona Beach, FL" },
  { "@type": "City", name: "Tampa, FL" },
  { "@type": "City", name: "St. Petersburg, FL" },
  { "@type": "City", name: "Clearwater, FL" },
  { "@type": "City", name: "Melbourne, FL" },
  { "@type": "City", name: "Cocoa Beach, FL" },
  { "@type": "City", name: "Ocala, FL" },
  { "@type": "City", name: "Gainesville, FL" },
  { "@type": "City", name: "Sarasota, FL" },
  { "@type": "State", name: "New Hampshire" },
  { "@type": "State", name: "Massachusetts" },
  { "@type": "State", name: "North Carolina" },
  { "@type": "State", name: "Connecticut" },
  { "@type": "State", name: "Rhode Island" },
  { "@type": "State", name: "Maine" },
  { "@type": "State", name: "Vermont" },
  { "@type": "State", name: "Florida" },
];

const IMAGE_DIMENSIONS = {
  [`${SITE_URL}/hero-bg.jpg`]: { width: 1024, height: 436 },
  [`${SITE_URL}/gaming-events-experience-1.jpg`]: { width: 1280, height: 721 },
  [`${SITE_URL}/gaming-events-experience-2.jpg`]: { width: 1280, height: 624 },
  [`${SITE_URL}/gaming-events-experience-3.jpg`]: { width: 1280, height: 623 },
  [`${SITE_URL}/experience-movie-nights.jpg`]: { width: 1280, height: 720 },
  [`${SITE_URL}/movie-nights-led.jpg`]: { width: 1024, height: 576 },
  [`${SITE_URL}/movie-nights-experience-1.jpg`]: { width: 1280, height: 720 },
  [`${SITE_URL}/experience-trivia-nights.jpg`]: { width: 1280, height: 873 },
  [`${SITE_URL}/about-vr-event.jpeg`]: { width: 1200, height: 675 },
  [`${SITE_URL}/experience-360-video-booth.jpg`]: { width: 1280, height: 999 },
  [`${SITE_URL}/photo-booth-experience-1.jpg`]: { width: 1440, height: 703 },
  [`${SITE_URL}/photo-booth-experience-2.jpg`]: { width: 505, height: 446 },
  [`${SITE_URL}/experience-just-dance.jpg`]: { width: 1440, height: 810 },
  [`${SITE_URL}/experience-silent-disco.jpg`]: { width: 827, height: 467 },
  [`${SITE_URL}/experience-sim-racing.jpg`]: { width: 1280, height: 960 },
  [`${SITE_URL}/experience-glow-park.jpg`]: { width: 1024, height: 768 },
  [`${SITE_URL}/glow-park-experience-1.jpg`]: { width: 768, height: 1024 },
  [`${SITE_URL}/vr-graffiti/vr-graffiti-hero.jpg`]: { width: 1344, height: 756 },
  [`${SITE_URL}/vr-graffiti/vr-graffiti-poster.jpg`]: { width: 1024, height: 640 },
  [`${SITE_URL}/novelties-bg.jpg`]: { width: 1024, height: 420 },
  [`${SITE_URL}/novelty-cards/patch-city.jpg`]: { width: 900, height: 667 },
  [`${SITE_URL}/novelty-cards/pillow-dolls.jpg`]: { width: 900, height: 667 },
  [`${SITE_URL}/novelty-cards/wood-metal-keychains.jpg`]: { width: 900, height: 599 },
  [`${SITE_URL}/novelty-cards/custom-socks.jpg`]: { width: 900, height: 562 },
  [`${SITE_URL}/about-gaming-event.jpg`]: { width: 1440, height: 960 },
  [`${SITE_URL}/about-big-screen.jpg`]: { width: 1024, height: 682 },
};

module.exports = {
  SITE_URL,
  DEFAULT_IMAGE,
  IMAGE_DIMENSIONS,
  NH_CITY_LINKS,
  REGIONAL_LINKS,
  SPECIALTY_LINKS,
  ROUTE_SEO,
  BASE_HOME_FAQS,
  AREA_SERVED,
};
