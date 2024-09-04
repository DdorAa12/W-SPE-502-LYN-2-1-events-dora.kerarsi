import {NavLink} from "react-router-dom";

function Button({ name, nagivLink, classname })
{
    return (
        <NavLink
            to={nagivLink}
            className={
            ({ isActive, isPending }) =>
                `hover:scale-95 hover:opacity-60 duration-200 text-white font-bold text-sm rounded-sm bg-[#D75A46] w-fit px-4 py-1.5 ${isActive ? "bg-white text-[#D75A46]" : ""} ${classname}`
            }
        >
            { name }
        </NavLink>
    )
}

export default Button