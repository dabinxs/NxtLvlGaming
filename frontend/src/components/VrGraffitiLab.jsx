import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Brush,
  Building2,
  Cake,
  ChevronDown,
  ChevronRight,
  Droplets,
  Glasses,
  GraduationCap,
  Layers,
  Palette,
  PartyPopper,
  PenTool,
  Save,
  School,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Star,
  Sun,
  Tent,
  Users,
  Wand2,
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./VrGraffitiLab.css";

const QUOTE_URL = "/quote?package=VR%20Graffiti%20LAB";

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Enter the Virtual Studio",
    description:
      "Put on your VR headset and enter an immersive graffiti environment.",
    icon: Glasses,
    accent: "#00e5ff",
    badgeBg: "rgba(0, 229, 255, 0.14)",
    badgeBorder: "rgba(0, 229, 255, 0.45)",
  },
  {
    number: "02",
    title: "Choose Your Tools",
    description:
      "Select spray cans, colors, brush sizes, stencils, and artistic effects.",
    icon: Palette,
    accent: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.14)",
    badgeBorder: "rgba(56, 189, 248, 0.45)",
  },
  {
    number: "03",
    title: "Create Your Masterpiece",
    description:
      "Draw, spray, layer colors, add lettering, and personalize your artwork.",
    icon: SprayCan,
    accent: "#c084fc",
    badgeBg: "rgba(192, 132, 252, 0.14)",
    badgeBorder: "rgba(192, 132, 252, 0.45)",
  },
  {
    number: "04",
    title: "Save Your Artwork",
    description:
      "Capture your completed design and prepare it for souvenir production.",
    icon: Save,
    accent: "#f472b6",
    badgeBg: "rgba(244, 114, 182, 0.14)",
    badgeBorder: "rgba(244, 114, 182, 0.45)",
  },
  {
    number: "05",
    title: "Take It Home",
    description:
      "Choose an available souvenir and turn your digital artwork into a personalized physical keepsake.",
    icon: ShoppingBag,
    accent: "#facc15",
    badgeBg: "rgba(250, 204, 21, 0.14)",
    badgeBorder: "rgba(250, 204, 21, 0.45)",
  },
];

const SOUVENIR_OPTIONS = [
  {
    id: "trucker-hats",
    letter: "A",
    tag: "WEARABLE KEEPSAKE",
    title: "Custom Trucker Hats",
    description:
      "Turn your original VR graffiti artwork into wearable custom headwear. Create something bold, colorful, and uniquely yours.",
    image: "/vr-graffiti/souvenir-trucker-hat.jpg",
    alt: "Custom trucker hat mockup printed with colorful VR graffiti spray-paint artwork",
    accentColor: "#00e5ff",
  },
  {
    id: "license-plates",
    letter: "B",
    tag: "COLLECTIBLE DISPLAY",
    title: "Custom License Plates",
    description:
      "Give your artwork a new canvas. Transform your original design into a personalized novelty license plate.",
    image: "/vr-graffiti/souvenir-license-plate.jpg",
    alt: "Custom novelty license plate mockup showcasing vibrant VR graffiti lettering and neon colors",
    accentColor: "#e879f9",
  },
  {
    id: "tote-bags",
    letter: "C",
    tag: "EVERYDAY CARRY",
    title: "Custom Tote Bags",
    description:
      "Carry your creativity wherever you go with a tote bag featuring your own original graffiti artwork.",
    image: "/vr-graffiti/souvenir-tote-bag.jpg",
    alt: "Matte-black custom canvas tote bag mockup featuring neon VR graffiti art",
    accentColor: "#facc15",
  },
];

