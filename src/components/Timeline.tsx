import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const Timeline = () => {
  const phases = [
    {
      phase: "Assessment",
      title: "Strategic Foundation",
      description: "Comprehensive evaluation of existing infrastructure, identifying bottlenecks, security gaps, and optimization opportunities.",
      outcomes: ["Infrastructure audit", "Risk assessment", "Technology roadmap"]
    },
    {
      phase: "Automation",
      title: "Pipeline Intelligence",
      description: "Building robust CI/CD pipelines with integrated security scanning, automated testing, and intelligent deployment strategies.",
      outcomes: ["Automated deployments", "Security integration", "Quality gates"]
    },
    {
      phase: "Expansion",
      title: "Cloud Scale",
      description: "Scaling cloud infrastructure with Kubernetes orchestration, microservices architecture, and elastic resource management.",
      outcomes: ["Container orchestration", "Auto-scaling", "High availability"]
    },
    {
      phase: "Governance",
      title: "Continuous Excellence",
      description: "Establishing policy-as-code frameworks, compliance monitoring, and continuous improvement practices.",
      outcomes: ["Policy automation", "Compliance dashboards", "Cost optimization"]
    }
  ];

  return (
    <section id="transformation" className="py-20 px-4 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Transformation Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A proven methodology for cloud modernization and DevSecOps adoption
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary to-secondary"></div>

          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-primary border-4 border-background flex items-center justify-center z-10">
                  <span className="font-sans font-bold text-sm">{index + 1}</span>
                </div>

                {/* Content card */}
                <Card 
                  className={`w-full md:w-5/12 p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-blue ${
                    index % 2 === 0 ? 'md:ml-auto md:text-right' : 'md:mr-auto'
                  }`}
                >
                  <div className="mb-2">
                    <span className="font-body text-sm text-secondary font-semibold uppercase tracking-wider">
                      {phase.phase}
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl font-bold mb-3 text-foreground">
                    {phase.title}
                  </h3>
                  <p className="font-body text-muted-foreground mb-4 leading-relaxed">
                    {phase.description}
                  </p>
                  <div className={`flex flex-col gap-2 ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                    {phase.outcomes.map((outcome, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="font-body text-sm text-muted-foreground">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
