'use client';

import { useState, useEffect } from 'react';
import Link from '@/components/SiteLink';
import './contact.css';
import CadBackdrop from '@/components/CadBackdrop';
import { COMPANY } from '@/data/site';
import { ROUTES } from '@/lib/routes';

const WA_NUMBER = (COMPANY.phoneHref || '').replace(/[^0-9]/g, '');
const WA_HREF = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi SSC Control, I have an enquiry.')}`;

const LOCATIONS = {
  ho: {
    mapSrc:
      'https://maps.google.com/maps?q=E12+Siddhivinayak+Tower+Sarkhej+Gandhinagar+Highway+Makarba+Ahmedabad+Gujarat+380051&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapTitle: 'SSC Control Head Office Ahmedabad',
    badgeStyle: {},
    badgeText: 'Head Office',
    name: (
      <>
        SSC Control Pvt. Ltd.
        <br />
        Ahmedabad, Gujarat
      </>
    ),
    address: (
      <>
        E12, Siddhivinayak Tower
        <br />
        Sarkhej–Gandhinagar Highway
        <br />
        Besides Kataria Arcade
        <br />
        Near D.A.V. School, Makarba
        <br />
        Ahmedabad, Gujarat 380051
      </>
    ),
    details: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.66 3.12 2 2 0 0 1 3.64 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        ),
        label: 'Phone',
        value: <a href="tel:+919313080866">+91 93130 80866</a>,
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        ),
        label: 'Email',
        value: <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>,
      },
    ],
    directionsUrl: 'https://g.co/kgs/3kUL2Wb',
    mapsUrl: 'https://g.co/kgs/3kUL2Wb',
  },
  kaveri: {
    mapSrc:
      'https://maps.google.com/maps?q=Ashwamegh+Warehouse+Sarkhej+Bavla+Highway+Sarkhej+Ahmedabad+Gujarat+382210&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapTitle: 'SSC Control Kaveri Fulfilment Centre',
    badgeStyle: { color: '#16a34a', background: 'rgba(34,197,94,0.1)' },
    badgeText: 'Fulfilment Centre, Kaveri',
    name: (
      <>
        SSC Control Pvt. Ltd.
        <br />
        Kaveri FC, Sarkhej
      </>
    ),
    address: (
      <>
        17(A) Ashwamegh Warehouse
        <br />
        Behind New Ujala Hotel
        <br />
        Sarkhej Bavla Highway
        <br />
        Sarkhej, Ahmedabad
        <br />
        Gujarat 382210
      </>
    ),
    details: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        ),
        label: 'Type',
        value: 'Inventory & Fulfilment Centre',
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        ),
        label: 'Email',
        value: <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>,
      },
    ],
    directionsUrl: 'https://g.co/kgs/NYQtxZa',
    mapsUrl: 'https://g.co/kgs/NYQtxZa',
  },
  godawari: {
    mapSrc:
      'https://maps.google.com/maps?q=GIDC+Estate+Makarpura+Vadodara+Gujarat+390010&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapTitle: 'SSC Control Baroda Branch & Godawari Fulfilment Centre, Vadodara',
    badgeStyle: {},
    badgeText: 'Baroda Branch & Godawari FC',
    name: (
      <>
        SSC Control Pvt. Ltd.
        <br />
        Baroda Branch &amp; Godawari FC, Vadodara
      </>
    ),
    address: (
      <>
        31, GIDC Estate
        <br />
        B/h Bank of Baroda
        <br />
        Makarpura
        <br />
        Vadodara, Gujarat 390010
      </>
    ),
    details: [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        ),
        label: 'Type',
        value: 'Branch Office & Fulfilment Centre',
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        ),
        label: 'Email',
        value: <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>,
      },
    ],
    directionsUrl:
      'https://www.google.com/maps/search/31+GIDC+Estate+Makarpura+Vadodara+390010',
    mapsUrl: null,
  },
};

