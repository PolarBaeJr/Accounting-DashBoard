import React, { useState } from 'https://esm.sh/react@18.3.1';

export function SupportCenter({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);
  return React.createElement('section', { className: 'stack' },
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'Hotline 熱線: +852 3100 2233'),
      React.createElement('p', null, 'Email 電郵: support@careplus.hk')
    ),
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'FAQ 常見問題'),
      faqs.map((f, i) => React.createElement('details', {
        key: f.q,
        open: openIndex === i,
        onToggle: () => setOpenIndex(i),
      },
      React.createElement('summary', null, f.q),
      React.createElement('p', null, f.a)
      ))
    )
  );
}
