import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "HIPAA Data Platform",
    category: "Careflo",
    desc: "Multi-tenant database with Row-Level Security and Athena EMR integration.",
    link: "/projects"
  },
  {
    title: "Automated Tableau Reporting",
    category: "AWS Automation",
    desc: "S3, Lambda, and Tableau REST APIs for event-driven report refresh and distribution.",
    link: "/projects"
  },
  {
    title: "PostgreSQL Warehouse and ETL",
    category: "Zaavia",
    desc: "MongoDB-to-PostgreSQL pipelines handling 500K+ daily records at 99.9% integrity.",
    link: "/projects"
  },
  {
    title: "LLM Lead Qualification Agent",
    category: "AI Automation",
    desc: "Qualifies website visitors, logs outcomes, and books meetings automatically.",
    link: "/projects"
  }
];

const RecentWork = () => {
  return (
    <section className="py-20 md:py-28 fade-in-up bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-primary-glow mb-3">Selected Work</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Production systems across data, cloud, <span className="gradient-text">and AI automation.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Real systems built and shipped for healthcare, operations, and client automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              className="group block rounded-2xl bg-card border border-border/60 p-6 hover:border-primary-glow/40 hover:shadow-[0_10px_40px_-10px_hsl(270_80%_50%/0.3)] transition-all"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-primary-glow font-semibold mb-2">
                {p.category}
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-glow transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {p.desc}
              </p>
              <div className="text-xs font-semibold flex items-center gap-1 text-foreground/80 group-hover:text-primary-glow transition-colors">
                View Projects <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
