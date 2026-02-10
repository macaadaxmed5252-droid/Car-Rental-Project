import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ cars: 0, bookings: 0, messages: 0 });

    useEffect(() => {
        // Fetch simple stats (could be optimized with a dedicated endpoint)
        const fetchStats = async () => {
            try {
                const cars = await axios.get('/api/cars');
                const bookings = await axios.get('/api/reservation/all');
                const messages = await axios.get('/api/messages');
                setStats({
                    cars: cars.data.length,
                    bookings: bookings.data.length,
                    messages: messages.data.length
                });
            } catch (e) {
                console.error(e);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <h2 className="text-xl font-semibold text-gray-700">Total Cars</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{stats.cars}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h2 className="text-xl font-semibold text-gray-700">Total Bookings</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{stats.bookings}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <h2 className="text-xl font-semibold text-gray-700">New Messages</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{stats.messages}</p>
                </div>
            </div>
        </div>
    );
}
