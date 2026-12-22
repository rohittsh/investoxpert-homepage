const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

const projects = [
  { name: "Lodha Bellevue", location: "Sector 54, Gurugram", price: "₹ 2.4 Cr onwards", badge: "Luxury" },
  { name: "DLF The Crest", location: "Sector 54, Gurugram", price: "₹ 3.1 Cr onwards", badge: "New Launch" },
  { name: "Emaar Gurgaon Greens", location: "Sector 102, Gurugram", price: "₹ 1.8 Cr onwards", badge: "Premium" },
  { name: "Sobha City", location: "Sector 108, Gurugram", price: "₹ 2.9 Cr onwards", badge: "High ROI" },
];

export default function FeaturedProjects() {
  return (
    <section id="featured" className="section">
      <div className="container">
        <div className="featured-head">
          <div>
            <span className="eyebrow">Feature Projects</span>
            <h2 className="section-title">Featured Projects in Gurgaon</h2>
            <p className="section-subtitle">Curated opportunities matching your search.</p>
          </div>

          <div className="filters">
            {filters.map((f, i) => (
              <button key={f} className={`chip ${i === 0 ? "chip--active" : ""}`}>
                {f}
              </button>
            ))}
            <a href="#featured" className="link-arrow">View All Projects →</a>
          </div>
        </div>

        <div className="grid-4">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div className="project__image">
                <span className="project__badge">{p.badge}</span>
              </div>
              <div className="project__body">
                <h3 className="project__name">{p.name}</h3>
                <p className="project__meta">{p.location}</p>
                <p className="project__price">{p.price}</p>
                <a href="#featured" className="btn btn--primary">View Details</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
