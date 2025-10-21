import React, { useEffect, useState } from "react";
import "./About.css";

export default function About() {
  const [stats, setStats] = useState({
    products: 0,
    customers: 0,
    years: 0,
  });

  const [showCareers, setShowCareers] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", cv: null });
  const [faqOpen, setFaqOpen] = useState(null);

  // Counter animation
  useEffect(() => {
    const target = { products: 3500, customers: 1250, years: 12 };
    const interval = setInterval(() => {
      setStats((prev) => {
        const next = { ...prev };
        let done = true;
        Object.keys(prev).forEach((key) => {
          if (prev[key] < target[key]) {
            next[key] = prev[key] + Math.ceil(target[key] / 50);
            if (next[key] > target[key]) next[key] = target[key];
            done = false;
          }
        });
        if (done) clearInterval(interval);
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // ✅ Updated image paths using process.env.PUBLIC_URL
  const team = [
    { 
      name: "Alice Johnson", 
      role: "CEO", 
      image: `${process.env.PUBLIC_URL}/images/team1.webp`, 
      bio: "Visionary leader with 15 years of experience delivering cutting-edge digital devices worldwide." 
    },
    { 
      name: "Sanath De Silva", 
      role: "CTO", 
      image: `${process.env.PUBLIC_URL}/images/team2.webp`, 
      bio: "Tech strategist focusing on mobile, laptop, and TV innovations." 
    },
    { 
      name: "Leesa Mark", 
      role: "Head of Marketing", 
      image: `${process.env.PUBLIC_URL}/images/team3.webp`, 
      bio: "Creative mind behind successful product launches and digital marketing campaigns." 
    },
  ];

  const careers = [
    { title: "Product Designer", location: "Remote / New York", description: "Design intuitive mobile and laptop interfaces for global users." },
    { title: "Hardware Engineer", location: "London", description: "Develop high-performance components for TVs and laptops." },
    { title: "Marketing Specialist", location: "Remote", description: "Drive campaigns for our digital device product lines." },
  ];

  const timeline = [
    { year: "2012", event: "Company founded with a vision to redefine digital devices." },
    { year: "2015", event: "Launched first flagship smartphone series." },
    { year: "2018", event: "Expanded into laptops and smart TVs." },
    { year: "2022", event: "Surpassed 1 million happy customers worldwide." },
  ];

  const faqs = [
    { q: "What digital devices do you offer?", a: "We offer smartphones, laptops, smart TVs, and other consumer electronics." },
    { q: "Do you provide after-sales support?", a: "Yes, we provide warranty and support services for all products." },
    { q: "Where can I buy your products?", a: "Products are available online and in authorized retail stores globally." },
  ];

  const values = [
    { title: "Innovation", desc: "We continuously create smart and reliable digital devices." },
    { title: "Quality", desc: "Every product is tested to meet the highest performance standards." },
    { title: "Customer Satisfaction", desc: "We prioritize our customers’ experience and support." },
  ];

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${selectedJob.title}!\nName: ${formData.name}\nEmail: ${formData.email}`);
    setFormData({ name: "", email: "", phone: "", cv: null });
    setSelectedJob(null);
  };

  return (
    <div className="about-container">
      <header className="about-header">
        <h1>About DigiX Devices</h1>
        <p>We create innovative smartphones, laptops, and smart TVs for a smarter world.</p>
      </header>

      <section className="about-mission">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>To deliver high-quality digital devices that enhance everyday life with innovation and reliability.</p>
        </div>
        <div className="mission-content">
          <h2>Our Vision</h2>
          <p>To be a global leader in consumer electronics, making technology accessible and user-friendly.</p>
        </div>
      </section>

      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <div key={i} className="value-card">
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-stats">
        <div className="stat-card"><h3>{stats.products}+</h3><p>Devices Sold</p></div>
        <div className="stat-card"><h3>{stats.customers}+</h3><p>Happy Customers</p></div>
        <div className="stat-card"><h3>{stats.years}+</h3><p>Years in Business</p></div>
      </section>

      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {team.map((member, i) => (
            <div className="team-card" key={i}>
              <div className="team-image-wrapper">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p className="bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="timeline-section">
        <h2>Our Journey</h2>
        <ul className="timeline">
          {timeline.map((item, i) => (
            <li key={i}>
              <span className="year">{item.year}</span>
              <p>{item.event}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
              >
                {f.q}
              </button>
              {faqOpen === i && (
                <p className="faq-answer">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>Join Our Journey</h2>
        <p>We are always looking for talented individuals to help us innovate in digital devices.</p>
        <button className="cta-btn" onClick={() => setShowCareers(true)}>Explore Careers</button>
      </section>

      {showCareers && (
        <div className="modal-backdrop" onClick={() => setShowCareers(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Current Openings</h2>
            <ul className="career-list">
              {careers.map((job, idx) => (
                <li key={idx} className="career-item">
                  <h3>{job.title}</h3>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p>{job.description}</p>
                  <button className="apply-btn" onClick={() => setSelectedJob(job)}>Apply Now</button>
                </li>
              ))}
            </ul>
            <button className="close-modal" onClick={() => setShowCareers(false)}>Close</button>
          </div>
        </div>
      )}

      {selectedJob && (
        <div className="modal-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {selectedJob.title}</h2>
            <form className="application-form" onSubmit={handleFormSubmit}>
              <label>Full Name<input type="text" name="name" value={formData.name} onChange={handleFormChange} required /></label>
              <label>Email<input type="email" name="email" value={formData.email} onChange={handleFormChange} required /></label>
              <label>Phone Number<input type="text" name="phone" value={formData.phone} onChange={handleFormChange} required /></label>
              <label>Upload CV<input type="file" name="cv" onChange={handleFormChange} accept=".pdf,.doc,.docx" required /></label>
              <button type="submit" className="submit-btn">Submit Application</button>
              <button type="button" className="close-modal" onClick={() => setSelectedJob(null)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
