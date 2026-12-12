import saadHeadshot from "@/assets/saad-headshot.png";

const About = () => {
  return (
    <section className="py-20 md:py-28 fade-in-up">
      <div className="container">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-glow">About</p>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Data Engineer by foundation.<br />AI Engineer by practice.
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am Saad Rasheed, a Data/AI Engineer based in Karachi, Pakistan.
                At Zaavia, I built a PostgreSQL star-schema warehouse, ETL pipelines,
                and Airflow workflows processing 10M+ historical records with zero downtime.
                I was promoted from Data Engineer to Machine Learning Engineer in Jul 2024.
              </p>
              <p>
                At Careflo, I work on HIPAA-compliant multi-tenant data systems,
                Row-Level Security, Athena EMR integration, and automated Tableau reporting
                using S3, AWS Lambda, and Tableau REST APIs. Through my Independent AI Practice,
                I build client AI automation including Talent Insights for ambi. on Azure.
              </p>
              <p className="text-foreground font-medium pt-2">
                BSc Computer Science (Honours), Goldsmiths, University of London.
                Available immediately.
              </p>
            </div>
          </div>

          <div className="relative mx-auto lg:mx-0 w-full max-w-sm">
            <div className="absolute -inset-4 gradient-primary opacity-25 blur-3xl rounded-full" />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-card">
              <img
                src={saadHeadshot.src || saadHeadshot}
                alt="Saad Rasheed"
                loading="lazy"
                width={1024}
                height={1024}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
