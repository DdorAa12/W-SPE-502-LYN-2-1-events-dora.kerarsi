import IconAgenda from "../../../assets/icons/agenda.jsx";
import IconLieu from "../../../assets/icons/lieu.jsx";
import IconCross from "../../../assets/icons/cross.jsx";
import {useLocation, useNavigate} from "react-router-dom";

function EventDetailsHome()
{
    const navigate = useNavigate()
    const { state: event } = useLocation();

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    };

    return (
        <div className={'bg-[#252525]/55 backdrop-blur-sm absolute top-0 left-0 h-screen w-screen flex justify-center items-center cursor-pointer   '} onClick={() => { navigate('/home') }}>

            <div className={'bg-[#3E3E3E] rounded-sm p-12 flex gap-8 relative cursor-auto'} onClick={ (event) => { event.stopPropagation() } }>

                <div className={'cursor-pointer absolute top-3 left-3 p-1 bg-[#D75A46] rounded-sm flex items-center justify-center'} onClick={() => { navigate('/home') }}><IconCross/></div>

                <div className={'w-36 flex flex-col gap-2'}>
                    <img className={'rounded-sm w-full'} src={event.thumbnail}/>
                    <button
                        className={`hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-xs rounded-sm w-full py-1`}
                        onClick={() => {
                            navigate('/home/make_event',
                                {
                                    state: event
                                })
                        }}
                    >
                        Organiser une sortie
                    </button>
                    <button
                        className={`hover:scale-95 hover:opacity-60 duration-200 text-white border border-[#D75A46] font-bold text-xs rounded-sm w-full py-1`}
                    >
                        Liste des sorties
                    </button>
                </div>

                <div className={'flex flex-col gap-4'}>
                <h1 className={'text-lg text-[#D75A46]'}>{ event.title_fr }</h1>

                    <div className={'flex flex-col gap-2'}>
                        <div className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                            <a>Date de l'évènement</a>
                            <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{ formatDate(event.firstdate_begin) } <IconAgenda/></a>
                        </div>
                        <div className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                            <a>Lieu</a>
                            <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{ event.location_address } <IconLieu/></a>
                        </div>
                    </div>

                    <div className={'max-w-[500px] flex flex-col gap-2'}>
                        <h1 className={'text-[#D75A46]'}>Description de l'évènement :</h1>
                        <p
                            className={'text-white text-xs'}
                            dangerouslySetInnerHTML={{__html: event.longdescription_fr}}
                        ></p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default EventDetailsHome