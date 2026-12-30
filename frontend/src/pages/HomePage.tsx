import { useEffect } from "react";
import { useNavigate } from "react-router";
import { About } from "../components/About";
import { Blogs } from "../components/Blogs";
import { Contact } from "../components/Contact";
import { Faq } from "../components/Faq";
import { Gallery } from "../components/Gallery";
import { Hero } from "../components/Hero";
import { PopularTours } from "../components/PopularTours";
import { Reviews } from "../components/Reviews";
import type { SearchBarProps } from "../components/SearchBar";
import { Tours } from "../components/Tours";
import { tripAddress } from "../lib";

export function HomePage({ search, onChange }: Omit<SearchBarProps, "onSearch">) {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "GoAway | Tours and treks in Nepal";
  }, []);

  return (
    <>
      <Hero search={search} onChange={onChange} onSearch={() => navigate(tripAddress(search))} />
      <main>
        <PopularTours />
        <Tours />
        <Gallery />
        <Reviews />
        <Blogs />
        <Faq />
        <About />
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="section-head">
            <h2 id="contact-title">Plan your trip with us</h2>
            <p>Send us your idea, however rough, and we will take it from there.</p>
          </div>
          <Contact />
        </section>
      </main>
    </>
  );
}
