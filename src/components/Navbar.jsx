import {useState} from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function Navbar(){
    const [menuOpen, setMenuOpen]=useState(false);
    const { cartItems } = useCart();

    const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

    const links = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Industries', href: '#industries' },
    { name: 'Our Works', href: '#works' },
    { name: 'Happy Clients', href: '#clients' },
  ];

  return(
    <nav className="navbar">
      <a href="#home" className="brand">
        <span className="brand-mark">B</span>
        <span>
          <strong>BUILDER</strong>
          <small>EXHIBITIONS</small>
        </span>
      </a>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>
        <a href="/quote" className="nav-cart">
        <ShoppingBag size={19} />
        <span>Quote Cart</span>
        <span className="cart-count">{cartCount}</span>
      </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}