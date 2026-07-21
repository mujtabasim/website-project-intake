'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = [...navLinks.map(link => link.href.substring(1)), 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Triggers when section occupies the top portion of the screen
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          window.history.replaceState(null, '', `#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Give the DOM a tiny bit of time to render all sections
    setTimeout(() => {
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });
    }, 100);

    return () => observer.disconnect();
  }, []);

  return (
    <header style={{ backgroundColor: '#0d1526', borderBottom: '1px solid #1a3a6b', position: 'sticky', top: 0, zIndex: 1000 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem' }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none' }}>
          <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.375rem', letterSpacing: '-0.02em' }}>
            Nexus <span style={{ color: '#3b82c4' }}>Advisory</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                style={{ 
                  color: isActive ? '#ffffff' : '#93b4d8', 
                  fontWeight: isActive ? 600 : 500, 
                  textDecoration: 'none', 
                  fontSize: '0.9375rem', 
                  transition: 'all 0.2s' 
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = '#93b4d8';
                }}
              >
                {link.label}
              </a>
            );
          })}
          <a 
            href="#contact" 
            className="btn-primary" 
            style={{ 
              padding: '0.6rem 1.4rem', 
              fontSize: '0.9375rem',
              opacity: activeSection === 'contact' ? 0.8 : 1 // Slight visual indication when Contact is active
            }}
          >
            Let&apos;s Talk
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{ color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
          className="mobile-toggle"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{ backgroundColor: '#112240', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                style={{ 
                  color: isActive ? '#ffffff' : '#93b4d8', 
                  fontWeight: isActive ? 600 : 500, 
                  textDecoration: 'none' 
                }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
          <a href="#contact" className="btn-primary" onClick={() => setIsOpen(false)} style={{ textAlign: 'center' }}>
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