export default function ContactPage() {
  const [activeLoc, setActiveLoc] = useState('ho');

  // Old pre-filled quote links (/contact/?product=...) now open the enquiry page.
  useEffect(() => {
    const q = window.location.search;
    if (/[?&](product|type|brand)=/.test(q)) window.location.replace(`${ROUTES.enquiry}/${q}`);
  }, []);

  const loc = LOCATIONS[activeLoc];

  return (
    <main className="page-contact">
      {/* HERO */}
      <div className="page-hero">
        <CadBackdrop variant="contact" align="right" />
        <div className="page-hero-inner">
          <div className="hero-tag">3 Locations across Gujarat</div>
          <h1>Get in Touch with SSC Control</h1>
          <p>
            Call, message or email our sales and technical team. We typically respond within
            2 business hours.
          </p>
        </div>
      </div>

      <div className="contact-wrapper">
        {/* THREE WAYS TO REACH US */}
        <div className="reach-grid">
          <a className="reach-card" href="tel:+919313080866">
            <span className="reach-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.66 3.12 2 2 0 0 1 3.64 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </span>
            <span className="reach-kind">Call</span>
            <span className="reach-main">+91 93130 80866</span>
            <span className="reach-note">Mon – Sat, 10:00 AM – 6:30 PM</span>
          </a>
          <a className="reach-card" href={WA_HREF} target="_blank" rel="noopener noreferrer">
            <span className="reach-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
            </span>
            <span className="reach-kind">WhatsApp</span>
            <span className="reach-main">Chat with our team</span>
            <span className="reach-note">Send a message or a photo of the nameplate</span>
          </a>
          <a className="reach-card" href="mailto:sales@ssccontrol.com">
            <span className="reach-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            </span>
            <span className="reach-kind">Email</span>
            <span className="reach-main">sales@ssccontrol.com</span>
            <span className="reach-note">Careers: people@ssccontrol.com</span>
          </a>
        </div>

        {/* ENQUIRY */}
        <div className="enq-band">
          <div>
            <h2>Need a price or a quotation?</h2>
            <p>Send a product enquiry in four quick steps and our team will come back to you.</p>
          </div>
          <Link href={ROUTES.enquiry} className="ui-btn ui-btn-primary">Send an Enquiry</Link>
        </div>

        {/* LOCATIONS */}
        <div className="loc-section">
        <div className="section-label">Our Locations</div>
        <div className="section-title">Find Us Across Gujarat</div>

        <div className="loc-tabs">
          <button
            className={`loc-tab${activeLoc === 'ho' ? ' active' : ''}`}
            onClick={() => setActiveLoc('ho')}
          >
            Head Office
          </button>
          <button
            className={`loc-tab${activeLoc === 'kaveri' ? ' active' : ''}`}
            onClick={() => setActiveLoc('kaveri')}
          >
            <span className="lt-long">Kaveri FC, </span>Sarkhej
          </button>
          <button
            className={`loc-tab${activeLoc === 'godawari' ? ' active' : ''}`}
            onClick={() => setActiveLoc('godawari')}
          >
            <span className="lt-long">Godawari FC, </span>Vadodara
          </button>
        </div>

        <div className="loc-panel active">
          <div className="loc-map">
            <iframe
              src={loc.mapSrc}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={loc.mapTitle}
              frameBorder="0"
            />
          </div>
          <div className="loc-info">
            <div>
              <div className="loc-badge">
                {loc.badgeText}
              </div>
              <div className="loc-name" style={{ marginTop: '10px' }}>
                {loc.name}
              </div>
              <div className="loc-address" style={{ marginTop: '8px' }}>
                {loc.address}
              </div>
            </div>
            <div className="loc-actions">
              <a
                href={loc.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-map btn-directions"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                Get Directions
              </a>
              {loc.mapsUrl && (
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-map btn-share"
                >
                  View on Maps
                </a>
              )}
            </div>
          </div>
        </div>

        </div>
      </div>
    </main>
  );
}
