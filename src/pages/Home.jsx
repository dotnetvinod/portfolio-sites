import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Database, Search, Users, Award, Zap, TrendingUp, ChevronRight } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Home = () => {
  const services = [
    {
      icon: <Database size={32} />,
      title: 'Database Management',
      desc: 'Expert data cleaning, extraction, and migration. We manage complex databases with up to 50 information fields.',
      link: '/services/database-solution'
    },
    {
      icon: <Search size={32} />,
      title: 'B2B Leads & Research',
      desc: 'Deep market research and targeted B2B lead generation across diverse industries including IT, Health, and Finance.',
      link: '/services/research-solution'
    },
    {
      icon: <Users size={32} />,
      title: 'Recruitment Support',
      desc: 'End-to-end recruitment support, LinkedIn candidate sourcing, and long list generation for your HR needs.',
      link: '/services/recruitment'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Digital Marketing',
      desc: 'Modern marketing services including SEO, Social Media Management, and Paid Ad management.',
      link: '/services/digital-marketing'
    }
  ];

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      {/* Hero Section */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '8rem 0 6rem' }}>
        {/* Abstract Background Glow */}
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'var(--accent-primary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '400px', height: '400px', background: 'var(--accent-secondary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
          >
            <motion.div variants={fadeInUp} style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '999px', color: 'var(--accent-primary)', fontWeight: '600', marginBottom: '2rem' }}>
              Premium B2B Data Solutions
            </motion.div>
            
            <motion.h1 variants={fadeInUp} style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Win, Conquer and Lead with <span className="text-gradient">B2B Data!</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
              Empowering businesses through specialized web-based recruitment support, deep market research, and exceptional database solutions.
            </motion.p>
            
            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/services/database-solution" className="btn btn-primary">
                Explore Services
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Let's Talk
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '3rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}
          >
            {[
              { label: 'Industries Served', value: '15+' },
              { label: 'Data Points Tracked', value: '50+' },
              { label: 'Client Satisfaction', value: '99%' },
              { label: 'Global Reach', value: 'Worldwide' }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {stat.value}
                </div>
                <div style={{ color: 'var(--text-muted)', fontWeight: '500' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
              Our Expert Solutions
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Cutting-edge methodologies tailored to elevate your business performance and streamline your operations.
            </motion.p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {services.map((service, i) => (
              <motion.div key={i} variants={fadeInUp} className="card" style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>
                  {service.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1 }}>{service.desc}</p>
                <Link to={service.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: '600', marginTop: 'auto' }}>
                  Learn More <ChevronRight size={18} />
                </Link>
                {/* Hover Glow Effect via CSS */}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Technology-Driven Research</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                At Fortune Research, we blend advanced technology with human expertise to deliver precise, actionable insights. Our approach is deeply client-centric, ensuring every solution is perfectly aligned with your business goals.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
                {[
                  'Innovative and scalable solutions',
                  'Seamless collaboration and transparent processes',
                  'Highly accurate, verified data streams',
                  'Dedicated support team'
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: '500' }}>
                    <div style={{ color: 'var(--success)' }}><Zap size={20} /></div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ position: 'relative' }}>
              <div className="glass" style={{ padding: '3rem', borderRadius: '24px', position: 'relative', zIndex: 2, background: 'linear-gradient(135deg, rgba(19, 28, 49, 0.9) 0%, rgba(10, 15, 29, 0.9) 100%)' }}>
                <Award size={48} style={{ color: 'var(--accent-secondary)', marginBottom: '2rem' }} />
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Commitment to Excellence</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  We don't just provide data; we provide the foundation for your next big win. Our rigorous verification and highly trained specialists ensure top-tier quality.
                </p>
              </div>
              {/* Decorative blobs */}
              <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '200px', height: '200px', background: 'var(--accent-secondary)', filter: 'blur(80px)', opacity: 0.3, borderRadius: '50%', zIndex: 1 }} />
              <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '200px', height: '200px', background: 'var(--accent-primary)', filter: 'blur(80px)', opacity: 0.3, borderRadius: '50%', zIndex: 1 }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ maxWidth: '800px', margin: '0 auto', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '24px', padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-gradient)' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to Accelerate Your Growth?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
              Join forward-thinking businesses that trust Fortune Research for their data and recruitment needs.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* For Responsive hiding on very small screens */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .container { padding: 0 1rem; }
          .card { padding: 1.5rem; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}} />
    </div>
  );
};

export default Home;
