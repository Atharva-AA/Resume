'use client';
import { useState } from 'react';
import axios from 'axios';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user' as const, content: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    try {
      const { data } = await axios.post('/api/chat', { message: userMsg.content });
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
    } catch (e) {
      setMessages((m) => [...m, { role: 'assistant', content: 'Sorry, something went wrong.' }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6">
      <button onClick={() => setOpen(!open)} className="px-4 py-2 rounded-full bg-brand.accent text-black font-medium">Chat</button>
      {open && (
        <div className="mt-3 w-80 h-96 bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur">
          <div className="h-72 overflow-y-auto space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                <span className="inline-block px-3 py-2 rounded-lg bg-white/10">{m.content}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 px-3 py-2 rounded-md bg-white/10 border border-white/10" placeholder="Ask about your finances" />
            <button onClick={send} className="px-3 py-2 rounded-md bg-brand.accent text-black">Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
