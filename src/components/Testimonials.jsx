import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Engineering Manager at TechCorp",
    content: "Meher is an exceptional engineer. His ability to architect scalable systems while maintaining a keen eye for UI/UX is rare. He consistently delivered high-quality work during his time with us.",
    avatar: "S"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Senior ML Researcher",
    content: "Working with Meher on the ethical ML framework was a great experience. He grasps complex mathematical concepts quickly and translates them into production-ready code with ease.",
    avatar: "D"
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Product Lead",
    content: "What sets Meher apart is his product sense. He doesn't just write code; he thinks deeply about the user experience and the business value of the features he builds.",
    avatar: "P"
  }
];

const Testimonials = () => {
  return (
    <section className="section" id="testimonials" style={{ padding: '8rem 6vw', background: 'var(--bg-black)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--bg-white)', letterSpacing: '0.02em', textTransform: 'uppercase' }}>Endorsements</span>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginTop: '1rem', color: 'var(--bg-white)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
            What people say
          </h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px' 
        }}>
          {testimonials.map((t, index) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--line-dark)',
                borderRadius: '24px',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
              }}
            >
              <div style={{ color: 'var(--cyan)', opacity: 0.5 }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              
              <p style={{ fontSize: '1.05rem', color: 'var(--bg-white)', lineHeight: 1.6, flex: 1 }}>
                "{t.content}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '48px', height: '48px', borderRadius: '50%', 
                  background: 'var(--gradient-aurora)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, color: '#fff', fontSize: '1.2rem'
                }}>
                  {t.avatar}
                </div>
                <div>
                  <h4 style={{ color: 'var(--bg-white)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>{t.name}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--soft)' }}>{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
