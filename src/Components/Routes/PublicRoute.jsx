import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Navigate, Outlet } from 'react-router';

export default function PublicRoute() {
    const token = localStorage.getItem("token");

    if(token) return <Navigate to="/dashboard" />;
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    );
}