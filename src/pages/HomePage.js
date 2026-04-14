import React from 'https://esm.sh/react@18.3.1';

export function HomePage({ policies, claims, rewards }) {
  return React.createElement('section', { className: 'stack' },
    React.createElement('div', { className: 'hero card' },
      React.createElement('h1', null, 'All-in-one health and travel protection for Hong Kong customers'),
      React.createElement('p', null, '一站式健康與旅遊保障平台，管理保單、索償、醫生網絡與會員獎賞。')
    ),
    React.createElement('div', { className: 'grid cards-4' },
      React.createElement('article', { className: 'card' }, React.createElement('h4', null, 'Active Policies 生效保單'), React.createElement('p', { className: 'xl' }, policies.length)),
      React.createElement('article', { className: 'card' }, React.createElement('h4', null, 'Recent Claims 最近索償'), React.createElement('p', { className: 'xl' }, claims.length)),
      React.createElement('article', { className: 'card' }, React.createElement('h4', null, 'SmartPoints'), React.createElement('p', { className: 'xl' }, rewards.balance.toLocaleString())),
      React.createElement('article', { className: 'card' },
        React.createElement('h4', null, 'Quick Actions 快速操作'),
        React.createElement('div', { className: 'btn-col' },
          React.createElement('button', { className: 'btn primary' }, 'New Claim 提交索償'),
          React.createElement('button', { className: 'btn secondary' }, 'Find Doctor 搜尋醫生'),
          React.createElement('button', { className: 'btn secondary' }, 'Renew Policy 續保')
        )
      )
    )
  );
}
