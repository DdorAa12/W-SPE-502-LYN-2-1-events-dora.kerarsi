import EventCard from "../components/eventCard.jsx";
import {Outlet} from "react-router-dom";

function EventsListsHome()
{
    return (
        <div className={'flex-1 w-full h-full bg-[#252525] rounded-lg'}>
            <h1 className={'text-[#D75A46] text-lg px-6 pt-6'}>Les évènements</h1>

            <div className={'px-6 mt-8 grid-cols-3 grid gap-4'}>
                <EventCard/>
                <EventCard/>
                <EventCard/>

                <EventCard/>
                <EventCard/>
                <EventCard/>

                <EventCard/>
                <EventCard/>
                <EventCard/>

                <EventCard/>
                <EventCard/>
                <EventCard/>
            </div>

            <div>PAGE SUIVANTE</div>

            <Outlet/>
        </div>
    )
}

export default EventsListsHome