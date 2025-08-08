import { Envelope, GithubLogo, InstagramLogo } from 'phosphor-react';

const ContactSection = () => {
  return (
    <section id="contact" className="pt-96 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-glow">
          Kontak Saya
        </h2>
        <p className="text-lg text-muted-foreground mb-10">
          Silakan hubungi atau kunjungi akun berikut:
        </p>
        <div className="flex flex-col items-center gap-6">
          <a
            href="mailto:hello@azka.dev"
            className="inline-flex items-center gap-3 text-lg font-semibold text-primary hover:underline"
          >
            <Envelope size={28} />
            azkabudiman63@gmail.com
          </a>
          <div className="flex gap-8 justify-center">
            <a
              href="https://github.com/Askaa10"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary group"
              title="GitHub"
            >
              <GithubLogo size={32} className="text-primary group-hover:text-background" />
            </a>
            <a
              href="https://www.instagram.com/askabudimann/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary group"
              title="Instagram"
            >
              <InstagramLogo size={32} className="text-primary group-hover:text-background" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;