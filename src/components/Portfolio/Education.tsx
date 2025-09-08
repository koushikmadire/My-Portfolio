import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology - Computer Science Engineering (CyberSecurity)",
      institution: "Mallareddy Engineering College, Hyderabad",
      duration: "November 2022 - May 2026",
      location: "Telangana, India",
      grade: "7.01 CGPA",
      type: "Bachelor's"
    },
    {
      degree: "Intermediate",
      institution: "Narayanal Junior College, Hyderabad", 
      duration: "May 2020 - May 2022",
      location: "Telangana, India",
      grade: "814/1000",
      type: "Intermediate"
    },
    {
      degree: "SSC",
      institution: "Telangana Model School, Shankampet-A", 
      duration: "May 2020 - May 2022",
      location: "Telangana, India",
      grade: "9.2 GPA",
      type: "Secondary School Certificate"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My academic journey in computer science and engineering
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card 
              key={index}
              className="glass card-shadow hover-lift hover-glow relative overflow-hidden p-8 animate-slide-in-left"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-border rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-[1px] bg-card rounded-lg"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center animate-glow">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-medium mb-2">
                        {edu.institution}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-4 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{edu.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{edu.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Grade Badge */}
                    <div className="flex-shrink-0">
                      <div className="bg-gradient-primary px-4 py-2 rounded-full">
                        <span className="text-white font-semibold text-sm">
                          {edu.grade}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievement Highlight */}
        <Card className="glass card-shadow mt-12 p-8 text-center animate-scale-in">
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            {/* <h3 className="text-xl font-semibold mb-2">Academic Excellence</h3>
            <p className="text-muted-foreground">
              Consistently maintaining high academic standards while actively participating in 
              practical projects and skill development initiatives.
            </p> */}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Education;