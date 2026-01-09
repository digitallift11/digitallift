import { Mail, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SocialLinks from "./SocialLinks";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "digitallift11@gmail.com",
      href: "mailto:digitallift11@gmail.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: (
        <div className="space-y-1">
          <p>Weekdays: 4:30pm - 10pm</p>
          <p>Weekends: 9am - 8pm</p>
        </div>
      ),
    },
    {
      icon: MapPin,
      title: "Location",
      content: "United Kingdom",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Contact Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mt-2 mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ready to elevate your business online? We'd love to hear from you. 
            Reach out and let's discuss how we can help your business grow.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <Card key={index} className="bg-background border-border hover:border-primary/50 transition-colors text-center group">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-bold text-card-foreground text-lg mb-2">{item.title}</h3>
                {item.href ? (
                  <a 
                    href={item.href} 
                    className="text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    {item.content}
                  </a>
                ) : (
                  <div className="text-muted-foreground">{item.content}</div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Media */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-card-foreground mb-4">Follow Us</h3>
          <p className="text-muted-foreground mb-6">
            Stay connected and follow our journey on social media
          </p>
          <SocialLinks size="lg" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
