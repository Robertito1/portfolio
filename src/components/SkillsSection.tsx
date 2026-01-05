const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C#', 'SQL'],
    },
    {
      title: 'Frameworks',
      skills: ['React', 'React Native', 'Node.js', 'Next.js', 'Spring Boot', 'Flask', 'ASP.NET'],
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS Lambda', 'S3', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins'],
    },
    {
      title: 'Testing',
      skills: ['Jest', 'Cypress', 'JUnit', 'Component Testing', 'E2E Testing'],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Tech Stack</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Tools of the <span className="gradient-text">Trade</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.title}
              className="glass-card p-6 md:p-8"
            >
              <h3 className="font-heading font-bold text-xl mb-6 flex items-center gap-3">
                <span className="w-8 h-1 rounded-full" style={{ background: 'var(--gradient-hero)' }} />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-muted text-foreground text-sm font-medium 
                      hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    style={{ 
                      animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s` 
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional tools */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Git', 'Jira', 'Agile/Scrum', 'REST APIs', 'Claude AI', 'GitHub Copilot', 'IntelliJ'].map((tool) => (
              <span 
                key={tool}
                className="px-3 py-1.5 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
