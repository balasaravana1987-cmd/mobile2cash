import React from 'react';
import { team, stats } from '../data/dummyData';

export default function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1>About OldPhones</h1>
          <p className="lead text-muted">We simplify selling your old phone — fair valuation, secure payments, and doorstep service.</p>
          <h5 className="mt-4">Mission</h5>
          <p>To provide the most trusted and convenient way to sell used phones across India.</p>
          <h5 className="mt-3">Vision</h5>
          <p>Enable a circular economy where devices are reused, refurbished and recycled responsibly.</p>
        </div>
        <div className="col-md-6">
          <div className="row text-center">
            <div className="col-4">
              <div className="h1 text-primary">{stats.customers}</div>
              <div className="small text-muted">Customers</div>
            </div>
            <div className="col-4">
              <div className="h1 text-primary">{stats.phones}</div>
              <div className="small text-muted">Phones Purchased</div>
            </div>
            <div className="col-4">
              <div className="h1 text-primary">{stats.cities}</div>
              <div className="small text-muted">Cities Served</div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-5">
        <h3>Our Team</h3>
        <div className="row mt-3">
          {team.map(member => (
            <div key={member.id} className="col-md-4 mb-3">
              <div className="card p-3 rounded shadow-sm">
                <div className="fw-semibold">{member.name}</div>
                <div className="text-muted small">{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
