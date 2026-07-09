import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheckCircle, FiDownload } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const { email, phone, location, github, linkedin, resumeUrl } = portfolioData.personalInfo;
  
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email address.';
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!form.message.trim()) newErrors.message = 'Message is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Construct pre-filled mailto URL redirection
    const mailtoRecipient = email;
    const mailtoSubject = encodeURIComponent(form.subject);
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    const mailtoUrl = `mailto:${mailtoRecipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Open mail client
    window.location.href = mailtoUrl;

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            className="title-line"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Have a question, project proposal, or opportunity? Drop me a message below.
          </motion.p>
        </div>

        <div className="contact-grid">
          {/* Left Side: Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="contact-info-panel"
          >
            <h3 style={{ fontSize: '1.5rem' }}>
              Contact Details
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
              Feel free to reach out directly via phone or email, or connect with me on LinkedIn and GitHub. I typically reply within 24 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              {/* Email Card */}
              <div className="contact-card">
                <span className="contact-card-icon flex-center">
                  <FiMail size={18} />
                </span>
                <div>
                  <h4 className="contact-card-title">
                    Email Address
                  </h4>
                  <a href={`mailto:${email}`} className="contact-card-link" style={{ wordBreak: 'break-all' }}>
                    {email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="contact-card">
                <span className="contact-card-icon flex-center">
                  <FiPhone size={18} />
                </span>
                <div>
                  <h4 className="contact-card-title">
                    Phone Number
                  </h4>
                  <a href={`tel:${phone}`} className="contact-card-link">
                    {phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="contact-card">
                <span className="contact-card-icon flex-center">
                  <FiMapPin size={18} />
                </span>
                <div>
                  <h4 className="contact-card-title">
                    Location
                  </h4>
                  <span style={{ display: 'block', marginTop: '0.25rem', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
                    {location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Icons & CV */}
            <div className="contact-footer-actions">
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link flex-center"
                  aria-label="GitHub"
                >
                  <FiGithub size={18} />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link flex-center"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin size={18} />
                </a>
              </div>
              
              <a
                href={resumeUrl}
                download="Sabhavath_Vinod_Kumar_Resume.pdf"
                className="btn btn-secondary"
              >
                <FiDownload /> Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Side: Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="form-panel"
          >
            <div className="form-box">
              <h3 className="form-title">
                Send Message
              </h3>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group-row">
                  {/* Name Input */}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="error-msg">{errors.name}</span>}
                  </div>

                  {/* Email Input */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <span className="error-msg">{errors.email}</span>}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'error' : ''}`}
                    placeholder="Project Inquiry / Job Opening"
                  />
                  {errors.subject && <span className="error-msg">{errors.subject}</span>}
                </div>

                {/* Message Input */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={`form-input ${errors.message ? 'error' : ''}`}
                    style={{ resize: 'vertical' }}
                    placeholder="How can I help you?"
                  />
                  {errors.message && <span className="error-msg">{errors.message}</span>}
                </div>

                {/* Submit button / Alerts */}
                <div style={{ marginTop: '0.5rem' }}>
                  <AnimatePresence mode="wait">
                    {submitSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="success-alert"
                      >
                        <FiCheckCircle size={18} style={{ flexShrink: 0 }} />
                        <span>Thank you! Your message was sent successfully.</span>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        className="submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner"></span>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message <FiSend />
                          </>
                        )}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
