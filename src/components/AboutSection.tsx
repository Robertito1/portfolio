import { Sparkles, Users, Target, Zap } from 'lucide-react';

const AboutSection = () => {
  const traits = [
    {
      icon: Users,
      title: 'Collaborative Spirit',
      description: 'I thrive in team environments, bringing positive energy to every project.',
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Focused on delivering tangible outcomes that make a real difference.',
    },
    {
      icon: Zap,
      title: 'Fast Learner',
      description: 'Comfortable with ambiguity and quick to master new technologies.',
    },
    {
      icon: Sparkles,
      title: 'Creative Problem-Solver',
      description: 'Finding elegant solutions to complex technical challenges.',
    },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">About Me</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            More Than Just <span className="gradient-text">Code</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a Software Engineer with a passion for building technology 
              that helps people. From developing rehabilitation tools for individuals with
              traumatic brain injuries and multiple sclerosis to creating platforms that 
              support those living with chronic conditions, I strive to build solutions that make a real difference.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a high-performing, impact-driven individual who thrives in fast-paced, 
              collaborative environments. Whether I'm coding, participating in hackathons, 
              or exploring new technologies, I bring energy, curiosity, and a commitment to 
              solving meaningful problems through software.
            </p>
          </div>

          {/* Traits grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {traits.map((trait, index) => (
              <div 
                key={trait.title}
                className="glass-card glow-border p-6 hover:-translate-y-1 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'var(--gradient-hero)' }}>
                  <trait.icon size={24} className="text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{trait.title}</h3>
                <p className="text-muted-foreground text-sm">{trait.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
