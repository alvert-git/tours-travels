import { ChevronDown, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useLocation } from "react-router";
import { contact } from "../data/contact";
import { tours } from "../data/tours";
import { emptySearch, MAX_PERSONS, today } from "../lib";
import { Stepper } from "./Stepper";

/** Passed as router state by pages that want to start the message for the visitor. */
export interface ContactState {
  message: string;
  tourId?: string;
  start?: string;
  persons?: number;
}

interface ContactProps {
  /** Adds a title above the form, for pages without one of their own */
  formTitle?: boolean;
}

function ContactForm({ prefill, formTitle }: ContactProps & { prefill: ContactState | null }) {
  const [persons, setPersons] = useState(prefill?.persons ?? emptySearch.persons);
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    // TODO: POST to the backend once the contact endpoint exists.
    setSubmitted(true);
  }

  return (
    <form onSubmit={submit} aria-label="Contact us">
      {formTitle && (
        <div className="wide contact-form-head">
          <h2>Send us a message</h2>
          <p>Share a few details and we will help you plan the rest.</p>
        </div>
      )}
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="wide contact-tour">
        Which tour?
        <select name="tour" defaultValue={prefill?.tourId ?? ""}>
          <option value="">I am not sure yet</option>
          {tours.map((tour) => (
            <option key={tour.id} value={tour.id}>
              {tour.name}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden />
      </label>
      <label>
        <span>
          Start date <small>Optional</small>
        </span>
        <input name="start" type="date" min={today()} defaultValue={prefill?.start} />
      </label>
      <div className="contact-persons">
        <Stepper label="Travellers" value={persons} max={MAX_PERSONS} onChange={setPersons} />
        <input type="hidden" name="persons" value={persons} />
      </div>
      <label className="wide">
        Your message
        <textarea
          name="message"
          rows={5}
          placeholder="What would you like to see? Anything we should know?"
          defaultValue={prefill?.message}
          required
        />
      </label>
      <button type="submit" className="button">
        Send message <Send aria-hidden />
      </button>
      <div className="wide" role="status">
        {submitted && (
          <p className="contact-notice">
            <Info aria-hidden /> This is a design preview, so your message was not sent.
          </p>
        )}
      </div>
    </form>
  );
}

/** Contact details beside the enquiry form. */
export function Contact({ formTitle }: ContactProps) {
  const prefill = useLocation().state as ContactState | null;

  return (
    <div className="contact">
      <div className="contact-panel">
        <h2>Want a trip of your own?</h2>
        <p>Tell us when you are coming, who is with you and what you want to see. We will help you shape a route through Nepal.</p>
        <address>
          <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
            <Phone aria-hidden /> {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail aria-hidden /> {contact.email}
          </a>
          <span>
            <MapPin aria-hidden /> {contact.address}
          </span>
        </address>
      </div>
      {/* A new prefill starts a new form. Moving around the page keeps what was typed. */}
      <ContactForm key={JSON.stringify(prefill)} prefill={prefill} formTitle={formTitle} />
    </div>
  );
}
