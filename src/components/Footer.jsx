import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white mt-5 pt-5 pb-4 border-top">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5 className="fw-bold">OldPhones</h5>
            <p className="text-muted small">We make selling your old phone simple, fast and fair.</p>
          </div>

          <div className="col-md-2">
            <h6 className="fw-semibold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/sell">Sell My Phone</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="fw-semibold">Contact</h6>
            <p className="small mb-0">123 Market Street, Mumbai</p>
            <p className="small mb-0">support@oldphones.example</p>
            <p className="small mb-0">+91 98765 43210</p>
          </div>

          <div className="col-md-3">
            <h6 className="fw-semibold">Social</h6>
            <div className="d-flex gap-2">
              <a className="btn btn-outline-secondary btn-sm rounded-circle" href="#"><i className="bi bi-facebook"></i></a>
              <a className="btn btn-outline-secondary btn-sm rounded-circle" href="#"><i className="bi bi-twitter"></i></a>
              <a className="btn btn-outline-secondary btn-sm rounded-circle" href="#"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 small text-muted">© {new Date().getFullYear()} OldPhones. All rights reserved. <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link></div>
      </div>
    </footer>
  );
}
