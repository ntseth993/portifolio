import { useEffect } from 'react';
import AOS from 'aos';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import { experience } from '../data/portfolio';
import styles from './Experience.module.css';

export default function Experience() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">Experience</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          Career Journey
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Eight years of building, learning, and shipping real-world software
        </p>

        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div
              key={exp.id}
              className={`${styles.item} ${i % 2 === 0 ? styles.left : styles.right}`}
              data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'}
              data-aos-delay={i * 100}
            >
              <div className={styles.dot} style={{ background: exp.color }}>
                <FiBriefcase size={14} />
              </div>

              <motion.div
                className={styles.card}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25 }}
              >
                <div className={styles.colorAccent} style={{ background: exp.color }} />
                <div className={styles.cardInner}>
                  <div className={styles.header}>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <span className={styles.period}>
                      <FiCalendar size={13} />
                      {exp.period}
                    </span>
                  </div>

                  <div className={styles.company}>
                    <span className={styles.companyName} style={{ color: exp.color }}>
                      {exp.company}
                    </span>
                    <span className={styles.location}>
                      <FiMapPin size={12} />
                      {exp.location}
                    </span>
                  </div>

                  <p className={styles.desc}>{exp.description}</p>

                  <div className={styles.tags}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className={styles.tag}
                        style={{ borderColor: `${exp.color}40`, color: exp.color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
          <div className={styles.line} />
        </div>
      </div>
    </section>
  );
}
