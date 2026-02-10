import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageBookings() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await axios.get('/api/reservation/all');
            setBookings(data);
        } catch (e) {
            console.error(e);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`/api/reservation/${id}/status`, { status });
            fetchBookings();
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Manage Bookings</h1>
            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="p-4 border-b">Car</th>
                            <th className="p-4 border-b">User</th>
                            <th className="p-4 border-b">Dates</th>
                            <th className="p-4 border-b">Status</th>
                            <th className="p-4 border-b">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map(booking => (
                            <tr key={booking._id} className="hover:bg-gray-50">
                                <td className="p-4 border-b">
                                    <div className="font-bold">{booking.carType}</div>
                                    <div className="text-sm text-gray-500">{booking.pickPlace} {'->'} {booking.dropPlace}</div>
                                </td>
                                <td className="p-4 border-b">
                                    <div className="font-semibold">{booking.firstname} {booking.lastname}</div>
                                    <div className="text-sm text-gray-500">{booking.phone}</div>
                                    <div className="text-sm text-gray-500">{booking.email}</div>
                                </td>
                                <td className="p-4 border-b">
                                    <div className="text-sm">Pick: {booking.pickDate} {booking.pickTime}</div>
                                    <div className="text-sm">Drop: {booking.dropDate} {booking.dropTime}</div>
                                </td>
                                <td className="p-4 border-b">
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${booking.status === 'approved' ? 'bg-green-100 text-green-800' :
                                        booking.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="p-4 border-b">
                                    {booking.status === 'pending' && (
                                        <div className="flex space-x-2">
                                            <button onClick={() => updateStatus(booking._id, 'approved')} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Approve</button>
                                            <button onClick={() => updateStatus(booking._id, 'rejected')} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Reject</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {bookings.length === 0 && <p className="p-6 text-center text-gray-500">No bookings found.</p>}
            </div>
        </div>
    );
}
