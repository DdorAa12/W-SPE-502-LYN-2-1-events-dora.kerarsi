import Navbar from "./components/navbar.jsx";

import {Route, Routes, Navigate} from 'react-router-dom'
import HomePage from "./views/Home/Layout.jsx";
import EventDetailsHome from "./views/Home/content/eventDetails.jsx";

function App() {
    return (
        <div className={'bg-[#282828] min-w-screen min-h-screen py-8 px-8 xl:px-24 flex flex-col'}>
            <Navbar/>

            <div className={'flex-1 flex flex-col'}>
                <Routes>
                    <Route path="/" element={<h1>connexion</h1>}/>
                    <Route path="/home" element={<HomePage/>}>
                        <Route path={'event'} element={<EventDetailsHome/>} />
                    </Route>
                </Routes>
            </div>
        </div>
    )
}

export default App
