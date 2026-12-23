
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87"
            alt="Exhibition event space"
          />
          <span className="about-image-label">
            DESIGN • EXPERIENCE • CONNECTION
          </span>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">ABOUT US</span>

          <h2>
            Creating Spaces That
            <span> Bring Brands to Life.</span>
          </h2>

          <p>
            Exhibition spaces are more than just structures.
            They are opportunities for businesses to showcase
            their identity, connect with people and present
            their products.
          </p>

          <p>
            Explore exhibition design concepts, discover
            industry-specific ideas and find a space that
            matches your business vision.
          </p>

          <a href="#contact" className="about-link">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
