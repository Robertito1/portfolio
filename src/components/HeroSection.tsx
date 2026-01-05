import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm text-muted-foreground">Building</span>
        </div>

        {/* Main heading */}
        <h1 
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up"
          style={{ animationDelay: '0.1s' }}
        >
          Hi, I'm{' '}
          <span className="gradient-text">Robert Orazu</span>
        </h1>

        {/* Subtitle */}
        <p 
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          Software Engineer crafting <span className="text-foreground">impactful solutions</span> with 
          clean code and vibrant energy. I turn complex problems into elegant experiences.
        </p>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-full font-semibold text-primary-foreground transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--gradient-hero)' }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full border border-border font-semibold hover:bg-secondary transition-colors"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div 
          className="flex items-center justify-center gap-6 animate-slide-up"
          style={{ animationDelay: '0.4s' }}
        >
          <a 
            href="https://github.com/robertito1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
          >
            <Github size={22} className="text-muted-foreground group-hover:text-foreground transition-colors" />
          </a>
          <a 
            href="https://linkedin.com/in/orazurobert" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
          >
            <Linkedin size={22} className="text-muted-foreground group-hover:text-foreground transition-colors" />
          </a>
          <a 
            href="mailto:orazur@sheridancollege.ca"
            className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
          >
            <Mail size={22} className="text-muted-foreground group-hover:text-foreground transition-colors" />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown size={24} className="text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
