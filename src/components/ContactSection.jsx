
import { useState } from 'react';
import { ArrowUpRight, MapPin, Mail, Phone, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ContactSection() {
  const { cartItems } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-intro">
          <span className="section-eyebrow">LET'S CREATE SOMETHING GREAT</span>
          <h2>Have a project in <span>mind?</span></h2>
          <p>
            Tell us about your exhibition requirements.
            Our team can help turn your ideas into an engaging
            exhibition experience.
          </p>

          <div className="contact-info">
            <div>
              <Mail size={19} />
              <span>
                <small>EMAIL</small>
                <strong>Contact our team</strong>
              </span>
            </div>

            <div>
              <Phone size={19} />
              <span>
                <small>PHONE</small>
                <strong>Let's discuss your project</strong>
              </span>
            </div>

            <div>
              <MapPin size={19} />
              <span>
                <small>SERVICES</small>
                <strong>Exhibition design & build</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <CheckCircle size={48} />
              <h3>Enquiry details captured!</h3>
              <p>
                This is a frontend demo confirmation.
                Your information has not been sent to Builder Exhibitions.
                Connect an email service or backend to receive real enquiries.
              </p>
              <button onClick={() => setSubmitted(false)}>
                Submit another enquiry
              </button>
            </div>
          ) : (
            <>
              <div className="contact-form-heading">
                <span className="section-eyebrow">PROJECT ENQUIRY</span>
                <h3>Tell us what you need.</h3>
              </div>

              {cartItems.length > 0 && (
                <div className="contact-selected-designs">
                  <strong>Selected designs</strong>
                  {cartItems.map((item) => (
                    <p key={item.cartId}>
                      {item.name} — {item.size}, {item.finish}, {item.color}
                      {' '}({item.quantity} booth(s))
                    </p>
                  ))}
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-fields">
                  <label>
                    Full name *
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      required
                    />
                  </label>

                  <label>
                    Email address *
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>

                  <label>
                    Phone number *
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your contact number"
                      pattern="[0-9+\s()-]{7,20}"
                      required
                    />
                  </label>

                  <label>
                    Company name
                    <input
                      type="text"
                      name="company"
                      placeholder="Your company"
                    />
                  </label>

                  <label>
                    Exhibition type
                    <select name="exhibitionType" defaultValue="" required>
                      <option value="" disabled>Select industry</option>
                      <option>Pharmaceutical</option>
                      <option>Food Industry</option>
                      <option>Glass Industry</option>
                      <option>Electrical & Electronics</option>
                      <option>Engineering & Machinery</option>
                      <option>Paper Industries</option>
                      <option>Agriculture</option>
                      <option>Multiple Industries</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label>
                    Event date
                    <input type="date" name="eventDate" />
                  </label>

                  <label className="contact-full-width">
                    Event location
                    <input
                      type="text"
                      name="location"
                      placeholder="City / Exhibition venue"
                    />
                  </label>

                  <label className="contact-full-width">
                    Project requirements *
                    <textarea
                      name="requirements"
                      rows="4"
                      placeholder="Tell us about your booth size, design ideas and requirements..."
                      required
                    />
                  </label>
                </div>

                <button type="submit" className="contact-submit">
                  Submit Enquiry <ArrowUpRight size={18} />
                </button>

                <p className="contact-privacy-note">
                  This demonstration form does not transmit your information.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
