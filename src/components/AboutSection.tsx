import { Code, Palette, Globe, Rocket } from "phosphor-react";

const AboutSection = () => {
  const skills = [
    { name: "HTML5", icon: Code, level: 95 },
    { name: "CSS3", icon: Palette, level: 92 },
    { name: "JavaScript", icon: Code, level: 88 },
    { name: "React", icon: Globe, level: 90 },
    { name: "Flutter", icon: Rocket, level: 85 },
    { name: "Node.js", icon: Code, level: 82 },
  ];

  return (
    <section id="about" className="pt-44 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Saya adalah seorang pelajar SMK Madinatul Qur’an yang
            bersemangat dalam mengembangkan keterampilan di bidang teknologi
            informasi, khususnya dalam pengembangan perangkat lunak dan
            digitalisasi sistem pendidikan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block">
              <div className="w-56 h-56 rounded-full overflow-hidden glass-card p-2 mx-auto lg:mx-0">
                <img
                  src="/lovable-uploads/ca92a246-65ca-4241-a798-328f320b61b3.png"
                  alt="Azka - Web Developer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-1">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-glow">
                Detail Of Me
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Saya adalah pelajar SMK Madinatul Qur’an jurusan Rekayasa
                Perangkat Lunak (RPL) angkatan 2023–2026. Saya memiliki
                ketertarikan pada dunia backend development, entrepreneurship,
                dan edukasi digital. Selain aktif di OSIS sebagai Ketua Divisi
                Keamanan, saya juga membangun beberapa proyek seperti sistem
                PPDB dan laporan keuangan digital. Saya terus mengasah skill
                melalui bootcamp dan sertifikasi dari Dicoding dan Skillvul,
                serta mengikuti seminar digital nasional.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="skill-item glass-card p-4 text-center group"
                  >
                    <IconComponent
                      size={28}
                      className="mx-auto mb-2 text-primary"
                    />
                    <h4 className="font-semibold mb-2">{skill.name}</h4>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground mt-1 block">
                      {skill.level}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
