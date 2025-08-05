import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experience = {
    company: "R2 Educational Services",
    position: "Web Development Intern",
    duration: "Nov 2023 - 3rd Jan 2024",
    location: "Remote",
    type: "MERN Stack",
    achievements: [
      "Developed and maintained the MHEC Learning Management System (LMS) using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Designed and implemented RESTful APIs using Node.js and Express.js to handle user authentication, course content management, and integration of Google Drive and lecture systems.",
      "Built responsive web interfaces using HTML, Tailwind CSS, ReactJS and JavaScript for optimal user experience across all devices."
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "HTML", "CSS", "JavaScript", "Tailwind CSS", "RESTful APIs", "Google Drive API"]
  };

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional journey and hands-on experience in web development
          </p>
        </div>

        {/* Experience Card */}
        <Card className="glass card-shadow hover-lift hover-glow relative overflow-hidden p-8 animate-slide-in-right">
          {/* Gradient Border Effect */}
          <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-20"></div>
          <div className="absolute inset-[1px] bg-card rounded-lg"></div>
          
          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
              <div className="flex gap-6">
                {/* Company Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center animate-glow">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Position Info */}
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {experience.position}
                  </h3>
                  <p className="text-xl text-primary font-semibold mb-3">
                    {experience.company}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{experience.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{experience.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stack Badge */}
              <div className="flex-shrink-0">
                <Badge className="bg-gradient-secondary text-white border-0 px-4 py-2 text-sm font-semibold">
                  {experience.type}
                </Badge>
              </div>
            </div>

            {/* Achievements */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-foreground mb-4">Key Achievements</h4>
              <div className="space-y-4">
                {experience.achievements.map((achievement, index) => (
                  <div key={index} className="flex gap-3 animate-slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-muted-foreground leading-relaxed">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-3">
                {experience.technologies.map((tech, index) => (
                  <Badge 
                    key={index}
                    variant="outline"
                    className="border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300 animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Card className="glass card-shadow p-6 text-center animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Full Stack Development</h3>
            <p className="text-muted-foreground text-sm">
              Complete end-to-end development experience with modern web technologies
            </p>
          </Card>

          <Card className="glass card-shadow p-6 text-center animate-slide-in-right" style={{ animationDelay: '0.5s' }}>
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Professional Growth</h3>
            <p className="text-muted-foreground text-sm">
              Practical experience in agile development and collaborative teamwork
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;