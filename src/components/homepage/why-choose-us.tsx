"use client";

export function WhyChooseUs() {
  const features = [
    {
      title: "Premium Hair Quality",
      description: "100% virgin human hair, carefully sourced and processed for maximum longevity.",
    },
    {
      title: "Curated Collections",
      description: "Every wig is hand-selected to meet our exacting standards of luxury and beauty.",
    },
    {
      title: "Customer Satisfaction",
      description: "Dedicated support from selection to delivery, ensuring your complete satisfaction.",
    },
    {
      title: "Reliable Delivery",
      description: "Secure packaging and dependable delivery across Nigeria.",
    },
  ];

  return (
    <section className="section-padding bg-brown-dark text-ivory">
      <div className="container-luxury">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Why LORE LUX</p>
            <h2 className="section-heading mt-5 max-w-md text-ivory">Luxury that remains with you.</h2>
          </div>
          <div className="grid gap-px bg-ivory/15 sm:grid-cols-2">
            {features.map((feature, index) => (
            <div key={feature.title} className="bg-brown-dark p-7 md:p-9">
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-champagne">0{index + 1}</p>
              <h3 className="mt-5 font-serif text-2xl text-ivory">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/55">{feature.description}</p>
            </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
