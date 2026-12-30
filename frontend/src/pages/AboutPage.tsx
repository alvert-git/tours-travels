import { useEffect } from "react";
import { Link } from "react-router";
import { Header } from "../components/Header";
import { Stats } from "../components/Stats";

// Placeholder content. Check these promises against how the company really works.
const promises = [
  {
    title: "The price is on the page",
    text: "Every tour shows its price per person, and the total for your group, before you talk to anyone.",
  },
  {
    title: "What it leaves out is there too",
    text: "Flights, visas, insurance and tips are listed next to what is included, so nothing surprises you later.",
  },
  {
    title: "Time to adjust to altitude",
    text: "Our Everest trek has two days set aside just for this. On any high route, if your body needs longer, the view can wait.",
  },
  {
    title: "More than the famous mountain",
    text: "Old squares, lakes, monasteries and jungle get the same care as the trek to Everest.",
  },
];

const steps = [
  { title: "Choose a tour", text: "Search by your dates and group size, or browse until something catches you." },
  { title: "Tell us about you", text: "Send your dates, who is coming and anything you are unsure about." },
  { title: "Settle the details", text: "We go through the route, the season and what to pack, and change what does not suit you." },
  { title: "Set off", text: "You arrive in Nepal knowing where you are sleeping and what comes next." },
];

export function AboutPage() {
  useEffect(() => {
    document.title = "About us | GoAway";
  }, []);

  return (
    <>
      <div className="cover cover-short">
        <img className="cover-image" src="/images/namobuddha-wide.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>About us</h1>
          <p>We plan trips in Nepal, and only in Nepal.</p>
        </div>
      </div>
      <main>
        <Stats />
        <section className="section about">
          <img src="/images/everest-trail-wide.jpg" alt="Stupa on a hillside trail with snow-covered Himalayan peaks behind" />
          <div>
            <h2>One country, seen properly</h2>
            <p>
              In a single week in Nepal you can stand in a centuries-old square, row across a still lake and wake up below
              an eight-thousand-metre peak. It is easy to rush all of it.
            </p>
            <p>
              GoAway exists to slow that down. We put together treks, heritage walks, lakeside days and wildlife trips that fit
              the time you really have, and leave room for the tea stops.
            </p>
          </div>
        </section>
        <section className="section" aria-labelledby="promises-title">
          <div className="section-head">
            <h2 id="promises-title">What you can count on</h2>
            <p>Four things we hold to on every trip, long or short.</p>
          </div>
          <ul className="promises">
            {promises.map((promise) => (
              <li key={promise.title}>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="section about steps">
          <div>
            <h2>How a trip comes together</h2>
            <ol className="itinerary">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="itinerary-day">Step {index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <img src="/images/phewa-lake-wide.jpg" alt="Colourful wooden boats moored on Phewa Lake" loading="lazy" />
        </section>
        <section className="section">
          <div className="article-cta about-cta">
            <h2>Tell us what you want to see</h2>
            <p>A rough idea and a month is enough to start.</p>
            <div>
              <Link className="button" to="/contact">
                Contact us
              </Link>
              <Link to="/tours">See all tours</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
