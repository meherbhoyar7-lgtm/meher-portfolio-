import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="section" id="about" style={{ padding: '8rem 0', background: 'var(--bg-black)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, rotateX: -45, y: 50 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
          style={{ transformPerspective: 1000, transformOrigin: 'top center' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line-dark)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--lime)' }}>✦</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--bg-white)' }}>Behind the Code</span>
          </div>
          
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--bg-white)', marginBottom: '2rem', lineHeight: 1.1 }}>
            Driven by curiosity. <br /> Built for scale.
          </h2>
          
          <p style={{ color: 'var(--soft)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            I am an Aspiring Investment Banker and Software Engineering student maintaining a <strong style={{ color: 'var(--bg-white)' }}>9.73 CGPA</strong> at KL University. I believe great software lives at the intersection of robust architecture and intuitive design. 
          </p>
          
          <p style={{ color: 'var(--soft)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            I combine technical execution using modern frameworks (React, Vite, Python) with proven leadership abilities—ranging from serving as High School Head of Student Council to my current roles as a Google Student Ambassador and IIT Bombay E-Cell Campus Ambassador.
          </p>
          
          <p style={{ color: 'var(--soft)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            "Difficulties are part of life, facing them is the art of life." This philosophy drives my approach to debugging complex distributed systems and clearing competitive events like the Smart India Hackathon.
          </p>
        </motion.div>

        {/* Right Side: Visual Element */}
        <motion.div 
          style={{ display: 'flex', justifyContent: 'center' }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px', aspectRatio: '4/5', borderRadius: '24px', background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, transparent 100%)', border: '1px solid var(--line-dark)', overflow: 'hidden' }}>
            
            {/* Decorative background blur */}
            <div style={{ position: 'absolute', top: '20%', left: '20%', width: '60%', height: '60%', background: 'var(--violet)', opacity: 0.15, filter: 'blur(60px)', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '50%', height: '50%', background: 'var(--sky)', opacity: 0.15, filter: 'blur(50px)', borderRadius: '50%' }}></div>
            
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '2rem', justifyContent: 'space-between', zIndex: 2 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--soft)', fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Focus Areas</span>
                <span style={{ color: 'var(--lime)' }}>●</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h4 style={{ color: 'var(--bg-white)', marginBottom: '0.25rem' }}>Distributed Systems</h4>
                  <p style={{ color: 'var(--soft)', fontSize: '0.9rem', margin: 0 }}>Building resilient microservices.</p>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h4 style={{ color: 'var(--bg-white)', marginBottom: '0.25rem' }}>Machine Learning</h4>
                  <p style={{ color: 'var(--soft)', fontSize: '0.9rem', margin: 0 }}>Developing fair, ethical ML pipelines.</p>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h4 style={{ color: 'var(--bg-white)', marginBottom: '0.25rem' }}>Frontend Architecture</h4>
                  <p style={{ color: 'var(--soft)', fontSize: '0.9rem', margin: 0 }}>Crafting high-performance web experiences.</p>
                </div>
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
