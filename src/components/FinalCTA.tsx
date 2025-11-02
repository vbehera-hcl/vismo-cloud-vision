import { Button } from "@/components/ui/button";
import { Linkedin, Mail, ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-20 px-4 bg-gradient-subtle relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in mb-8">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Join the AI Agent Revolution
          </h2>
          <p className="text-xl md:text-2xl text-foreground mb-4 font-sans font-medium">
            Let's Shape the Next Frontier of DevSecOps
          </p>
        </div>

        <div className="animate-fade-in-up delay-200 mb-12">
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to modernize your cloud infrastructure, accelerate software delivery, 
            or integrate AI-driven automation—I'm here to help transform your vision into reality.
          </p>
        </div>

        <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="bg-gradient-primary hover:shadow-glow-blue font-sans font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105"
            asChild
          >
            <a href="https://www.linkedin.com/in/viswamohan-tecnology-manager" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              Connect on LinkedIn
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary/10 font-sans font-semibold text-lg px-8 py-6 transition-all duration-300"
            asChild
          >
            <a href="mailto:viswamohan@example.com">
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </a>
          </Button>
        </div>

        <div className="animate-fade-in-up delay-600 pt-8 border-t border-border">
          <p className="font-body text-sm text-muted-foreground">
            Building the future of secure, intelligent cloud automation—one deployment at a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
