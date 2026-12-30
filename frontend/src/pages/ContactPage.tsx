import { useEffect } from "react";
import { Contact } from "../components/Contact";
import { Header } from "../components/Header";
import { QuestionList } from "../components/QuestionList";
import { faqs } from "../data/faqs";

export function ContactPage() {
  useEffect(() => {
    document.title = "Contact us | GoAway";
  }, []);

  return (
    <>
      <div className="cover cover-short cover-under">
        <img className="cover-image" src="/images/boudhanath-wide.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>Contact us</h1>
          <p>Ask a question, or tell us about the trip you have in mind.</p>
        </div>
      </div>
      <main>
        <section className="section contact-over" aria-label="Contact details and form">
          <Contact formTitle />
        </section>
        <section className="section" aria-labelledby="answers-title">
          <div className="section-head">
            <h2 id="answers-title">Quick answers</h2>
            <p>The things people ask us most before they book.</p>
          </div>
          <QuestionList questions={faqs} />
        </section>
      </main>
    </>
  );
}
