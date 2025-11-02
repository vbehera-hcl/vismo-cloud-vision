import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Shield } from "lucide-react";

const CaseStudies = () => {
  const cases = [
    {
      title: "Enterprise CI/CD Transformation",
      challenge: "Global financial services company struggling with slow, manual deployments and security compliance gaps",
      solution: "Architected automated CI/CD pipeline with integrated security scanning, reducing release cycles by 60% while achieving continuous compliance",
      impact: [
        { icon: Clock, metric: "60%", label: "Faster Releases" },
        { icon: Shield, metric: "100%", label: "Security Scans" },
        { icon: TrendingUp, metric: "3x", label: "Deployment Frequency" }
      ],
      technologies: ["Jenkins", "Kubernetes", "AWS", "Terraform", "SonarQube"]
    },
    {
      title: "Multi-Cloud Infrastructure Modernization",
      challenge: "Healthcare tech startup needing scalable, HIPAA-compliant infrastructure across AWS and Azure",
      solution: "Designed hybrid cloud architecture with Infrastructure as Code, enabling seamless multi-cloud operations and disaster recovery",
      impact: [
        { icon: TrendingUp, metric: "99.9%", label: "Uptime" },
        { icon: Shield, metric: "HIPAA", label: "Compliant" },
        { icon: Clock, metric: "40%", label: "Cost Reduction" }
      ],
      technologies: ["Azure", "AWS", "Ansible", "Docker", "CloudFormation"]
    },
    {
      title: "AI-Powered DevOps Platform",
      challenge: "E-commerce platform requiring intelligent deployment automation and predictive monitoring",
      solution: "Implemented AI agents for automated code review, deployment optimization, and anomaly detection in production",
      impact: [
        { icon: TrendingUp, metric: "85%", label: "Auto-Resolution" },
        { icon: Clock, metric: "50%", label: "Faster Debugging" },
        { icon: Shield, metric: "95%", label: "Bug Prevention" }
      ],
      technologies: ["GitHub Actions", "Kubernetes", "Python", "ML Ops", "Grafana"]
    }
  ];

  return (
    <section id="case-studies" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Impact Stories
          </h2>
          <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real-world transformations delivering measurable business value
          </p>
        </div>

        <div className="space-y-8">
          {cases.map((caseStudy, index) => (
            <Card 
              key={index}
              className="p-8 bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow-amber animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h3 className="font-sans text-2xl font-bold mb-4 text-foreground">
                    {caseStudy.title}
                  </h3>
                  
                  <div className="mb-4">
                    <h4 className="font-body text-sm font-semibold text-secondary mb-2 uppercase tracking-wider">
                      Challenge
                    </h4>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {caseStudy.challenge}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-body text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                      Solution
                    </h4>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {caseStudy.solution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {caseStudy.technologies.map((tech, idx) => (
                      <Badge 
                        key={idx}
                        variant="secondary"
                        className="bg-muted text-foreground font-body text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-6">
                  {caseStudy.impact.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-muted rounded-lg"
                    >
                      <div className="p-3 bg-secondary/10 rounded-lg">
                        <item.icon className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <div className="font-sans text-2xl font-bold text-foreground">
                          {item.metric}
                        </div>
                        <div className="font-body text-sm text-muted-foreground">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
