import { Github, Linkedin, ExternalLink, Heart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-card border-t border-border/20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-20 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 right-20 w-60 h-60 bg-accent/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6 animate-slide-in-left">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center animate-glow">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-space text-foreground">Krishna Koushik</h3>
                <p className="text-sm text-primary">Software Developer</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Passionate about creating innovative solutions with modern web technologies. 
              Always eager to learn and contribute to meaningful projects.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="grid grid-cols-2 gap-3">
              {["Home", "Education", "Experience", "Projects", "Skills", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.getElementById(link.toLowerCase());
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
            <h4 className="text-lg font-semibold text-foreground">Get In Touch</h4>
            <div className="space-y-3">
              <a 
                href="mailto:koushikmadhro69@gmail.com"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
              >
                koushikmadhro69@gmail.com
              </a>
              <a 
                href="tel:+919553550242"
                className="block text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
              >
                +91 9553550242
              </a>
              <p className="text-muted-foreground text-sm">
                Hyderabad, Telangana, India
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/40 border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
              >
                <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/40 border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://leetcode.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/40 border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
              >
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-border mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2 text-muted-foreground text-sm animate-slide-in-left">
            <span>© 2024 Krishna Koushik. Made with</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Back to Top Button */}
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 hover-lift animate-slide-in-right"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;