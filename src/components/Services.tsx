import { Card, CardContent } from "./ui/card";
import { Code, Database, Smartphone, Cloud } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

export function Services() {
  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Frontend Engineering",
      description: "High-performance web apps built with Next.js, React, and Tailwind. Pixel-perfect and responsive by default."
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Backend & API Development",
      description: "Robust, secure, and scalable APIs built with Django, Node.js, and PostgreSQL."
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile App Development",
      description: "Cross-platform apps using React Native and Flutter — one codebase, every device."
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud & DevOps",
      description: "Fast CI/CD pipelines, cloud deployment on AWS, and scalable architectures ready for growth."
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Everything you need to ship fast
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            From MVPs to scale-ready systems, we handle every layer of modern development.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 100} direction="up">
              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-800/50 transition-all duration-300 ease-out group">
                <CardContent className="p-6 sm:p-8">
                  <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}