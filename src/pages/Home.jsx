import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Keyboard,
  Package,
  ShieldCheck,
  Truck,
  Watch,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const tiles = [
  { name: 'Audio', icon: Headphones, num: '01', text: 'SIGNATURE SOUND & EVERYDAY LISTENING' },
  { name: 'Speakers', icon: Zap, num: '02', text: 'ROOM-FILLING CLARITY & DEPTH' },
  { name: 'Wearables', icon: Watch, num: '03', text: 'SMART ESSENTIALS FOR DAILY LIFE' },
  { name: 'Gaming & Desk', icon: Keyboard, num: '04', text: 'CLEAN SETUP PIECES THAT PERFORM' },
  { name: 'Accessories', icon: Package, num: '05', text: 'PREMIUM ADD-ONS THAT COMPLETE IT' },
];

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grid container">
          <div className="hero-copy">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hero-kicker"
            >
              <span className="pulse-dot" /> INTERACTIVE ELECTRONICS STOREFRONT
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.65 }}
            >
              Good tech.<br />
              <em>Better days.</em>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.55 }}
            >
              Headphones, wearables and desk essentials. Browse the illustrated demo catalog, save favorites, and try checkout without placing a real order.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
            >
              <Link to="/shop" className="btn btn-primary">
                Shop the collection <ArrowUpRight size={19} />
              </Link>
              <Link to="/about" className="btn btn-text">
                Learn more <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              className="hero-chip-row"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <span>Product filters</span>
              <span>Saved favorites</span>
              <span>No real payments</span>
            </motion.div>

            <div className="hero-stats">
              <span>
                10 <small>PREMIUM PRODUCTS</small>
              </span>
              <i />
              <span>
                05 <small>CURATED CATEGORIES</small>
              </span>
              <i />
              <span>
                PKR <small>DEMO PRICES</small>
              </span>
            </div>
          </div>

          <figure className="hero-visual hero-photo">
            <img
              src="/images/headphones-editorial.webp"
              fetchPriority="high"
              alt="Black over-ear headphones photographed on a dark surface"
            />
            <span className="hero-visual-top">[ AUDIO EDITORIAL / 001 ]</span>
            <figcaption className="hero-visual-caption">
              <div>
                <span className="eyebrow">REAL PHOTO · NOT A CATALOG ITEM</span>
                <strong>Listening essentials</strong>
                <a className="hero-photo-credit" href="https://unsplash.com/photos/black-wireless-headphones-on-black-surface-xR4JHzr69Og">Photo: Jason Leung</a>
              </div>
              <Link className="hero-photo-action" to="/shop?category=Audio" aria-label="Browse the demo audio range">
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </div>

        <div className="hero-bottom container">
          <div className="scroll-cue">
            <ArrowDown size={15} /> SCROLL TO DISCOVER
          </div>
          <span>PORTFOLIO DEMO · NO ACTUAL ORDERS</span>
        </div>
      </section>

      <section className="feature-strip" aria-label="Store features">
        <div className="container feature-strip-inner">
          <div>
            <Truck size={24} />
            <span>
              <strong>SIMULATED SHIPPING</strong>
              <small>Free demo shipping over PKR 30,000</small>
            </span>
          </div>
          <div>
            <ShieldCheck size={24} />
            <span>
              <strong>EFFORTLESS DEMO CHECKOUT</strong>
              <small>Try the flow. No payments or real orders.</small>
            </span>
          </div>
          <div>
            <Zap size={24} />
            <span>
              <strong>PREMIUM TECH PICKS</strong>
              <small>Audio, wearables, desk gear and everyday essentials</small>
            </span>
          </div>
        </div>
      </section>

      <section className="section container category-section">
        <div className="section-top">
          <div>
            <div className="section-eyebrow">
              <span className="line-mini" /> SHOP BY CATEGORY
            </div>
            <h2>
              Find your next <span className="gradient-word">favorite.</span>
            </h2>
          </div>
          <Link to="/shop" className="text-link">
            Shop all products <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="category-grid">
          {tiles.map((c) => (
            <Link to={`/shop?category=${encodeURIComponent(c.name)}`} className="category-tile" key={c.name}>
              <div className="tile-head">
                <span>{c.num} / 05</span>
                <ArrowUpRight size={21} />
              </div>
              <c.icon className="tile-icon" strokeWidth={1.2} />
              <div>
                <strong>{c.name}</strong>
                <span>{c.text}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container featured-section">
        <div className="section-top">
          <div>
            <div className="section-eyebrow">
              <span className="line-mini" /> FEATURED PICKS
            </div>
            <h2>
              Designed to be <span className="gradient-word">noticed.</span>
            </h2>
            <p>Clean visuals, standout essentials and a more elevated online shopping feel.</p>
          </div>
          <Link to="/shop" className="text-link">
            Explore all 10 <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="product-grid home-featured">
          {[products[0], products[4], products[6], products[3]].map((p, i) => (
            <ProductCard product={p} index={i} key={p.id} />
          ))}
        </div>
      </section>

      <section className="container campaign-wrap">
        <div className="campaign">
          <div className="campaign-content">
            <span className="eyebrow">SPOTLIGHT / AUDIO ESSENTIALS</span>
            <h2>
              SOUND
              <br />
              WITH
              <br />
              <em>CLARITY.</em>
            </h2>
            <p>Immerse yourself in cleaner sound, modern comfort and a product experience that feels polished from start to finish.</p>
            <Link className="btn btn-white" to="/shop?category=Audio">
              Discover audio <ArrowUpRight size={19} />
            </Link>
          </div>
          <figure className="campaign-product editorial-photo">
            <img src="/images/studio-editorial.webp" alt="Headphones and a compact music production setup photographed on a leather couch" width="840" height="560" loading="lazy" decoding="async" />
            <figcaption>In the studio · <a href="https://commons.wikimedia.org/wiki/File:Music_production_on_couch.jpg">Photo: SplitShire (CC0)</a></figcaption>
          </figure>
        </div>
      </section>

      <section className="section container editorial-section">
        <div className="editorial-head">
          <div className="section-eyebrow">
            <span className="line-mini" /> NEXORA VISION
          </div>
          <h2>
            MODERN TECH,
            <br />
            CALM INTERFACES,
            <br />
            <span>BETTER CHOICES.</span>
          </h2>
        </div>
        <div className="editorial-right">
          <p>
            Great shopping experiences should feel effortless. That means clean layouts, beautiful product presentation and interactions that feel smooth on every screen.
          </p>
          <Link to="/about" className="text-link">
            Discover our story <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="newsletter container">
        <div>
          <span className="eyebrow">READY TO EXPLORE?</span>
          <h2>
            Browse with confidence.
            <br />
            <span>The cleanest pieces are waiting.</span>
          </h2>
        </div>
        <Link to="/shop" className="btn btn-primary">
          Shop the collection <ArrowUpRight size={19} />
        </Link>
      </section>
    </>
  );
}
