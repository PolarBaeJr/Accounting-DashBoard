import React from 'https://esm.sh/react@18.3.1';

export function PolicyCard({ policy }) {
  return React.createElement(
    'article',
    { className: 'card policy-card' },
    React.createElement('h3', null, policy.productType),
    React.createElement('p', { className: 'muted' }, policy.coverageSummary),
    React.createElement('div', { className: 'meta-grid' },
      React.createElement('span', null, `Policy ID: ${policy.id}`),
      React.createElement('span', null, `Effective 生效: ${policy.effectiveDate}`),
      React.createElement('span', null, `Renewal 續保: ${policy.renewalDate}`),
      React.createElement('span', null, `Premium 保費: HKD ${policy.premiumHKD.toLocaleString()}`)
    ),
    React.createElement('div', { className: 'btn-row' },
      React.createElement('button', { className: 'btn secondary' }, 'View Policy 查看保單'),
      React.createElement('button', { className: 'btn primary' }, 'Renew 續保')
    )
  );
}
