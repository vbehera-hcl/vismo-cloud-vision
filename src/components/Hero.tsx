import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-subtle">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="animate-fade-in">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Empowering Cloud Innovation
          </h1>
          <p className="text-2xl md:text-3xl font-sans font-medium mb-4 text-foreground">
            through Secure, Intelligent Automation
          </p>
        </div>

        <div className="animate-fade-in-up delay-200 mt-8">
          <p className="text-lg md:text-xl font-body text-muted-foreground max-w-3xl mx-auto mb-8">
            I'm <span className="text-primary font-semibold">Viswamohan Behera</span> — DevSecOps & Cloud Solution Strategist 
            helping enterprises achieve velocity with confidence.
          </p>
          <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto mb-12">
            With 11+ years of transforming cloud architectures and building secure CI/CD ecosystems across 
            AWS, Azure, and Kubernetes — bridging engineering excellence with strategic vision.
          </p>
        </div>

        <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-gradient-primary hover:shadow-glow-blue font-sans font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105"
          >
            Join the AI Agent Revolution
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 font-sans font-semibold text-lg px-8 py-6 transition-all duration-300"
            asChild
          >
            <a href="https://www.linkedin.com/in/viswamohan-tecnology-manager" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              Connect on LinkedIn
            </a>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
