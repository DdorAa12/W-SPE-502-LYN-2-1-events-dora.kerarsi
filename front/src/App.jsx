import Navbar from "./components/navbar.jsx";

import {Route, Routes, Navigate} from 'react-router-dom'
import HomePage from "./views/Home/Layout.jsx";

function App() {
    return (
        <div className={'bg-[#282828] w-screen h-screen'}>
            <Navbar/>

            <div className={'w-full px-24 py-6'}>
                <Routes>
                    <Route path="/" element={<h1>connexion</h1>}/>
                    <Route path="/home" element={<HomePage/>}/>
                </Routes>
            </div>
        </div>
    )
}

export default App
