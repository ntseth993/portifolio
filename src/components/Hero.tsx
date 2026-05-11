import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowDown } from 'react-icons/fi';
import { personalInfo, techStack } from '../data/portfolio';
import styles from './Hero.module.css';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; alpha: number;
    }> = [];

    const colors = ['#6c63ff', '#f72585', '#00d4ff', '#7c3aed'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = '#6c63ff';
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="home" className={styles.hero}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={styles.glow1} />
      <div className={styles.glow2} />
      <div className={styles.glow3} />

      <motion.div
        className={`container ${styles.content}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for opportunities
        </motion.div>

        <motion.h1 variants={itemVariants} className={styles.heading}>
          Hi, I'm
          <span className={styles.nameGradient}>{personalInfo.name}</span>
        </motion.h1>

        <motion.div variants={itemVariants} className={styles.titleRow}>
          <span className={styles.titleText}>{personalInfo.title}</span>
        </motion.div>

        <motion.p variants={itemVariants} className={styles.description}>
          {personalInfo.description}
        </motion.p>

        <motion.div variants={itemVariants} className={styles.cta}>
          <Link to="projects" smooth duration={600} offset={-80}>
            <motion.button
              className={`btn btn-primary ${styles.ctaBtn}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
            </motion.button>
          </Link>
          <Link to="contact" smooth duration={600} offset={-80}>
            <motion.button
              className={`btn btn-outline ${styles.ctaBtn}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.socials}>
          {[
            { href: personalInfo.github, icon: <FiGithub size={20} />, label: 'GitHub' },
            { href: personalInfo.linkedin, icon: <FiLinkedin size={20} />, label: 'LinkedIn' },
            { href: personalInfo.twitter, icon: <FiTwitter size={20} />, label: 'Twitter' },
          ].map(({ href, icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              aria-label={label}
            >
              {icon}
            </motion.a>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className={styles.techRow}>
          {techStack.slice(0, 8).map((tech, i) => (
            <motion.span
              key={tech}
              className={styles.techChip}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.06 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Link to="about" smooth duration={600} offset={-80}>
          <motion.div
            className={styles.scrollBtn}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown size={20} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
