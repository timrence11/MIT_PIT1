import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { chatService } from '../services/ai';
import { KEYS, loadJSON, saveJSON } from '../services/storage';
import { Message, Note } from '../types';

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const WELCOME: Message = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm StudyBuddy. Ask me to explain a topic, quiz you, or summarize your notes.",
  createdAt: Date.now(),
};

interface ChatContextValue {
  messages: Message[];
  loading: boolean;
  send: (text: string) => Promise<void>;
  clear: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadJSON<Message[]>(KEYS.chat, [WELCOME]).then((saved) => {
      setMessages(saved.length ? saved : [WELCOME]);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (ready) saveJSON(KEYS.chat, messages);
  }, [messages, ready]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;
      const userMsg: Message = { id: makeId(), role: 'user', text: trimmed, createdAt: Date.now() };
      const history = [...messages, userMsg];
      setMessages(history);
      setLoading(true);
      let reply: string;
      try {
        const notes = await loadJSON<Note[]>(KEYS.notes, []);
        reply = await chatService.sendMessage(history, { notes });
      } catch {
        reply = 'Sorry, something went wrong. Please try again.';
      }
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: 'assistant', text: reply, createdAt: Date.now() },
      ]);
      setLoading(false);
    },
    [messages, loading]
  );

  const clear = useCallback(() => setMessages([WELCOME]), []);

  const value = useMemo(() => ({ messages, loading, send, clear }), [messages, loading, send, clear]);
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used inside ChatProvider');
  return ctx;
}
