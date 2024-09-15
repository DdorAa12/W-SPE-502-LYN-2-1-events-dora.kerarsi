import axiosClient from "../resources/api.js";

const getUserById = (uid) => axiosClient.get(`/oauth/${uid}`).then((res) => res.data);

export const userService = {
    getUserById
}