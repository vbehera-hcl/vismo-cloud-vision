import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  Activity, 
  ShoppingCart, 
  Landmark, 
  Factory, 
  Smartphone,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const CloudSolutions = () => {
  const industries = [
    {
      icon: Building2,
      name: "Technology & Software",
      description: "Accelerate innovation with cloud-native architectures, microservices, and AI-powered CI/CD pipelines.",
      solutions: [
        "Kubernetes orchestration at scale",
        "Multi-cloud strategy implementation",
        "DevSecOps transformation",
        "Continuous deployment automation"
      ],
      color: "text-blue-500"
    },
    {
      icon: Activity,
      name: "Healthcare & Life Sciences",
      description: "HIPAA-compliant cloud infrastructure with robust security, data privacy, and regulatory compliance.",
      solutions: [
        "Secure patient data management",
        "HIPAA-compliant CI/CD pipelines",
        "Healthcare data analytics platforms",
        "Disaster recovery & business continuity"
      ],
      color: "text-red-500"
    },
    {
      icon: ShoppingCart,
      name: "E-Commerce & Retail",
      description: "Build scalable, high-performance platforms that handle peak traffic with zero downtime.",
      solutions: [
        "Auto-scaling infrastructure",
        "Real-time inventory management",
        "Payment gateway integration",
        "Global CDN deployment"
      ],
      color: "text-orange-500"
    },
    {
      icon: Landmark,
      name: "Financial Services",
      description: "Secure, compliant, and resilient cloud infrastructure for banking, fintech, and insurance.",
      solutions: [
        "PCI-DSS compliant environments",
        "Fraud detection automation",
        "Real-time transaction processing",
        "Regulatory compliance automation"
      ],
      color: "text-green-500"
    },
    {
      icon: Factory,
      name: "Manufacturing & IoT",
      description: "Industrial IoT solutions with edge computing, predictive maintenance, and smart automation.",
      solutions: [
        "IoT device management",
        "Predictive maintenance systems",
        "Supply chain optimization",
        "Real-time production monitoring"
      ],
      color: "text-purple-500"
    },
    {
      icon: Smartphone,
      name: "Media & Entertainment",
      description: "High-performance streaming, content delivery, and media processing in the cloud.",
      solutions: [
        "Video streaming infrastructure",
        "Content delivery networks",
        "Media transcoding pipelines",
        "Real-time analytics"
      ],
      color: "text-pink-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 text-foreground">
              Cloud Solutions by Industry
            </h1>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored cloud strategies designed for your industry's unique challenges and opportunities
            </p>
          </div>

          {/* Value Proposition */}
          <Card className="p-8 md:p-12 mb-16 bg-gradient-subtle border-border">
            <h2 className="font-display text-3xl font-bold mb-6 text-foreground text-center">
              Industry-Specific Expertise
            </h2>
            <p className="text-center text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
              Every industry has unique compliance requirements, performance needs, and security challenges. 
              I bring 11+ years of experience building cloud solutions that not only meet technical requirements 
              but also align with business objectives and regulatory mandates.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">99.99%</div>
                <p className="text-muted-foreground">Uptime Guarantee</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">50+</div>
                <p className="text-muted-foreground">Industries Served</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Security Monitoring</p>
              </div>
            </div>
          </Card>

          {/* Industry Solutions */}
          <div className="space-y-8">
            {industries.map((industry, index) => (
              <Card 
                key={index}
                className="p-8 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-blue animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  <div className="md:col-span-1">
                    <div className="flex items-center gap-4 mb-4">
                      <industry.icon className={`h-12 w-12 ${industry.color}`} />
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {industry.name}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {industry.description}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <h4 className="font-sans font-semibold text-foreground mb-4">
                      Key Solutions:
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {industry.solutions.map((solution, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{solution}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="mt-6 group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <Card className="mt-16 p-12 bg-gradient-primary text-white text-center">
            <h2 className="font-display text-4xl font-bold mb-4">
              Ready to Transform Your Cloud Strategy?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Let's discuss how industry-specific cloud solutions can accelerate your digital transformation 
              and give you a competitive edge.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Schedule a Consultation
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CloudSolutions;
