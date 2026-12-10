import { useEffect } from "react";
import { LandingHeader } from "../components/landing/LandingHeader";
import NewHero  from "../components/landing/newHero";
import { TechnicalSection } from "../components/landing/TechnicalSection";
import { LandingFooter } from "../components/landing/LandingFooter";
import { LandingHeader2 } from "../components/landing/LandingHeader2";
import { Bento } from "../components/landing/Section2";
import LandingFooter2 from "../components/landing/LandingFooter2";

export function LandingPage() {
  useEffect(() => {
    document.title = "Bagpack Exchange — Perpetual Futures Exchange";
  }, []);

  return (
    <div className="bg-grain min-h-screen bg-bg text-text">
      <LandingHeader2 />
      <NewHero />
      <Bento/>
      {/* <TechnicalSection /> */}
      <LandingFooter2 />
    </div>
  );
}
