import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesList from "@/components/sections/services/ServicesList";
import WhyChooseUs from "@/components/sections/services/WhyChooseUs";
import ServiceProcess from "@/components/sections/services/ServiceProcess";
import GemstoneCollection from "@/components/sections/services/GemstoneCollection";
import LabGrownDiamonds from "@/components/sections/services/LabGrownDiamonds";
import { ogMeta } from "@/lib/seo";

export const metadata = {
  title: "Custom & Bespoke Jewellery Services | GR Jewellers Anand",
  description:
    "Explore bespoke jewellery, custom rings and wedding jewellery at GR Jewellers in Anand. Discover personalised gold, diamond and gemstone designs.",
  alternates: {
    canonical: "/services",
  },
  ...ogMeta({
    title: "Custom & Bespoke Jewellery Services | GR Jewellers Anand",
    description:
      "Bespoke jewellery, custom rings and wedding jewellery in Anand. Personalised gold, diamond and gemstone designs.",
    path: "/services",
  }),
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FBF8F3] text-[#1D1D1D] font-sans selection:bg-[#1B4341] selection:text-white">
      <ServicesHero />
      <ServicesList />
      <GemstoneCollection />
      <LabGrownDiamonds />
      <WhyChooseUs />
      <ServiceProcess />
    </div>
  );
}
