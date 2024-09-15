import {useEffect, useState} from "react";
import {sortiesService} from "../../../../_service/api/sorties.service.js";
import {useLocation} from "react-router-dom";
import IconCrown from "../../../../assets/icons/crown.jsx";

function EventParticipants()
{
    const { state: event } = useLocation();

    const [users, setUsers] = useState();

    useEffect(() => {
        const loadParticipants = async () => {
            setUsers(await sortiesService.getParticipantsBySId(event._id))
        }

        loadParticipants().then();
    }, []);

    return (
        <div className={'grid grid-cols-5 gap-2 overflow-auto h-72 pt-4'}>
            {
                users &&
                users.map((user) => {
                    return (
                        <div
                            key={user._id}
                            className={'cursor-pointer flex flex-col gap-2 text-center text-white bg-[#343434] p-2 rounded-sm justify-center items-center relative'}>

                            <img className={'rounded-sm w-24 h-24'} src={event.picture} alt={user.given_name}/>

                            <div className={'flex justify-center items-center gap-1'}>
                                {
                                    user.owner &&
                                    <div className={'w-4'}>
                                        <IconCrown/>
                                    </div>
                                }
                                {user.given_name}
                            </div>
                        </div>
                    );
                })
            }
        </div>
    )
}

export default EventParticipants