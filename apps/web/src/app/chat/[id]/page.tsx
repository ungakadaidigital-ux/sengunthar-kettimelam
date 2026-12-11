'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import Link from 'next/link';

interface Message {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export default function ChatWindowPage() {
  const { id: otherUserId } = useParams();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [myUserId, setMyUserId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Get logged in user ID from local storage or API context
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setMyUserId(payload.sub);
      } catch {}
    }
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await api.get<Message[]>(`/chat/messages/${otherUserId}`);
      setMessages(res);
    } catch (err) {
      console.error(err);
    }
  };

  // Initial fetch and Polling every 3 seconds
  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [otherUserId]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsSending(true);
    try {
      await api.post('/chat/send', { receiverId: otherUserId, content: newMessage });
      setNewMessage('');
      await fetchMessages();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', height: '85vh', display: 'flex', flexDirection: 'column', padding: '0 16px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
        <Link href="/chat" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 'bold' }}>← Back</Link>
        <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--primary)' }}>Chat</h2>
      </div>

      {/* Chat Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map(msg => {
          const isMe = msg.senderId === myUserId;
          return (
            <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
              <div style={{ 
                background: isMe ? 'var(--primary)' : 'white', 
                color: isMe ? 'white' : 'var(--text)',
                padding: '12px 16px', 
                borderRadius: '16px',
                borderBottomRightRadius: isMe ? '4px' : '16px',
                borderBottomLeftRadius: isMe ? '16px' : '4px',
                maxWidth: '70%',
                border: isMe ? 'none' : '1px solid var(--border)',
                fontSize: '15px'
              }}>
                {msg.content}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} style={{ padding: '16px 0', display: 'flex', gap: '12px' }}>
        <input 
          className="sg-input" 
          placeholder="Type a message..." 
          value={newMessage} 
          onChange={e => setNewMessage(e.target.value)} 
          style={{ flex: 1 }}
        />
        <button type="submit" className="sg-btn sg-btn--primary" disabled={isSending || !newMessage.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
