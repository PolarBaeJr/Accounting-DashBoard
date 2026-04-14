import React, { useState } from 'https://esm.sh/react@18.3.1';
import { store } from '../services/mockStore.js';

export function ConversationList() {
  const [selectedId, setSelectedId] = useState(store.listConversations()[0]?.id);
  const conversations = store.listConversations();
  const selected = conversations.find((c) => c.id === selectedId);

  return React.createElement('section', { className: 'split' },
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'Open Conversations 對話列表'),
      React.createElement('ul', { className: 'list' },
        conversations.map((c) => React.createElement('li', { key: c.id },
          React.createElement('button', { className: 'btn text', onClick: () => setSelectedId(c.id) }, `${c.customer} · ${c.status}`)
        ))
      )
    ),
    React.createElement('div', { className: 'card' },
      React.createElement('h3', null, 'Conversation History 對話紀錄'),
      !selected ? React.createElement('p', null, 'No conversation selected.') : selected.messages.map((m, i) =>
        React.createElement('p', { key: `${m.text}-${i}`, className: `bubble ${m.sender}` }, `${m.sender}: ${m.text}`)
      )
    )
  );
}
