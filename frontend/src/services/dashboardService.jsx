import BackAxios from "../api/axios";

const dashboardService = {
    getStats: async () => {
        try {
            const response = await BackAxios.get('/user/dashboard-stats');
            return response.data;
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            throw error;
        }
    }
};

export default dashboardService;
