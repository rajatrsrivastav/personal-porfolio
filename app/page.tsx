import AboutMe from '../src/components/AboutMe';
import BlogSection from '../src/components/BlogSection';
import CareerSection from '../src/components/CareerSection';
import CuratedWork from '../src/components/CuratedWork';
import FinalCta from '../src/components/FinalCta';
import HomeHero from '../src/components/HomeHero';
import OpenSource from '../src/components/OpenSource';
import Skills from '../src/components/Skills';
import { getWriting } from '../lib/writing';

export const revalidate = 300;

export default async function HomePage() {
  const posts = await getWriting();

  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <AboutMe />
        <CareerSection />
        <CuratedWork />
        <OpenSource />
        <BlogSection posts={posts} />
        <Skills />
      </main>
      <FinalCta />
    </>
  );
}
