import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Lock, 
  CloudCog, 
  GitBranch, 
  Container, 
  Brain, 
  FileCode 
} from "lucide-react";

const Expertise = () => {
  const expertise = [
    {
      icon: Lock,
      title: "DevSecOps Excellence",
      description: "Integrating security into every stage of the development lifecycle with shift-left practices and continuous compliance monitoring.",
      skills: ["Security Scanning", "SCA", "Policy as Code", "Compliance Automation"]
    },
    {
      icon: CloudCog,
      title: "Cloud-Native Transformation",
      description: "Architecting scalable, resilient cloud solutions across AWS, Azure, and hybrid environments.",
      skills: ["AWS", "Azure", "Kubernetes", "Microservices"]
    },
    {
      icon: GitBranch,
      title: "CI/CD Pipeline Engineering",
      description: "Building intelligent, automated deployment pipelines that enable continuous delivery at enterprise scale.",
      skills: ["Jenkins", "GitHub Actions", "GitLab CI", "Perforce"]
    },
    {
      icon: FileCode,
      title: "Infrastructure as Code",
      description: "Declarative infrastructure management ensuring consistency, repeatability, and version control.",
      skills: ["Terraform", "Ansible", "Chef", "CloudFormation"]
    },
    {
      icon: Container,
      title: "Container Orchestration",
      description: "Managing containerized applications with Kubernetes, Docker, and advanced orchestration strategies.",
      skills: ["Kubernetes", "Docker", "Helm", "Service Mesh"]
    },
    {
      icon: Brain,
      title: "AI-Driven Automation",
      description: "Leveraging AI and machine learning to optimize deployment workflows and predict system behavior.",
      skills: ["AI Agents", "MLOps", "Predictive Analytics", "Automation"]
    }
  ];

  return (
    <section id="expertise" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Core Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transforming complexity into clarity through proven technical capabilities and strategic insight
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((item, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow-amber group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 p-3 bg-muted rounded-lg w-fit group-hover:bg-secondary/10 transition-colors">
                <item.icon className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-sans text-xl font-bold mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="font-body text-muted-foreground mb-4 leading-relaxed">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, idx) => (
                  <Badge 
                    key={idx}
                    variant="secondary"
                    className="bg-muted text-foreground font-body text-xs"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
