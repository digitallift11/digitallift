import { Globe, TrendingUp, Smartphone, Palette, Share2, BarChart3, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const webServices = [
    "Custom website design tailored to your brand",
    "Mobile-friendly, responsive layouts",
    "Fast loading speeds for better user experience",
    "SEO-optimised structure to help you rank",
    "Easy-to-manage content systems",
    "Professional, modern aesthetics",
  ];

  const marketingServices = [
    "Full social media account management",
    "Content creation and scheduling",
    "Brand visibility and engagement growth",
    "Strategic campaigns for your target audience",
    "Performance tracking and reporting",
    "Multi-platform management (Instagram, Facebook, TikTok, etc.)",
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What We Offer
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions designed to help your small business grow and succeed online.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Website Development */}
          <Card className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg group">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <Globe className="text-primary" size={32} />
                </div>
                <div>
                  <CardTitle className="text-2xl text-card-foreground">Website Development</CardTitle>
                  <p className="text-muted-foreground">Professional websites for small businesses</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Your website is often the first impression customers have of your business. 
                We create stunning, professional websites that not only look great but also 
                convert visitors into customers.
              </p>

              {/* Feature Icons */}
              <div className="flex gap-4 py-4 border-y border-border">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <Smartphone className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">Mobile-Friendly</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <Palette className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">Custom Design</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <BarChart3 className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">SEO Ready</span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3">
                {webServices.map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-card-foreground">{service}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => scrollToSection("#website-form")} 
                className="w-full"
                size="lg"
              >
                Get a Website
              </Button>
            </CardContent>
          </Card>

          {/* Digital Marketing */}
          <Card className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg group">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                  <TrendingUp className="text-primary" size={32} />
                </div>
                <div>
                  <CardTitle className="text-2xl text-card-foreground">Digital Marketing</CardTitle>
                  <p className="text-muted-foreground">Grow your online presence</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Social media is essential for modern businesses. We handle everything from 
                content creation to engagement, helping you build a strong brand presence 
                and connect with your target audience.
              </p>

              {/* Feature Icons */}
              <div className="flex gap-4 py-4 border-y border-border">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <Share2 className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">Social Media</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <TrendingUp className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">Growth Focus</span>
                </div>
                <div className="flex flex-col items-center gap-2 flex-1">
                  <BarChart3 className="text-primary" size={24} />
                  <span className="text-xs text-muted-foreground text-center">Analytics</span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3">
                {marketingServices.map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-card-foreground">{service}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => scrollToSection("#marketing-form")} 
                className="w-full"
                size="lg"
              >
                Start Digital Marketing
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;
