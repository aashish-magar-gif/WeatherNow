import { useState } from "react";
import { Mail, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <main className="contact-page">
      <div className="contact-container">
        <span className="section-badge">
          <Mail size={16} /> GET IN TOUCH
        </span>

        <h1>Contact Us</h1>

        <p className="contact-description">
          Have a question or feedback about WeatherNow? 
          Send us a message using the form below.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            <Send size={17} />
            Send Message
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Thank you! Your message has been submitted successfully.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default Contact;