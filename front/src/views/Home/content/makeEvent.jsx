import IconCross from "../../../assets/icons/cross.jsx";
import {useLocation, useNavigate} from "react-router-dom";
import {sortiesService} from "../../../_service/api/sorties.service.js";
import {useState} from "react";

function MakeEvent()
{
    const navigate = useNavigate()
    const { state: event } = useLocation();

    const [sortieName, setSortieName] = useState("")
    const [sortieStatus, setSortieStatus] = useState("public")

    const handleCreateEvent = async () => {
        sortiesService.createSortie({
            startDate: event.firstdate_begin,
            endDate: event.firstdate_end,
            name: sortieName,
            eventUID: event.uid,
            eventName: event.title_fr,
            eventDescription: event.description_fr,
            eventPosition: [ event.location_coordinates.lon, event.location_coordinates.lat ],
            picture: event.thumbnail,
            location: event.location_address,
            status: sortieStatus
        })
            .then((data) => {
                navigate('/my_events')
            });
    }

    return (
        <div className={'bg-[#252525]/55 backdrop-blur-sm absolute top-0 left-0 h-screen w-screen flex justify-center items-center cursor-pointer   '} onClick={() => { navigate('/home') }}>

            <div className={'bg-[#3E3E3E] rounded-sm p-12 flex gap-8 relative cursor-auto'} onClick={(event) => {
                event.stopPropagation()
            }}>

                <div
                    className={'cursor-pointer absolute top-3 left-3 p-1 bg-[#D75A46] rounded-sm flex items-center justify-center'}
                    onClick={() => {
                        navigate('/home')
                    }}><IconCross/></div>

                <div className={'flex flex-col gap-6 text-white'}>

                    <div className={'flex flex-col justify-center items-center gap-4'}>
                        <div>Evenement: {event.title_fr}</div>
                        <img className={'rounded-sm w-32'} src={event.thumbnail}/>
                    </div>

                    <div className={'flex flex-col gap-4'}>
                        <div className={'flex justify-between gap-12'}>
                            <label>Nom de la sortie: </label>
                            <input
                                placeholder=""
                                className="w-64 px-2 bg-[#202020] text-sm text-[#D75A46] placeholder-[#D75A46] rounded-sm focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                                onChange={(evt) => setSortieName(evt.target.value)}
                            />
                        </div>

                        <div className={'flex justify-between gap-12'}>
                            <label>Visibilité de la sortie: </label>
                            <select
                                className="w-64 px-2 bg-[#202020] text-sm text-[#D75A46] placeholder-[#D75A46] rounded-sm focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                                onChange={(evt) => setSortieStatus(evt.target.value)}
                            >
                                <option value="public">Public</option>
                                <option value="private">Privé</option>
                            </select>
                        </div>
                    </div>

                    <div className={'flex gap-6'}>

                        <button
                            className={`hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-xs rounded-sm w-full py-1`}
                            onClick={() => handleCreateEvent()}
                        >
                            Crée
                        </button>
                        <button
                            className={`hover:scale-95 hover:opacity-60 duration-200 text-white border border-[#D75A46] font-bold text-xs rounded-sm w-full py-1`}
                            onClick={() => navigate(-1)}
                        >
                            Annuler
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default MakeEvent