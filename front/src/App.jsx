import { Route, Routes, Navigate } from 'react-router-dom'
import React, { useState , useEffect } from 'react';

import Navbar from "./components/navbar.jsx";
import Login from "./views/Auth/login.jsx";

import HomePage from "./views/Home/Layout.jsx";
import Profile from "./views/Profile/profileCards.jsx";
import EventDetailsHome from "./views/Home/content/eventDetails.jsx";
import MakeEvent from "./views/Home/content/makeEvent.jsx";
import MyEventsPage from "./views/MyEvents/Layout.jsx";
import EventDetailsMyEvent from "./views/MyEvents/content/eventDetails.jsx";
import EventParticipants from "./views/MyEvents/content/eventDetails/eventParticipants.jsx";
import EventMessages from "./views/MyEvents/content/eventDetails/eventMessages.jsx";
import EventMaps from "./views/MyEvents/content/eventDetails/eventMaps.jsx";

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
                        path="/"
                        element={isAuthenticated ? <Navigate to="/home" replace /> : <Login setIsAuthenticated={setIsAuthenticated} />}
                    />

                    <Route path="/home" element={<HomePage/>}>
                        <Route path={'event'} element={<EventDetailsHome/>} />
                        <Route path={'make_event'} element={<MakeEvent/>} />
                    </Route>
                    <Route path="/my_events" element={<MyEventsPage/>}>
                        <Route path={'event'} element={<EventDetailsMyEvent/>}>
                            <Route path={"participants"} element={<EventParticipants />} />
                            <Route path={"messages"} element={<EventMessages />} />
                            <Route path={"maps"} element={<EventMaps />} />
                        </Route>
                    </Route>
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </div>
        </div>
    )
}

export default App
