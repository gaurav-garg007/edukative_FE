import React from 'react';
import { Routes, Route, Navigate } from 'react-router';

import Home from '../../Pages/Home/index.jsx';
import Login from '../../Pages/Auth/Login.jsx';
import Register from '../../Pages/Auth/Register.jsx';
import About from '../../Pages/Utility/About/About.jsx';
import Blog from '../../Pages/Utility/Blog/Blog.jsx';
import Contact from '../../Pages/Utility/Contact/Contact.jsx';
import ProtectRoute from './ProtectRoute.jsx';
import Dashboard from '../../Pages/Dashboard';
import CourseDetails from '../../Pages/Courses/CourseDetails.jsx';
import PublicRoute from './PublicRoute.jsx';
import CartPage from '../../Pages/Cart/index.jsx';

export default function Routing() {
    return (
        <Routes>
            <Route element={<PublicRoute />}>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/blog' element={<Blog />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
            </Route>
            <Route element={<ProtectRoute />}>
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/course/:id' element={<CourseDetails />} />
                <Route path="/cart" element={<CartPage />} />
            </Route>
        </Routes>
    );
}