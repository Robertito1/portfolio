import { ExternalLink, Github, Layers, Brain, Award, Database } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Text-to-SQL AI Assistant',
      description: 'Natural language to SQL query assistant using RAG architecture with Groq LLM, Cohere embeddings, and conversation memory for follow-up questions.',
      tech: ['React', 'FastAPI', 'LangChain', 'PostgreSQL', 'Tailwind CSS'],
      icon: Database,
      github: 'https://github.com/Robertito1/text-to-sql-AI',
      site: 'https://text-to-sql-ai.netlify.app/',
    },
    {
      title: 'Income-Insight',
      description: 'Responsive finance management web app for entrepreneurs featuring data visualization with React-Chart.',
      tech: ['React.js', 'MySQL', 'Tailwind CSS'],
      icon: Layers,
      github: 'https://github.com/robertito1/income-insight',
      site: 'https://imaginative-fairy-7017f5.netlify.app',
    },
    {
      title: 'Verifiable Credentials System',
      description: 'Decentralized identity verification platform built with Hyperledger Aries and Besu.',
      tech: ['Hyperledger Aries', 'Hyperledger Besu', 'Blockchain'],
      icon: Layers,
    },
    {
      title: 'IAMABLE Health Platform',
      description: 'Mobile app empowering users with chronic conditions through self-guided interventions and accessible therapeutic tools.',
      tech: ['React Native', 'Android Studio', 'REST APIs'],
      icon: Brain,
      featured: true,
    },
    {
      title: 'Spatial Navigation Tool',
      description: 'Clinical research platform supporting memory rehabilitation for TBI and MS patients using Google Maps integration.',
      tech: ['Google Maps API', 'Street View API', 'React'],
      icon: Layers,
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Featured Work</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Projects That <span className="gradient-text">Matter</span>
          </h2>
        </div>

        {/* App Introduction Highlight */}
        <div className="glass-card glow-border p-6 md:p-8 mb-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-secondary">
              <ExternalLink size={40} className="text-primary" />
            </div>
          </div>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <span className="font-medium">RunTrack - Cloud-Synced Running & Fitness Tracker (Android)</span>
          </div>

          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            RunTrack is a modern running tracker mobile app designed to monitor outdoor performance by tracking distance, pace, duration, and route using real-time GPS. All data is synced to Firebase Cloud Firestore, enabling users to view progress and stats across multiple devices.
          </p>

          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            Built for beginner and intermediate runners, RunTrack offers a clean, ad-free interface focused on accuracy and usability — ideal for fitness enthusiasts who want reliable tracking without distractions.
          </p>

          <div className="mt-6 relative z-50">
            <a
              href="https://github.com/Robertito1/RunTrackMobile"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary underline font-medium hover:text-primary/80 transition-colors cursor-pointer relative z-50"
              style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
            >
              <Github size={20} />
              View Project on GitHub
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`glass-card glow-border p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 ${
                project.featured ? 'border-primary/30' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-secondary">
                  <project.icon size={24} className="text-primary" />
                </div>
                <div className="flex gap-2 relative z-10">
                  {project.site && (
                    <a 
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                      style={{ pointerEvents: 'auto' }}
                    >
                      <ExternalLink size={20} className="text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                      style={{ pointerEvents: 'auto' }}
                    >
                      <Github size={20} className="text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="font-heading font-bold text-xl mb-3">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 rounded-full bg-muted/50 text-xs font-medium text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
