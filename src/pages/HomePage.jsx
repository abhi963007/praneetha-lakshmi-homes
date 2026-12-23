import { SmoothScroll } from "../components/kit/SmoothScroll";
import Navbar from "../components/layout/Navbar";
import SiteFooter from "../components/layout/SiteFooter";
import HeroLakshmi from "../components/sections/HeroLakshmi";
import AboutArchCurve from "../components/sections/AboutArchCurve";
import MissionVisionFlip from "../components/sections/MissionVisionFlip";
import ServicesShowcase from "../components/sections/ServicesShowcase";
import LocationCompact from "../components/sections/LocationCompact";
import ClubhouseCards from "../components/sections/ClubhouseCards";
import GalleryWindowMerge from "../components/sections/GalleryWindowMerge";
import DeveloperSection from "../components/sections/DeveloperSection";
import FaqSection from "../components/sections/FaqSection";
import ContactSection from "../components/sections/ContactSection";
import CtaPosterPhoto from "../components/sections/CtaPosterPhoto";
import { ENQUIRE_CTA, NAV_ITEMS, SITE_NAME } from "../data/site";
import {
  HERO,
  ABOUT,
  WHY,
  VILLAS,
  LOCATION,
  AMENITIES,
  GALLERY,
  CTA,
  DEVELOPER_INFO,
  FAQS,
} from "../data/home";

export default function HomePage() {
  return (
    <main
      data-button="outline"
      data-card="frame"
      data-pattern="none"
      className="relative isolate overflow-clip bg-background text-foreground"
    >
      <SmoothScroll />
      <div className="kit-pattern" aria-hidden="true" />
      <Navbar brand={SITE_NAME} navItems={NAV_ITEMS} cta={ENQUIRE_CTA} pillNav={false} />
      <div id="hero" data-section="hero" data-scene className="contents">
        <HeroLakshmi {...HERO} />
      </div>
      
      <div id="about" data-section="about">
        <AboutArchCurve {...ABOUT} />
      </div>
      <div id="why" data-section="testimonial">
        <MissionVisionFlip {...WHY} />
      </div>
      <div id="villas" data-section="statement">
        <ServicesShowcase {...VILLAS} />
      </div>
      <div id="location" data-section="process">
        <LocationCompact {...LOCATION} />
      </div>
      <div id="amenities" data-section="pricing">
        <ClubhouseCards {...AMENITIES} />
      </div>
      <div id="gallery" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge {...GALLERY} />
      </div>
      <div id="developer">
        <DeveloperSection {...DEVELOPER_INFO} />
      </div>
      <div id="faqs">
        <FaqSection items={FAQS} />
      </div>
      <div id="cta" data-section="cta" data-scene>
        <CtaPosterPhoto {...CTA} />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <div id="footer" data-section="footer">
        <SiteFooter />
      </div>
    </main>
  );
}
