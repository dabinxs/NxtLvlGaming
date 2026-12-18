import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedCollaborations from "./components/TrustedCollaborations";
import ChooseExperience from "./components/ChooseExperience";
import LevelUp from "./components/LevelUp";
import Testimonials from "./components/Testimonials";
import WhoWeAre from "./components/WhoWeAre";
import ReadyCTA from "./components/ReadyCTA";
import Footer from "./components/Footer";
import BackToHomeCTA from "./components/BackToHomeCTA";
import SeoManager from "./components/SeoManager";
import { ROUTE_SEO } from "./lib/routeSeoData";
import { CmsContentProvider, useCmsHomeMedia } from "./lib/cmsContent";
import { Settings2 } from "lucide-react";
import { experiences } from "./mock";

const LocalLandingPage = lazy(() => import("./components/LocalLandingPage"));
const GamingEvents = lazy(() => import("./components/GamingEvents"));
const MovieNights = lazy(() => import("./components/MovieNights"));
const TriviaNights = lazy(() => import("./components/TriviaNights"));
const VideoBooth360 = lazy(() => import("./components/VideoBooth360"));
const JustDance = lazy(() => import("./components/JustDance"));
const SilentDisco = lazy(() => import("./components/SilentDisco"));
const SimRacing = lazy(() => import("./components/SimRacing"));
const GlowPark = lazy(() => import("./components/GlowPark"));
const ExploreExperiences = lazy(() => import("./components/ExploreExperiences"));
const QuotePage = lazy(() => import("./components/QuotePage"));
const AdminPage = lazy(() => import("./components/AdminPage"));
const BuildNovelty = lazy(() => import("./components/BuildNovelty"));
const NoveltyAccess = lazy(() => import("./components/NoveltyAccess"));
const NoveltyOrder = lazy(() => import("./components/NoveltyOrder"));
const Novelties = lazy(() => import("./components/Novelties"));
const VrGraffitiLab = lazy(() => import("./components/VrGraffitiLab"));
const AboutPage = lazy(() => import("./components/AboutPage"));
const ContactPage = lazy(() => import("./components/ContactPage"));

const PageLoader = () => (
  <div className="min-h-screen bg-[#05070f] text-white flex items-center justify-center">
    <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#0066FD]/30 border-t-[#7DDDFF]" aria-label="Loading page" />
  </div>
);

const EXPERIENCE_SLUGS = ["gaming-events", "movie-nights", "trivia-nights", "just-dance", "silent-disco", "sim-racing", "photo-booth", "glow-park"];

const LandingContent = () => {
  const { pathname } = useLocation();
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const routeSeo = ROUTE_SEO[normalizedPath] || ROUTE_SEO["/"];
  const homeMedia = useCmsHomeMedia();
  const homeExperiences = experiences.map((experience, index) => ({
    ...experience,
    image: homeMedia[EXPERIENCE_SLUGS[index]] || experience.image,
  }));
  return (
  <div className="App text-foreground">
    <Navbar />
    <main>
      <Hero seo={routeSeo} homepage />
      <TrustedCollaborations />
      <ChooseExperience experiences={homeExperiences} />
      <LevelUp />
      <Testimonials />
      <WhoWeAre />
      <ReadyCTA productsFirst />
    </main>
    <Footer showQuoteCTA={false} />
  </div>
  );
};

const Landing = () => <LandingContent />;

const LANDING_ALIASES = new Set([
  "/north-carolina-event-rentals",
  "/raleigh-durham-nc-event-rentals",
  "/charlotte-nc-event-rentals",
  "/connecticut-event-rentals",
  "/boston-ma-event-rentals",
  "/lowell-worcester-ma-event-rentals",
  "/rhode-island-event-rentals",
  "/portland-southern-maine-event-rentals",
  "/greensboro-triad-nc-event-rentals",
  "/orlando-fl-event-rentals",
  "/orlando-photo-booth-rental",
  "/kissimmee-winter-park-event-rentals",
  "/tampa-central-florida-event-rentals",
  "/new-hampshire-massachusetts-event-rentals",
  "/college-school-corporate-events",
  "/hudson-nh-party-rentals",
  "/manchester-nh-event-rentals",
  "/nashua-nh-event-rentals",
  "/portsmouth-nh-photo-booth-party-rentals",
  "/concord-salem-derry-nh-party-rentals",
]);

const PublicBackToHomeCTA = () => {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname === "/quote" || pathname === "/cms" || pathname.startsWith("/admin") || LANDING_ALIASES.has(pathname)) {
    return null;
  }
  return <BackToHomeCTA />;
};

