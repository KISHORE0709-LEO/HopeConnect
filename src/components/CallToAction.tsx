import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <section id="join" className="py-20 md:py-28 border-t-2 border-foreground bg-muted">
      <div className="container-tight">
        <div className="relative rounded-3xl border-2 border-foreground bg-primary p-10 md:p-16 text-center shadow-pop-lg overflow-hidden">
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-secondary border-2 border-foreground shadow-pop animate-float-slow" />
          <div className="absolute -bottom-12 -left-12 size-48 rounded-full bg-background border-2 border-foreground shadow-pop animate-float-slower" />

          <div className="relative">
            <h2 className="text-4xl md:text-6xl text-primary-foreground leading-tight max-w-3xl mx-auto font-black">
              Build the <span className="bg-background text-foreground px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">coordination layer</span> for social impact.
            </h2>
            <p className="mt-6 text-primary-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed font-semibold">
              Join NGOs, volunteers and communities already turning data into{" "}
              <strong className="font-black">real, measurable help</strong>.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" asChild>
                <a href="#join">
                  Get started <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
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
