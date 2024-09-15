import axiosClient from "../resources/api.js";

const createSortie = (data) => {
    return axiosClient.post('/sorties', data)
}

const getSortieByUser = () => {
    return axiosClient.get('/sorties/byuser').then((res) => res.data);
}

const getParticipantsBySId = (sid) => {
    return axiosClient.get(`/sorties/participants/${sid}`).then((res) => res.data);
}


export const sortiesService = {
    createSortie,
    getSortieByUser,
    getParticipantsBySId
}