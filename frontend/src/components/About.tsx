import { Link } from "react-router";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <img src="/images/prayer-wheels.jpg" alt="Row of bronze prayer wheels under colourful prayer flags" loading="lazy" />
      <div>
        <h2 id="about-title">Nepal, at the pace it deserves</h2>
        <p>
          There is more here than one famous mountain. GoAway brings together treks, heritage walks, lakeside days and
          wildlife trips, so you can build a journey around the time you have.
        </p>
        <p>Pick your dates, see which tours fit, and know the price for your whole group before you get in touch.</p>
        <Link className="button" to="/about">
          More about us
        </Link>
      </div>
    </section>
  );
}
