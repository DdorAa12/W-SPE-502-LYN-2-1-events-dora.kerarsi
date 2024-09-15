import { Route, Routes, Navigate } from 'react-router-dom'
import React, { useState , useEffect } from 'react';

import Navbar from "./components/navbar.jsx";
import Login from "./views/Auth/login.jsx";
import Register from "./views/Auth/register.jsx";

import { Route, Routes, Navigate } from 'react-router-dom'
import React, { useState, useEffect } from 'react';
import HomePage from "./views/Home/Layout.jsx";
import Profile from "./views/Profile/profileCards.jsx";
import EventDetailsHome from "./views/Home/content/eventDetails.jsx";

function App() {

    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        const savedAuthStatus = localStorage.getItem('isAuthenticated');
        return savedAuthStatus === 'true';
    });

    useEffect(() => {
        localStorage.setItem('isAuthenticated', isAuthenticated);
    }, [isAuthenticated]);

    return (
        <div className={'bg-[#282828] min-w-screen min-h-screen py-8 px-24 flex flex-col'}>
            <Navbar/>

            <div className={'flex-1 flex flex-col'}>
                <Routes>
                    <Route
                        path="/register"
                        element={isAuthenticated ? <Navigate to="/home" replace /> : <Register setIsAuthenticated={setIsAuthenticated} />}
                    />
                    <Route
                        path="/"
                        element={isAuthenticated ? <Navigate to="/home" replace /> : <Login setIsAuthenticated={setIsAuthenticated} />}
                    />

                    <Route path="/home" element={<HomePage/>}>
                        <Route path={'event'} element={<EventDetailsHome/>} />
                    </Route>
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </div>
        </div>
    )
}

export default App
