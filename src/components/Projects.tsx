import { useState, useEffect } from 'react';
import AOS from 'aos';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';
import { projects } from '../data/portfolio';
import styles from './Projects.module.css';

const categories = ['All', 'Full Stack', 'AI/ML', 'DevOps', 'Web3'];

export default function Projects() {
  const [active, setActive] = useState('All');
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    AOS.refresh();
  }, []);

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">Projects</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          Things I've Built
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          A collection of work I'm proud of — from side projects to production systems
        </p>

        <div className={styles.filterRow} data-aos="fade-up" data-aos-delay="150">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className={styles.grid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                className={`${styles.card} ${project.featured ? styles.featured : ''}`}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.imageWrap}>
                  <img src={project.image} alt={project.title} className={styles.image} />
                  <div className={styles.imageOverlay} />
                  <div
                    className={styles.colorBar}
                    style={{ background: project.color }}
                  />
                  {project.featured && (
                    <div className={styles.featuredBadge}>
                      <FiStar size={12} />
                      Featured
                    </div>
                  )}
                </div>

                <div className={styles.body}>
                  <div className={styles.meta}>
                    <span className={styles.category}>{project.category}</span>
                    <div className={styles.links}>
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className={styles.iconLink} aria-label="GitHub">
                        <FiGithub size={16} />
                      </a>
                      <a href={project.live} target="_blank" rel="noopener noreferrer"
                        className={styles.iconLink} aria-label="Live demo">
                        <FiExternalLink size={16} />
                      </a>
                    </div>
                  </div>

                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.desc}>
                    {hovered === project.id ? project.longDescription : project.description}
                  </p>

                  <div className={styles.tags}>
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className={styles.tag} style={{ borderColor: `${project.color}40` }}>
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className={styles.tag}>+{project.tags.length - 4}</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
