import { createFileRoute } from "@tanstack/react-router";
import poolHero from "@/assets/pool-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Azer Pool Services, LLC — Pool Cleaning in Buford, GA" },
      { name: "description", content: "5-star rated pool cleaning, maintenance, and repair in Buford, GA. Water treatment, filter cleaning, winterization & more. Call (678) 794-2937." },
      { property: "og:title", content: "Azer Pool Services, LLC — Pool Cleaning in Buford, GA" },
      { property: "og:description", content: "5-star rated pool cleaning, maintenance, and repair in Buford, GA." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Azer Pool Services, LLC",
        telephone: "+16787942937",
        address: { "@type": "PostalAddress", addressLocality: "Buford", addressRegion: "GA", addressCountry: "US" },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "12" },
        areaServed: "Buford, GA and nearby areas",
      }),
    }],
  }),
  component: Index,
});

const services = [
  { n: "01", title: "Water Treatment", desc: "Precision chemical balancing and sanitization for safe, soft water." },
  { n: "02", title: "Filter Cleaning", desc: "Deep cleaning and pressure testing to ensure maximum flow efficiency." },
  { n: "03", title: "Pool Repairs", desc: "Expert troubleshooting for pumps, heaters, and filtration systems." },
  { n: "04", title: "Wall & Tile Brushing", desc: "Detailed scrubbing to prevent calcium buildup and algae growth." },
  { n: "05", title: "Vacuuming & Netting", desc: "Thorough debris removal so your water stays crystal clear." },
  { n: "06", title: "Summerization", desc: "Complete seasonal opening to get your pool swim-ready fast." },
  { n: "07", title: "Winterization", desc: "Professional closing procedures to protect your investment year-round." },
  { n: "08", title: "Skimmer Service", desc: "Routine skimmer and basket maintenance for unimpeded flow." },
  { n: "09", title: "Service Plans", desc: "Weekly and bi-weekly maintenance plans tailored to your pool." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-display text-foreground selection:bg-primary/20">
      <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-primary flex items-center justify-center">
            <div className="size-4 rounded-sm border-2 border-white/40 rotate-45"></div>
          </div>
          <span className="font-bold tracking-tight text-lg">AZER POOLS</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-1.5">
            <div className="size-2 rounded-full bg-green-500"></div>
            <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-muted-foreground">Opens 8:30 AM Thu</span>
          </div>
          <a href="tel:6787942937" className="flex items-center gap-3 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-all hover:bg-primary">
            <span>(678) 794-2937</span>
          </a>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative px-6 pt-16 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div className="animate-reveal [animation-delay:100ms]">
                <div className="mb-6 flex items-center gap-2">
                  <span className="text-accent text-lg">★★★★★</span>
                  <span className="font-mono text-xs font-medium tracking-tight">5.0 RATING / 12 LOCAL REVIEWS</span>
                </div>
                <h1 className="max-w-[15ch] text-balance text-6xl font-extrabold leading-[0.95] tracking-tighter md:text-8xl">
                  Crystal Clear <span className="text-primary">Every Time.</span>
                </h1>
                <p className="mt-8 max-w-[45ch] text-pretty text-lg text-muted-foreground md:text-xl">
                  Expert pool maintenance for Buford homeowners. We handle the chemicals, the cleaning, and the repairs so you can just dive in.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href="tel:6787942937" className="inline-flex h-14 items-center rounded-xl bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition-transform active:scale-95">
                    Request a Quote
                  </a>
                  <div className="flex items-center gap-4 px-2">
                    <div className="size-12 rounded-full border border-border flex items-center justify-center">
                      <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                    </div>
                    <span className="text-sm font-medium">Serving Buford & Surrounding Areas</span>
                  </div>
                </div>
              </div>

              <div className="animate-reveal [animation-delay:300ms] relative">
                <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full"></div>
                <img
                  src={poolHero}
                  alt="Crystal clear backyard swimming pool serviced by Azer Pool Services"
                  width={1024}
                  height={1280}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] object-cover ring-1 ring-black/5"
                />
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card p-6 shadow-2xl ring-1 ring-black/5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">Verified Quality</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-foreground italic">"Always Perfect"</p>
                  <p className="mt-1 text-xs text-muted-foreground">— David K., Buford GA</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="border-t border-border bg-secondary/40 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">Full Spectrum Care</span>
                <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Our Services</h2>
              </div>
              <p className="max-w-[40ch] text-muted-foreground">
                From weekly netting to complex system repairs, we provide a comprehensive suite of aquatic management solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px bg-border overflow-hidden rounded-3xl border border-border md:grid-cols-3">
              {services.map((s) => (
                <div key={s.n} className="bg-background p-8 transition-colors hover:bg-secondary/60">
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust / CTA */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-foreground p-12 text-background">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Ready to relax?</h2>
                <p className="mt-6 text-background/60 text-lg">
                  Join dozens of Buford families who trust Azer Pool Services for their daily retreat. 5-star service isn't a goal; it's our standard.
                </p>
                <div className="mt-8 flex gap-4">
                  <a href="tel:6787942937" className="rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground transition-all hover:scale-105 active:scale-95">
                    Call (678) 794-2937
                  </a>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
                  <div className="text-accent mb-2">★★★★★</div>
                  <p className="text-sm italic">"Azer is the only service we trust. They are reliable, knowledgeable, and our pool has never looked clearer."</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-widest">Sarah M. — Buford</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
                  <div className="text-accent mb-2">★★★★★</div>
                  <p className="text-sm italic">"Highly recommend for pool repairs. They diagnosed a pump issue others missed and fixed it the same day."</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-widest">James L. — Flowery Branch</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-12">
        <div className="mx-auto max-w-6xl flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm font-bold tracking-tight uppercase">Azer Pool Services, LLC</p>
            <p className="mt-1 text-xs text-muted-foreground">Professional Aquatic Maintenance • Buford, GA</p>
          </div>
          <div className="flex gap-8 text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">
            <span>Pool Cleaning</span>
            <span>Maintenance</span>
            <span>Repairs</span>
          </div>
          <p className="text-[10px] font-mono text-muted-foreground">© 2026 AZER POOLS</p>
        </div>
      </footer>
    </div>
  );
}
