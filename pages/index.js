import { useEffect, useState } from 'react';
import io from 'socket.io-client';

export default function Home() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = io();
    
    socket.on('new-sms', (data) => {
      setMessages(prev => [data, ...prev]);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>SMS Dashboard</h1>
      {messages.map((msg, i) => (
        <div key={i} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <p><strong>Type:</strong> {msg.type}</p>
          <p><strong>Amount:</strong> {msg.amount}</p>
          <p><strong>Sender:</strong> {msg.sender}</p>
          <p><strong>Message:</strong> {msg.original_message}</p>
        </div>
      ))}
    </div>
  );
}