const CREATIVE_FEATURES = [
  {
    title: "Virtual Spray Painting",
    description:
      "Aim and paint in an interactive virtual space using responsive spray-paint controls.",
    icon: SprayCan,
    accent: "#00e5ff",
    glow: "rgba(0, 229, 255, 0.18)",
  },
  {
    title: "Custom Color Selection",
    description:
      "Explore vibrant hues, bold neons, and high-contrast palettes to bring your vision to life.",
    icon: Palette,
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.18)",
  },
  {
    title: "Graffiti Lettering",
    description:
      "Create stylized names, initials, tags, and expressive street-inspired lettering.",
    icon: PenTool,
    accent: "#a855f7",
    glow: "rgba(168, 85, 247, 0.18)",
  },
  {
    title: "Paint Drips and Splashes",
    description:
      "Add energetic spray drips, overspray textures, and dynamic splatter details.",
    icon: Droplets,
    accent: "#ec4899",
    glow: "rgba(236, 72, 153, 0.18)",
  },
  {
    title: "Stencils and Patterns",
    description:
      "Layer crisp graphic shapes, bold motifs, and repeatable street-art patterns.",
    icon: Layers,
    accent: "#facc15",
    glow: "rgba(250, 204, 21, 0.18)",
  },
  {
    title: "Creative Brush Effects",
    description:
      "Switch brush styles, tip sizes, and expressive visual effects as you build your piece.",
    icon: Brush,
    accent: "#00d9eb",
    glow: "rgba(0, 217, 235, 0.18)",
  },
  {
    title: "Freehand Artwork",
    description:
      "Sketch and paint with full creative freedom—from abstract bursts to custom illustrations.",
    icon: Wand2,
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.18)",
  },
  {
    title: "Personalized Designs",
    description:
      "Craft a one-of-a-kind original design tailored to your style and ready for your keepsake.",
    icon: Star,
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.18)",
  },
];

const EVENT_OCCASIONS = [
  { label: "College and University Events", icon: GraduationCap },
  { label: "School Festivals", icon: School },
  { label: "Corporate Events", icon: Building2 },
  { label: "Team-Building Activities", icon: Users },
  { label: "Birthday Parties", icon: Cake },
  { label: "Community Festivals", icon: Tent },
  { label: "Summer Camps", icon: Sun },
  { label: "Private Celebrations", icon: PartyPopper },
];

export const VR_GRAFFITI_FAQS = [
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
    a: "Click Book VR Graffiti or Request a Quote on this page to share your event date, location, expected guest count, and preferred souvenir options. Our events team will follow up to confirm availability and build a tailored package.",
  },
];

