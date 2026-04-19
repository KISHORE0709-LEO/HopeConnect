import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <section id="join" className="py-24 md:py-32 bg-muted">
      <div className="container-tight">
        <div className="relative rounded-3xl border-2 border-foreground bg-primary px-12 py-20 md:px-20 md:py-24 text-center shadow-pop-lg overflow-hidden">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-secondary border-2 border-foreground shadow-pop animate-float-slow" />
          <div className="absolute -bottom-16 -left-16 size-56 rounded-full bg-background border-2 border-foreground shadow-pop animate-float-slower" />

          <div className="relative">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mx-auto font-black whitespace-nowrap">
              Build the{" "}
              <span className="bg-background text-foreground px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
                coordination layer
              </span>{" "}
              for social impact.
            </h2>
            <p className="mt-8 text-primary-foreground text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-semibold">
              Join NGOs, volunteers and communities already turning data into{" "}
              <strong className="font-black">real, measurable help</strong>.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="text-base px-8 py-6" asChild>
                <a href="#join">
                  Get started <ArrowRight className="size-5 ml-1" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" className="text-base px-8 py-6" asChild>
                <a href="#about">Talk to the team</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
