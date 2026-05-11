import { useState, useEffect } from 'react';
import AOS from 'aos';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { testimonials } from '../data/portfolio';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    AOS.refresh();
    const timer = setInterval(() => {
      setDir(1);
      setIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDir(-1);
    setIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setDir(1);
    setIdx((prev) => (prev + 1) % testimonials.length);
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
  };

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">Testimonials</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          What People Say
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Kind words from people I've had the pleasure of working with
        </p>

        <div className={styles.sliderWrap} data-aos="fade-up" data-aos-delay="150">
          <div className={styles.quoteGlyph}>"</div>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={idx}
              className={styles.slide}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              <p className={styles.quote}>{testimonials[idx].text}</p>
              <div className={styles.author}>
                <img
                  src={testimonials[idx].avatar}
                  alt={testimonials[idx].name}
                  className={styles.avatar}
                />
                <div>
                  <div className={styles.name}>{testimonials[idx].name}</div>
                  <div className={styles.role}>{testimonials[idx].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.controls}>
            <button className={styles.btn} onClick={prev} aria-label="Previous">
              <FiChevronLeft size={20} />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
                  onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.btn} onClick={next} aria-label="Next">
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
