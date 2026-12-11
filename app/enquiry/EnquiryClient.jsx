'use client';

import { useEffect, useState } from 'react';
import EnquiryWizard from '@/components/EnquiryWizard';
import { CONTACT } from '@/lib/contactConfig';
import { COMPANY } from '@/data/site';

// The brands the enquiry offers as cards, keyed by partner slug or a name a link may carry.
const PRESET = {
  mitsubishi: 'Mitsubishi',
  abb: 'ABB',
  nvent: 'nVent Hoffman',
  hoffman: 'nVent Hoffman',
  hicool: 'HiCool',
  connectwell: 'Connectwell',
  schmersal: 'Schmersal',
};

const presetFrom = (brand, product) => {
  const b = (brand || '').toLowerCase().replace(/[^a-z]/g, '');
  if (PRESET[b]) return PRESET[b];
  // "ABB MCCB" or "Mitsubishi Electric PLC": take the brand from the product name
  const first = (product || '').toLowerCase().split(/[\s,]+/)[0].replace(/[^a-z]/g, '');
  return PRESET[first] || '';
};

const WA = (COMPANY.phoneHref || '').replace(/[^0-9]/g, '');

export default function EnquiryClient() {
  const [preset, setPreset] = useState(null);
  const [product, setProduct] = useState('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // the product name only pre-fills the visible box (the wizard cleans and caps it)
    setProduct(q.get('product') || '');
    setPreset(presetFrom(q.get('brand'), q.get('product')));
  }, []);

  return (
    <div className="enq-page">
      <div className="enq-page-head">
        <div className="enq-page-label">Product Enquiry</div>
        <h1>Tell us what you need</h1>
        <p>Four quick steps. Our team replies within 2 business hours.</p>
      </div>

      <div className="enq-page-card">
        {preset !== null && (
          <EnquiryWizard presetBrand={preset} presetNeed={product} turnstileSiteKey={CONTACT.TURNSTILE_SITE_KEY} />
        )}
      </div>

      <div className="enq-page-alt">
        <span>Prefer to talk?</span>
        <a href="tel:+919313080866">Call +91 93130 80866</a>
        {WA && (
          <a href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi SSC Control, I have an enquiry.')}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        )}
        <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>
      </div>
    </div>
  );
}
