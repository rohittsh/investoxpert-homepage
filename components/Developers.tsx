const developers = ["Palm Olympia", "M3M", "LODHA", "DLF", "SOBHA", "OMAXE", "EMAAR"];

export default function Developers() {
  return (
    <section className="developers" aria-label="Our trusted developers">
      <div className="container developers__inner">
        <p className="developers__label">Our trusted developers</p>
        {developers.map((name) => (
          <span key={name} className="developers__logo">
            {name}
          </span>
        ))}
        <span className="developers__more">& 50+ More</span>
      </div>
    </section>
  );
}
