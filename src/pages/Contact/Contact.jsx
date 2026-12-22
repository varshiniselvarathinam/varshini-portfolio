
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile, socialLinks } from "../../data/portfolio";

function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState("");
  const [draftUrl, setDraftUrl] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("Please fill in all the fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus("Please enter a message with at least 10 characters.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      setStatus(
        "Your message is ready. Open the draft below in your email app, then press Send."
      );
      setDraftUrl(mailtoUrl);
      return;
    }

    setLoading(true);
    setStatus("");
    setDraftUrl("");

    try {

      await emailjs.send(
        serviceID,
        templateID,
        {
          to_email: profile.email,
          from_name: trimmedName,
          reply_to: trimmedEmail,
          message: trimmedMessage
        },
        publicKey
      );

      setStatus("Your message was sent successfully!");

      setName("");
      setEmail("");
      setMessage("");
      setDraftUrl("");

    } catch (error) {
      console.error("EmailJS contact form delivery failed:", error);
      setStatus(
        "Automatic delivery failed. Try again or use the email link above."
      );
      setDraftUrl(mailtoUrl);

    } finally {

      setLoading(false);

    }
  };

  return (
    <section id="contact" className="contact-section">

      <p className="section-label">CONTACT ME</p>

      <h2>
        Let's get in <span>touch.</span>
      </h2>

      <p className="contact-description">
        Have an opportunity or want to connect?
        Feel free to send me a message.
      </p>

      <a className="contact-email" href={`mailto:${profile.email}`}>
        Email me
      </a>

      <div className="contact-container">

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="contact-name">Full Name</label>

          <input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setDraftUrl("");
              setStatus("");
            }}
            autoComplete="name"
            required
          />

          <label htmlFor="contact-email">Email Address</label>

          <input
            id="contact-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setDraftUrl("");
              setStatus("");
            }}
            autoComplete="email"
            required
          />

          <label htmlFor="contact-message">Message</label>

          <textarea
            id="contact-message"
            placeholder="Write your message..."
            rows="5"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setDraftUrl("");
              setStatus("");
            }}
            minLength={10}
            required
          />

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          )}

          {draftUrl && (
            <a className="primary-button email-draft-link" href={draftUrl}>
              Open email draft
            </a>
          )}

        </form>

        <div className="social-section">

          <h3>Connect with me</h3>

          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.name} ↗
            </a>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Contact;
