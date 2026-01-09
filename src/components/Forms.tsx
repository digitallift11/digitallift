import { Globe, TrendingUp } from "lucide-react";

const Forms = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Inquiry Forms</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Start Your Journey
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Fill out the form below to get started with our services. We'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Website Services Form */}
          <div id="website-form" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                <Globe className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Website Services Inquiry</h3>
                <p className="text-muted-foreground text-sm">Tell us about your website needs</p>
              </div>
            </div>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSepSKz4fNTaH4ysF_-H_RhCmqkN1dKLHfBJE-4rlpbhzUDH2w/viewform?embedded=true"
                width="100%"
                height="800"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="Website Services Inquiry Form"
                className="w-full"
              >
                Loading…
              </iframe>
            </div>
          </div>

          {/* Digital Marketing Form */}
          <div id="marketing-form" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                <TrendingUp className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Digital Marketing Inquiry</h3>
                <p className="text-muted-foreground text-sm">Tell us about your marketing goals</p>
              </div>
            </div>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLScBJTG-YvmZ66ztSWCCLzpL_t5dLQ7T8U4q_CK0-Bqsv9AHng/viewform?embedded=true"
                width="100%"
                height="800"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="Digital Marketing Inquiry Form"
                className="w-full"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Forms;
