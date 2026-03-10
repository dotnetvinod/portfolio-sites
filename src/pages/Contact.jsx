import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Linkedin, Facebook } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      {/* Page Header */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: '-50%', left: '-10%', width: '500px', height: '500px', background: 'var(--accent-secondary)', filter: 'blur(150px)', opacity: 0.1, borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
            Get in <span className="text-gradient">Touch</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Ready to accelerate your business with data-driven research? Let's discuss your requirements today.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding" style={{ position: 'relative' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'flex-start' }}>
            
            {/* Contact Information */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ position: 'sticky', top: '100px' }}>
              <motion.div variants={fadeInUp} style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Contact Information</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Our team is always ready to assist you. Reach out via email or give us a call directly.</p>
              </motion.div>

              <motion.div variants={staggerContainer} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Phone</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>+91 8691863897</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Email</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>avinash@fortuneresearch.co.in</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Headquarters</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>Global Operations<br/>India</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Socials */}
              <motion.div variants={fadeInUp} style={{ marginTop: '3rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href="#" style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-primary)'; e.currentTarget.style.borderColor = 'var(--accent-primary)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-tertiary)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
                    <Linkedin size={20} />
                  </a>
                  <a href="#" style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-primary)'; e.currentTarget.style.borderColor = 'var(--accent-primary)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-tertiary)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
                    <Facebook size={20} />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass" style={{ padding: '3rem', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name *</label>
                    <input type="text" required placeholder="John Doe" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address *</label>
                    <input type="email" required placeholder="john@company.com" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                   <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Company</label>
                    <input type="text" placeholder="Your Company Ltd." style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Service Needed</label>
                  <select defaultValue="general" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none', appearance: 'none' }}>
                    <option value="general">General Inquiry</option>
                    <option value="database">Database Solution</option>
                    <option value="research">Research Solution</option>
                    <option value="cv">CV Formatting</option>
                    <option value="recruitment">Recruitment Support</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Message *</label>
                  <textarea required rows="5" placeholder="Tell us about your requirements..." style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'var(--bg-primary)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}></textarea>
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button type="submit" disabled={formStatus === 'submitting'} className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                    {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
                    {formStatus === 'submitting' && 'Sending...'}
                    {formStatus === 'success' && 'Message Sent Successfully!'}
                  </button>
                </div>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* For Responsive Layout */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 992px) {
          div[style*="grid-template-columns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; gap: 4rem !important; }
          div[style*="top: 100px"] { position: relative !important; top: 0 !important; }
        }
        @media (max-width: 768px) {
          form div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
};

export default Contact;
