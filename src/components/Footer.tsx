import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';
import styles from './Footer.module.css';

const navLinks = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              {personalInfo.name.split(' ')[0]}<span>.</span>
            </span>
            <p className={styles.tagline}>
              Building the future, one commit at a time.
            </p>
          </div>

          <div className={styles.links}>
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link}
                smooth
                duration={600}
                offset={-80}
                className={styles.link}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </Link>
            ))}
          </div>

          <div className={styles.socials}>
            {[
              { href: personalInfo.github, icon: <FiGithub size={18} />, label: 'GitHub' },
              { href: personalInfo.linkedin, icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
              { href: personalInfo.twitter, icon: <FiTwitter size={18} />, label: 'Twitter' },
            ].map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</span>
          <span className={styles.made}>
            Made with <FiHeart size={13} className={styles.heart} /> using React + Vite
          </span>
        </div>
      </div>
    </footer>
  );
}
