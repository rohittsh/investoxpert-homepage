const benefits = [
  {
    quote: "Clear property comparisons help you evaluate location, layout, and budget before a visit.",
    name: "Better discovery",
    role: "Curated property choices",
    initials: "01",
  },
  {
    quote: "A focused consultation helps turn your requirements into a practical shortlist.",
    name: "Expert guidance",
    role: "Personalized next steps",
    initials: "02",
  },
  {
    quote: "Understand key costs, possession timelines, and project features before you decide.",
    name: "Informed decisions",
    role: "Transparent comparison",
    initials: "03",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Why InvestoXpert</span>
          <h2 className="section-title">Property search made clearer</h2>
        </div>

        <div className="grid-3">
          {benefits.map((t) => (
            <figure className="card" key={t.name}>
              <blockquote className="quote">“{t.quote}”</blockquote>
              <figcaption className="author">
                <span className="avatar" aria-hidden="true">{t.initials}</span>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