const VrGraffitiLab = () => {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleScrollToExperience = (event) => {
    event.preventDefault();
    const target = document.getElementById("experience-intro");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="vrg-page min-h-screen text-foreground font-sans selection:bg-[#00d9eb] selection:text-[#05070f]">
      <Navbar />

      <main>
        {/* ================= 1. HERO SECTION ================= */}
        <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 md:pt-36 md:pb-28 min-h-[min(92vh,820px)] flex flex-col justify-center">
          {/* Full-bleed Hero Artwork */}
          <img
            src="/vr-graffiti/vr-graffiti-hero.jpg"
            alt="Guest wearing a VR headset and holding controllers while spray-painting glowing neon graffiti art in mid-air"
            width="1344"
            height="756"
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center lg:object-right pointer-events-none select-none"
          />

          {/* Contrast overlays so typography pops cleanly without hiding the VR artist */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070f] via-[#05070f]/82 to-[#05070f]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-[#05070f]/65" />

          {/* Ambient Neon Accents */}
          <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#00d9eb]/15 blur-[130px]" />
          <div className="pointer-events-none absolute right-1/4 bottom-0 h-[360px] w-[440px] rounded-full bg-[#d946ef]/15 blur-[140px]" />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 md:px-8">
            {/* Breadcrumb & Back to Novelties Navigation */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] font-medium text-white/65">
                <Link to="/" className="transition-colors hover:text-[#00e5ff]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                <Link to="/novelties" className="transition-colors hover:text-[#00e5ff]">
                  Novelties
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                <span className="font-semibold text-[#7DDDFF]" aria-current="page">
                  VR Graffiti LAB
                </span>
              </nav>

              <Link
                to="/novelties"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-md transition-all hover:border-[#00d9eb]/60 hover:bg-[#00d9eb]/15 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Novelties</span>
              </Link>
            </div>

            <div className="max-w-2xl">
              {/* Category Eyebrow Pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00d9eb]/35 bg-[#07152e]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7DDDFF] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
                <span>Interactive VR Novelty Experience</span>
              </div>

              {/* Main Heading */}
              <h1 className="vrg-display-title mt-5 text-[clamp(2.85rem,6.6vw,5.4rem)] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]">
                VR{" "}
                <span className="vrg-graffiti-gradient pr-2">GRAFFITI</span>{" "}
                <span className="text-[#facc15] drop-shadow-[0_0_24px_rgba(250,204,21,0.35)]">LAB</span>
              </h1>

              {/* Graffiti Accent Bar */}
              <div className="vrg-paint-bar mt-4 w-40 sm:w-56" aria-hidden="true" />

              {/* Marketing Headline */}
              <p className="mt-6 font-display text-[clamp(1.2rem,2.4vw,1.7rem)] font-extrabold uppercase tracking-[0.04em] text-white">
                CREATE IT IN VR.{" "}
                <span className="vrg-cyan-yellow-gradient">TAKE IT HOME FOR REAL.</span>
              </p>

              {/* Hero Description */}
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/80 sm:text-[17.5px]">
                Enter an immersive virtual graffiti studio where creativity has no limits. Grab your
                virtual spray paint, explore vibrant colors and artistic effects, and create a
                one-of-a-kind masterpiece. Then transform your design into a personalized keepsake
                you can take home.
              </p>

              {/* Hero Action Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#experience-intro"
                  onClick={handleScrollToExperience}
                  className="cta-fill group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-full blue-gradient-bg px-8 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_10px_32px_rgba(0,164,243,0.4)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_14px_40px_rgba(0,217,235,0.55)]"
                >
                  <span>Explore The Experience</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <Link
                  to={QUOTE_URL}
                  className="cta-fill cta-fill--blue group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-full border border-white/35 bg-[#081228]/70 px-8 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#00d9eb]"
                >
                  <span>Request A Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. EXPERIENCE INTRODUCTION (SPLIT LAYOUT) ================= */}
        <section
          id="experience-intro"
          className="relative scroll-mt-24 border-t border-white/10 bg-[#070b18] py-20 md:py-28"
        >
          <div className="pointer-events-none absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-[#a855f7]/10 blur-[140px]" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Text Column */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#00d9eb]">
                  <span className="h-0.5 w-7 bg-[#00d9eb]" />
                  <span>01 / THE EXPERIENCE</span>
                </div>

                <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4.1vw,3.35rem)] text-white">
                  YOUR ART. YOUR STYLE.{" "}
                  <span className="vrg-graffiti-gradient">YOUR CREATION.</span>
                </h2>

                <p className="mt-6 text-[16.5px] leading-relaxed text-white/80">
                  VR Graffiti LAB brings street-art creativity into an immersive virtual world.
                  Whether you&apos;re experimenting with your first spray-paint design or creating an
                  elaborate graffiti masterpiece, you&apos;ll have the freedom to express yourself
                  using virtual painting tools, colors, effects, and creative elements.
                </p>

                <p className="mt-4 text-[16.5px] leading-relaxed text-white/75">
                  No previous artistic experience is needed. Just step into the virtual studio,
                  explore your imagination, and create something uniquely yours.
                </p>

                {/* Supporting Marketing Callout */}
                <div className="mt-7 rounded-2xl border border-[#00d9eb]/25 bg-gradient-to-br from-[#0c1b3a]/85 to-[#081024]/90 p-5 sm:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#facc15]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>CREATE IT IN VR. TAKE IT HOME FOR REAL.</span>
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/80">
                    Step into a virtual graffiti world, design your own original artwork, and watch
                    it come to life on a personalized keepsake! From vibrant spray-paint effects to
                    creative lettering and colorful designs, VR Graffiti LAB turns your imagination
                    into something you can actually take home.
                  </p>
                </div>
              </div>

              {/* Right Visual Column (Uploaded VR Graffiti Poster Showcase) */}
              <div className="lg:col-span-6">
                <div className="vrg-poster-frame">
                  <div className="vrg-poster-inner">
                    <img
                      src="/vr-graffiti/vr-graffiti-poster.jpg"
                      alt="VR Graffiti LAB promotional neon graffiti studio artwork featuring a VR headset, spray can, and vibrant cyan, purple, and yellow paint splashes"
                      width="1024"
                      height="640"
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05070f]/90 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00e5ff]/45 bg-[#050a18]/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DDDFF] backdrop-blur-md">
                        <SprayCan className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
                        Virtual Spray Studio
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#facc15]/45 bg-[#050a18]/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fde047] backdrop-blur-md">
                        <ShoppingBag className="h-3.5 w-3.5 text-[#facc15]" aria-hidden="true" />
                        Real-Life Keepsakes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. HOW IT WORKS (5-STEP TIMELINE) ================= */}
        <section
          id="how-it-works"
          className="relative border-t border-white/10 bg-[#05070f] py-20 md:py-28 vrg-grid-bg"
        >
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#e879f9]">
                <span className="h-0.5 w-7 bg-[#e879f9]" />
                <span>02 / HOW IT WORKS</span>
              </div>
              <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4.1vw,3.25rem)] text-white">
                FROM VIRTUAL CANVAS TO{" "}
                <span className="vrg-cyan-yellow-gradient">PHYSICAL SOUVENIR.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">
                Five simple steps turn guest creativity inside the VR studio into a custom keepsake
                they&apos;ll actually keep and show off.
              </p>
            </div>

            {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
            <div className="relative mt-14">
              {/* Desktop Horizontal Connector Rail */}
              <div className="vrg-timeline-rail-desktop hidden lg:block" aria-hidden="true" />

              {/* Mobile Vertical Connector Rail */}
              <div
                className="pointer-events-none absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#00e5ff] via-[#c084fc] to-[#facc15] opacity-45 lg:hidden"
                aria-hidden="true"
              />

              <ol className="grid grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-5">
                {HOW_IT_WORKS_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.number} className="relative pl-14 lg:pl-0">
                      {/* Mobile Left Timeline Node */}
                      <div
                        className="absolute left-2.5 top-6 flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-extrabold lg:hidden"
                        style={{
                          backgroundColor: "#060b19",
                          borderColor: step.badgeBorder,
                          color: step.accent,
                          boxShadow: `0 0 14px ${step.badgeBg}`,
                        }}
                        aria-hidden="true"
                      >
                        {step.number}
                      </div>

                      {/* Desktop Top Timeline Node */}
                      <div className="mb-5 hidden justify-center lg:flex">
                        <div
                          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
                          style={{
                            backgroundColor: "#081228",
                            borderColor: step.badgeBorder,
                            color: step.accent,
                            boxShadow: `0 0 24px ${step.badgeBg}`,
                          }}
                        >
                          <Icon className="h-7 w-7" strokeWidth={1.9} aria-hidden="true" />
                        </div>
                      </div>

                      <div className="vrg-step-card h-full p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display text-[11.5px] font-extrabold uppercase tracking-[0.2em]"
                            style={{ color: step.accent }}
                          >
                            STEP {step.number}
                          </span>
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden"
                            style={{
                              backgroundColor: step.badgeBg,
                              borderColor: step.badgeBorder,
                              color: step.accent,
                            }}
                          >
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-[16.5px] font-extrabold uppercase leading-snug tracking-wide text-white">
                          {step.title}
                        </h3>

                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/70">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* ================= 4. CHOOSE YOUR SOUVENIR ================= */}
        <section
          id="souvenirs"
          className="relative border-t border-white/10 bg-[#070b18] py-20 md:py-28"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#0066fd]/12 blur-[140px]" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#facc15]">
                <span className="h-0.5 w-7 bg-[#facc15]" />
                <span>03 / CHOOSE YOUR SOUVENIR</span>
                <span className="h-0.5 w-7 bg-[#facc15]" />
              </div>

              <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4.3vw,3.4rem)] text-white">
                FROM VIRTUAL CREATION TO{" "}
                <span className="vrg-graffiti-gradient">REAL-LIFE KEEPSAKE.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/75">
                Your artwork deserves to be seen beyond the virtual world. Transform your original
                VR graffiti design into a custom souvenir that lets you bring your creativity home.
              </p>
            </div>

            {/* 3 Large Studio Souvenir Cards */}
            <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
              {SOUVENIR_OPTIONS.map((item) => (
                <article key={item.id} className="vrg-souvenir-card group flex flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040711]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="1152"
                      height="864"
                      loading="lazy"
                      decoding="async"
                      className="vrg-souvenir-img h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent opacity-85" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border bg-[#050814]/80 font-display text-[11px] font-extrabold backdrop-blur-md"
                        style={{ borderColor: `${item.accentColor}80`, color: item.accentColor }}
                      >
                        {item.letter}
                      </span>
                      <span className="rounded-full border border-white/15 bg-[#050814]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-[21px] font-extrabold uppercase tracking-wide text-white transition-colors group-hover:text-[#7DDDFF]">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/70">
                      {item.description}
                    </p>
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <Link
                        to={`${QUOTE_URL}&souvenir=${encodeURIComponent(item.title)}`}
                        className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors"
                        style={{ color: item.accentColor }}
                      >
                        <span>Inquire About This Option</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Availability Disclosure */}
            <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] leading-relaxed text-white/55">
              Souvenir customization options shown above are available customization examples
              subject to event arrangements and confirmation with our events team.
            </p>
          </div>
        </section>

        {/* ================= 5. CREATIVE POSSIBILITIES ================= */}
        <section
          id="creative-possibilities"
          className="relative border-t border-white/10 bg-[#05070f] py-20 md:py-28"
        >
          <div className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#00d9eb]/10 blur-[140px]" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#00d9eb]">
                  <span className="h-0.5 w-7 bg-[#00d9eb]" />
                  <span>04 / CREATIVE POSSIBILITIES</span>
                </div>
                <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4.1vw,3.3rem)] text-white">
                  UNLEASH YOUR INNER{" "}
                  <span className="vrg-cyan-yellow-gradient">STREET ARTIST.</span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-white/70">
                Expressive digital graffiti tools built for bold street-art energy—zero fumes, zero
                mess, all creativity.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CREATIVE_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="vrg-feature-card p-6"
                    style={{
                      "--vrg-accent": `${feature.accent}80`,
                      "--vrg-accent-glow": feature.glow,
                    }}
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: feature.glow,
                        borderColor: `${feature.accent}55`,
                        color: feature.accent,
                      }}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-display text-[17px] font-extrabold uppercase tracking-wide text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/70">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 6. PERFECT FOR EVERY EVENT ================= */}
        <section className="relative border-t border-white/10 bg-[#070b18] py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#e879f9]">
                  <span className="h-0.5 w-7 bg-[#e879f9]" />
                  <span>05 / BUILT FOR EVERY CROWD</span>
                </div>

                <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4vw,3.15rem)] text-white">
                  PERFECT FOR{" "}
                  <span className="vrg-graffiti-gradient">EVERY EVENT.</span>
                </h2>

                <p className="mt-5 text-[16px] leading-relaxed text-white/75">
                  Give your guests something more than an ordinary event activity. VR Graffiti LAB
                  combines immersive technology, artistic expression, and personalized souvenirs into
                  one memorable experience.
                </p>

                <div className="mt-8">
                  <Link
                    to={QUOTE_URL}
                    className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#7DDDFF] transition-colors hover:text-white"
                  >
                    <span>Plan VR Graffiti LAB for your venue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Column: 8 Event Occasion Tiles */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {EVENT_OCCASIONS.map((occasion) => {
                  const Icon = occasion.icon;
                  return (
                    <div
                      key={occasion.label}
                      className="vrg-event-tile flex items-center gap-4 px-5 py-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00d9eb]/35 bg-[#00d9eb]/10 text-[#7DDDFF]">
                        <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span className="font-display text-[14.5px] font-bold tracking-wide text-white/95">
                        {occasion.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 7. FAQ SECTION (ACCESSIBLE ACCORDION) ================= */}
        <section
          id="faq"
          className="relative border-t border-white/10 bg-[#05070f] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[960px] px-5 md:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.22em] text-[#00d9eb]">
                <span className="h-0.5 w-7 bg-[#00d9eb]" />
                <span>06 / FAQ</span>
                <span className="h-0.5 w-7 bg-[#00d9eb]" />
              </div>

              <h2 className="vrg-display-title mt-4 text-[clamp(2rem,4vw,3.1rem)] text-white">
                FREQUENTLY ASKED{" "}
                <span className="vrg-cyan-yellow-gradient">QUESTIONS.</span>
              </h2>
            </div>

            <div className="mt-12 space-y-3.5">
              {VR_GRAFFITI_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const buttonId = `vrg-faq-btn-${idx}`;
                const panelId = `vrg-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className="vrg-faq-item"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e5ff] sm:px-6"
                      >
                        <span className="font-display text-[15.5px] font-bold text-white sm:text-[17px]">
                          {faq.q}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#7DDDFF] transition-transform duration-300 ${
                            isOpen ? "rotate-180 border-[#00d9eb]/50 bg-[#00d9eb]/15" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="vrg-faq-panel"
                    >
                      <div className="vrg-faq-panel-inner">
                        <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-white/75 sm:px-6 sm:pb-6 sm:text-[15px]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 8. FINAL CALL TO ACTION ================= */}
        <section className="relative border-t border-white/10 bg-[#070b18] py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="vrg-closing-card overflow-hidden px-6 py-14 text-center sm:px-12 md:py-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#facc15]/35 bg-[#facc15]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#fde047]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bring VR Graffiti LAB To Your Next Event</span>
              </div>

              <h2 className="vrg-display-title mx-auto mt-6 max-w-4xl text-[clamp(2.1rem,4.6vw,3.75rem)] text-white">
                YOUR CREATIVITY.{" "}
                <span className="vrg-graffiti-gradient">YOUR MASTERPIECE.</span>{" "}
                <span className="text-[#facc15]">YOUR SOUVENIR.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/80 sm:text-[17px]">
                Ready to bring a whole new level of creativity to your next event? Let your guests
                step into the world of VR graffiti and take home something they created themselves.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to={QUOTE_URL}
                  className="cta-fill group inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full blue-gradient-bg px-9 text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_12px_36px_rgba(0,164,243,0.45)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_16px_44px_rgba(0,217,235,0.6)]"
                >
                  <span>Book VR Graffiti</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to={`${QUOTE_URL}&intent=quote`}
                  className="cta-fill cta-fill--blue group inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full border border-white/35 bg-[#081228]/75 px-9 text-[13px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#00d9eb]"
                >
                  <span>Request A Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <div className="mt-8">
                <Link
                  to="/novelties"
                  className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-[#7DDDFF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to All Novelties</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer showQuoteCTA={false} />
    </div>
  );
};

export default VrGraffitiLab;
