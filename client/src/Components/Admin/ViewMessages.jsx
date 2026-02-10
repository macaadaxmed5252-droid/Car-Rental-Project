import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ViewMessages() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const { data } = await axios.get('/api/messages');
                setMessages(data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchMessages();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Messages</h1>
            <div className="grid gap-4">
                {messages.map(msg => (
                    <div key={msg._id} className="bg-white p-6 rounded shadow">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-lg font-bold">{msg.name}</h3>
                                <p className="text-gray-600 text-sm">{msg.email}</p>
                            </div>
                            <span className="text-xs text-gray-400">{new Date(msg.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-gray-800 mt-2">{msg.message}</p>
                    </div>
                ))}
                {messages.length === 0 && <p className="text-gray-500">No messages found.</p>}
            </div>
        </div>
    );
}
