import React, { useState } from "react";
import { FaMobileAlt, FaLaptop, FaTv, FaTools, FaShieldAlt, FaCogs, FaHeadset } from "react-icons/fa";
import "./Services.css";

export default function Services() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", device: "" });

  const services = [
    { icon: <FaMobileAlt />, title: "Smartphone Repair", desc: "Screen replacement, battery issues, camera repair, and more for all major brands." },
    { icon: <FaLaptop />, title: "Laptop & PC Services", desc: "Hardware upgrades, diagnostics, virus removal, and complete repair services." },
    { icon: <FaTv />, title: "Smart TV Solutions", desc: "Software updates, screen replacement, connectivity fixes, and troubleshooting." },
    { icon: <FaTools />, title: "Device Customization", desc: "Personalize your devices with skins, accessories, and software tweaks." },
    { icon: <FaShieldAlt />, title: "Warranty & Protection", desc: "Comprehensive warranty plans and accidental damage protection for all devices." },
    { icon: <FaCogs />, title: "Software & OS Updates", desc: "Ensure your devices are running the latest software for optimal performance." },
    { icon: <FaHeadset />, title: "Customer Support", desc: "Expert advice and support for device setup, troubleshooting, and product guidance." },
  ];

  const pricingPlans = [
    { name: "Basic Checkup", price: "Rs.5 000.00", features: ["Diagnostics", "Minor Fixes", "1 Device"] },
    { name: "Standard Repair", price: "Rs.10 000.00", features: ["Screen Replacement", "Battery Replacement", "Software Updates"] },
    { name: "Premium Service", price: "Rs.25 000.00", features: ["Hardware & Software Support", "Multiple Devices", "Extended Warranty"] },
  ];

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Appointment scheduled for ${formData.name}!\nService: ${selectedPlan?.name || "Contact Request"}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nDevice: ${formData.device}`);
    setFormData({ name: "", email: "", phone: "", device: "" });
    setSelectedPlan(null);
    setShowContact(false);
  };

  return (
    <div className="services-container">
      <header className="services-header">
        <h1>Our Services</h1>
        <p>Comprehensive solutions for all your digital devices – smartphones, laptops, TVs, and more.</p>
      </header>

      {/* Services Cards */}
      <section className="services-cards">
        {services.map((service, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </section>

      {/* Service Pricing */}
      <section className="pricing-section">
        <h2>Service Plans</h2>
        <div className="pricing-grid">
          {pricingPlans.map((plan, i) => (
            <div className="pricing-card" key={i}>
              <h3>{plan.name}</h3>
              <p className="price">{plan.price}</p>
              <ul>
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="cta-btn" onClick={() => setSelectedPlan(plan)}>Schedule Appointment</button>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="services-cta">
        <h2>Need Expert Help?</h2>
        <p>Contact our professional technicians today and ensure your devices run smoothly and efficiently.</p>
        <button className="cta-btn" onClick={() => setShowContact(true)}>Contact Us</button>
      </section>

      {/* Appointment Modal */}
      {selectedPlan && (
        <div className="modal-backdrop" onClick={() => setSelectedPlan(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Schedule Appointment: {selectedPlan.name}</h2>
            <form className="appointment-form" onSubmit={handleFormSubmit}>
              <label>
                Full Name
                <input type="text" name="name" value={formData.name} onChange={handleFormChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={formData.email} onChange={handleFormChange} required />
              </label>
              <label>
                Phone Number
                <input type="text" name="phone" value={formData.phone} onChange={handleFormChange} required />
              </label>
              <label>
                Device Type
                <input type="text" name="device" value={formData.device} onChange={handleFormChange} required />
              </label>
              <button type="submit" className="submit-btn">Submit</button>
              <button type="button" className="close-modal" onClick={() => setSelectedPlan(null)}>Cancel</button>
            </form>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContact && (
        <div className="modal-backdrop" onClick={() => setShowContact(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Contact Us</h2>
            <form className="appointment-form" onSubmit={handleFormSubmit}>
              <label>
                Full Name
                <input type="text" name="name" value={formData.name} onChange={handleFormChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={formData.email} onChange={handleFormChange} required />
              </label>
              <label>
                Phone Number
                <input type="text" name="phone" value={formData.phone} onChange={handleFormChange} required />
              </label>
              <label>
                Device Type
                <input type="text" name="device" value={formData.device} onChange={handleFormChange} />
              </label>
              <button type="submit" className="submit-btn">Send Request</button>
              <button type="button" className="close-modal" onClick={() => setShowContact(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
