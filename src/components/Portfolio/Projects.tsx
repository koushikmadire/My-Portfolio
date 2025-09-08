import { ExternalLink, Github, Calendar, Eye, MousePointer, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "Food Delivery App",
      description: "Integrated Swiggy REST APIs to fetch and display real-time restaurant and menu data, enabling dynamic content updates to enhance user engagement and functionality. Built responsive web interfaces using HTML, JavaScript, and vanilla JavaScript.",
      technologies: ["HTML", "Tailwind CSS", "ReactJS", "JavaScript", "REST APIs", "Swiggy API"],
      date: "Oct 2023",
      icon: <ExternalLink className="w-6 h-6" />,
      type: "Web Application",
      highlights: ["Real-time Data", "Responsive Design", "API Integration"]
    },
    {
      title: "Eye Controllable Cursor",
      description: "I developed a Club Council Management System to centralize club data and updates for students, admins, and super admins. It includes a simple interface for students to view events, register, and get notices, improving engagement. I also built role-based dashboards with React.js for efficient data management and accessibility.",
      technologies: ["Python", "OpenCV", "Dlib", "Computer Vision", "Eye Tracking"],
      date: "Nov 2023",
      icon: <Eye className="w-6 h-6" />,
      type: "AI/ML Project",
      highlights: ["Computer Vision", "Real-time Processing", "Accessibility"]
    },
    {
      title: "MREC Club Council Management System",
      description: "Developed a Club Council Management System to centralize and simplify access to club data and updates for users, including students, club admins, and super admins. Implemented a user-friendly interface to view event details, register for events, and receive notices.",
      technologies: ["ReactJS", "MongoDB", "Node.JS", "ExpressJS", "Tailwind CSS"],
      date: "Nov 2024",
      icon: <Users className="w-6 h-6" />,
      type: "Full Stack Application",
      highlights: ["User Management", "Event System", "Admin Dashboard"]
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative solutions and applications I've built to solve real-world problems
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="glass card-shadow hover-lift hover-glow relative overflow-hidden p-8 animate-slide-up group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                  <div className="flex gap-4">
                    {/* Project Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center animate-glow group-hover:scale-110 transition-transform duration-300">
                        {project.icon}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-4 text-muted-foreground mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{project.date}</span>
                        </div>
                        <Badge 
                          variant="outline"
                          className="border-primary/30 text-primary bg-primary/5"
                        >
                          {project.type}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-primary hover:opacity-90 text-white border-0"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <Badge 
                        key={idx}
                        className="bg-accent/10 text-accent border-accent/20 hover:bg-accent/20 transition-colors duration-300"
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, idx) => (
                      <Badge 
                        key={idx}
                        variant="outline"
                        className="border-border/50 text-muted-foreground hover:border-primary/30 hover:text-primary transition-all duration-300 transform hover:scale-105"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Portfolio CTA */}
        {/* <Card className="glass card-shadow mt-12 p-8 text-center animate-scale-in">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
              <Github className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Explore More Projects</h3>
            <p className="text-muted-foreground mb-6">
              Check out my GitHub for more projects and contributions to open source
            </p>
            <Button className="bg-gradient-primary hover:opacity-90 text-white border-0 px-8 py-3 rounded-full">
              <Github className="w-5 h-5 mr-2" />
              View GitHub Profile
            </Button>
          </div>
        </Card> */}
      </div>
    </section>
  );
};

export default Projects;