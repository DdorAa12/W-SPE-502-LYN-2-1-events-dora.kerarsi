import axiosClient from "../resources/api.js";

const createSortie = (data) => {
    return axiosClient.post('/sorties', data)
}

export const sortiesService = {
    createSortie
}