import React from 'https://esm.sh/react@18.3.1';
import { SupportCenter } from '../components/SupportCenter.js';

export function SupportPage({ faqs }) {
  return React.createElement(SupportCenter, { faqs });
}
