import { Mail, Phone, Github, Linkedin, ExternalLink, Send, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "koushikmadhro69@gmail.com",
      link: "mailto:koushikmadhro69@gmail.com"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91 9553550242",
      link: "tel:+919553550242"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Hyderabad, Telangana",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      link: "https://linkedin.com",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub", 
      link: "https://github.com",
      color: "from-gray-700 to-gray-900"
    },
    {
      icon: <ExternalLink className="w-6 h-6" />,
      label: "LeetCode",
      link: "https://leetcode.com",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's collaborate on innovative projects and create amazing solutions together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="glass card-shadow hover-glow relative overflow-hidden p-8 animate-slide-in-left">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-20"></div>
            <div className="absolute inset-[1px] bg-card rounded-lg"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Name
                    </label>
                    <Input 
                      placeholder="Your Name"
                      className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Email
                    </label>
                    <Input 
                      type="email"
                      placeholder="your@email.com"
                      className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Subject
                  </label>
                  <Input 
                    placeholder="Project Discussion"
                    className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors duration-300"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell me about your project or idea..."
                    rows={5}
                    className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors duration-300 resize-none"
                  />
                </div>
                
                <Button 
                  type="submit"
                  className="w-full bg-gradient-primary hover:opacity-90 text-white border-0 py-3 font-semibold hover-lift"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Contact Details */}
            <Card className="glass card-shadow hover-glow relative overflow-hidden p-8">
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-20"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4 animate-slide-in-right" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center animate-glow">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <a 
                          href={info.link}
                          className="text-foreground font-medium hover:text-primary transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="glass card-shadow hover-glow relative overflow-hidden p-8">
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-20"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-foreground mb-6">Connect With Me</h3>
                
                <div className="grid grid-cols-3 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className={`w-full aspect-square bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center hover-lift hover:scale-110 transition-all duration-300 animate-scale-in`}
                           style={{ animationDelay: `${index * 0.1}s` }}>
                        {social.icon}
                      </div>
                      <p className="text-center text-sm text-muted-foreground mt-2 group-hover:text-primary transition-colors duration-300">
                        {social.label}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </Card>

            {/* Availability */}
            <Card className="glass card-shadow hover-glow relative overflow-hidden p-6 text-center">
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-20"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10">
                <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-3 animate-pulse"></div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Available for Work</h4>
                <p className="text-muted-foreground text-sm">
                  Open to new opportunities and exciting projects
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;