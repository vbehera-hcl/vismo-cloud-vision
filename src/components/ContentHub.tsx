import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Video, Podcast, ExternalLink } from "lucide-react";

const ContentHub = () => {
  const content = [
    {
      type: "Article",
      icon: FileText,
      title: "AI Agents for DevOps: The Next Frontier",
      description: "Exploring how artificial intelligence is revolutionizing deployment automation and predictive operations.",
      tags: ["AI", "DevOps", "Automation"],
      link: "#"
    },
    {
      type: "Video",
      icon: Video,
      title: "Building Secure CI/CD Pipelines at Scale",
      description: "A comprehensive guide to implementing DevSecOps practices in enterprise environments.",
      tags: ["Security", "CI/CD", "Enterprise"],
      link: "#"
    },
    {
      type: "Podcast",
      icon: Podcast,
      title: "The Policy-as-Code Revolution",
      description: "Discussion on shifting security and compliance left through automated policy enforcement.",
      tags: ["Security", "Compliance", "IaC"],
      link: "#"
    },
    {
      type: "Article",
      icon: FileText,
      title: "Kubernetes Multi-Cluster Strategies",
      description: "Best practices for managing distributed Kubernetes deployments across cloud providers.",
      tags: ["Kubernetes", "Cloud", "Architecture"],
      link: "#"
    }
  ];

  return (
    <section id="content" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Thought Leadership
          </h2>
          <div className="w-24 h-1 bg-gradient-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Insights, perspectives, and knowledge sharing on the future of DevSecOps
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {content.map((item, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-secondary transition-all duration-300 hover:shadow-glow-amber group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-body text-xs font-semibold text-secondary uppercase tracking-wider">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
              
              <p className="font-body text-muted-foreground mb-4 leading-relaxed">
                {item.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 bg-muted text-foreground font-body text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-secondary hover:text-secondary hover:bg-secondary/10"
                  asChild
                >
                  <a href={item.link}>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="font-body text-muted-foreground mb-6">
            More content coming soon. Stay tuned for in-depth articles, videos, and podcasts.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContentHub;
