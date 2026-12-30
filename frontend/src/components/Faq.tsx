import { Plus } from "lucide-react";
import { faqs } from "../data/faqs";

export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <h2 id="faq-title">Questions, answered</h2>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.id} name="faq" open={index === 0}>
              <summary>
                <h3>{faq.question}</h3>
                <Plus aria-hidden />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
