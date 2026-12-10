import { notFound } from "next/navigation";

import { About } from "@/components/sections/About";
import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Works } from "@/components/sections/Works";
import { getSite, isLocale } from "@/content/site";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: LocalePageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const content = getSite(localeParam);

  return (
    <>
      <main id="main" className="flex-1">
        <Hero content={content} />
        <About content={content} />
        <Services content={content} />
        <Process content={content} />
        <Works content={content} />
        <Audience content={content} />
        <WhyUs content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
