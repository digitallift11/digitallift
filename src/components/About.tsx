import { Target, Users, Award, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower small businesses with professional digital solutions that drive real growth and success.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "We treat every business as unique, crafting tailored strategies that align with your specific goals.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We deliver high-quality work that meets professional standards and exceeds expectations.",
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "We stay ahead of digital trends to ensure your business remains competitive and modern.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">About Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mt-2 mb-4">
            Who We Are
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            DigitalLift is a dedicated team of digital experts passionate about helping small businesses 
            succeed in the online world.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-card-foreground">
              Helping Small Businesses Thrive Digitally
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              At DigitalLift, we understand the challenges small businesses face when trying to establish 
              a strong online presence. That's why we've made it our mission to provide affordable, 
              professional digital services that make a real difference.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From creating beautiful, responsive websites to managing your social media presence, 
              we handle the digital side of your business so you can focus on what you do best — 
              running your business.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our approach is simple: we listen, we understand your goals, and we deliver solutions 
              that help you grow. Whether you're just starting out or looking to expand your reach, 
              DigitalLift is here to elevate your business online.
            </p>
          </div>

          {/* Right Column - Vision */}
          <div className="bg-secondary rounded-2xl p-8 text-secondary-foreground">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
              <Target className="text-primary" size={28} />
              Our Vision
            </h4>
            <p className="leading-relaxed opacity-90">
              To be the trusted digital partner for small businesses across the UK, making professional 
              web development and digital marketing accessible to everyone. We envision a world where 
              every small business has the tools and presence they need to compete and succeed in the 
              digital marketplace.
            </p>
            <div className="mt-6 pt-6 border-t border-secondary-foreground/20">
              <h5 className="font-semibold mb-2">Why Choose Us?</h5>
              <ul className="space-y-2 opacity-90">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Dedicated support for small businesses
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Affordable, transparent pricing
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Results-driven strategies
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="bg-background border-border hover:border-primary/50 transition-colors group">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="text-primary" size={28} />
                </div>
                <h4 className="font-bold text-card-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
