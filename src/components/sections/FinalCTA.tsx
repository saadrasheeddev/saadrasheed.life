import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-32 fade-in-up">
      <div className="container">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-primary-glow/30 bg-gradient-to-br from-card via-card to-[hsl(270_30%_10%)] p-6 sm:p-10 md:p-20 text-center">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow animate-pulse-glow pointer-events-none" />

          <div className="relative max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <h2 className="text-[1.75rem] leading-tight sm:text-4xl md:text-5xl lg:text-6xl font-extrabold">
              Looking for a Data or AI Engineer?<br className="hidden sm:block" />{" "}
              <span className="gradient-text">Let&apos;s talk.</span>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              I am available immediately and open to Pakistan roles, remote roles hiring in Pakistan or worldwide,
              and relocation where the employer sponsors a visa.
            </p>

            <div className="pt-2 sm:pt-4">
              <Button variant="hero" size="xl" className="w-full sm:w-auto whitespace-normal h-auto min-h-14 py-3 px-5 sm:px-9 text-sm sm:text-base text-center leading-tight" asChild>
                <a href="mailto:saadrasheeddev@gmail.com">
                  <span className="sm:hidden">Email Me</span>
                  <span className="hidden sm:inline">Email saadrasheeddev@gmail.com</span>
                  <ArrowRight className="ml-1 h-4 w-4 shrink-0" />
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-4">
                Karachi, Pakistan · +92-300-2468679 · LinkedIn and GitHub: saadrasheeddev
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
