const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Robert Orazu. Built with passion and React.
        </p>
        <p className="text-muted-foreground text-sm">
          Let's create something amazing together.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
