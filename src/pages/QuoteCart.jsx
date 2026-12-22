
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Trash2,
  Plus,
  Minus,
  ClipboardList,
} from 'lucide-react';

import { useCart } from '../context/CartContext';

export default function QuoteCart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const totalDesigns = cartItems.length;
  const totalBooths = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="quote-page">
      <header className="quote-header">
        <Link to="/" className="detail-brand">
          <span className="brand-mark">B</span>
          <span>
            <strong>BUILDER</strong>
            <small>EXHIBITIONS</small>
          </span>
        </Link>

        <Link to="/" className="detail-back">
          <ArrowLeft size={17} /> Continue Exploring
        </Link>
      </header>

      <section className="quote-container">
        <div className="quote-heading">
          <span className="section-eyebrow">YOUR DESIGN SELECTIONS</span>
          <h1>Quote <span>Cart.</span></h1>
          <p>
            Review your selected exhibition concepts and prepare
            your quotation enquiry.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="quote-empty">
            <ClipboardList size={48} />
            <h2>Your quote cart is empty.</h2>
            <p>Explore our exhibition designs and add your favourites.</p>
            <Link to="/" className="quote-primary-btn">
              Explore Designs <ArrowUpRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            <div className="quote-summary">
              <span>{totalDesigns} selected design(s)</span>
              <span>{totalBooths} total booth(s)</span>
              <button onClick={clearCart}>Clear all</button>
            </div>

            <div className="quote-items">
              {cartItems.map((item) => (
                <article className="quote-item" key={item.cartId}>
                  <img src={item.image} alt={item.name} />

                  <div className="quote-item-info">
                    <span className="section-eyebrow">{item.category}</span>
                    <h3>{item.name}</h3>

                    <div className="quote-item-options">
                      <span>Size: {item.size}</span>
                      <span>Finish: {item.finish}</span>
                      <span>Color: {item.color}</span>
                    </div>

                    <div className="quote-item-bottom">
                      <div className="quantity-control">
                        <button
                          onClick={() =>
                            updateQuantity(item.cartId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.cartId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        className="quote-remove"
                        onClick={() => removeFromCart(item.cartId)}
                      >
                        <Trash2 size={15} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="quote-bottom">
              <div>
                <span className="section-eyebrow">READY FOR THE NEXT STEP?</span>
                <h2>Let's discuss your exhibition.</h2>
                <p>
                  Your selections are saved in this browser.
                  Final pricing will be confirmed by our team.
                </p>
              </div>

              <Link to="/#contact" className="quote-primary-btn">
                Request a Quote <ArrowUpRight size={18} />
              </Link>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
