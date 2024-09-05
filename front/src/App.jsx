import Navbar from "./components/navbar.jsx";
import Login from "./views/Auth/login.jsx";
import Register from "./views/Auth/register.jsx";
import {Route, Routes, Navigate} from 'react-router-dom'
import HomePage from "./views/Home/Layout.jsx";

function App() {
    return (
        <div className={'bg-[#282828] min-w-screen min-h-screen py-8 px-24 flex flex-col'}>
            <Navbar/>

            <div className={'flex-1 flex flex-col'}>
                <Routes>
                    <Route path="/" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/home" element={<HomePage/>}/>
                </Routes>
            </div>
        </div>
    )
}

export default App
