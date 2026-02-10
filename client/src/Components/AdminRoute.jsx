import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { UserContext } from '../Context/Clientcontext';

export default function AdminRoute() {
    const { user, ready } = useContext(UserContext);

    if (!ready) {
        return <div>Loading...</div>; // Or a spinner
    }

    if (user && user.isAdmin) {
        return <Outlet />;
    }

    return <Navigate to="/login" />;
}
