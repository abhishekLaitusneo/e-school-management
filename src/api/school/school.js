import api from "../apiConfig";

const SCHOOL_ENDPOINTS = {
    ADD_SCHOOL: "/api/addSchool",
    GET_SCHOOL: "/api/viewSchool ",
    GET_SCHOOL_BY_ID: "/api/getSchoolById",
    UPDATE_SCHOOL_BY_ID: "/api/updateSchool",
    DELETE_SCHOOL_BY_ID: "/api/deleteSchool"
};

const token = localStorage.getItem('token')

export const addSchool = async (payload) => {
    try {
        const { data } = await api.post(
            SCHOOL_ENDPOINTS.ADD_SCHOOL,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );
        console.log(data);
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const getAllSchool = async () => {
    try {
        const data = await api.post(
            SCHOOL_ENDPOINTS.GET_SCHOOL,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`, // ⬅️ attach token

                },
            }
        );
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export const getSchoolById = async (schoolId) => {
    try {
        const { data } = await api.post(
            `${SCHOOL_ENDPOINTS.GET_SCHOOL_BY_ID}/${schoolId}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};


export const updateSchool = async (payload, schoolId) => {
    try {
        const { data } = await api.put(
            `${SCHOOL_ENDPOINTS.UPDATE_SCHOOL_BY_ID}/${schoolId}`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${token}`, // ⬅️ attach token
                    "Content-Type": "application/json",
                },
            }
        );
        console.log(data);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};


export const deleteSchoolById = async (schoolId) => {
    try {
        const { data } = await api.post(
            `${SCHOOL_ENDPOINTS.DELETE_SCHOOL_BY_ID}/${schoolId}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

