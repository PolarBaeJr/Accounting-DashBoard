import { mockClaims } from '../data/mockClaims.js';

let claims = [...mockClaims];
let conversations = [
  {
    id: 'CHAT-1',
    customer: 'Alex Lee',
    status: 'Open',
    messages: [
      { sender: 'user', text: 'I need help with a travel claim.', timestamp: new Date().toISOString() },
      { sender: 'agent', text: 'Sure, please share claim ID or incident date.', timestamp: new Date().toISOString() },
    ],
  },
];

export const store = {
  listClaims: () => claims,
  addClaim: (claim) => {
    claims = [{ ...claim, id: `CLM-${Date.now()}` }, ...claims];
  },
  listConversations: () => conversations,
  addConversationMessage: (conversationId, message) => {
    conversations = conversations.map((c) =>
      c.id === conversationId ? { ...c, messages: [...c.messages, message] } : c
    );
  },
  createConversation: (customer = 'Portal User') => {
    const conversation = {
      id: `CHAT-${Date.now()}`,
      customer,
      status: 'Open',
      messages: [],
    };
    conversations = [conversation, ...conversations];
    return conversation;
  },
};
