import HeroSearch from "./HeroSearch";

// Server Component: the static copy is rendered on the server.
// Only the search tabs (HeroSearch) need client-side state.
export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <p className="hero__eyebrow">Trusted by 10,000+ property buyers</p>
        <h1 className="hero__title">India’s</h1>
        <p className="hero__highlight">
          <span>#1</span> Real Estate Partner
        </p>
        <p className="hero__text">
          We don’t just help you find a property. From identifying high-potential
          opportunities to supporting you beyond the purchase, InvestoXpert brings
          the expertise needed to help you invest with confidence all across India.
        </p>
        <HeroSearch />
      </div>
    </section>
  );
}
