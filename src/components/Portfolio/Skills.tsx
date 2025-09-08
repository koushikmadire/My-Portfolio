import { Code, Database, Globe, Wrench, Brain, Award, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "C++", "C", "HTML/CSS", "JavaScript", "MySQL"],
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Frameworks & Libraries", 
      icon: <Globe className="w-6 h-6" />,
      skills: ["ReactJS", "Node.js", "ExpressJS", "MongoDB", "Bootstrap", "Tailwind CSS", "NumPy", "Pandas", "Matplotlib", "Scikit-Learn", "TensorFlow", "OpenCV"],
      color: "from-green-500 to-teal-600"
    },
    {
      title: "Development Tools",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Git", "Linux", "HTML", "CSS"],
      color: "from-orange-500 to-red-600"
    },
    {
      title: "Soft Skills",
      icon: <Brain className="w-6 h-6" />,
      skills: ["Team Work", "Adaptability", "Time Management"],
      color: "from-purple-500 to-pink-600"
    }
  ];

  const achievements = [
    {
      title: "Led team selected for Smart India Hackathon",
      description: "Successfully coordinated project planning, development, and presentation of innovative solutions at the college level",
      icon: <Award className="w-5 h-5" />
    },
    {
      title: "Introduction to Web Development-IBM",
      description: "Completed comprehensive web development course covering HTML, CSS, and JavaScript fundamentals",
      icon: <Globe className="w-5 h-5" />
    },
    {
      title: "CyberSecurity-Google",
      description: "Gained foundational knowledge in cybersecurity principles and best practices",
      icon: <Database className="w-5 h-5" />
    }
  ];

  const extraCurricular = [
    "Content Creator",
    "Social Media Management"
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technical proficiencies and professional competencies I've developed
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="glass card-shadow hover-lift hover-glow relative overflow-hidden p-8 animate-slide-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center animate-glow group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <Badge 
                      key={idx}
                      variant="outline"
                      className="border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-300 transform hover:scale-105 cursor-default"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-slide-up">
            Achievements & Certifications
          </h3>
          
          <div className="grid md:grid-cols-1 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index}
                className="glass card-shadow hover-lift hover-glow relative overflow-hidden p-6 animate-slide-in-right"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-0 hover:opacity-20 transition-opacity duration-500"></div>
                <div className="absolute inset-[1px] bg-card rounded-lg"></div>
                
                <div className="relative z-10 flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center animate-glow">
                      {achievement.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Extra Curricular */}
        <Card className="glass card-shadow p-8 text-center animate-scale-in">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Extra Curricular Activities</h3>
            <div className="flex justify-center gap-4">
              {extraCurricular.map((activity, index) => (
                <Badge 
                  key={index}
                  className="bg-gradient-secondary text-white border-0 px-4 py-2 text-sm font-semibold"
                >
                  {activity}
                </Badge>
              ))}
            </div>
            <p className="text-muted-foreground mt-4">
              Active involvement in creative content development and digital community management
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Skills;