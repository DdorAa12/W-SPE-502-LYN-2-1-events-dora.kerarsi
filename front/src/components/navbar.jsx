import Logo from '../assets/logo.png'
import Button_nav from "./ui/button_nav.jsx";
import IconUser from "../assets/icons/user.jsx";

const NavBar = () => {


    return (
        <nav className={'h-24 rounded-lg bg-[#252525] justify-between px-8 flex'}>

            <div className={'flex items-center gap-16'}>
                <button>
                    <img src={Logo} />
                </button>

                <ul className={'hidden md:flex gap-4'}>
                    <Button_nav name={'Les évènements'} nagivLink={'/home'}></Button_nav>
                    <Button_nav name={'Les Sorties'} nagivLink={'/sorties'}></Button_nav>
                    <Button_nav name={'Mes Sorties'} nagivLink={'/my_sorties'}></Button_nav>
                </ul>
            </div>

            <div className="flex items-center gap-16">
                <a
                    href="/profile"
                    className="bg-[#202020] hover:bg-[#D75A46] duration-300 p-2 rounded-sm cursor-pointer group"
                    aria-label="Go to profile"
                >
                    <IconUser classname="group-hover:fill-[#202020] duration-300" />
                </a>
            </div>

            <div className={'flex md:hidden'}>

            </div>
        </nav>
    )

}

export default NavBar