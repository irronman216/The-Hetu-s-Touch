export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-12 border-t border-border bg-card">
      <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-xl font-bold tracking-tighter font-serif">The Hetu&apos;s Touch</span>
          <p className="text-sm text-muted-foreground font-medium">
            © {currentYear} The Hetu&apos;s Touch. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Services
          </a>
          <a href="#gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Gallery
          </a>
          <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            FAQ
          </a>
          <a
            href="https://wa.me/918849300600"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:underline transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
