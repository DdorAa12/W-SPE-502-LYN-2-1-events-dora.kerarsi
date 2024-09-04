import {NavLink} from "react-router-dom";

function FilterHome()
{
    return (
        <div className={'py-8 flex items-center justify-between'}>
            <div className={'flex flex-col justify-center'}>
                <h1 className={'text-[#D75A46] text-lg'}>Les filtres</h1>
                <p className={'text-xs text-white'}>ici vous pouvez gérer tout les filtres de recherche</p>
            </div>

            <div className={'flex gap-6'}>
                <select
                    id="options"
                    className="w-64 px-2 bg-[#202020] text-sm text-[#D75A46] rounded-sm focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                >
                    <option value="option1">Catégorie</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                    <option value="option4">Option 4</option>
                </select>

                <input
                    id="input-field"
                    type="text"
                    placeholder="Lieu"
                    className="w-64 px-2 bg-[#202020] text-sm text-[#D75A46] placeholder-[#D75A46] rounded-sm focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                />

                <button
                    className={`hover:bg-[#D75A46] hover:text-white duration-200 font-bold text-sm rounded-sm w-fit px-5 py-1 text-[#D75A46] border border-[#D75A46]`}
                >
                    Filtrer
                </button>
            </div>
        </div>
    )
}

export default FilterHome