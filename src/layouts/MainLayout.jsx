import React from 'react';
import { Outlet } from 'react-router-dom';
import SiteNavbar from '../components/SiteNavbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="d-flex flex-column ">
      <SiteNavbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
