
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const industries = [
  {
    number: '01',
    name: 'Pharma',
    description: 'Innovative exhibition spaces for pharmaceutical brands.',
    image:
      'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '02',
    name: 'Food Industry',
    description: 'Creative spaces that bring food brands to life.',
    image:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '03',
    name: 'Glass Industry',
    description: 'Showcasing glass innovation through stunning designs.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '04',
    name: 'Electrical & Electronics',
    description: 'Modern exhibition solutions for technology brands.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '05',
    name: 'Engineering & Machinery',
    description: 'Powerful exhibition spaces for industrial innovation.',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '06',
    name: 'Paper Industries',
    description: 'Professional spaces for paper and packaging brands.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '07',
    name: 'Agriculture',
    description: 'Exhibition experiences celebrating agricultural growth.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '08',
    name: 'Multiple Industries',
    description: 'Versatile exhibition experiences across industries.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
];

export default function IndustryCards() {
  return (
    <section className="industries-section" id="industries">
      <div className="industries-container">

        <motion.div
          className="industries-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-eyebrow">
              WHAT WE SPECIALIZE IN
            </span>

            <h2>
              Industries We <span>Transform.</span>
            </h2>

            <p>
              We create distinctive exhibition experiences
              designed to connect businesses with their audiences.
            </p>
          </div>

          <div className="industry-count">
            <strong>08</strong>
            <span>INDUSTRIES</span>
          </div>
        </motion.div>

        <div className="industries-grid">
          {industries.map((industry, index) => (
            <motion.article
              className="industry-card"
              key={industry.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: (index % 4) * 0.1,
              }}
            >
              <div className="industry-image">
                <img
                  src={industry.image}
                  alt={`${industry.name} exhibition industry`}
                  loading="lazy"
                />

                <div className="industry-image-overlay" />

                <span className="industry-number">
                  {industry.number}
                </span>

                <a
                  href="#works"
                  className="industry-arrow"
                  aria-label={`Explore ${industry.name}`}
                >
                  <ArrowUpRight size={21} />
                </a>
              </div>

              <div className="industry-info">
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
                <a href="#works" className="industry-explore">
                  EXPLORE INDUSTRY
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
