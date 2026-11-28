import { Intro } from "@/components/Intro";
import { Hero } from "@/components/home/Hero";
import { Objectifs } from "@/components/home/Objectifs";
import { Coachings } from "@/components/home/Coachings";
import { Coach } from "@/components/home/Coach";
import { Methode } from "@/components/home/Methode";
import { Transformations } from "@/components/home/Transformations";
import { Nutrition } from "@/components/home/Nutrition";
import { FinalCTA } from "@/components/home/FinalCTA";
import { EbookTeaser } from "@/components/home/EbookTeaser";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <Objectifs />
      <Coachings />
      <Coach />
      <Methode />
      <Transformations />
      <Nutrition />
      <EbookTeaser />
      <FinalCTA />
    </>
  );
}
