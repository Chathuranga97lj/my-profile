import Hero from '@/components/Hero';
import HomeGuide from '@/components/HomeGuide';
import ToolSpotlight from '@/components/ToolSpotlight';

/** Home: who I am, a guide to the other pages, and the newest free tool. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeGuide />
      <ToolSpotlight />
    </>
  );
}
