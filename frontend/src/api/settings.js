import BackAxios from "./axios";

export const getPublicSettings = async () => {
    try {
        const response = await BackAxios.get('/api/settings/public');
        return response.data;
    } catch (error) {
        console.error("Error fetching settings:", error);
        return null;
    }
};
