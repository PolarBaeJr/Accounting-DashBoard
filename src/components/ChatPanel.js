import React, { useEffect, useState } from 'https://esm.sh/react@18.3.1';
import { invokeLLM } from '../services/chatService.js';
import { store } from '../services/mockStore.js';

export function ChatPanel({ open, onClose }) {
  const [tab, setTab] = useState('ai');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: 'Hello! Ask me about policies, claims, doctors, or rewards.' },
  ]);
  const [conversationId, setConversationId] = useState(null);

  useEffect(() => {
    if (tab === 'live' && !conversationId) {
      const c = store.createConversation('Alex Lee');
      setConversationId(c.id);
    }
  }, [tab, conversationId]);

  if (!open) return null;

  const send = async () => {
    if (!input.trim()) return;
    if (tab === 'ai') {
      const userMsg = { sender: 'user', text: input };
      setMessages((m) => [...m, userMsg]);
      setInput('');
      const answer = await invokeLLM(input);
      setMessages((m) => [...m, { sender: 'assistant', text: answer }]);
    } else {
      store.addConversationMessage(conversationId, { sender: 'user', text: input, timestamp: new Date().toISOString() });
      setMessages((m) => [...m, { sender: 'user', text: `[Live] ${input}` }]);
      setInput('');
    }
  };

  return React.createElement('aside', { className: 'chat-panel card' },
    React.createElement('div', { className: 'chat-head' },
      React.createElement('strong', null, 'Customer Support 客戶支援'),
      React.createElement('button', { className: 'btn text', onClick: onClose }, '✕')
    ),
    React.createElement('div', { className: 'tabs' },
      React.createElement('button', { className: `btn ${tab === 'ai' ? 'primary' : 'secondary'}`, onClick: () => setTab('ai') }, 'AI Assistant'),
      React.createElement('button', { className: `btn ${tab === 'live' ? 'primary' : 'secondary'}`, onClick: () => setTab('live') }, 'Live Agent')
    ),
    React.createElement('div', { className: 'chat-body' },
      messages.slice(-10).map((m, idx) => React.createElement('p', { key: `${m.text}-${idx}`, className: `bubble ${m.sender}` }, m.text))
    ),
    React.createElement('div', { className: 'chat-input' },
      React.createElement('input', { value: input, onChange: (e) => setInput(e.target.value), placeholder: 'Type message 輸入訊息' }),
      React.createElement('button', { className: 'btn primary', onClick: send }, 'Send 發送')
    )
  );
}
