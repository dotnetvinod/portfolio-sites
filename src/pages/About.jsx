import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const About = () => {
  const industries = [
    'Pharmaceuticals', 'Legal', 'Information Technology', 'FMCG',
    'Mining', 'Oil & Gas', 'Engineering', 'Life Sciences',
    'Media', 'Automobiles'
  ];

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      {/* Page Header */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '500px', height: '500px', background: 'var(--accent-primary)', filter: 'blur(150px)', opacity: 0.1, borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
            About <span className="text-gradient">Fortune Research</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp} style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Technology-driven research and database solutions designed to empower businesses and accelerate growth on a global scale.
          </motion.p>
        </div>
      </section>

      {/* Mission & Capacity */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Mission</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                We believe that data is the lifeblood of modern business. Our mission is to provide exceptionally clean, highly targeted, and robust B2B data and research solutions that allow our clients to win, conquer, and lead in their respective industries.
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Target size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem' }}>Precision Focus</h4>
                  <p style={{ color: 'var(--text-muted)' }}>We zero in on your exact needs.</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass" style={{ padding: '3rem', borderRadius: '24px', border: '1px solid var(--accent-primary)', position: 'relative' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-gradient)', borderRadius: '24px 24px 0 0' }} />
               <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <Database size={32} style={{ color: 'var(--accent-primary)' }} /> Core Capacity
               </h3>
               <p style={{ color: 'var(--text-primary)', fontSize: '1.2rem', lineHeight: 1.8 }}>
                 Expertise in managing and delivering highly complex databases with up to <strong className="text-gradient" style={{ fontSize: '1.5rem' }}>50</strong> distinct information fields per record.
               </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Specialized */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
              Industries We Serve
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              We have specialized experience handling data paradigms and research requirements across a diverse spectrum of global industries.
            </motion.p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}
          >
            {industries.map((industry, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="card"
                style={{ padding: '1.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100px' }}
              >
                <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{industry}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Lightbulb size={32} />, title: 'Innovation', desc: 'Embracing the latest tools and methodologies.' },
              { icon: <Users size={32} />, title: 'Collaboration', desc: 'Working as an extension of your internal team.' },
              { icon: <Globe size={32} />, title: 'Global Reach', desc: 'Sourcing data and talent from around the world.' }
            ].map((value, i) => (
              <motion.div key={i} variants={fadeInUp} style={{ textAlign: 'center', padding: '3rem 2rem', background: 'var(--bg-tertiary)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  {value.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{value.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Bottom CTA */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
             <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Partner with Fortune Research</h3>
             <Link to="/contact" className="btn btn-primary">
               Get in Touch <ChevronRight size={18} />
             </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
