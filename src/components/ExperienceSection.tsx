import { Building2, Calendar, ExternalLink } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      role: 'Software Engineer (Co-op)',
      company: 'Sheridan College - CAAI',
      location: 'Oakville, ON',
      period: 'May 2025 – September 2025',
      highlights: [
        'Led team building spatial navigation tool for TBI and MS rehabilitation using Google Maps APIs',
        'Independently completed IAMABLE mobile app with React Native empowering users with chronic conditions',
        'Developed RESTful APIs with comprehensive test suites in Agile environment',
      ],
      color: 'from-primary to-accent',
    },
    {
      role: 'Software Engineer (Co-op)',
      company: 'Skill Squirrel',
      location: 'Mississauga, ON',
      period: 'September 2024 - December 2024',
      highlights: [
        'Built verifiable credentials system using Hyperledger Aries and Besu for decentralized identity',
        'Developed crypto rewards platform increasing user engagement by 30%',
        'Collaborated on scalable, secure architecture using best DevOps practices',
      ],
      color: 'from-accent to-primary',
    },
    {
      role: 'Full Stack Developer',
      company: 'Stealth Startup',
      link: 'https://nkowaokwu.com/about',
      location: 'New York, NY',
      period: 'March 2021 - July 2023',
      highlights: [
        'Led implementation of spaced repetition learning system - became the second most used feature',
        'Engineered CI/CD pipelines using GitHub Actions and Azure DevOps',
        'Deployed serverless functions with AWS Lambda and S3',
      ],
      color: 'from-primary to-accent',
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Career Journey</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Where I've <span className="gradient-text">Made Impact</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={exp.company}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-accent md:-translate-x-1/2 hidden md:block" />

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <div className={`glass-card glow-border p-6 md:p-8 ${index % 2 === 0 ? 'md:ml-auto' : ''} max-w-xl`}>
                    <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl mb-1">{exp.role}</h3>
                    
                    <div className={`flex items-center gap-2 text-primary mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <Building2 size={16} />
                      {exp.link ? (
                        <a 
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium hover:underline inline-flex items-center gap-1 cursor-pointer relative z-50"
                          style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
                        >
                          {exp.company}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className="font-medium">{exp.company}</span>
                      )}
                      <span className="text-muted-foreground">• {exp.location}</span>
                    </div>

                    <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex gap-2">
                          <span className="text-accent shrink-0">→</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
