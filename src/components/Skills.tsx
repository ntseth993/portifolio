import { useEffect } from 'react';
import AOS from 'aos';
import { motion } from 'framer-motion';
import { skills, techStack } from '../data/portfolio';
import styles from './Skills.module.css';

export default function Skills() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">Skills</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          Tools of the Trade
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Technologies I work with every day to build remarkable software
        </p>

        <div className={styles.categoryGrid}>
          {skills.map((cat, ci) => (
            <div
              key={cat.category}
              className={styles.categoryCard}
              data-aos="fade-up"
              data-aos-delay={ci * 120}
            >
              <div className={styles.categoryHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <h3 className={styles.catTitle} style={{ color: cat.color }}>
                  {cat.category}
                </h3>
              </div>
              <div className={styles.bars}>
                {cat.items.map((skill, si) => (
                  <div key={skill.name} className={styles.barItem}>
                    <div className={styles.barMeta}>
                      <span className={styles.barName}>{skill.name}</span>
                      <span className={styles.barPct} style={{ color: cat.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className={styles.barTrack}>
                      <motion.div
                        className={styles.barFill}
                        style={{ background: `linear-gradient(90deg, ${cat.color}99, ${cat.color})` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: ci * 0.1 + si * 0.08, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.stackSection} data-aos="fade-up" data-aos-delay="200">
          <h3 className={styles.stackTitle}>Full Tech Stack</h3>
          <div className={styles.techCloud}>
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                className={styles.techBadge}
                whileHover={{ scale: 1.08, y: -3 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
