const testimonials = [
  {
    quote: "InvestoXpert made investing feel simple. My advisor explained every decision clearly.",
    name: "Priya Sharma",
    role: "Software Engineer",
    initials: "PS",
  },
  {
    quote: "The retirement plan they built for me is exactly what I needed. Highly recommended.",
    name: "Rahul Mehta",
    role: "Small Business Owner",
    initials: "RM",
  },
  {
    quote: "Transparent fees and great support. I finally feel in control of my money.",
    name: "Ananya Iyer",
    role: "Doctor",
    initials: "AI",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title">Loved by investors like you</h2>
        </div>

        <div className="grid-3">
          {testimonials.map((t) => (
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
