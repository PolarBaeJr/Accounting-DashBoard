import React, { useState } from 'https://esm.sh/react@18.3.1';
import { HashRouter, NavLink, Navigate, Route, Routes } from 'https://esm.sh/react-router-dom@6.30.1';
import { mockPolicies } from './data/mockPolicies.js';
import { mockClaims } from './data/mockClaims.js';
import { mockDoctors } from './data/mockDoctors.js';
import { mockRewards } from './data/mockRewards.js';
import { mockFaqs } from './data/mockFaqs.js';
import { useAuth } from './context/AuthContext.js';
import { HomePage } from './pages/HomePage.js';
import { PoliciesPage } from './pages/PoliciesPage.js';
import { ClaimsPage } from './pages/ClaimsPage.js';
import { DoctorsPage } from './pages/DoctorsPage.js';
import { RewardsPage } from './pages/RewardsPage.js';
import { SupportPage } from './pages/SupportPage.js';
import { ConversationsPage } from './pages/ConversationsPage.js';
import { ChatLauncher } from './components/ChatLauncher.js';
import { ChatPanel } from './components/ChatPanel.js';

function TopNav() {
  const { user, loginAsAdmin, logout } = useAuth();
  const links = [
    ['/', 'Home 主頁'],
    ['/policies', 'My Policies 我的保單'],
    ['/claims', 'Claims 索償'],
    ['/doctors', 'Doctors & Clinics 醫生及診所'],
    ['/rewards', 'Rewards 獎賞'],
    ['/support', 'Support 客戶支援'],
  ];

  return React.createElement('header', { className: 'top-nav' },
    React.createElement('div', { className: 'logo' }, 'CarePlus HK'),
    React.createElement('nav', { className: 'desktop-nav' },
      links.map(([to, label]) => React.createElement(NavLink, { key: to, to }, label)),
      React.createElement(NavLink, { to: '/login' }, 'Login 登入 / Register 登記')
    ),
    React.createElement('div', { className: 'auth-box' },
      React.createElement('small', null, user.loggedIn ? `${user.name} (${user.role})` : 'Guest'),
      user.role !== 'admin' && React.createElement('button', { className: 'btn text', onClick: loginAsAdmin }, 'Admin view'),
      user.loggedIn && React.createElement('button', { className: 'btn text', onClick: logout }, 'Logout')
    )
  );
}

function MobileNav() {
  const tabs = [['/', 'Home'], ['/policies', 'Policies'], ['/claims', 'Claims'], ['/doctors', 'Doctors'], ['/rewards', 'Rewards'], ['/support', 'More']];
  return React.createElement('nav', { className: 'mobile-nav' },
    tabs.map(([to, label]) => React.createElement(NavLink, { key: to, to }, label))
  );
}

export function App() {
  const { user } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);

  return React.createElement(HashRouter, null,
    React.createElement('div', { className: 'app-shell' },
      React.createElement(TopNav),
      React.createElement('main', { className: 'container' },
        React.createElement(Routes, null,
          React.createElement(Route, { path: '/', element: React.createElement(HomePage, { policies: mockPolicies, claims: mockClaims, rewards: mockRewards }) }),
          React.createElement(Route, { path: '/policies', element: React.createElement(PoliciesPage, { policies: mockPolicies }) }),
          React.createElement(Route, { path: '/claims', element: React.createElement(ClaimsPage) }),
          React.createElement(Route, { path: '/doctors', element: React.createElement(DoctorsPage, { doctors: mockDoctors }) }),
          React.createElement(Route, { path: '/rewards', element: React.createElement(RewardsPage, { rewards: mockRewards }) }),
          React.createElement(Route, { path: '/support', element: React.createElement(SupportPage, { faqs: mockFaqs }) }),
          React.createElement(Route, { path: '/conversations', element: user.role === 'admin' ? React.createElement(ConversationsPage) : React.createElement(Navigate, { to: '/' }) }),
          React.createElement(Route, { path: '/login', element: React.createElement('div', { className: 'card' }, React.createElement('h3', null, 'Login / Register flow (mock)')) })
        )
      ),
      React.createElement(MobileNav),
      React.createElement(ChatLauncher, { onClick: () => setChatOpen((v) => !v) }),
      React.createElement(ChatPanel, { open: chatOpen, onClose: () => setChatOpen(false) })
    )
  );
}
