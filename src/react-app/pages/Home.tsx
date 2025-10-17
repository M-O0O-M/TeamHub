import Header from '@/react-app/components/Header';
import HeroSection from '@/react-app/components/HeroSection';
import TeamSection from '@/react-app/components/TeamSection';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
