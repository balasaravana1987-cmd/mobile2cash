import React from 'react';
import { Link } from 'react-router-dom';
import { featuredBrands, testimonials, faq } from '../data/dummyData';
import heroImg from '../assets/hero.png';

export default function Home() {
  return (
    <div>
      <section className="py-5 bg-gradient" style={{background:'linear-gradient(120deg,#eef2ff,#fff)'}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <h1 className="display-5 fw-bold">Get the best price for your old phone</h1>
              <p className="lead text-muted">Fast valuation, free doorstep pickup and instant payments. Sell with confidence.</p>
              <div className="mt-4">
                <Link to="/sell" className="btn btn-primary btn-lg me-2">Sell My Phone</Link>
                <Link to="/about" className="btn btn-outline-secondary btn-lg">Learn More</Link>
              </div>
            </div>
            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img src={heroImg} alt="hero" className="img-fluid" style={{maxHeight:320,borderRadius:16,boxShadow:'var(--shadow)'}} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="mb-4">Featured Brands</h2>
          <div className="d-flex flex-wrap gap-3">
            {featuredBrands.map(b => (
              <div key={b.id} className="card p-3 rounded shadow-sm" style={{minWidth:120}}>
                <div className="fw-semibold">{b.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="mb-4">What our customers say</h2>
          <div className="row">
            {testimonials.map(t => (
              <div key={t.id} className="col-md-4 mb-3">
                <div className="card p-3 rounded shadow-sm h-100">
                  <p className="mb-1">{t.text}</p>
                  <div className="text-muted small">— {t.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          <div className="row">
            {faq.map(item => (
              <div key={item.id} className="col-md-4 mb-3">
                <div className="card p-3 rounded shadow-sm h-100">
                  <div className="fw-semibold mb-2">{item.q}</div>
                  <div className="text-muted small">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
