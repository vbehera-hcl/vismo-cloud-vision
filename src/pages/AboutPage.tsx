import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import viswaProfile from "@/assets/viswa-profile.jpg";
import { Award, Briefcase, GraduationCap, Heart } from "lucide-react";

const AboutPage = () => {
  const certifications = [
    "AWS Certified Solutions Architect",
    "Azure DevOps Engineer Expert",
    "Certified Kubernetes Administrator (CKA)",
    "Jenkins Engineer Certification",
  ];

  const skills = [
    "AWS & Azure Cloud Architecture",
    "Kubernetes & Docker Orchestration",
    "CI/CD Pipeline Design",
    "Infrastructure as Code (Terraform, Ansible)",
    "DevSecOps & Security Automation",
    "Jenkins & GitHub Actions",
    "Python & Shell Scripting",
    "Monitoring & Observability",
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 text-foreground">
              About Me
            </h1>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transforming Cloud Infrastructure Through Innovation and Leadership
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-fade-in-up">
              <div className="relative">
                <img
                  src={viswaProfile}
                  alt="Viswamohan Behera"
                  className="rounded-lg shadow-elegant w-full"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-lg"></div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <h2 className="font-display text-3xl font-bold mb-6 text-foreground">
                Viswamohan Behera
              </h2>
              <h3 className="text-xl text-primary font-semibold mb-4">
                Technology Manager | DevSecOps & Cloud Solution Strategist
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                With over <span className="text-primary font-semibold">11 years</span> of experience 
                in DevOps and Cloud Engineering, I've dedicated my career to building secure, scalable, 
                and intelligent infrastructure solutions that empower organizations to innovate faster.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                My journey has taken me from hands-on infrastructure engineering to leading enterprise-level 
                cloud transformations. I specialize in integrating cutting-edge DevSecOps practices with 
                AI-driven automation to create resilient, self-healing systems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, as a Technology Manager, I bridge the gap between engineering excellence and business 
                strategy—helping teams modernize their cloud operations while maintaining the highest standards 
                of security and compliance.
              </p>
            </div>
          </div>

          {/* Core Competencies */}
          <div className="mb-20">
            <h2 className="font-display text-3xl font-bold text-center mb-12 text-foreground">
              Core Competencies
            </h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <Card 
                  key={index}
                  className="p-4 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-blue text-center"
                >
                  <p className="font-sans font-medium text-foreground">{skill}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-20">
            <div className="flex items-center justify-center gap-3 mb-12">
              <Award className="h-8 w-8 text-primary" />
              <h2 className="font-display text-3xl font-bold text-foreground">
                Certifications & Recognition
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-secondary transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <GraduationCap className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                    <p className="font-sans font-medium text-foreground">{cert}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Career Highlights */}
          <div className="mb-20">
            <div className="flex items-center justify-center gap-3 mb-12">
              <Briefcase className="h-8 w-8 text-primary" />
              <h2 className="font-display text-3xl font-bold text-foreground">
                Career Highlights
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 bg-card border-border text-center">
                <div className="text-4xl font-bold text-primary mb-2">11+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </Card>
              <Card className="p-8 bg-card border-border text-center">
                <div className="text-4xl font-bold text-secondary mb-2">50+</div>
                <p className="text-muted-foreground">Enterprise Projects</p>
              </Card>
              <Card className="p-8 bg-card border-border text-center">
                <div className="text-4xl font-bold text-primary mb-2">60%</div>
                <p className="text-muted-foreground">Avg. Deployment Speed Increase</p>
              </Card>
            </div>
          </div>

          {/* Philosophy */}
          <Card className="p-12 bg-gradient-subtle border-border">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Heart className="h-8 w-8 text-secondary" />
              <h2 className="font-display text-3xl font-bold text-foreground">
                My Philosophy
              </h2>
            </div>
            <p className="text-center text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              "Technology should empower people, not complicate their work. By embedding security into 
              every layer and automating the mundane, we free teams to innovate. True transformation 
              happens when engineering excellence meets strategic vision—when we build not just for today, 
              but for a future where systems are intelligent, resilient, and adaptive."
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
