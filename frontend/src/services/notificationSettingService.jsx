import BackAxios from "../api/axios";

const notificationSettingService = {
    getSettings: () => {
        return BackAxios.get("/api/notification-settings");
    },
    updateSettings: (data) => {
        return BackAxios.put("/api/notification-settings", data);
    },
};

export default notificationSettingService;
