import React from 'https://esm.sh/react@18.3.1';

export function RewardsDashboard({ rewards }) {
  return React.createElement('section', { className: 'stack' },
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'SmartPoints 獎賞積分'),
      React.createElement('p', { className: 'xl' }, rewards.balance.toLocaleString()),
      React.createElement('p', { className: 'muted' }, `Tier 等級: ${rewards.tier}`)
    ),
    React.createElement('div', { className: 'grid cards-3' },
      rewards.catalogue.map((item) => React.createElement('article', { className: 'card', key: item.id },
        React.createElement('h4', null, item.title),
        React.createElement('p', { className: 'muted' }, `${item.points.toLocaleString()} points`),
        React.createElement('button', { className: 'btn secondary' }, 'Redeem 兌換')
      ))
    )
  );
}
