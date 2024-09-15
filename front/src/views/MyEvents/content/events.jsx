import EventCard from "../components/eventCard.jsx";
import {Outlet} from "react-router-dom";
import {useEffect, useState} from "react";
import IconArrow from "../../../assets/icons/arrow.jsx";
import {sortiesService} from "../../../_service/api/sorties.service.js";

function EventsListsMyEvents()
{
    const [totalCountEvent, setTotalCountEvent] = useState(null)
    const [events, setEvents] = useState(null)
    const [paginate, setPaginate] = useState(0)



    useEffect(() => {
        const loadEvents = async () => {
            const EventsCallback = await sortiesService.getSortieByUser()
            setEvents(EventsCallback)
            /*
            setEvents(EventsCallback.results)
            setTotalCountEvent(EventsCallback.total_count)

             */
        }

        loadEvents().then()
    }, [paginate]);

    return (
        <div className={'flex-1 w-full h-full bg-[#252525] rounded-lg'}>
            <h1 className={'text-[#D75A46] text-lg px-6 pt-6'}>Mes évènements</h1>

            <div className={'px-6 mt-4 grid-cols-3 grid gap-4'}>

                {
                    events &&
                        events.map((event) => {
                            return (
                                <EventCard event={event} />
                            )
                        })
                }
            </div>

            <div className={'px-6 py-8 text-white w-full flex justify-between'}>
                <div
                    className={'cursor-pointer'}
                    onClick={() => {
                        if (paginate <= 0) return
                        setPaginate(paginate - 15)
                    }}>
                    <IconArrow classname={'rotate-180 w-4'} />
                </div>

                <div>PAGE {paginate/15+1}/{Math.ceil(totalCountEvent/15) + 1}</div>

                <div
                    className={'cursor-pointer'}
                    onClick={() => {
                        setPaginate(paginate + 15)
                    }}>
                    <IconArrow classname={'w-4'} />
                </div>
            </div>

            <Outlet/>
        </div>
    )
}

export default EventsListsMyEvents