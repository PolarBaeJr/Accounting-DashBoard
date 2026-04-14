import React from 'https://esm.sh/react@18.3.1';
import { PolicyCard } from '../components/PolicyCard.js';

export function PoliciesPage({ policies }) {
  return React.createElement('section', { className: 'grid cards-2' },
    policies.map((p) => React.createElement(PolicyCard, { key: p.id, policy: p }))
  );
}
