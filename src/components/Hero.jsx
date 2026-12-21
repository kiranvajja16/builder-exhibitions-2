
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />

      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.div
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-dot" />
          EXHIBITION DESIGN & BUILD
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          We Build Spaces.
          <br />
          <span>You Build Connections.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Creating extraordinary exhibition experiences
          that bring brands, ideas and people together.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <a href="#works" className="primary-btn">
            Explore Our Works <ArrowUpRight size={18} />
          </a>

          <a href="#about" className="secondary-btn">
            Discover More
          </a>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <div>
          <span>01 / 03</span>
          <p>DESIGN. CREATE. INSPIRE.</p>
        </div>

        <a href="#industries" className="scroll-link">
          SCROLL TO EXPLORE <ArrowDown size={16} />
        </a>
      </div>

      <div className="hero-index">BUILDER EXHIBITIONS © 2026</div>
    </section>
  );
}
