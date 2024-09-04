import Logo from '../assets/logo.png'
import Button from "./ui/button.jsx";
import IconUser from "../assets/icons/user.jsx";

const NavBar = () => {


    return (
        <div className={'w-full px-24 py-6'}>
            <nav className={'h-24 rounded-md bg-[#252525] flex justify-between px-8'}>

                <div className={'flex items-center gap-16'}>
                    <button>
                        <img src={Logo}/>
                    </button>
                    
                    <ul className={'flex gap-4'}>
                        <Button name={'Les évènements'} nagivLink={'/'}></Button>
                        <Button name={'Les Sorties'} nagivLink={'/sorties'}></Button>
                        <Button name={'Mes Sorties'} nagivLink={'/my_sorties'}></Button>
                    </ul>
                </div>

                <div className={'flex items-center gap-16'}>
                    <div className={'bg-[#202020] hover:bg-[#D75A46] duration-300 p-2 rounded-sm cursor-pointer group'}>
                        <IconUser classname={'group-hover:fill-[#202020] duration-300'} />
                    </div>
                </div>
            </nav>
        </div>
    )

}

export default NavBar