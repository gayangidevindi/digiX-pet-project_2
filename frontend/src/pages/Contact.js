import React, { useState, useEffect } from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPaperclip,
  FaStar,
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    attachment: null,
    contactTime: "",
    rating: 3,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "attachment") {
      setFormData((prev) => ({ ...prev, attachment: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    if (
      formData.attachment &&
      ![
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ].includes(formData.attachment.type)
    ) {
      newErrors.attachment = "Invalid file type. PDF or DOC/DOCX only.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setToast(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      attachment: null,
      contactTime: "",
      rating: 3,
    });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="contact-container">
      <header className="contact-header">
        <h1 className="gradient-text">Contact Us</h1>
        <p>Have questions or feedback? We're here to help.</p>
      </header>

      <div className="contact-content">
        {/* Office Info */}
        <div className="contact-info">
          <h2>Our Office</h2>
          <p>
            <strong>Address:</strong> 123 Tech Street, Colombo, Sri Lanka
          </p>
          <p>
            <strong>Email:</strong> support@digix.com
          </p>
          <p>
            <strong>Phone:</strong> +1 234 567 890
          </p>
          <h2>Follow Us</h2>
          <div className="social-links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Twitter"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </label>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && <span className="error">{errors.subject}</span>}
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && (
                <span className="error">{errors.message}</span>
              )}
            </label>

            <label>
              Preferred Contact Time
              <input
                type="datetime-local"
                name="contactTime"
                value={formData.contactTime}
                onChange={handleChange}
              />
            </label>

            <label>
              Rate Your Experience ({formData.rating}/5)
              <input
                type="range"
                name="rating"
                min="1"
                max="5"
                value={formData.rating}
                onChange={handleChange}
              />
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < formData.rating ? "star filled" : "star"}
                  />
                ))}
              </div>
            </label>

            <label className="attachment-label">
              <FaPaperclip /> Attach CV/Document
              <input type="file" name="attachment" onChange={handleChange} />
              {errors.attachment && (
                <span className="error">{errors.attachment}</span>
              )}
            </label>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="map-section">
        <div className="map-info">
          <h3>📍 Find Us Easily</h3>
          <p>We’re located in the heart of Colombo, Sri Lanka.</p>
        </div>
        <iframe
          title="Company Location"
          src="https://maps.google.com/maps?q=123%20Tech%20Street,%20Silicon%20City&t=&z=13&ie=UTF8&iwloc=&output=embed"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      {/* Modal */}
      {submitted && (
        <div className="modal-backdrop" onClick={() => setSubmitted(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Message Sent!</h2>
            <p>Thank you for reaching out. We will get back to you soon.</p>
            <button className="close-modal" onClick={() => setSubmitted(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && <div className="toast">✅ Message sent successfully!</div>}
    </div>
  );
}
