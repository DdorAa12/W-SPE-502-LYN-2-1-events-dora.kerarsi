import IconAgenda from "../../../assets/icons/agenda.jsx";
import IconLieu from "../../../assets/icons/lieu.jsx";
import IconCross from "../../../assets/icons/cross.jsx";
import {Outlet, useLocation, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {userService} from "../../../_service/api/user.service.js";
import IconCrown from "../../../assets/icons/crown.jsx";
import Button_nav from "../../../components/ui/button_nav.jsx";
import ButtonEvent from "../components/button.jsx";

function EventDetailsMyEvent()
{
    const navigate = useNavigate()
    const { state: event } = useLocation();

    const [userOwner, setUserOwner] = useState()

    useEffect(() => {

        const getOwnerUser = async () => {
            setUserOwner(await userService.getUserById(event.admin))
        }

        getOwnerUser().then();
    }, []);

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}/${month}/${year} ${date.getHours()}h ${date.getMinutes()}m`;
    };

    return (
        <div className={'bg-[#252525]/55 backdrop-blur-sm absolute top-0 left-0 h-screen w-screen flex justify-center items-center cursor-pointer   '} onClick={() => { navigate('/my_events') }}>

            <div className={'bg-[#3E3E3E] rounded-sm p-12 relative cursor-auto'} onClick={ (event) => { event.stopPropagation() } }>

                <div className={'cursor-pointer absolute top-3 left-3 p-1 bg-[#D75A46] rounded-sm flex items-center justify-center'} onClick={() => { navigate('/my_events') }}><IconCross/></div>

                <div className={'flex gap-8 relative border-b pb-6 border-black'}>
                    <div className={'w-36 flex flex-col gap-4'}>
                        <img className={'rounded-sm w-full'} src={event.picture}/>
                        <button
                            className={`hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-xs rounded-sm w-full py-1`}
                            onClick={() => {
                                navigate('/home/make_event',
                                    {
                                        state: event
                                    })
                            }}
                        >
                            Quitter la sortie
                        </button>
                    </div>

                    <div className={'flex flex-col gap-4 w-[500px]'}>
                        <div className={'flex justify-between'}>
                            <h1 className={'text-lg text-[#D75A46]'}>{event.name}</h1>
                            {
                                event.owner &&
                                <div className={'w-4'}>
                                    <IconCrown/>
                                </div>
                            }
                        </div>

                        <div className={'flex flex-col gap-2'}>
                            <div
                                className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                                <a>Organisateur de la sortie</a>
                                <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{userOwner && userOwner.given_name}</a>
                            </div>
                            <div
                                className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                                <a>Début de la sortie</a>
                                <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{formatDate(event.startDate)}
                                    <IconAgenda/></a>
                            </div>
                            <div
                                className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                                <a>Fin de l'évènement</a>
                                <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{formatDate(event.endDate)}
                                    <IconAgenda/></a>
                            </div>
                            <div
                                className={'bg-[#343434] rounded-sm text-white text-xs p-2 flex justify-between gap-12'}>
                                <a>Lieu</a>
                                <a className={'text-[#D75A46] text-xs flex items-center justify-center gap-2'}>{event.location}
                                    <IconLieu/></a>
                            </div>
                        </div>

                        <div className={'max-w-[500px] flex flex-col gap-2'}>
                            <h1 className={'text-[#D75A46]'}>Description de l'évènement :</h1>
                            <p
                                className={'text-white text-xs'}
                                dangerouslySetInnerHTML={{__html: event.eventDescription}}
                            ></p>
                        </div>
                    </div>
                </div>

                <div className={'pt-6'}>

                    <ul className={'hidden md:flex gap-4'}>
                        <ButtonEvent name={'Participants'} nagivLink={'/my_events/event/participants'} event={event}></ButtonEvent>
                        <ButtonEvent name={'Messagerie'} nagivLink={'/my_events/event/messages'} event={event}></ButtonEvent>
                        <ButtonEvent name={'Map'} nagivLink={'/my_events/event/maps'} event={event}></ButtonEvent>
                    </ul>

                    <Outlet/>
                </div>
            </div>
        </div>
    )
}

export default EventDetailsMyEvent