import OpenagendaResource from "../resources/openagenda";

export default class OpenagendaService {
    /*
    static addAuthorization = () => {
        const { token } = store.getState();
        if (OpenagendaResource.defaults.headers.common.Authorization == null && token) {
            OpenagendaResource.defaults.headers.common.Authorization = `Token ${token}`;
        }
    };
     */

    static GetKeyWords = async (keyword) => {
        //OpenagendaService.addAuthorization();
        const result = await OpenagendaResource.get(`/records?limit=80&refine=keywords_fr%3A"${keyword}"`);
        const keywordsArray = result.data.results
            .map(item => item.keywords_fr || [])
            .flat();

        const filteredKeywords = keywordsArray.filter(kw => kw.startsWith(keyword));

        return [...new Set(filteredKeywords)];
    };


    static GetEvents = async (...filter) => {
        const result = await OpenagendaResource.get(`/records?limit=15&${filter}`);

        return result.data;
    };
}