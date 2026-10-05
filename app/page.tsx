import Hero from "@/components/sections/Hero";
import MetricStrip from "@/components/sections/MetricStrip";
import HowItWorks from "@/components/sections/HowItWorks";
import Surfaces from "@/components/sections/Surfaces";
import Features from "@/components/sections/Features";
import WhoItsFor from "@/components/sections/WhoItsFor";
import AdminConsole from "@/components/sections/AdminConsole";
import Security from "@/components/sections/Security";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import DemoCta from "@/components/sections/DemoCta";

export default function Home() {
  return (
    <>
      <Hero />
      <MetricStrip />
      <HowItWorks />
      <Surfaces />
      <Features />
      <WhoItsFor />
      <AdminConsole />
      <Security />
      <Pricing />
      <Faq />
      <DemoCta />
    </>
  );
}
