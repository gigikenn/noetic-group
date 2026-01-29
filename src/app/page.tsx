import { PlusMenu } from "@/components/PlusMenu";
import { CityLineSketch } from "@/components/CityLineSketch";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { LogoMark } from "@/components/LogoMark";

export default function Home() {
  return (
    <main className="home">
      <header className="homeHeader">
        <div className="homeHeader__brand" aria-label="Noetic Group">
          <LogoMark />
        </div>
        <PlusMenu />
      </header>

      <section className="hero">
        <div className="hero__sketch" aria-hidden="true">
          <CityLineSketch />
        </div>
        <HeroTypewriter
          title="noetic"
          subtitle="global infrastructure. permanent by design."
        />
      </section>

      <footer className="homeFooter">
        <span className="homeFooter__hint" />
      </footer>
    </main>
  );
}
