import React, { useState } from 'https://esm.sh/react@18.3.1';
import { ClaimWizard } from '../components/ClaimWizard.js';
import { store } from '../services/mockStore.js';

export function ClaimsPage() {
  const [tab, setTab] = useState('Outpatient');
  const [claims, setClaims] = useState(store.listClaims());

  const submitClaim = (claim) => {
    store.addClaim(claim);
    setClaims(store.listClaims());
  };

  return React.createElement('section', { className: 'stack' },
    React.createElement('div', { className: 'tabs' },
      ['Inpatient', 'Outpatient', 'Travel', 'Other'].map((t) =>
        React.createElement('button', { key: t, onClick: () => setTab(t), className: `btn ${tab === t ? 'primary' : 'secondary'}` }, t)
      )
    ),
    React.createElement(ClaimWizard, { onSubmit: submitClaim }),
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, `Submitted Claims 已提交索償 (${tab})`),
      React.createElement('div', { className: 'table-wrap' },
        React.createElement('table', null,
          React.createElement('thead', null, React.createElement('tr', null,
            ['ID', 'Type', 'Date', 'Amount', 'Status'].map((h) => React.createElement('th', { key: h }, h))
          )),
          React.createElement('tbody', null,
            claims.filter((c) => c.type === tab).map((c) => React.createElement('tr', { key: c.id },
              React.createElement('td', null, c.id),
              React.createElement('td', null, c.type),
              React.createElement('td', null, c.submittedAt),
              React.createElement('td', null, `HKD ${c.amountHKD}`),
              React.createElement('td', null, React.createElement('span', { className: `badge ${c.status.replace(/\s+/g, '-').toLowerCase()}` }, c.status))
            ))
          )
        )
      )
    )
  );
}
