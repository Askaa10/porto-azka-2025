import { Download } from "phosphor-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/10 to-secondary/10"
    >
      {/* Floating Glow Orbs */}
      <div className="absolute w-56 h-56 bg-primary/20 rounded-full blur-3xl top-10 left-10 pointer-events-none" />
      <div className="absolute w-40 h-40 bg-secondary/20 rounded-full blur-2xl bottom-20 right-20 pointer-events-none" />
      <div className="absolute w-24 h-24 bg-primary/30 rounded-full blur-2xl bottom-32 left-1/4 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 text-glow leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Azka
          </span>
          <br />
          Web Developer
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Siswa SMK Madinatul Qur’an yang antusias di bidang teknologi dan
          kewirausahaan. Aktif membangun berbagai proyek backend dan membina
          siswa lain melalui pelatihan dan pengalaman organisasi.
        </p>

        <a
          href="/cv azka.pdf"
          download
          className="glow-button inline-flex items-center space-x-3 text-lg font-semibold"
        >
          <Download size={24} />
          <span>Download CV</span>
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
