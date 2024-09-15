import IconCrown from "../../../assets/icons/crown.jsx";
import {useNavigate} from "react-router-dom";

function EventCard({event})
{

    const navigate = useNavigate()

    return (
        <div className={'bg-[#202020] p-2 flex gap-4 rounded-sm relative'}>
            <img className={'rounded-sm w-24 h-24'} src={event.picture}/>

            <div className={'flex flex-col w-full gap-2'}>
                <div className={'flex justify-between'}>
                    <h1 className={'text-[#D75A46] text-md break-words line-clamp-1'}>{event?.name}</h1>
                    {
                        event.owner &&
                        <div className={'w-4'}>
                            <IconCrown/>
                        </div>
                    }
                </div>

                <p className={'text-white text-xs break-words line-clamp-2'}>
                    {event?.eventDescription}
                </p>
            </div>

            <button
                className={`absolute -bottom-1 -right-3 hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-sm rounded-sm w-fit px-3 py-0.5`}
                onClick={() => {
                    navigate('/my_events/event/participants',
                        {
                            state: event
                        })
                }}>En savoir +
            </button>
        </div>
    )
}

export default EventCard