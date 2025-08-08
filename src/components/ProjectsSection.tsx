import { GithubLogo } from 'phosphor-react';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "PPDB SMK Madinatul Quran",
      description: "Backend untuk sistem penerimaan siswa baru. Dibangun menggunakan NestJS & PostgreSQL.",
      image: "/ppdb.png",
      tags: ["Backend", "NestJS", "PostgreSQL", "TypeScript", "Design System"],
      github: "https://github.com/Askaa10",
    },
    {
      id: 2,
      title: "Laporan Keuangan SMK madinatul Quran",
      description: "Backend sistem keuangan siswa dan kelas, proyek akhir kelas 12.",
      image: "/lapuan.png",
      tags: ["Backend", "NestJS", "PostgreSQL"],
      github: "https://github.com/Askaa10",
    },
    {
      id: 3,
      title: "My Canteen",
      description: "UI design aplikasi pemesanan makanan dengan kategori menu, daftar populer, keranjang real-time, metode pembayaran, dan promo harian.",
      image: "/mycanteen.png",
      tags: ["Backend", "NestJS", "PostgreSQL", "TypeScript", "Design System"],
      github: "https://github.com/Askaa10",
    }
  ];

  return (
    <section id="projects" className="pt-44 md:pt-80 px-6">
  <div className="max-w-7xl mx-auto">
    {/* Section Header */}
    <div className="text-center mb-10">
      <h2 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
        Proyek{" "}
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Unggulan
        </span>
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Showcase pengalaman web inovatif & pengembangan mutakhir.
      </p>
    </div>

    {/* Projects Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
      {projects.map((project) => (
        <div
          key={project.id}
          className="project-card glass-card overflow-hidden group border"
        >
          {/* Project Image */}
          <div className="relative">
            <div className="w-full h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-primary hover:text-background transition-colors duration-200"
              title="Lihat di GitHub"
            >
              <GithubLogo size={20} />
            </a>
          </div>

          {/* Project Content */}
          <div className="p-5 space-y-2">
            <h3 className="text-lg font-bold text-glow">{project.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full border border-primary/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default ProjectsSection;