import EventCardTest from '../../../assets/eventCardTest.png'
import {useNavigate} from "react-router-dom";

function EventCard()
{

    const navigate = useNavigate()

    return (
        <div className={'bg-[#202020] p-2 flex gap-4 rounded-sm'}>
            <img className={'rounded-sm'} src={ EventCardTest }/>

            <div className={'text-whit flex flex-col gap-4'}>
                <div>
                    <h1 className={'text-[#D75A46] text-md'}>EVENT NAME</h1>
                    <p className={'text-white text-xs'}>DESCRIBE EVENT</p>
                </div>

                <button
                    className={`hover:scale-95 hover:opacity-60 duration-200 text-white bg-[#D75A46] font-bold text-sm rounded-sm w-fit px-3 py-0.5`}
                onClick={() => { navigate('/home/event') }} >En savoir +</button>
            </div>
        </div>
    )

}

export default EventCard