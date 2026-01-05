import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Let's Build Something <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            I'm always excited to connect with fellow developers, potential collaborators, and anyone interested 
            in creating impactful technology.
          </p>
        </div>

        <div className="glass-card glow-border p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-2xl mb-6">Contact Info</h3>
              
              <a 
                href="mailto:orazurobert@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
                  <Mail size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium group-hover:text-primary transition-colors">orazur@sheridancollege.ca</p>
                </div>
              </a>

              <a 
                href="tel:647-675-7592"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
                  <Send size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium group-hover:text-primary transition-colors">647-675-7592</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
                  <MapPin size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">Oakville, Ontario</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-heading font-bold text-2xl mb-6">Connect</h3>
              
              <div className="space-y-4">
                <a 
                  href="https://linkedin.com/in/orazurobert"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all group"
                >
                  <Linkedin size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <p className="font-medium group-hover:text-primary transition-colors">LinkedIn</p>
                    <p className="text-sm text-muted-foreground">linkedin.com/in/orazurobert</p>
                  </div>
                </a>

                <a 
                  href="https://github.com/robertito1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all group"
                >
                  <Github size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <p className="font-medium group-hover:text-primary transition-colors">GitHub</p>
                    <p className="text-sm text-muted-foreground">github.com/robertito1</p>
                  </div>
                </a>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Currently:</span> Open to Software Engineering opportunities 
                  where I can contribute to meaningful projects and grow alongside talented teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
