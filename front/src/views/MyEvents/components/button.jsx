import {NavLink} from "react-router-dom";

function ButtonEvent({ name, nagivLink, classname, event })
{
    return (
        <NavLink
            to={nagivLink}
            state={ event }
            className={
            ({ isActive, isPending }) =>
                `hover:scale-95 hover:opacity-60 duration-200 ${isActive ? "bg-white text-[#D75A46]" : "text-white bg-[#D75A46]"} font-bold text-sm rounded-sm w-fit px-4 py-1.5 ${classname}`
            }
        >
            { name }
        </NavLink>
    )
}

export default ButtonEvent