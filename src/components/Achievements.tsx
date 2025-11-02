import { Card } from "@/components/ui/card";
import { Award, GraduationCap, Target, Users } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Award,
      category: "Certifications",
      items: [
        "AWS Certified Solutions Architect",
        "Azure DevOps Engineer Expert",
        "Kubernetes Certified Administrator (CKA)",
        "Certified Jenkins Engineer"
      ]
    },
    {
      icon: Target,
      category: "Key Milestones",
      items: [
        "Led cloud transformation for Fortune 500 companies",
        "Reduced infrastructure costs by 40% through optimization",
        "Implemented zero-downtime deployment strategies",
        "Built AI-powered CI/CD intelligence platform"
      ]
    },
    {
      icon: Users,
      category: "Leadership Impact",
      items: [
        "Managed cross-functional teams of 15+ engineers",
        "Mentored 30+ professionals in DevOps practices",
        "Established DevSecOps centers of excellence",
        "Speaker at tech conferences and workshops"
      ]
    },
    {
      icon: GraduationCap,
      category: "Technical Recognition",
      items: [
        "Published thought leadership on AI in DevOps",
        "Contributing member of CNCF community",
        "Early adopter of GitOps methodologies",
        "Open source contributor to infrastructure tools"
      ]
    }
  ];

  return (
    <section id="achievements" className="py-20 px-4 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Recognition & Impact
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A track record of excellence in DevSecOps and cloud leadership
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <Card 
              key={index}
              className="p-8 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-blue animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <achievement.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-sans text-2xl font-bold text-foreground pt-2">
                  {achievement.category}
                </h3>
              </div>
              
              <ul className="space-y-3">
                {achievement.items.map((item, idx) => (
                  <li 
                    key={idx}
                    className="flex items-start gap-3 font-body text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
