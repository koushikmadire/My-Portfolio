import { Github, Linkedin, Mail, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-hero">
      {/* Background Elements - Subtle */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-60 h-60 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-70 h-70 bg-secondary/6 rounded-full blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col justify-center min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <div className="animate-slide-up">
            <p className="text-primary text-lg font-medium mb-4 tracking-wide">
              Hello, I'm
            </p>
          </div>

          {/* Name */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-6xl md:text-8xl font-bold font-space mb-6 bg-gradient-to-r from-white via-primary-glow to-accent bg-clip-text text-transparent">
              Krishna Koushik
            </h1>
          </div>

          {/* Title */}
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-8">
              Aspiring <span className="text-primary">Software Developer</span>
            </h2>
          </div>

          {/* Description */}
          <div className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Passionate about creating innovative solutions with modern web technologies. 
              Experienced in designing real-world websites and building scalable applications 
              with cutting-edge frameworks and teamwork skills.
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="animate-slide-up flex flex-wrap justify-center gap-4 mb-12" style={{ animationDelay: '0.8s' }}>
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:opacity-90 text-white border-0 font-semibold px-8 py-3 rounded-full hover-lift"
            >
              <Mail className="w-5 h-5 mr-2" />
              koushikmadhro69@gmail.com
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-3 rounded-full hover-lift"
            >
              <Phone className="w-5 h-5 mr-2" />
              9553550242
            </Button>
          </div>

          {/* Social Links */}
          <div className="animate-slide-up flex justify-center gap-6" style={{ animationDelay: '1s' }}>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card/40 backdrop-blur-xl border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
            >
              <Linkedin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </a>
            
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card/40 backdrop-blur-xl border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
            >
              <Github className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </a>
            
            <a 
              href="https://leetcode.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card/40 backdrop-blur-xl border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover-lift group"
            >
              <ExternalLink className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;