function App() {
  return (
    <BrowserRouter>
      <SeoManager />
      <CmsContentProvider>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/novelty-order" element={<NoveltyOrder />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/explore-experiences" element={<ExploreExperiences />} />
        <Route path="/explore" element={<ExploreExperiences />} />
        <Route path="/experiences" element={<ExploreExperiences />} />
        <Route path="/gaming-events" element={<GamingEvents />} />
        <Route path="/movie-nights" element={<MovieNights />} />
        <Route path="/led-video-wall-rental" element={<MovieNights />} />
        <Route path="/inflatable-movie-screen-rental" element={<MovieNights />} />
        <Route path="/trivia-nights" element={<TriviaNights />} />
        <Route path="/virtual-reality" element={<Navigate to="/novelties/vr-graffiti" replace />} />
        <Route path="/vr-escape-room-rental" element={<Navigate to="/novelties/vr-graffiti" replace />} />
        <Route path="/photo-booth" element={<VideoBooth360 />} />
        <Route path="/360-video-booth" element={<VideoBooth360 />} />
        <Route path="/360-booth" element={<Navigate to="/360-video-booth" replace />} />
        <Route path="/mirror-photo-booth-rental" element={<VideoBooth360 />} />
        <Route path="/just-dance" element={<JustDance />} />
        <Route path="/silent-disco" element={<SilentDisco />} />
        <Route path="/sim-racing" element={<SimRacing />} />
        <Route path="/glow-park" element={<GlowPark />} />
        <Route path="/led-glow-swings-rental" element={<GlowPark />} />
        <Route path="/novelties" element={<Novelties />} />
        <Route path="/novelties/vr-graffiti" element={<VrGraffitiLab />} />
        <Route path="/custom-trucker-hat-bar-rental" element={<Novelties />} />
        <Route path="/custom-pillow-dolls-rental" element={<Novelties />} />
        <Route path="/custom-keychains-rings-novelty" element={<Novelties />} />
        <Route path="/custom-event-socks-bracelets" element={<Novelties />} />
        <Route path="/north-carolina-event-rentals" element={<LocalLandingPage />} />
        <Route path="/raleigh-durham-nc-event-rentals" element={<LocalLandingPage />} />
        <Route path="/charlotte-nc-event-rentals" element={<LocalLandingPage />} />
        <Route path="/connecticut-event-rentals" element={<LocalLandingPage />} />
        <Route path="/boston-ma-event-rentals" element={<LocalLandingPage />} />
        <Route path="/lowell-worcester-ma-event-rentals" element={<LocalLandingPage />} />
        <Route path="/rhode-island-event-rentals" element={<LocalLandingPage />} />
        <Route path="/portland-southern-maine-event-rentals" element={<LocalLandingPage />} />
        <Route path="/greensboro-triad-nc-event-rentals" element={<LocalLandingPage />} />
        <Route path="/orlando-fl-event-rentals" element={<LocalLandingPage />} />
        <Route path="/orlando-photo-booth-rental" element={<LocalLandingPage />} />
        <Route path="/kissimmee-winter-park-event-rentals" element={<LocalLandingPage />} />
        <Route path="/tampa-central-florida-event-rentals" element={<LocalLandingPage />} />
        <Route path="/new-hampshire-massachusetts-event-rentals" element={<LocalLandingPage />} />
        <Route path="/college-school-corporate-events" element={<LocalLandingPage />} />
        <Route path="/hudson-nh-party-rentals" element={<LocalLandingPage />} />
        <Route path="/manchester-nh-event-rentals" element={<LocalLandingPage />} />
        <Route path="/nashua-nh-event-rentals" element={<LocalLandingPage />} />
        <Route path="/portsmouth-nh-photo-booth-party-rentals" element={<LocalLandingPage />} />
        <Route path="/concord-salem-derry-nh-party-rentals" element={<LocalLandingPage />} />
        <Route path="/build-novelty" element={<NoveltyAccess />} />
        <Route path="/build" element={<NoveltyAccess />} />
        <Route path="/cms" element={<AdminPage />} />
        <Route path="/admin/build-novelty" element={<BuildNovelty />} />
        {/* Legacy Wix URL redirects */}
        <Route path="/gaming-event-party" element={<Navigate to="/gaming-events" replace />} />
        <Route path="/product-page/*" element={<Navigate to="/movie-nights" replace />} />
        <Route path="/video-gaming-events" element={<Navigate to="/gaming-events" replace />} />
        <Route path="/art" element={<Navigate to="/novelties" replace />} />
        <Route path="/360videobooth" element={<Navigate to="/360-video-booth" replace />} />
        <Route path="/just-dance-party" element={<Navigate to="/just-dance" replace />} />
        <Route path="/copy-of-glow-park" element={<Navigate to="/glow-park" replace />} />
        <Route path="/copy-of-exiciting-new-offer" element={<Navigate to="/glow-park" replace />} />
        <Route path="/sim-racing-experience" element={<Navigate to="/sim-racing" replace />} />
        <Route path="/trivia-night" element={<Navigate to="/trivia-nights" replace />} />
        <Route path="/movie-night" element={<Navigate to="/movie-nights" replace />} />
        <Route path="/covid-19-information" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
      <PublicBackToHomeCTA />
      <Link to="/cms" rel="nofollow" aria-label="Open website CMS" title="Website admin dashboard" className="cms-access-button">
        <Settings2 size={19} />
        <span>Admin</span>
      </Link>
      </CmsContentProvider>
    </BrowserRouter>
  );
}


export default App;
