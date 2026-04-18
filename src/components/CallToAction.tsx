import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <section id="join" className="py-20 md:py-28 border-t border-border">
      <div className="container-tight">
        <div className="rounded-2xl border border-border bg-card p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl text-foreground leading-tight max-w-3xl mx-auto">
            Build the coordination layer for social impact.
          </h2>
          <p className="mt-5 text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Join NGOs, volunteers and communities already turning data into
            real, measurable help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild>
              <a href="#join">
                Get started <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#about">Talk to the team</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
