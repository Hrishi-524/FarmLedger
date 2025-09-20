import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, Users, Globe, ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'Blockchain Security',
      description: 'Immutable records ensure data integrity and prevent fraud in the supply chain.'
    },
    {
      icon: Zap,
      title: 'Real-time Tracking',
      description: 'Track produce from farm to table with instant updates and notifications.'
    },
    {
      icon: Users,
      title: 'Multi-stakeholder',
      description: 'Connect farmers, distributors, retailers, and consumers in one platform.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Support international trade with standardized tracking and verification.'
    }
  ];

  const benefits = [
    'Eliminate counterfeit products',
    'Ensure fair pricing for farmers',
    'Provide transparency to consumers',
    'Reduce food waste through better tracking',
    'Enable quick response to food safety issues',
    'Support sustainable farming practices'
  ];

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="hero">
        <motion.h1 
          className="hero-title"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Transparent Agriculture
          <br />
          <span style={{ color: '#48bb78' }}>Powered by Blockchain</span>
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Track your agricultural produce from farm to consumer with complete transparency, 
          ensuring quality, authenticity, and fair pricing through blockchain technology.
        </motion.p>
        
        <motion.div 
          className="hero-cta"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/register" className="btn btn-primary">
            Register Produce
            <ArrowRight size={18} />
          </Link>
          <Link to="/track" className="btn btn-secondary">
            Track Products
          </Link>
        </motion.div>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="card feature-card"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
          >
            <div className="feature-icon">
              <feature.icon size={32} />
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="card mt-5"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="card-header">
          <CheckCircle size={24} style={{ color: '#48bb78' }} />
          <h2 className="card-title">Why Choose AgriChain?</h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>Key Benefits</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.5rem 0',
                    color: '#4a5568'
                  }}
                >
                  <CheckCircle size={16} style={{ color: '#48bb78', flexShrink: 0 }} />
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div style={{ background: 'rgba(72, 187, 120, 0.05)', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>How It Works</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <strong style={{ color: '#48bb78' }}>1. Register</strong>
                <p style={{ color: '#4a5568', margin: '0.25rem 0' }}>Farmers register their produce on the blockchain</p>
              </div>
              <div>
                <strong style={{ color: '#48bb78' }}>2. Track</strong>
                <p style={{ color: '#4a5568', margin: '0.25rem 0' }}>Monitor movement through the supply chain</p>
              </div>
              <div>
                <strong style={{ color: '#48bb78' }}>3. Verify</strong>
                <p style={{ color: '#4a5568', margin: '0.25rem 0' }}>Consumers scan QR codes for complete transparency</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Home;