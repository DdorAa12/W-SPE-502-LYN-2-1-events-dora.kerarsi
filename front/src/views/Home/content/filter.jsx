import OpenagendaService from "../../../_service/openagenda/index";
import { useState} from "react";

function FilterHome()
{
    const [filterList, setFilterList] = useState([])

    const GetTestValue = async (evt) => {
        console.log(evt.target.value)
        if (!evt.target.value) return
        setFilterList(await OpenagendaService.GetKeyWords(evt.target.value))
    }

    return (
        <div className={'py-8 flex flex-col gap-4 xl:flex-row xl:items-center justify-between'}>
            <div className={'flex-col justify-center'}>
                <h1 className={'text-[#D75A46] text-lg'}>Les filtres</h1>
                <p className={'text-xs text-white'}>ici vous pouvez gérer tout les filtres de recherche</p>
            </div>

            <div className={'flex gap-6'}>
                <input
                    list="l-filter-keywords" id="filter-keywords" name="filter-keywords"
                    placeholder="Catégorie"
                    className="w-64 px-2 bg-[#202020] text-sm text-[#D75A46] placeholder-[#D75A46] rounded-sm focus:outline-none focus:ring-2 focus:ring-transparent focus:border-transparent"
                    onChange={evt => GetTestValue(evt)}
                />

                <datalist id="l-filter-keywords">
                    {
                        filterList.map((name) => {
                            return (
                                <option value={name}></option>
                            )
                        })
                    }
                </datalist>

                <input
                    list="l-filter-keywords" id="filter-keywords" name="filter-keywords"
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