const developers = ["DLF", "LODHA", "SOBHA", "EMAAR", "M3M", "OMAXE", "GODREJ"];

export default function Developers() {
  return (
    <section className="developers" aria-label="Our trusted developers">
      <div className="container developers__inner">
        <p className="developers__label">Explore leading developers</p>
        {developers.map((name) => (
          <span key={name} className="developers__logo">
            {name}
          </span>
        ))}
        <span className="developers__more">More options</span>
      </div>
    </section>
  );
}
