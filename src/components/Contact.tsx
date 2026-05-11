import { useState, useEffect } from 'react';
import AOS from 'aos';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    AOS.refresh();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">Contact</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          Let's Work Together
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Have a project in mind? I'd love to hear about it. Let's build something great.
        </p>

        <div className={styles.grid}>
          <div className={styles.info} data-aos="fade-right" data-aos-delay="100">
            <h3 className={styles.infoTitle}>Get In Touch</h3>
            <p className={styles.infoText}>
              I'm currently open to new opportunities. Whether you have a project, a
              collaboration, or just want to say hello — my inbox is always open.
            </p>

            <div className={styles.contactItems}>
              {[
                { icon: <FiMail size={18} />, label: 'Email', value: personalInfo.email },
                { icon: <FiPhone size={18} />, label: 'Phone', value: personalInfo.phone },
                { icon: <FiMapPin size={18} />, label: 'Location', value: personalInfo.location },
              ].map(({ icon, label, value }) => (
                <div key={label} className={styles.contactItem}>
                  <div className={styles.itemIcon}>{icon}</div>
                  <div>
                    <div className={styles.itemLabel}>{label}</div>
                    <div className={styles.itemValue}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.socials}>
              {[
                { href: personalInfo.github, icon: <FiGithub size={20} />, label: 'GitHub' },
                { href: personalInfo.linkedin, icon: <FiLinkedin size={20} />, label: 'LinkedIn' },
                { href: personalInfo.twitter, icon: <FiTwitter size={20} />, label: 'Twitter' },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label className={styles.label}>Your Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration"
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={6}
                  required
                  className={styles.textarea}
                />
              </div>

              <motion.button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === 'sending' || status === 'sent'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'sending' && (
                  <span className={styles.spinner} />
                )}
                {status === 'sent' ? (
                  '✓ Message Sent!'
                ) : status === 'sending' ? (
                  'Sending...'
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              {status === 'sent' && (
                <motion.div
                  className={styles.successMsg}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thanks! I'll get back to you within 24 hours.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
