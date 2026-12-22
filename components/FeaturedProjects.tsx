const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

const projects = [
  { name: "The Grand Boulevard", location: "Golf Course Road, Gurugram", price: "From ₹ 2.4 Cr", badge: "Luxury", theme: "dusk" },
  { name: "Central Green Residences", location: "Sector 54, Gurugram", price: "From ₹ 1.8 Cr", badge: "New Launch", theme: "green" },
  { name: "Skyline One", location: "Dwarka Expressway, Gurugram", price: "From ₹ 1.2 Cr", badge: "Premium", theme: "sky" },
  { name: "Palm Court", location: "Sector 102, Gurugram", price: "From ₹ 95 L", badge: "High ROI", theme: "sunset" },
];

export default function FeaturedProjects() {
  return (
    <section id="featured" className="section">
      <div className="container">
        <div className="featured-head">
          <div>
            <span className="eyebrow">Featured Projects</span>
            <h2 className="section-title">Featured Projects in Gurgaon</h2>
            <p className="section-subtitle">Explore selected properties across Gurugram. Pricing shown is indicative.</p>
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
              <div className={`project__image project__image--${p.theme}`}>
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
