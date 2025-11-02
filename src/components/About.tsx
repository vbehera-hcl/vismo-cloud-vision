import { Card } from "@/components/ui/card";
import { Code2, Cloud, Shield, Workflow } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Cloud,
      title: "Cloud Architecture",
      description: "Expert in AWS, Azure, and Kubernetes orchestration"
    },
    {
      icon: Shield,
      title: "DevSecOps",
      description: "Shift-left security and continuous compliance"
    },
    {
      icon: Workflow,
      title: "CI/CD Automation",
      description: "Jenkins, GitHub Actions, and intelligent pipelines"
    },
    {
      icon: Code2,
      title: "Infrastructure as Code",
      description: "Ansible, Chef, Terraform, and CloudFormation"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            The Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From Infrastructure Expert to Technology Manager to Strategic Cloud Leader
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in-up">
            <h3 className="font-sans text-2xl font-bold mb-6 text-foreground">
              Engineering Meets Strategy
            </h3>
            <p className="font-body text-muted-foreground mb-4 leading-relaxed">
              Over <span className="text-primary font-semibold">11 years</span>, I've evolved from hands-on infrastructure 
              engineering to leading transformative cloud initiatives. My journey has been defined by a relentless pursuit 
              of excellence in DevSecOps, where security isn't an afterthought—it's embedded in every pipeline.
            </p>
            <p className="font-body text-muted-foreground mb-4 leading-relaxed">
              As a <span className="text-secondary font-semibold">Technology Manager</span>, I've scaled teams and platforms 
              across enterprise environments, integrating AI-driven automation to enable faster, safer, and more intelligent 
              software delivery.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              My passion lies in <span className="text-primary font-semibold">bridging the gap</span> between engineering 
              and business strategy—empowering organizations to modernize cloud operations and accelerate digital transformation 
              with confidence.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-blue hover:scale-105"
              >
                <item.icon className="h-10 w-10 text-primary mb-4" />
                <h4 className="font-sans font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="font-body text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
