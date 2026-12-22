
import { motion } from 'framer-motion';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    name: 'Modern Pharma Pavilion',
    category: 'PHARMACEUTICAL EXHIBITION',
    location: 'Premium Island Stall',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90',
    size: 'large',
  },
  {
    id: '02',
    name: 'Future of Engineering',
    category: 'ENGINEERING & MACHINERY',
    location: 'Industrial Exhibition',
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    id: '03',
    name: 'Innovative Food Pavilion',
    category: 'FOOD INDUSTRY',
    location: 'Brand Experience Booth',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    id: '04',
    name: 'Contemporary Glass Space',
    category: 'GLASS INDUSTRY',
    location: 'Custom Exhibition Design',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=90',
    size: 'large',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="projects-section" id="works">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-eyebrow">
              OUR CREATIVE PORTFOLIO
            </span>

            <h2>
              Spaces That <span>Make Impact.</span>
            </h2>

            <p>
              Every exhibition is an opportunity to tell a brand's story.
              Discover creative spaces designed to leave a lasting impression.
            </p>
          </div>

          <a href="#contact" className="projects-view-all">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.size}`}
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                />

                <div className="project-overlay" />

                <span className="project-id">
                  PROJECT / {project.id}
                </span>

                <a
                  href="/design/pharma-pavilion"
                  className="project-open"
                  aria-label={`Explore ${project.name}`}
                >
                  <MoveUpRight size={23} />
                </a>
              </div>

              <div className="project-details">
                <div>
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.location}</p>
                </div>

                <a
                  href="/design/pharma-pavilion"
                  className="project-arrow"
                  aria-label={`View ${project.name}`}
                >
                  <ArrowUpRight size={21} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-bottom">
          <span>DESIGNED WITH PURPOSE. BUILT WITH PRECISION.</span>
          <a href="#contact">
            START YOUR PROJECT <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
