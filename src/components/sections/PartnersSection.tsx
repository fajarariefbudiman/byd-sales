const partners = [
  { name: "Bank Central Asia", logo: "BCA" },
  { name: "Bank Mandiri", logo: "MANDIRI" },
  { name: "Bank BNI", logo: "BNI" },
  { name: "Tokopedia", logo: "TOKOPEDIA" },
  { name: "Gojek", logo: "GOJEK" },
  { name: "Telkomsel", logo: "TELKOMSEL" },
  { name: "PLN", logo: "PLN" },
  { name: "Pertamina", logo: "PERTAMINA" },
];

const PartnersSection = () => {
  // Double the partners array for seamless loop
  const allPartners = [...partners, ...partners];

  return (
    <section className="py-16 bg-background border-y border-border overflow-hidden">
      <div className="container-custom mb-8">
        <div className="text-center">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Trusted By
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-2">
            Our Partners & Clients
          </h2>
        </div>
      </div>

      {/* Infinite Scroll */}
      <div className="relative">
        <div className="flex animate-scroll">
          {allPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12"
            >
              <div className="w-32 md:w-40 h-16 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                <span className="text-xl md:text-2xl font-bold text-muted-foreground hover:text-primary transition-colors duration-300">
                  {partner.logo}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>
    </section>
  );
};

export default PartnersSection;
