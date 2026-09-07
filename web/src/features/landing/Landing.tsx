// Drishti v0.1 — public landing page | 02-Sep-2026
import { LandingHero } from "./landing-hero";
import { ScrollRevealSection } from "./ScrollRevealSection";
import "./landing.css";
import "./landing-premium.css";
import "./landing-hero.css";
import "./scroll-animations.css";
import "./landing-cinema.css";

export default function Landing() {
 return (
 <div className="hml">
 <LandingHero />
 <ScrollRevealSection />
 </div>
 );
}
