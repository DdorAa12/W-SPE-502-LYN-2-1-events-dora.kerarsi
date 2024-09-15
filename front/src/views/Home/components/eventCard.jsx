import {useNavigate} from "react-router-dom";

function EventCard({event})
{

    const navigate = useNavigate()

    return (
        <div className={'bg-[#202020] p-2 flex gap-4 rounded-sm relative'}>
            <img className={'rounded-sm w-24 h-24'} src={event.thumbnail}/>

            <div className={'flex flex-col justify-between'}>
                <div>
                    <h1 className={'text-[#D75A46] text-md break-words line-clamp-1'}>{event?.originagenda_title}</h1>
                    <p className={'text-white text-xs break-words line-clamp-2'}>
                        {event?.description_fr}
                    </p>
                </div>

                <div className={'flex gap-2'}>
                    {
                        event?.keywords_fr &&
                            event?.keywords_fr.map((name, k) => {
                                if (k === 3) return (
                                    <button key={k}
                                            className={`text-white bg-[#D75A46] font-bold text-xs rounded-sm w-fit px-1 py-0.5`}
                                    >
                                        ...
                                    </button>
                                )
                                if (k > 2) return

                                return (
                                    <button key={k}
                                            className={`text-white bg-[#D75A46] font-bold text-xs rounded-sm w-fit px-0.5 py-0.5`}
                                    >
                                    {name}
                                    </button>
                                )
                            })
                    }

                </div>
            </div>

            <button
                className={`absolute -bottom-1 -right-3 hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-sm rounded-sm w-fit px-3 py-0.5`}
                onClick={() => {
                    navigate('/home/event',
                        {
                            state: event
                        })
                }}>En savoir +
            </button>
        </div>
    )

}

export default EventCard