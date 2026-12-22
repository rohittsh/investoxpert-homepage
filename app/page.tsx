import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Developers from "@/components/Developers";
import FeaturedProjects from "@/components/FeaturedProjects";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

// Server Component by default: rendered on the server (SSR/SSG) and streamed to the client.
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Developers />
        <FeaturedProjects />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
