import React from 'https://esm.sh/react@18.3.1';

export function ChatLauncher({ onClick }) {
  return React.createElement('button', { className: 'chat-launcher', onClick, 'aria-label': 'Open chat' }, '💬');
}
