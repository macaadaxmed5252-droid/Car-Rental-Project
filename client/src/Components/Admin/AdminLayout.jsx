import React, { useContext } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { UserContext } from '../../Context/Clientcontext';
import axios from 'axios';

export default function AdminLayout() {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await axios.post('/logout');
        setUser(null);
        navigate('/');
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <div className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="p-6 text-2xl font-bold text-orange-500 border-b border-gray-800">
                    Admin Panel
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/admin" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white">
                        Dashboard
                    </Link>
                    <Link to="/admin/cars" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white">
                        Manage Cars
                    </Link>
                    <Link to="/admin/bookings" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white">
                        Manage Bookings
                    </Link>
                    <Link to="/admin/messages" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-800 hover:text-white">
                        Messages
                    </Link>
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8">
                <Outlet />
            </div>
        </div>
    );
}
