
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Maximize2,
  Ruler,
  Layers3,
  Building2,
  Plus,
  Minus,
} from 'lucide-react';

const design = {
  name: 'Modern Pharma Pavilion',
  category: 'PHARMACEUTICAL EXHIBITION',
  description:
    'A contemporary exhibition concept designed to showcase pharmaceutical innovation through premium architecture, open spaces and elegant brand presentation.',
  image:
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=90',
  dimensions: '6m × 6m',
  area: '36 sq. metres',
  type: 'Island Exhibition Stall',
  features: [
    'Custom reception counter',
    'Integrated display screens',
    'Premium brand signage',
    'Product display areas',
    'Architectural lighting',
    'Open visitor interaction space',
  ],
};

export default function ProductDetail() {
  const [size, setSize] = useState('6m × 6m');
  const [finish, setFinish] = useState('Premium');
  const [color, setColor] = useState('Gold');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  return (
    <main className="detail-page">
      <header className="detail-topbar">
        <Link to="/" className="detail-back">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <Link to="/" className="detail-brand">
          <span className="brand-mark">B</span>
          <span>
            <strong>BUILDER</strong>
            <small>EXHIBITIONS</small>
          </span>
        </Link>
      </header>

      <div className="detail-breadcrumb">
        Home / Our Works / <span>{design.name}</span>
      </div>

      <section className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image">
            <img src={design.image} alt={design.name} />
            <span className="detail-image-label">
              DESIGN CONCEPT / 01
            </span>
            <button
              className="detail-expand"
              aria-label="View image"
              onClick={() => window.open(design.image, '_blank')}
            >
              <Maximize2 size={18} />
            </button>
          </div>

          <div className="detail-image-caption">
            <span>01 — CONCEPT VISUALIZATION</span>
            <span>BUILDER EXHIBITIONS</span>
          </div>

          <div className="detail-spec-grid">
            <div>
              <Ruler size={20} />
              <span>DIMENSIONS</span>
              <strong>{design.dimensions}</strong>
            </div>
            <div>
              <Layers3 size={20} />
              <span>AREA</span>
              <strong>{design.area}</strong>
            </div>
            <div>
              <Building2 size={20} />
              <span>STALL TYPE</span>
              <strong>{design.type}</strong>
            </div>
          </div>
        </div>

        <div className="detail-information">
          <span className="section-eyebrow">{design.category}</span>
          <h1>{design.name}</h1>
          <p className="detail-description">{design.description}</p>

          <div className="detail-divider" />

          <div className="detail-option">
            <div className="detail-option-heading">
              <strong>Booth size</strong>
              <span>{size}</span>
            </div>

            <div className="detail-choice-row">
              {['3m × 3m', '6m × 6m', '9m × 6m'].map((item) => (
                <button
                  key={item}
                  className={size === item ? 'choice active' : 'choice'}
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-option">
            <div className="detail-option-heading">
              <strong>Design finish</strong>
              <span>{finish}</span>
            </div>

            <div className="detail-choice-row">
              {['Standard', 'Premium', 'Luxury'].map((item) => (
                <button
                  key={item}
                  className={finish === item ? 'choice active' : 'choice'}
                  onClick={() => setFinish(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-option">
            <strong>Accent color</strong>
            <div className="detail-colors">
              {[
                { name: 'Gold', value: '#c99a42' },
                { name: 'Silver', value: '#aeb4bc' },
                { name: 'Black', value: '#242424' },
              ].map((item) => (
                <button
                  key={item.name}
                  className={`color-choice ${color === item.name ? 'selected' : ''}`}
                  onClick={() => setColor(item.name)}
                  aria-label={item.name}
                  title={item.name}
                >
                  <span style={{ background: item.value }} />
                  {color === item.name && <Check size={14} />}
                </button>
              ))}
              <span className="selected-color">{color}</span>
            </div>
          </div>

          <div className="detail-divider" />

          <div className="detail-quantity">
            <strong>Number of booths</strong>
            <div className="quantity-control">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <button
            className="detail-quote-btn"
            onClick={() => {
            addToCart({
                id: 'pharma-pavilion',
                name: design.name,
                image: design.image,
                category: design.category,
                size,
                finish,
                color,
                quantity,
            });

            setAdded(true);
            }}
          >
            {added ? 'Design selected' : 'Add to Quote'}
            {added ? <Check size={19} /> : <ArrowUpRight size={19} />}
          </button>

        <Link to="/quote" className="view-quote-link">
            View Quote Cart <ArrowUpRight size={16} />
        </Link>

          {added && (
            <p className="detail-success">
              This design has been selected. We'll connect it to your quote
              cart in the next step.
            </p>
          )}

          <p className="detail-note">
            Final pricing depends on booth size, materials, location and
            customization. Contact our team for a quotation.
          </p>
        </div>
      </section>

      <section className="detail-features">
        <div>
          <span className="section-eyebrow">DESIGN HIGHLIGHTS</span>
          <h2>Made to make <span>an impression.</span></h2>
        </div>

        <div className="detail-feature-grid">
          {design.features.map((feature, index) => (
            <div className="detail-feature" key={feature}>
              <span>0{index + 1}</span>
              <strong>{feature}</strong>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
