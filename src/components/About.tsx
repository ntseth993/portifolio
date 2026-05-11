import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { personalInfo, stats } from '../data/portfolio';
import styles from './About.module.css';

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });
  }, []);

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div data-aos="fade-up" style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className="section-tag">About Me</span>
        </div>
        <h2 className="section-title" data-aos="fade-up" data-aos-delay="50">
          The Story Behind the Code
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          A developer who loves turning ambitious ideas into pixel-perfect reality
        </p>

        <div className={styles.grid}>
          <div className={styles.imageCol} data-aos="fade-right" data-aos-delay="100">
            <div className={styles.imageWrap}>
              <div className={styles.imageBorder} />
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className={styles.avatar}
              />
              <div className={styles.floatBadge}>
                <span className={styles.badgeNum}>8+</span>
                <span className={styles.badgeLabel}>Years Exp.</span>
              </div>
            </div>
          </div>

          <div className={styles.textCol}>
            <div data-aos="fade-left" data-aos-delay="100">
              <h3 className={styles.greeting}>
                Hey there! I'm <span>{personalInfo.name}</span>
              </h3>
              <p className={styles.bio}>
                I'm a passionate full-stack developer with over 8 years of experience building
                scalable web applications. I thrive at the intersection of great design and
                solid engineering — crafting experiences that users love and developers enjoy
                maintaining.
              </p>
              <p className={styles.bio}>
                When I'm not pushing code, you'll find me exploring open-source projects,
                contributing to developer communities, or experimenting with the latest
                technologies. I believe the best software is built with empathy — for the
                user, and for the next developer who touches the code.
              </p>
            </div>

            <div className={styles.contactInfo} data-aos="fade-left" data-aos-delay="200">
              {[
                { icon: <FiMapPin size={16} />, text: personalInfo.location },
                { icon: <FiMail size={16} />, text: personalInfo.email },
                { icon: <FiPhone size={16} />, text: personalInfo.phone },
              ].map(({ icon, text }) => (
                <div key={text} className={styles.contactItem}>
                  <span className={styles.contactIcon}>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={styles.statCard}
              data-aos="zoom-in"
              data-aos-delay={i * 100}
            >
              <span className={styles.statIcon}>{stat.icon}</span>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
