import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import WhyChooseWonre from '@/components/about/WhyChooseWonre';
import OurValues from '@/components/about/OurValues';
import LeadershipTeam from '@/components/about/LeadershipTeam';
// import GlobalPresence from '@/components/about/GlobalPresence';
// import FinalCTA from '@/components/about/FinalCTA';



export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <OurStory />
      <WhyChooseWonre />
      <OurValues />
      <LeadershipTeam />
      {/* <GlobalPresence />
      <FinalCTA /> */}
    </main>
  );
}