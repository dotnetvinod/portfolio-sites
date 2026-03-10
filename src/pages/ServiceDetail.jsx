import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/servicesData';
import { Database, Search, FileText, Users, MonitorSmartphone, CheckCircle, ArrowRight } from 'lucide-react';

const iconMap = {
  Database: Database,
  Search: Search,
  FileText: FileText,
  Users: Users,
  MonitorSmartphone: MonitorSmartphone
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData[id];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const IconComponent = iconMap[service.iconName];

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      {/* Hero Section */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '400px', height: '400px', background: 'var(--accent-primary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IconComponent size={24} />
            </div>
            <span style={{ fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>Service Overview</span>
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', maxWidth: '800px' }}>
            {service.title}
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: '1.25rem', color: 'var(--accent-secondary)', fontWeight: '500' }}>
            {service.tagline}
          </motion.p>
        </div>
      </section>

      {/* Main Content View */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '4rem', alignItems: 'flex-start' }}>
            
            {/* Left Column - Details */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.div variants={fadeInUp} style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Overview</h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  {service.overview}
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Key Features</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                  {service.features.map((feature, i) => (
                    <div key={i} className="glass" style={{ padding: '1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <CheckCircle size={24} style={{ color: 'var(--success)', flexShrink: 0 }} />
                      <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Benefits & CTA */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)', position: 'sticky', top: 'calc(var(--header-height) + 2rem)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Business Benefits</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
                {service.benefits.map((benefit, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'var(--text-secondary)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)', marginTop: '8px', flexShrink: 0 }} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Need this service?</h4>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  Let's discuss how we can tailor our {service.title} to your specific business requirements.
                </p>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Request Consultation <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      
      {/* For Responsive Layout */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 992px) {
          div[style*="grid-template-columns: 1fr 350px"] { grid-template-columns: 1fr !important; gap: 3rem !important; }
          div[style*="top: calc("] { position: relative !important; top: 0 !important; }
        }
      `}} />
    </div>
  );
};

export default ServiceDetail;
