const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large gradient orb */}
      <div 
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[100px] animate-pulse-glow"
      />
      
      {/* Accent orb */}
      <div 
        className="absolute top-1/2 -left-20 w-[300px] h-[300px] rounded-full bg-accent/15 blur-[80px] animate-pulse-glow"
        style={{ animationDelay: '1.5s' }}
      />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-[20%] right-[15%] w-16 h-16 border-2 border-primary/30 rounded-lg rotate-12 animate-float" />
      <div className="absolute top-[60%] right-[25%] w-8 h-8 bg-accent/20 rounded-full animate-float-delayed" />
      <div className="absolute top-[35%] left-[10%] w-12 h-12 border-2 border-accent/25 rounded-full animate-float-slow" />
      <div className="absolute bottom-[20%] left-[20%] w-20 h-20 border border-primary/20 rotate-45 animate-float" />
      <div className="absolute top-[75%] right-[10%] w-6 h-6 bg-primary/30 rounded-sm rotate-12 animate-float-delayed" />
      <div className="absolute top-[10%] left-[25%] w-4 h-4 bg-accent/40 rounded-full animate-float-slow" />
    </div>
  );
};

export default FloatingShapes;
