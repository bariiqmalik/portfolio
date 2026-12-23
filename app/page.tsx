import Navbar from '@/components/Navbar';
import HeroChapter from '@/components/HeroChapter';
import BeginningChapter from '@/components/BeginningChapter';
import ProjectsChapter from '@/components/ProjectsChapter';
import GitHubReposFeed from '@/components/GitHubReposFeed';
import BehindCodeChapter from '@/components/BehindCodeChapter';
import CuriosityChapter from '@/components/CuriosityChapter';
import InstagramGallery from '@/components/InstagramGallery';
import WhatsNextChapter from '@/components/WhatsNextChapter';

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroChapter />
        <BeginningChapter />
        <ProjectsChapter />
        <GitHubReposFeed />
        <BehindCodeChapter />
        <CuriosityChapter />
        <InstagramGallery />
        <WhatsNextChapter />
      </main>
    </>
  );
}
