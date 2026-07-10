import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Message sent (demo)'); };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6">
          <h1>Contact Us</h1>
          <p className="text-muted">Questions? Reach out to our support team.</p>
          <form onSubmit={handleSubmit} className="mt-4">
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" name="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" name="message" value={form.message} onChange={handleChange} rows={5} />
            </div>
            <button className="btn btn-primary">Send Message</button>
          </form>
        </div>
        <div className="col-md-6">
          <h5>Company Address</h5>
          <p className="small text-muted">123 Market Street, Mumbai, India</p>
          <p className="small mb-0">Email: support@oldphones.example</p>
          <p className="small">Phone: +91 98765 43210</p>

          <div className="mt-4 bg-light rounded p-3" style={{height:220}}>
            <div className="text-center text-muted">Google Map placeholder</div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <a className="btn btn-outline-secondary btn-sm" href="#"><i className="bi bi-facebook"></i></a>
            <a className="btn btn-outline-secondary btn-sm" href="#"><i className="bi bi-twitter"></i></a>
            <a className="btn btn-outline-secondary btn-sm" href="#"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}
