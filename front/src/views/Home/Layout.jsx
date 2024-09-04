import FilterHome from "./content/filter.jsx";
import EventsListsHome from "./content/events.jsx";

const HomePage = () => {

    return (
        <div className={'flex-1 flex flex-col'}>
            <FilterHome/>
            <EventsListsHome/>
        </div>
    )

}

export default HomePage