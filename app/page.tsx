'use client';

import { useEffect, useRef, useState } from 'react';

type Message = { id: string; role: 'user' | 'assistant'; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend() {
    if (!input.trim()) return;
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: `Echo: ${userMsg.content}` },
      ]);
    }, 500);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-2xl flex-col gap-2 p-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={
                m.role === 'user'
                  ? 'max-w-[75%] self-end rounded-2xl bg-blue-600 px-4 py-2 text-white'
                  : 'max-w-[75%] self-start rounded-2xl bg-gray-200 px-4 py-2 text-gray-900'
              }
            >
              {m.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>
      <div className="flex shrink-0 gap-2 border-t border-gray-300 p-4">
        <input
          className="flex-1 rounded-full border border-gray-300 px-4 py-2 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
        />
        <button
          onClick={handleSend}
          className="rounded-full bg-blue-600 px-4 py-2 text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
